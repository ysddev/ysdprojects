<?php
// СДЭК. Запуск: php ck_cdek_install.php /path/to/public_html perms|show|text
$root = rtrim($argv[1], '/');
$mode = isset($argv[2]) ? $argv[2] : 'show';
require $root . '/config.php';
$d = new mysqli(DB_HOSTNAME, DB_USERNAME, DB_PASSWORD, DB_DATABASE, (int)DB_PORT);
$d->set_charset('utf8mb4');
$p = DB_PREFIX;
if ($mode == 'perms') {
	$r = $d->query("SELECT user_group_id, name, permission FROM {$p}user_group");
	while ($g = $r->fetch_assoc()) {
		$perm = json_decode($g['permission'], true);
		if (!is_array($perm) || !in_array('marketplace/extension', isset($perm['access']) ? $perm['access'] : [])) continue;
		foreach (['access', 'modify'] as $t) {
			$perm[$t] = isset($perm[$t]) ? $perm[$t] : [];
			if (!in_array('extension/shipping/ck_delivery', $perm[$t])) $perm[$t][] = 'extension/shipping/ck_delivery';
		}
		$d->query("UPDATE {$p}user_group SET permission='" . $d->real_escape_string(json_encode($perm)) . "' WHERE user_group_id=" . (int)$g['user_group_id']);
		echo 'PERM ' . $g['name'] . "\n";
	}
}
$old = 'Стоимость доставки считается по тарифу службы и оплачивается при получении заказа.';
$new = 'Доставку СДЭК считаем при оформлении заказа: вы сразу видите точную цену и срок, выбираете пункт выдачи на карте или курьера до двери и оплачиваете доставку вместе с заказом. Доставка Почтой России считается по тарифу службы и оплачивается при получении.';
$r = $d->query("SELECT information_id, language_id, title, description FROM {$p}information_description");
while ($g = $r->fetch_assoc()) {
	$t = $g['description'];
	if ($mode == 'text' && strpos($t, $old) !== false) {
		file_put_contents(getenv('HOME') . '/backup-redritmo/info-' . $g['information_id'] . '-' . date('YmdHis') . '.html', $t);
		$t = str_replace($old, $new, $t);
		$d->query("UPDATE {$p}information_description SET description='" . $d->real_escape_string($t) . "' WHERE information_id=" . (int)$g['information_id'] . " AND language_id=" . (int)$g['language_id']);
		echo 'TEXT ' . $g['title'] . "\n";
	}
	$plain = trim(preg_replace('/\s+/u', ' ', strip_tags(html_entity_decode($t, ENT_QUOTES, 'UTF-8'))));
	if (preg_match_all('/[^.]*(тариф|СДЭК|стоимость доставки)[^.]*\./ui', $plain, $m)) {
		echo '# ' . $g['information_id'] . ' ' . $g['title'] . ': ' . implode(' | ', $m[0]) . "\n";
	}
}
echo "CDEK_OK\n";
