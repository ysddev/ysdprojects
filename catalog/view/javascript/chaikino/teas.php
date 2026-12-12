<?php
// ЧАЙКИНО: данные для витрины (главная, подбор, карточки) прямо из базы магазина.
// Всё, что меняют в панели (цены, фасовки, фото, новые чаи), сразу видно на сайте.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=60');

$root = dirname(__DIR__, 4);
require $root . '/config.php';
$d = @new mysqli(DB_HOSTNAME, DB_USERNAME, DB_PASSWORD, DB_DATABASE, (int)DB_PORT);
if ($d->connect_errno) { http_response_code(500); echo '{"teas":[],"meta":{}}'; exit; }
$d->set_charset('utf8mb4');
$p = DB_PREFIX;
$L = 1;
$base = defined('HTTPS_SERVER') ? HTTPS_SERVER : '/';

function rows($sql) { global $d; $r = $d->query($sql); $o = []; if ($r) while ($x = $r->fetch_assoc()) $o[] = $x; return $o; }
function one($sql) { $r = rows($sql); return $r ? $r[0] : null; }
function kw($query) { global $p, $d; $r = one("SELECT keyword FROM {$p}seo_url WHERE `query`='" . $d->real_escape_string($query) . "' AND store_id=0 LIMIT 1"); return $r ? $r['keyword'] : null; }

$teaCat = one("SELECT CAST(SUBSTRING(`query`, 13) AS UNSIGNED) id FROM {$p}seo_url WHERE keyword='chay' AND `query` LIKE 'category_id=%' LIMIT 1");
$teaCat = $teaCat ? (int)$teaCat['id'] : 0;

// Виды чая — подкатегории раздела «Чай»
$kindByKw = ['uluny' => 'Улун', 'puery' => 'Пуэр', 'zelenyy-chay' => 'Зелёный', 'krasnyy-chay' => 'Красный', 'belyy-chay' => 'Белый'];
$kinds = []; $kindOfCat = [];
foreach (rows("SELECT c.category_id id, cd.name FROM {$p}category c JOIN {$p}category_description cd ON cd.category_id=c.category_id AND cd.language_id=$L WHERE c.parent_id=$teaCat AND c.status=1 ORDER BY c.sort_order") as $c) {
	$k = kw('category_id=' . $c['id']);
	$label = isset($kindByKw[$k]) ? $kindByKw[$k] : preg_replace('/ чай$/u', '', $c['name']);
	$kinds[$label] = ['id' => (int)$c['id'], 'href' => $base . ($k ?: 'index.php?route=product/category&path=' . $teaCat . '_' . $c['id'])];
	$kindOfCat[(int)$c['id']] = $label;
}

// Фильтры: крепость и вкус
$tasteKey = ['Цветочный' => 'flower', 'Фруктовый' => 'fruit', 'Медовый' => 'honey', 'Ореховый' => 'nut', 'Глубокий, тёмный' => 'deep'];
$strByName = ['Мягкий' => 1, 'Средний' => 3, 'Крепкий' => 5];
$str = []; $filters = [];
foreach (rows("SELECT f.filter_id id, fd.name, fgd.name grp FROM {$p}filter f JOIN {$p}filter_description fd ON fd.filter_id=f.filter_id AND fd.language_id=$L JOIN {$p}filter_group_description fgd ON fgd.filter_group_id=f.filter_group_id AND fgd.language_id=$L") as $f) {
	$filters[(int)$f['id']] = $f;
	if ($f['grp'] == 'Крепость') $str[$f['name']] = (int)$f['id'];
}

$teas = [];
$sql = "SELECT DISTINCT p.product_id id, p.image, p.price, p.sort_order, pd.name, pd.meta_description FROM {$p}product p
	JOIN {$p}product_description pd ON pd.product_id=p.product_id AND pd.language_id=$L
	JOIN {$p}product_to_category pc ON pc.product_id=p.product_id
	JOIN {$p}category_path cp ON cp.category_id=pc.category_id AND cp.path_id=$teaCat
	WHERE p.status=1 AND p.date_available<=NOW() ORDER BY p.sort_order, pd.name";
