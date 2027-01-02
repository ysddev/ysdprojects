<?php
// Разово: короткие адреса товарам, у которых их нет, и ссылка на карту сайта в robots.txt
$root = rtrim($argv[1], '/');
require $root . '/config.php';
$d = new mysqli(DB_HOSTNAME, DB_USERNAME, DB_PASSWORD, DB_DATABASE, (int)DB_PORT);
$d->set_charset('utf8mb4');
$p = DB_PREFIX;
$lang = (int)$d->query("SELECT language_id FROM {$p}language WHERE code='ru-ru' LIMIT 1")->fetch_row()[0];
foreach ($d->query("SELECT query, keyword, language_id FROM {$p}seo_url WHERE query='common/home' OR keyword=''") as $r) echo 'HOME ' . implode(' | ', $r) . "\n";
$map = ['а'=>'a','б'=>'b','в'=>'v','г'=>'g','д'=>'d','е'=>'e','ё'=>'e','ж'=>'zh','з'=>'z','и'=>'i','й'=>'y','к'=>'k','л'=>'l','м'=>'m','н'=>'n','о'=>'o','п'=>'p','р'=>'r','с'=>'s','т'=>'t','у'=>'u','ф'=>'f','х'=>'h','ц'=>'c','ч'=>'ch','ш'=>'sh','щ'=>'sch','ъ'=>'','ы'=>'y','ь'=>'','э'=>'e','ю'=>'yu','я'=>'ya'];
$r = $d->query("SELECT p.product_id, pd.name FROM {$p}product p JOIN {$p}product_description pd ON (pd.product_id=p.product_id AND pd.language_id=$lang) WHERE p.status=1 AND NOT EXISTS (SELECT 1 FROM {$p}seo_url s WHERE s.query=CONCAT('product_id=', p.product_id) AND s.keyword<>'')");
while ($g = $r->fetch_assoc()) {
	$k = trim(preg_replace('/[^a-z0-9]+/', '-', strtr(mb_strtolower(html_entity_decode($g['name'], ENT_QUOTES, 'UTF-8')), $map)), '-');
	$k = trim(substr($k, 0, 60), '-');
	if ($k === '' || $d->query("SELECT 1 FROM {$p}seo_url WHERE keyword='" . $d->real_escape_string($k) . "'")->num_rows) $k .= '-' . $g['product_id'];
	$d->query("INSERT INTO {$p}seo_url SET store_id=0, language_id=$lang, query='product_id=" . (int)$g['product_id'] . "', keyword='" . $d->real_escape_string($k) . "'");
	echo 'URL ' . $g['name'] . ' -> ' . $k . "\n";
}
$f = $root . '/robots.txt';
$t = is_file($f) ? file_get_contents($f) : "User-agent: *\n";
if (stripos($t, 'Sitemap:') === false) {
	file_put_contents($f, rtrim($t) . "\n\nSitemap: https://chaikino-tea.ru/sitemap.xml\n");
	echo "ROBOTS\n";
}
echo "SEO_OK\n";
