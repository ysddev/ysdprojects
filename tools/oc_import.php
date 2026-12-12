<?php
// Импорт ассортимента ЧАЙКИНО в OpenCart 3.0.5.x: убирает демо-данные, создаёт категории,
// фильтры, атрибуты, товары, ЧПУ, включает тему chaikino и пишет teas.json для витрины.
// Запуск: php oc_import.php /path/to/public_html /path/to/teas.json
$root = rtrim($argv[1], '/');
require $root . '/config.php';
$teas = json_decode(file_get_contents($argv[2]), true);
$d = new mysqli(DB_HOSTNAME, DB_USERNAME, DB_PASSWORD, DB_DATABASE, (int)DB_PORT);
$d->set_charset('utf8mb4');
$p = DB_PREFIX;
$L = 1; // единственный язык — русский

function q($s) { global $d; $r = $d->query($s); if ($r === false) { echo "ERR {$d->error} :: " . substr($s, 0, 120) . "\n"; } return $r; }
function e($s) { global $d; return $d->real_escape_string((string)$s); }
$colcache = [];
function cols($t) {
	global $p, $colcache;
	if (!isset($colcache[$t])) { $colcache[$t] = []; $r = q("SHOW COLUMNS FROM `{$p}{$t}`"); while ($c = $r->fetch_assoc()) $colcache[$t][$c['Field']] = $c; }
	return $colcache[$t];
}
// INSERT, который сам заполняет обязательные поля без значения по умолчанию
function ins($t, $data) {
	global $p, $d;
	$set = [];
	foreach (cols($t) as $f => $c) {
		if (array_key_exists($f, $data)) { $v = $data[$f]; $set[] = "`$f`=" . ($v === 'NOW()' ? 'NOW()' : "'" . e($v) . "'"); continue; }
		if ($c['Extra'] === 'auto_increment' || $c['Null'] === 'YES' || $c['Default'] !== null) continue;
		if (preg_match('/date|time/', $c['Type'])) $set[] = "`$f`=NOW()";
		elseif (preg_match('/int|decimal|float|double/', $c['Type'])) $set[] = "`$f`=0";
		else $set[] = "`$f`=''";
	}
	q("INSERT INTO `{$p}{$t}` SET " . implode(',', $set));
	return $d->insert_id;
}
function tbl_exists($t) { global $p; return q("SHOW TABLES LIKE '{$p}{$t}'")->num_rows > 0; }
function setting($code, $k, $v) {
	global $p;
	q("DELETE FROM {$p}setting WHERE store_id=0 AND `key`='" . e($k) . "'");
	ins('setting', ['store_id' => 0, 'code' => $code, 'key' => $k, 'value' => $v, 'serialized' => 0]);
}
function seo($query, $kw) { global $p, $L; q("DELETE FROM {$p}seo_url WHERE `query`='" . e($query) . "'"); ins('seo_url', ['store_id' => 0, 'language_id' => $L, 'query' => $query, 'keyword' => $kw]); }

// 1. Демо-данные долой
foreach (['product', 'product_description', 'product_image', 'product_to_category', 'product_to_store', 'product_to_layout', 'product_to_download',
	'product_attribute', 'product_filter', 'product_related', 'product_reward', 'product_special', 'product_discount', 'product_option',
	'product_option_value', 'product_recurring', 'review', 'category', 'category_description', 'category_path', 'category_to_store',
	'category_to_layout', 'category_filter', 'manufacturer', 'manufacturer_to_store', 'attribute', 'attribute_description', 'attribute_group',
	'attribute_group_description', 'filter', 'filter_description', 'filter_group', 'filter_group_description', 'coupon_product', 'coupon_category', 'option', 'option_description', 'option_value', 'option_value_description'] as $t) {
	if (tbl_exists($t)) q("DELETE FROM `{$p}{$t}`");
}
q("DELETE FROM {$p}seo_url WHERE `query` LIKE 'product_id=%' OR `query` LIKE 'category_id=%' OR `query` LIKE 'manufacturer_id=%'");

