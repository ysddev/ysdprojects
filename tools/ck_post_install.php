<?php
// Разовые настройки после сдачи (без пересоздания товаров): отчёт «Покупатели: выгрузка в Excel».
// Запуск: php ck_post_install.php /path/to/public_html
$root = rtrim($argv[1], '/');
require $root . '/config.php';
$d = new mysqli(DB_HOSTNAME, DB_USERNAME, DB_PASSWORD, DB_DATABASE, (int)DB_PORT);
$d->set_charset('utf8mb4');
$p = DB_PREFIX;
$d->query("DELETE FROM {$p}extension WHERE type='report' AND code='ck_customers'");
$d->query("INSERT INTO {$p}extension SET type='report', code='ck_customers'");
foreach (['report_ck_customers_status' => 1, 'report_ck_customers_sort_order' => 0] as $k => $v) {
	$d->query("DELETE FROM {$p}setting WHERE store_id=0 AND `key`='$k'");
	$d->query("INSERT INTO {$p}setting SET store_id=0, `code`='report_ck_customers', `key`='$k', `value`='$v', serialized=0");
}
$r = $d->query("SELECT user_group_id, permission FROM {$p}user_group");
while ($g = $r->fetch_assoc()) {
	$perm = json_decode($g['permission'], true) ?: [];
	if (!in_array('report/report', isset($perm['access']) ? $perm['access'] : [])) continue; // только группы с доступом к отчётам
	foreach (['access', 'modify'] as $t) {
		$perm[$t] = isset($perm[$t]) ? $perm[$t] : [];
		if (!in_array('extension/report/ck_customers', $perm[$t])) $perm[$t][] = 'extension/report/ck_customers';
	}
	$d->query("UPDATE {$p}user_group SET permission='" . $d->real_escape_string(json_encode($perm)) . "' WHERE user_group_id=" . (int)$g['user_group_id']);
}
// уведомления о новых заказах — на почту владельца
foreach (['config_mail_alert' => ['["order"]', 1], 'config_mail_alert_email' => ['pavel.zaycev.1992@mail.ru', 0]] as $k => $v) {
	$d->query("DELETE FROM {$p}setting WHERE store_id=0 AND `key`='$k'");
	$d->query("INSERT INTO {$p}setting SET store_id=0, `code`='config', `key`='$k', `value`='" . $d->real_escape_string($v[0]) . "', serialized=" . $v[1]);
}
// ЮKassa: модуль оплаты. Ключ вносит человек в админке; настройки не перезаписываем.
$d->query("CREATE TABLE IF NOT EXISTS `{$p}ck_yookassa` (`payment_id` VARCHAR(64) NOT NULL, `order_id` INT(11) NOT NULL, `status` VARCHAR(32) NOT NULL DEFAULT '', `amount` DECIMAL(15,2) NOT NULL DEFAULT '0.00', `date_added` DATETIME NOT NULL, PRIMARY KEY (`payment_id`), KEY `order_id` (`order_id`)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
$d->query("DELETE FROM {$p}extension WHERE type='payment' AND code='ck_yookassa'");
$d->query("INSERT INTO {$p}extension SET type='payment', code='ck_yookassa'");
foreach (['status' => 1, 'shop_id' => '1563023', 'secret_key' => '', 'receipt' => 0, 'tax_system' => '', 'vat_code' => 1,
	'pending_status_id' => 1, 'paid_status_id' => 2, 'canceled_status_id' => 0, 'geo_zone_id' => 0, 'sort_order' => 1] as $k => $v) {
	$key = 'payment_ck_yookassa_' . $k;
	if (!$d->query("SELECT 1 FROM {$p}setting WHERE store_id=0 AND `key`='$key'")->num_rows) {
		$d->query("INSERT INTO {$p}setting SET store_id=0, `code`='payment_ck_yookassa', `key`='$key', `value`='" . $d->real_escape_string((string)$v) . "', serialized=0");
	}
}
// Robokassa больше не нужна
$d->query("UPDATE {$p}setting SET `value`='0' WHERE store_id=0 AND `key`='payment_ck_robokassa_status'");
$r = $d->query("SELECT user_group_id, permission FROM {$p}user_group");
while ($g = $r->fetch_assoc()) {
	$perm = json_decode($g['permission'], true) ?: [];
	if (!in_array('extension/payment/ck_robokassa', isset($perm['modify']) ? $perm['modify'] : [])) continue; // группы, которым уже можно настраивать оплату
	foreach (['access', 'modify'] as $t) {
		$perm[$t] = isset($perm[$t]) ? $perm[$t] : [];
		if (!in_array('extension/payment/ck_yookassa', $perm[$t])) $perm[$t][] = 'extension/payment/ck_yookassa';
	}
	$d->query("UPDATE {$p}user_group SET permission='" . $d->real_escape_string(json_encode($perm)) . "' WHERE user_group_id=" . (int)$g['user_group_id']);
}
// Баннер «Главная — первый экран»: владелец меняет фото первого экрана в Дизайн → Баннеры
$hero = 'catalog/chaikino/hero-1.webp';
if (!is_file($root . '/image/' . $hero) && is_file($root . '/catalog/view/theme/chaikino/image/clay-1500.webp')) {
	copy($root . '/catalog/view/theme/chaikino/image/clay-1500.webp', $root . '/image/' . $hero);
}
if (!$d->query("SELECT 1 FROM {$p}banner WHERE name='Главная — первый экран'")->num_rows) {
	$d->query("INSERT INTO {$p}banner SET name='Главная — первый экран', status=1");
	$bid = $d->insert_id;
	$lang = (int)$d->query("SELECT language_id FROM {$p}language WHERE code='ru-ru' LIMIT 1")->fetch_row()[0] ?: 1;
	$d->query("INSERT INTO {$p}banner_image SET banner_id=$bid, language_id=$lang, title='Глиняный чайник и пиала на деревянной чабани', link='', image='$hero', sort_order=0");
}
// СДЭК: права на страницу настроек доставки
$r = $d->query("SELECT user_group_id, permission FROM {$p}user_group");
while ($g = $r->fetch_assoc()) {
	$perm = json_decode($g['permission'], true) ?: [];
	if (!in_array('marketplace/extension', isset($perm['access']) ? $perm['access'] : [])) continue;
	foreach (['access', 'modify'] as $t) {
		$perm[$t] = isset($perm[$t]) ? $perm[$t] : [];
		if (!in_array('extension/shipping/ck_delivery', $perm[$t])) $perm[$t][] = 'extension/shipping/ck_delivery';
	}
	$d->query("UPDATE {$p}user_group SET permission='" . $d->real_escape_string(json_encode($perm)) . "' WHERE user_group_id=" . (int)$g['user_group_id']);
}
echo "POST_INSTALL_OK\n";
