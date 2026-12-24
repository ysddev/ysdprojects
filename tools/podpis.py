#!/usr/bin/env python3
"""Подпись студии на сайтах клиентов и в демо: красный знак R и «Сделано в RedRitmo» шрифтом и цветом самого сайта.
На чужом сайте подпись только называет автора, без призыва купить: призыв — это уже реклама, а её пришлось бы маркировать.
Ссылка (utm клиента) сохраняется. Стрелок-символов нет: iPhone рисует ↗ синей картинкой.

    python3 tools/podpis.py <папка>      # меняет старые плашки во всех .html и .js
"""
import os
import re
import sys

MARK = ('<svg viewBox="0 0 100 100" aria-hidden="true"><path fill-rule="evenodd" transform="matrix(.65 0 -.0569 .65 22.94 17.5)" '
        'd="M4 7H60C80.5 7 92 18.5 92 34.3C92 49.2 83 58.9 69.5 61.8L99 93H62L33 62.5V93H4V56L57 38H4Z"/></svg>')
X = 'a.rrS.rrS.rrS'
CSS = ('<style id="rr-css">/* Подпись студии RedRitmo: знак красный, шрифт и цвет букв от самого сайта */'
       f'{X}{{all:unset;box-sizing:border-box;position:relative;display:inline-flex;align-items:center;gap:11px;max-width:100%;margin:8px 0;color:inherit;font:inherit;letter-spacing:normal;text-transform:none;text-align:left;white-space:nowrap;cursor:pointer;vertical-align:middle;justify-self:start;-webkit-tap-highlight-color:transparent}}'
       f'{X} .k{{all:unset;flex:none;display:block;width:40px;height:40px;border-radius:50%;background:#d31f37;position:relative;transition:transform .4s cubic-bezier(.2,.9,.3,1.25)}}'
       f'{X} .k::before{{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 2px #d31f37;opacity:0}}'
       f'{X} .k svg{{all:unset;position:absolute;inset:0;display:block;width:40px;height:40px;fill:#fff}}'
       f'{X} .t{{all:unset;display:grid;gap:2px;min-width:0;line-height:1.2}}'
       f'{X} .t i{{all:unset;display:block;font-size:14px;font-weight:400;opacity:.86}}'
       f'{X} .t b{{all:unset;display:block;font-size:17px;font-weight:700}}'
       f'{X}:focus-visible{{outline:2px solid currentColor;outline-offset:6px;border-radius:12px}}'
       f'@media(hover:hover){{{X}:hover .k{{transform:scale(1.06)}}{X}:hover .k::before{{animation:rrBeat 1.15s ease-out infinite}}}}'
       '@keyframes rrBeat{0%{opacity:.75;transform:scale(1)}80%,100%{opacity:0;transform:scale(1.5)}}'
       f'@media(prefers-reduced-motion:reduce){{{X} :is(.k,.k::before){{transition:none;animation:none!important}}}}'
       f'@media print{{{X}{{display:none}}}}' '{KEEP}</style>')
OLD = re.compile(r'<a class="rr"([^>]*)>(.*?)</a>', re.S)
STYLE = re.compile(r'<style id="rr-css">.*?</style>', re.S)


def sign(attrs='', inner=''):
    href = re.search(r'href="([^"]+)"', attrs)
    href = href.group(1) if href else 'https://redritmo.com/?utm_source=client_site&amp;utm_medium=badge&amp;utm_campaign=demo'
    lead = 'Made by' if 'Like this website' in inner else 'Gestaltet von' if 'Gefällt' in inner else 'Сделано в'
    ink = re.search(r'(?<![-\w])color:([^;"]+)', attrs)  # собственный цвет букв, если он был задан
    return (f'<a class="rrS" href="{href}"' + (f' style="color:{ink.group(1)}"' if ink else '') + ' target="_blank" rel="noopener">'
            f'<span class="k">{MARK}</span><span class="t"><i>{lead}</i><b>RedRitmo</b></span></a>')


def podpis(text):
    if 'class="rr"' not in text:
        return text
    keep = ''.join(re.findall(r'@media\(max-width:640px\)\{footer [^{}]*\{[^{}]*\}\}', ''.join(STYLE.findall(text))))  # правила подвала самого сайта
    text = OLD.sub(lambda m: sign(m.group(1), m.group(2)), text)
    css = CSS.replace('{KEEP}', keep)
    if STYLE.search(text):
        first = [True]

        def one(_):
            if first[0]:
                first[0] = False
                return css
            return ''
        return STYLE.sub(one, text)
    i = text.find('</head>')
    return text[:i] + css + text[i:] if i >= 0 else css + text


if __name__ == '__main__':
    n = 0
    for folder, dirs, files in os.walk(sys.argv[1]):
        dirs[:] = [d for d in dirs if d != '.git' and not re.match(r'(dogovor|schet)-', d)]
        for name in files:
            if not name.endswith(('.html', '.js')) or len(name) > 200:
                continue
            path = os.path.join(folder, name)
            try:
                old = open(path, encoding='utf-8', newline='').read()
            except (UnicodeDecodeError, OSError):
                continue
            new = podpis(old)
            if new != old:
                open(path, 'w', encoding='utf-8', newline='').write(new)
                n += 1
    print('подпись RedRitmo: обновлено файлов', n)