// 2. Категории
function category($name, $parent, $sort, $kw, $status = 1, $top = 1, $desc = '') {
	global $p, $L;
	$id = ins('category', ['image' => '', 'parent_id' => $parent, 'top' => $top, 'column' => 1, 'sort_order' => $sort, 'status' => $status, 'date_added' => 'NOW()', 'date_modified' => 'NOW()']);
	ins('category_description', ['category_id' => $id, 'language_id' => $L, 'name' => $name, 'description' => $desc, 'meta_title' => $name . ' — ЧАЙКИНО', 'meta_description' => '', 'meta_keyword' => '']);
	ins('category_to_store', ['category_id' => $id, 'store_id' => 0]);
	$level = 0;
	if ($parent) { $r = q("SELECT path_id, level FROM {$p}category_path WHERE category_id=$parent ORDER BY level"); while ($row = $r->fetch_assoc()) { ins('category_path', ['category_id' => $id, 'path_id' => $row['path_id'], 'level' => $level++]); } }
	ins('category_path', ['category_id' => $id, 'path_id' => $id, 'level' => $level]);
	seo('category_id=' . $id, $kw);
	return $id;
}
$tea = category('Чай', 0, 1, 'chay', 1, 1, '<p>Китайский чай: улуны, пуэры, зелёный, красный и белый.</p>');
$cats = [
	'oolong' => [category('Улуны', $tea, 1, 'uluny'), 'Улун'],
	'pu'     => [category('Пуэры', $tea, 2, 'puery'), 'Пуэр'],
	'green'  => [category('Зелёный чай', $tea, 3, 'zelenyy-chay'), 'Зелёный'],
	'red'    => [category('Красный чай', $tea, 4, 'krasnyy-chay'), 'Красный'],
	'white'  => [category('Белый чай', $tea, 5, 'belyy-chay'), 'Белый'],
];
category('Посуда', 0, 2, 'posuda', 0, 1, '<p>Гайвани, чайники и пиалы для чайной церемонии.</p>');

// 3. Фильтры: крепость и вкус
function fgroup($name, $sort, $items) {
	global $L;
	$g = ins('filter_group', ['sort_order' => $sort]);
	ins('filter_group_description', ['filter_group_id' => $g, 'language_id' => $L, 'name' => $name]);
	$ids = []; $i = 0;
	foreach ($items as $k => $label) { $f = ins('filter', ['filter_group_id' => $g, 'sort_order' => $i++]); ins('filter_description', ['filter_id' => $f, 'language_id' => $L, 'filter_group_id' => $g, 'name' => $label]); $ids[$k] = $f; }
	return $ids;
}
$fStr = fgroup('Крепость', 1, ['soft' => 'Мягкий', 'mid' => 'Средний', 'strong' => 'Крепкий']);
$fTaste = fgroup('Вкус', 2, ['flower' => 'Цветочный', 'fruit' => 'Фруктовый', 'honey' => 'Медовый', 'nut' => 'Ореховый', 'deep' => 'Глубокий, тёмный']);
foreach (array_merge([$tea], array_map(function ($c) { return $c[0]; }, $cats)) as $cid) foreach (array_merge($fStr, $fTaste) as $f) ins('category_filter', ['category_id' => $cid, 'filter_id' => $f]);

// 4. Атрибуты
$ag = ins('attribute_group', ['sort_order' => 1]);
ins('attribute_group_description', ['attribute_group_id' => $ag, 'language_id' => $L, 'name' => 'О чае']);
$attr = [];
foreach (['type' => 'Вид', 'region' => 'Регион', 'form' => 'Форма', 'strength' => 'Крепость', 'taste' => 'Вкус', 'state' => 'Чайное состояние'] as $k => $name) {
	$a = ins('attribute', ['attribute_group_id' => $ag, 'sort_order' => count($attr)]);
	ins('attribute_description', ['attribute_id' => $a, 'language_id' => $L, 'name' => $name]);
	$attr[$k] = $a;
}

