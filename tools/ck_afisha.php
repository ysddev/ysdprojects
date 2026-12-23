<?php
// ЧАЙКИНО: страница «Афиша» (кинопросмотры и настольные игры). Владелец обновляет её сам: Каталог → Статьи → «Афиша».
// Повторный запуск ничего не меняет. Запуск: php ck_afisha.php /path/to/public_html
$root = rtrim($argv[1], '/');
require $root . '/config.php';
$d = new mysqli(DB_HOSTNAME, DB_USERNAME, DB_PASSWORD, DB_DATABASE, (int)DB_PORT);
$d->set_charset('utf8mb4');
$p = DB_PREFIX;
if ($d->query("SELECT 1 FROM {$p}seo_url WHERE keyword='afisha'")->num_rows) { echo "AFISHA_EXISTS\n"; exit; }
$L = (int)$d->query("SELECT language_id FROM {$p}language WHERE code='ru-ru' LIMIT 1")->fetch_row()[0] ?: 1;
$html = '<p>В ЧАЙКИНО можно не только купить чай, но и провести вечер: мы устраиваем кинопросмотры и вечера настольных игр. Чай заваривается по ходу, приходите с друзьями или одни.</p>
<h2>Кинопросмотры</h2>
<p>Смотрим кино на большом экране под хороший чай, а после фильма обсуждаем. Расписание ближайших показов появится здесь.</p>
<h2>Настольные игры</h2>
<p>Собираемся за большим столом: правила объясним, игры есть на месте, свои тоже можно приносить. Даты ближайших встреч появятся здесь.</p>
<h2>Как попасть</h2>
<p>Места ограничены, поэтому лучше записаться заранее. Напишите нам через <a href="index.php?route=information/contact">форму обратной связи</a>, и мы подтвердим запись.</p>
<p>Адрес: Москва, ул. Люблинская, 171 (м. Марьино).</p>';
$d->query("INSERT INTO {$p}information SET bottom=1, sort_order=2, status=1");
$id = $d->insert_id;
$f = ['information_id' => $id, 'language_id' => $L, 'title' => 'Афиша', 'description' => htmlspecialchars($html, ENT_QUOTES, 'UTF-8'),
	'meta_title' => 'Афиша: кинопросмотры и настольные игры — ЧАЙКИНО', 'meta_description' => 'Кинопросмотры и вечера настольных игр в чайной ЧАЙКИНО у м. Марьино.', 'meta_keyword' => ''];
if ($d->query("SHOW COLUMNS FROM {$p}information_description LIKE 'meta_h1'")->num_rows) $f['meta_h1'] = 'Афиша';
$s = []; foreach ($f as $k => $v) $s[] = "`$k`='" . $d->real_escape_string((string)$v) . "'";
$d->query("INSERT INTO {$p}information_description SET " . implode(',', $s));
$d->query("INSERT INTO {$p}information_to_store SET information_id=$id, store_id=0");
$d->query("INSERT INTO {$p}seo_url SET store_id=0, language_id=$L, `query`='information_id=$id', keyword='afisha'");
echo "AFISHA_OK id=$id\n";