foreach (rows($sql) as $r) {
	$id = (int)$r['id'];
	$price = (float)$r['price'];
	$sp = one("SELECT price FROM {$p}product_special WHERE product_id=$id AND customer_group_id=1 AND (date_start='0000-00-00' OR date_start<=NOW()) AND (date_end='0000-00-00' OR date_end>NOW()) ORDER BY priority, price LIMIT 1");
	if ($sp) $price = (float)$sp['price'];

	$kind = null;
	foreach (rows("SELECT category_id FROM {$p}product_to_category WHERE product_id=$id") as $c) if (isset($kindOfCat[(int)$c['category_id']])) $kind = $kindOfCat[(int)$c['category_id']];

	$attrs = [];
	foreach (rows("SELECT ad.name, pa.text FROM {$p}product_attribute pa JOIN {$p}attribute_description ad ON ad.attribute_id=pa.attribute_id AND ad.language_id=$L WHERE pa.product_id=$id AND pa.language_id=$L") as $a) $attrs[$a['name']] = $a['text'];

	$s = 0; $taste = [];
	if (!empty($attrs['Крепость']) && preg_match('/\d/', $attrs['Крепость'], $m)) $s = (int)$m[0];
	foreach (rows("SELECT filter_id FROM {$p}product_filter WHERE product_id=$id") as $f) {
		$f = isset($filters[(int)$f['filter_id']]) ? $filters[(int)$f['filter_id']] : null;
		if (!$f) continue;
		if ($f['grp'] == 'Вкус' && isset($tasteKey[$f['name']])) $taste[] = $tasteKey[$f['name']];
		if ($f['grp'] == 'Крепость' && !$s && isset($strByName[$f['name']])) $s = $strByName[$f['name']];
	}

	// Короткая заметка: первое предложение мета-описания
	$note = trim((string)$r['meta_description']);
	if (($pos = mb_strpos($note, '. ')) !== false) $note = mb_substr($note, 0, $pos);

	// Фасовка: цена каждой фасовки целиком
	$po = null; $opts = [];
	$o = one("SELECT po.product_option_id id FROM {$p}product_option po JOIN {$p}option_description od ON od.option_id=po.option_id AND od.language_id=$L WHERE po.product_id=$id AND od.name='Фасовка' LIMIT 1");
	if ($o) {
		$po = (int)$o['id'];
		foreach (rows("SELECT pov.product_option_value_id v, pov.price, pov.price_prefix pp, ovd.name FROM {$p}product_option_value pov JOIN {$p}option_value ov ON ov.option_value_id=pov.option_value_id JOIN {$p}option_value_description ovd ON ovd.option_value_id=pov.option_value_id AND ovd.language_id=$L WHERE pov.product_option_id=$po ORDER BY ov.sort_order") as $v) {
			$opts[] = ['v' => (int)$v['v'], 'w' => mb_strtolower($v['name']), 'p' => round($price + ($v['pp'] == '-' ? -1 : 1) * (float)$v['price'], 2)];
		}
		if (!$opts) $po = null;
	}

	$k = kw('product_id=' . $id);
	$teas[] = ['id' => $id, 'name' => html_entity_decode($r['name'], ENT_QUOTES, 'UTF-8'), 'kind' => $kind, 'type' => isset($attrs['Вид']) ? $attrs['Вид'] : $kind,
		'str' => $s, 'taste' => $taste, 'note' => html_entity_decode($note, ENT_QUOTES, 'UTF-8'), 'price' => $price > 0 ? $price : null, 'po' => $po, 'opts' => $opts,
		'img' => $r['image'] ? 'image/' . $r['image'] : '', 'href' => $base . ($k ?: 'index.php?route=product/product&product_id=' . $id)];
}

echo json_encode(['teas' => $teas, 'meta' => ['tea' => $base . (kw('category_id=' . $teaCat) ?: 'chay'), 'kinds' => $kinds, 'str' => $str, 'teaCat' => $teaCat]],
	JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