// 4б. Опция «Фасовка»: цена товара = цена за 25 г, остальное надбавкой
$opt = ins('option', ['type' => 'radio', 'sort_order' => 1]);
ins('option_description', ['option_id' => $opt, 'language_id' => $L, 'name' => 'Фасовка']);
$ov = []; $i = 0;
foreach (['25' => '25 г', '50' => '50 г', '100' => '100 г', '500' => 'Блин 500 г'] as $g => $label) {
	$ov[$g] = ins('option_value', ['option_id' => $opt, 'image' => '', 'sort_order' => $i++]);
	ins('option_value_description', ['option_value_id' => $ov[$g], 'language_id' => $L, 'option_id' => $opt, 'name' => $label]);
}

// 5. Товары
$base = defined('HTTP_SERVER') ? HTTP_SERVER : '/';
$front = [];
foreach ($teas as $t) {
	$imgs = $t['images'];
	if ($t['n'] == 7) $imgs = array_values(array_merge(array_filter($imgs, function ($i) { return strpos($i, '-2.') !== false; }), array_filter($imgs, function ($i) { return strpos($i, '-2.') === false; })));
	$main = $imgs[0] ?? '';
	$pid = ins('product', ['model' => $t['seo'], 'sku' => '', 'location' => '', 'quantity' => 100, 'stock_status_id' => 7, 'image' => $main, 'manufacturer_id' => 0,
		'shipping' => 1, 'price' => $t['prices']['25'] ?? 0, 'points' => 0, 'tax_class_id' => 0, 'date_available' => date('Y-m-d'), 'weight' => 25, 'weight_class_id' => 2,
		'length' => 0, 'width' => 0, 'height' => 0, 'length_class_id' => 1, 'subtract' => 0, 'minimum' => 1, 'sort_order' => $t['n'], 'status' => 1,
		'viewed' => 0, 'date_added' => 'NOW()', 'date_modified' => 'NOW()']);
	$html = '<p>' . htmlspecialchars($t['desc']) . '</p><p><b>Чайное состояние:</b> ' . htmlspecialchars($t['state']) . '</p>';
	ins('product_description', ['product_id' => $pid, 'language_id' => $L, 'name' => $t['name'], 'description' => htmlspecialchars($html),
		'tag' => mb_strtolower($t['type'] . ', ' . $t['taste_text']), 'meta_title' => $t['name'] . ' — купить в ЧАЙКИНО',
		'meta_description' => $t['note'] . '. ' . $t['type'] . ', ' . $t['region'] . '.', 'meta_keyword' => '']);
	foreach (array_slice($imgs, 1) as $i => $im) ins('product_image', ['product_id' => $pid, 'image' => $im, 'sort_order' => $i]);
	ins('product_to_store', ['product_id' => $pid, 'store_id' => 0]);
	ins('product_to_category', ['product_id' => $pid, 'category_id' => $tea]);
	ins('product_to_category', ['product_id' => $pid, 'category_id' => $cats[$t['cat']][0]]);
	$s = (int)$t['strength'];
	ins('product_filter', ['product_id' => $pid, 'filter_id' => $s <= 2 ? $fStr['soft'] : ($s == 3 ? $fStr['mid'] : $fStr['strong'])]);
	foreach ($t['taste'] as $k) ins('product_filter', ['product_id' => $pid, 'filter_id' => $fTaste[$k]]);
	foreach (['type' => $t['type'], 'region' => $t['region'], 'form' => $t['form'], 'strength' => $s . ' из 5', 'taste' => $t['taste_text'], 'state' => $t['state']] as $k => $v)
		ins('product_attribute', ['product_id' => $pid, 'attribute_id' => $attr[$k], 'language_id' => $L, 'text' => $v]);
	seo('product_id=' . $pid, $t['seo']);
	$po = null; $opts = [];
	if (!empty($t['prices'])) {
		$po = ins('product_option', ['product_id' => $pid, 'option_id' => $opt, 'value' => '', 'required' => 1]);
		$p25 = $t['prices']['25'];
		foreach ($t['prices'] as $g => $pr) {
			$pov = ins('product_option_value', ['product_option_id' => $po, 'product_id' => $pid, 'option_id' => $opt, 'option_value_id' => $ov[$g],
				'quantity' => 100, 'subtract' => 0, 'price' => $pr - $p25, 'price_prefix' => '+', 'points' => 0, 'points_prefix' => '+',
				'weight' => $g - 25, 'weight_prefix' => '+']);
			$opts[] = ['v' => $pov, 'w' => $g == '500' ? 'блин 500 г' : $g . ' г', 'p' => $pr];
		}
	}
	$front[] = ['id' => $pid, 'name' => $t['name'], 'kind' => $cats[$t['cat']][1], 'type' => $t['type'], 'str' => $s, 'taste' => $t['taste'],
		'note' => $t['note'], 'price' => $t['prices']['25'] ?? null, 'po' => $po, 'opts' => $opts, 'img' => 'image/' . $main, 'href' => $base . $t['seo']];
}

