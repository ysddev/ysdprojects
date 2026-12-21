<?php
// ЧАЙКИНО: образцы посуды по просьбе владельца — чайник с опцией «Объём» и чайное полотенце без опций.
// Товары создаются выключенными: владелец ставит цену, фото и включает. Повторный запуск ничего не дублирует.
// Запуск: php ck_teaware.php /path/to/public_html
$root = rtrim($argv[1], '/');
require $root . '/config.php';
$d = new mysqli(DB_HOSTNAME, DB_USERNAME, DB_PASSWORD, DB_DATABASE, (int)DB_PORT);
$d->set_charset('utf8mb4');
$p = DB_PREFIX;
function q($s) { global $d; $r = $d->query($s); if (!$r) { fwrite(STDERR, $d->error . "\n$s\n"); exit(1); } return $r; }
function e($s) { global $d; return $d->real_escape_string($s); }
function ins($t, $a) { global $p, $d; $f = []; foreach ($a as $k => $v) $f[] = "`$k`='" . e((string)$v) . "'"; q("INSERT INTO {$p}$t SET " . implode(',', $f)); return $d->insert_id; }
$L = (int)q("SELECT language_id FROM {$p}language WHERE code='ru-ru' LIMIT 1")->fetch_row()[0] ?: 1;

$cat = q("SELECT CAST(SUBSTRING(`query`, 13) AS UNSIGNED) FROM {$p}seo_url WHERE keyword='posuda' AND `query` LIKE 'category_id=%' LIMIT 1")->fetch_row()[0];
if (!$cat) { echo "NO_POSUDA_CATEGORY\n"; exit(1); }

// Настройки склада и доставки — как у первого чая
$tpl = q("SELECT * FROM {$p}product WHERE status=1 ORDER BY product_id LIMIT 1")->fetch_assoc();

// Опция «Объём» (радио, как «Фасовка»)
$opt = q("SELECT o.option_id FROM {$p}option o JOIN {$p}option_description od ON od.option_id=o.option_id AND od.language_id=$L WHERE od.name='Объём' LIMIT 1")->fetch_row();
if ($opt) { $opt = (int)$opt[0]; } else {
	$opt = ins('option', ['type' => 'radio', 'sort_order' => 2]);
	ins('option_description', ['option_id' => $opt, 'language_id' => $L, 'name' => 'Объём']);
}
$vals = [];
foreach (['150 мл' => 1, '250 мл' => 2] as $name => $so) {
	$v = q("SELECT ov.option_value_id FROM {$p}option_value ov JOIN {$p}option_value_description ovd ON ovd.option_value_id=ov.option_value_id AND ovd.language_id=$L WHERE ov.option_id=$opt AND ovd.name='" . e($name) . "' LIMIT 1")->fetch_row();
	if ($v) { $vals[$name] = (int)$v[0]; continue; }
	$id = ins('option_value', ['option_id' => $opt, 'image' => '', 'sort_order' => $so]);
	ins('option_value_description', ['option_value_id' => $id, 'language_id' => $L, 'option_id' => $opt, 'name' => $name]);
	$vals[$name] = $id;
}

$items = [
	['model' => 'CK-CHAYNIK-1', 'kw' => 'chaynik-obrazec', 'price' => 2500, 'name' => 'Чайник для заваривания (образец)',
	 'desc' => '<p>Образец товара: замените название, описание, цену и загрузите фото. Опция «Объём» показывает, как сделать выбор размера: у 250 мл цена на 500 ₽ выше.</p>',
	 'opts' => ['150 мл' => 0, '250 мл' => 500]],
	['model' => 'CK-POLOTENCE-1', 'kw' => 'chaynoe-polotence', 'price' => 900, 'name' => 'Чайное полотенце',
	 'desc' => '<p>Хлопковое полотенце для чайной церемонии: вытирать посуду и чабань, промакивать капли. Замените описание и цену под ваш товар.</p>',
	 'opts' => []],
];
foreach ($items as $it) {
	if (q("SELECT 1 FROM {$p}product WHERE model='" . e($it['model']) . "'")->num_rows) { echo "EXISTS {$it['model']}\n"; continue; }
	$pid = ins('product', [
		'model' => $it['model'], 'sku' => '', 'upc' => '', 'ean' => '', 'jan' => '', 'isbn' => '', 'mpn' => '', 'location' => '',
		'quantity' => $tpl['quantity'], 'stock_status_id' => $tpl['stock_status_id'], 'image' => '', 'manufacturer_id' => 0,
		'shipping' => 1, 'price' => $it['price'], 'points' => 0, 'tax_class_id' => $tpl['tax_class_id'], 'date_available' => date('Y-m-d'),
		'weight' => 0, 'weight_class_id' => $tpl['weight_class_id'], 'length' => 0, 'width' => 0, 'height' => 0, 'length_class_id' => $tpl['length_class_id'],
		'subtract' => $tpl['subtract'], 'minimum' => 1, 'sort_order' => 0, 'status' => 0, 'viewed' => 0, 'date_added' => date('Y-m-d H:i:s'), 'date_modified' => date('Y-m-d H:i:s')]);
	$desc = ['product_id' => $pid, 'language_id' => $L, 'name' => $it['name'], 'description' => htmlspecialchars($it['desc'], ENT_QUOTES, 'UTF-8'),
		'tag' => '', 'meta_title' => $it['name'] . ' — ЧАЙКИНО', 'meta_description' => strip_tags($it['desc']), 'meta_keyword' => ''];
	// в ocStore есть ещё meta_h1
	if (q("SHOW COLUMNS FROM {$p}product_description LIKE 'meta_h1'")->num_rows) $desc['meta_h1'] = $it['name'];
	ins('product_description', $desc);
	ins('product_to_category', ['product_id' => $pid, 'category_id' => $cat]);
	if (q("SHOW COLUMNS FROM {$p}product_to_category LIKE 'main_category'")->num_rows) q("UPDATE {$p}product_to_category SET main_category=1 WHERE product_id=$pid");
	ins('product_to_store', ['product_id' => $pid, 'store_id' => 0]);
	ins('seo_url', ['store_id' => 0, 'language_id' => $L, 'query' => 'product_id=' . $pid, 'keyword' => $it['kw']]);
	if ($it['opts']) {
		$po = ins('product_option', ['product_id' => $pid, 'option_id' => $opt, 'value' => '', 'required' => 1]);
		foreach ($it['opts'] as $name => $delta) {
			ins('product_option_value', ['product_option_id' => $po, 'product_id' => $pid, 'option_id' => $opt, 'option_value_id' => $vals[$name],
				'quantity' => $tpl['quantity'], 'subtract' => 0, 'price' => $delta, 'price_prefix' => '+', 'points' => 0, 'points_prefix' => '+', 'weight' => 0, 'weight_prefix' => '+']);
		}
	}
	echo "ADDED {$it['model']} id=$pid\n";
}
echo "TEAWARE_OK cat=$cat\n";
