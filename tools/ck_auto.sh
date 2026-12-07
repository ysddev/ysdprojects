#!/bin/bash
# Автовыкладка ЧАЙКИНО: раз в несколько минут из cron.
# Если в ветке oc-chaikino новый коммит — запускает ~/ck_deploy.sh.
# Коммит с [import] в сообщении дополнительно перезаливает каталог в БД.
cd ~ || exit 1
exec 9>~/.ck_auto.lock; flock -n 9 || exit 0
SHA=$(git ls-remote https://github.com/ysddev/ysdprojects refs/heads/oc-chaikino 2>/dev/null | cut -f1)
[ -z "$SHA" ] && exit 0
[ "$SHA" = "$(cat ~/.ck_sha 2>/dev/null)" ] && exit 0
ARG=""
curl -s "https://api.github.com/repos/ysddev/ysdprojects/commits/$SHA" | grep -q '\[import\]' && ARG=import
echo "== $(date '+%F %T') $SHA $ARG" >> ~/ck_auto.log
if bash ~/ck_deploy.sh $ARG >> ~/ck_auto.log 2>&1; then echo "$SHA" > ~/.ck_sha; fi
tail -n 400 ~/ck_auto.log > ~/ck_auto.log.tmp && mv ~/ck_auto.log.tmp ~/ck_auto.log