// 6. Информационные страницы: создаются заново из tools/docs.php
$info = require __DIR__ . '/docs.php';
q("DELETE FROM {$p}seo_url WHERE `query` LIKE 'information_id=%'");
foreach (['information', 'information_description', 'information_to_store', 'information_to_layout'] as $t) q("DELETE FROM `{$p}{$t}`");
$infoId = [];
foreach ($info as $row) {
	$id = ins('information', ['bottom' => $row[3], 'sort_order' => $row[4], 'status' => 1]);
	ins('information_description', ['information_id' => $id, 'language_id' => $L, 'title' => $row[0], 'description' => htmlspecialchars($row[2]),
		'meta_title' => $row[0] . ' — ЧАЙКИНО', 'meta_description' => '', 'meta_keyword' => '']);
	ins('information_to_store', ['information_id' => $id, 'store_id' => 0]);
	seo('information_id=' . $id, $row[1]);
	$infoId[$row[1]] = $id;
}
// согласие с офертой при заказе, согласие на обработку ПДн при регистрации
setting('config', 'config_checkout_id', $infoId['oferta']);
setting('config', 'config_account_id', $infoId['soglasie-na-obrabotku-personalnyh-dannyh']);

// 7. Тема, логотип, размеры картинок
setting('theme_default', 'theme_default_directory', 'chaikino');
setting('config', 'config_logo', 'catalog/chaikino/logo-light.png');
setting('config', 'config_icon', 'catalog/chaikino/icon-192.png');
foreach (['category' => [400, 500], 'thumb' => [800, 1000], 'popup' => [1200, 1500], 'product' => [480, 600], 'additional' => [120, 150],
	'related' => [480, 600], 'compare' => [120, 150], 'wishlist' => [120, 150], 'cart' => [80, 100], 'location' => [268, 50]] as $k => $wh) {
	setting('theme_default', "theme_default_image_{$k}_width", $wh[0]);
	setting('theme_default', "theme_default_image_{$k}_height", $wh[1]);
}
setting('theme_default', 'theme_default_product_limit', 24);
setting('config', 'config_review_status', 0);
setting('config', 'config_review_guest', 0);
setting('config', 'config_cart_weight', 0);
// Доставка: самовывоз, СДЭК и Почта России; стандартная «фиксированная доставка» выключена
foreach (['pickup', 'ck_delivery'] as $c) {
	q("DELETE FROM {$p}extension WHERE type='shipping' AND code='$c'");
	ins('extension', ['type' => 'shipping', 'code' => $c]);
}
setting('shipping_pickup', 'shipping_pickup_status', 1);
setting('shipping_pickup', 'shipping_pickup_geo_zone_id', 0);
setting('shipping_pickup', 'shipping_pickup_sort_order', 1);
setting('shipping_ck_delivery', 'shipping_ck_delivery_status', 1);
setting('shipping_ck_delivery', 'shipping_ck_delivery_sort_order', 2);
setting('shipping_flat', 'shipping_flat_status', 0);
// Оплата: только онлайн через Robokassa. Ключи вводятся в панели, импорт их не трогает
q("DELETE FROM {$p}extension WHERE type='payment' AND code='ck_robokassa'");
ins('extension', ['type' => 'payment', 'code' => 'ck_robokassa']);
$rk = q("SELECT `key` FROM {$p}setting WHERE `code`='payment_ck_robokassa'")->num_rows;
if (!$rk) {
	foreach (['status' => 1, 'test' => 1, 'receipt' => 1, 'sno' => '', 'tax' => 'none', 'pending_status_id' => 1, 'paid_status_id' => 2, 'geo_zone_id' => 0, 'sort_order' => 1,
		'login' => '', 'password1' => '', 'password2' => '', 'test_password1' => '', 'test_password2' => ''] as $k => $v) {
		setting('payment_ck_robokassa', 'payment_ck_robokassa_' . $k, $v);
	}
}
setting('payment_cod', 'payment_cod_status', 0);
// учётная запись владельца в панели: пароль он задаёт сам через «Забыли пароль?»
if (!q("SELECT user_id FROM {$p}user WHERE username='pavel'")->num_rows) {
	ins('user', ['user_group_id' => 1, 'username' => 'pavel', 'password' => password_hash(bin2hex(random_bytes(24)), PASSWORD_DEFAULT), 'salt' => '',
		'firstname' => 'Павел', 'lastname' => 'Зайцев', 'email' => 'pavel.zaycev.1992@mail.ru', 'image' => '', 'code' => '', 'ip' => '', 'status' => 1, 'date_added' => 'NOW()']);
}
// права администратора на настройки Robokassa
$g = q("SELECT user_group_id, permission FROM {$p}user_group WHERE user_group_id=1")->fetch_assoc();
if ($g) {
	$perm = json_decode($g['permission'], true) ?: [];
	foreach (['access', 'modify'] as $t) {
		$perm[$t] = isset($perm[$t]) ? $perm[$t] : [];
		if (!in_array('extension/payment/ck_robokassa', $perm[$t])) $perm[$t][] = 'extension/payment/ck_robokassa';
	}
	q("UPDATE {$p}user_group SET permission='" . e(json_encode($perm)) . "' WHERE user_group_id=1");
}
setting('config', 'config_address', 'Москва, м. Марьино, ул. Люблинская, 171');
setting('config', 'config_open', 'С 10:00 до 20:00');
// ошибки PHP пишем в лог, но не показываем покупателям
setting('config', 'config_error_display', 0);
setting('config', 'config_error_log', 1);
setting('theme_default', 'theme_default_product_description_length', 120);

// 8. Данные для витрины (подбор, крепость на карточках, фильтры-чипы)
$meta = ['tea' => $base . 'chay', 'kinds' => [], 'str' => ['Мягкий' => $fStr['soft'], 'Средний' => $fStr['mid'], 'Крепкий' => $fStr['strong']], 'teaCat' => $tea];
foreach ($cats as $c) $meta['kinds'][$c[1]] = ['id' => $c[0], 'href' => $base . q("SELECT keyword FROM {$p}seo_url WHERE `query`='category_id={$c[0]}'")->fetch_assoc()['keyword']];
@mkdir($root . '/catalog/view/javascript/chaikino', 0755, true);
file_put_contents($root . '/catalog/view/javascript/chaikino/teas.json', json_encode(['teas' => $front, 'meta' => $meta], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
// сброс кэша
foreach (glob(DIR_CACHE . 'cache.*') ?: [] as $f) @unlink($f);
echo 'OK products=' . count($front) . " tea_cat=$tea\n";
