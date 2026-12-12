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
echo "POST_INSTALL_OK\n";
