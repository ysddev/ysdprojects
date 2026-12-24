#!/usr/bin/env python3
"""Студия называется RedRitmo (владелец 23.12.2026: «мы больше не YSD DEV», «старые убирай, новые ставь»).
Старая подпись «Разработан с душой студией …» и плашка «Нравится этот сайт?» → подпись «Сделано в RedRitmo» (tools/podpis.py),
имя YSD DEV → RedRitmo, ссылки ysddev.com → redritmo.com. Договоры и счета не трогаем.

    python3 tools/rebrand.py <папка сайта>
"""
import os
import re
import sys

import podpis as P
from podpis import podpis, sign, CSS

NAME = r'(?:YSD(?:\s|&nbsp;)+DEV(?:\s+STUDIO)?|RedRitmo)'
A = r'<a\b[^>]*href="https?://(?:www\.)?(?:ysddev|redritmo)\.com/?"[^>]*>'
WORDS = r'(?:(?:Сайт|Бот|Сервис)\s+разработан|Разработано?|Разработка)(?:\s+с\s+душой)?(?:\s+студией)?\s*:?'
OLD = [re.compile(WORDS + r'(?:\s|&nbsp;)*' + A + r'\s*' + NAME + r'\s*</a>', re.I),
       re.compile(A + r'\s*' + WORDS + r'(?:\s|&nbsp;)*' + NAME + r'\s*</a>', re.I)]


def rebrand(text: str) -> str:
    text = podpis(text)
    if 'class="rrS"' not in text:
        n = 0
        for rx in OLD:
            text, k = rx.subn(lambda m: sign(), text)
            n += k
        if n:
            css = CSS.replace('{KEEP}', '.ysd-credit,.rr-credit{text-align:center!important;opacity:1!important;padding:6px 16px!important}')
            i = text.find('</head>')
            text = text[:i] + css + text[i:] if i >= 0 else css + text
    text = re.sub(r'YSD DEV(?: \| | )STUDIO\b', 'RedRitmo', text).replace('YSD DEV', 'RedRitmo')
    return re.sub(r'(?<![\w.@/-])((?:https?://)?)(?:www\.)?ysddev\.com(?!/og/)', r'\1redritmo.com', text)


if __name__ == '__main__':
    done = 0
    for folder, dirs, files in os.walk(sys.argv[1]):
        dirs[:] = [d for d in dirs if d != '.git' and not re.match(r'(dogovor|schet)-', d)]
        for name in files:
            if not name.endswith(('.html', '.js', '.webmanifest')) or len(name) > 200:
                continue
            path = os.path.join(folder, name)
            try:
                old = open(path, encoding='utf-8', newline='').read()
            except (UnicodeDecodeError, OSError):
                continue
            P.CUR = os.path.relpath(path, sys.argv[1])
            new = rebrand(old)
            if new != old:
                open(path, 'w', encoding='utf-8', newline='').write(new)
                done += 1
    print('RedRitmo: обновлено файлов', done)
