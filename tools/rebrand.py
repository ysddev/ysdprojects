#!/usr/bin/env python3
"""Студия называется RedRitmo (владелец 23.12.2026: «мы больше не YSD DEV», «старые убирай, новые ставь»).
Старая подпись «Разработан с душой студией …» → плашка «Нравится этот сайт? Создадим и ваш — RedRitmo»,
имя YSD DEV → RedRitmo, ссылки ysddev.com → redritmo.com. Договоры и счета не трогаем.

    python3 tools/rebrand.py <папка сайта>
"""
import os
import re
import sys

CSS = ('<style id="rr-css">/* Плашка студии RedRitmo: шрифт и цвет — от подвала сайта */'
       'a.rr{--rr:currentColor;all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:12px;max-width:100%;'
       'vertical-align:middle;cursor:pointer;margin:6px 0;padding:9px 14px 9px 18px;border-radius:999px;font:inherit;font-size:14px;'
       'line-height:1.35;text-align:left;color:inherit;position:relative;text-decoration:none!important}'
       'a.rr::before{content:"";position:absolute;inset:0;border-radius:inherit;border:1px solid currentColor;opacity:.3}'
       'a.rr:hover::before{opacity:.8}a.rr b{font-weight:700;color:inherit}a.rr .rr-n{white-space:nowrap}'
       'a.rr svg{flex:none;width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
       '.ysd-credit,.rr-credit{text-align:center!important;opacity:1!important;padding:6px 16px!important}'
       '@media(max-width:520px){a.rr .rr-q{display:block}}@media print{a.rr{display:none}}</style>')
BADGE = ('<a class="rr" href="https://redritmo.com/?utm_source=client_site&amp;utm_medium=badge&amp;utm_campaign=demo" target="_blank" '
         'rel="noopener"><span><b class="rr-q">Нравится этот сайт?</b> Создадим и ваш — <b class="rr-n">RedRitmo</b></span>'
         '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6"/></svg></a>')
NAME = r'(?:YSD(?:\s|&nbsp;)+DEV(?:\s+STUDIO)?|RedRitmo)'
A = r'<a\b[^>]*href="https?://(?:www\.)?(?:ysddev|redritmo)\.com/?"[^>]*>'
WORDS = r'(?:(?:Сайт|Бот|Сервис)\s+разработан|Разработано?|Разработка)(?:\s+с\s+душой)?(?:\s+студией)?\s*:?'
OLD = [re.compile(WORDS + r'(?:\s|&nbsp;)*' + A + r'\s*' + NAME + r'\s*</a>', re.I),
       re.compile(A + r'\s*' + WORDS + r'(?:\s|&nbsp;)*' + NAME + r'\s*</a>', re.I)]


def rebrand(text: str) -> str:
    if 'class="rr"' not in text:
        n = 0
        for rx in OLD:
            text, k = rx.subn(lambda m: BADGE, text)
            n += k
        if n:
            i = text.find('</head>')
            text = text[:i] + CSS + text[i:] if i >= 0 else CSS + text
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
            new = rebrand(old)
            if new != old:
                open(path, 'w', encoding='utf-8', newline='').write(new)
                done += 1
    print('RedRitmo: обновлено файлов', done)
