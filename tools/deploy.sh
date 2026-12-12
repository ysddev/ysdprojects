#!/bin/bash
# Выкладка темы и ассортимента ЧАЙКИНО на хостинг Beget. Запуск: bash deploy.sh
set -e
D=~/chaikino-tea.ru/public_html
PHP=/usr/local/php-cgi/8.3/bin/php
SRC=https://ysdprojects.space/clients/chaynaya-zaycev/img
W=$(mktemp -d)
cd $W
wget -q https://codeload.github.com/ysddev/ysdprojects/zip/refs/heads/oc-chaikino -O b.zip
unzip -q b.zip
B=$(ls -d */ | head -1); B=${B%/}
cp -a $B/catalog/. $D/catalog/
cp -a $B/image/. $D/image/
[ -d $B/admin ] && cp -a $B/admin/. $D/admin/
I=$D/catalog/view/theme/chaikino/image
mkdir -p $I
for f in clay-600 clay-1100 clay-1500 clay2-500 jars-500; do [ -s $I/$f.webp ] || wget -q $SRC/$f.webp -O $I/$f.webp; done
cp -a $B/tools/favicon.ico $D/favicon.ico
rm -f $D/image/catalog/chaikino/ya-bao-temp.jpg
# Импорт пересоздаёт товары и страницы. После сдачи магазина он закрыт файлом ~/.ck_import_lock,
# чтобы не стереть правки, которые владелец сделал в панели.
if [ "$1" = "import" ]; then
  if [ -f ~/.ck_import_lock ]; then echo IMPORT_LOCKED; else $PHP $B/tools/oc_import.php $D $B/tools/teas.json; fi
fi
[ "$1" = "post" ] && $PHP $B/tools/ck_post_install.php $D
rm -rf $D/system/storage/cache/* ~/chaikino-tea.ru/storage/cache/* $D/image/cache/catalog/chaikino 2>/dev/null || true
cd ~ && rm -rf $W
echo DEPLOY_OK
