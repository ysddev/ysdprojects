#!/usr/bin/env python3
"""Плашка студии на сайтах клиентов и в демо: «Сделано в RedRitmo» в тонкой рамке, красный только знак (вариант №4, владелец 24.12.2026).
Она одинаковая везде. На светлом фоне буквы тёмные, на тёмном белые: список тёмных мест лежит в tools/plashka_fon.json.
На чужом сайте плашка только называет автора, без призыва купить: призыв — это реклама, её пришлось бы маркировать.
Ссылка (utm клиента) сохраняется.

    python3 tools/podpis.py <папка>      # меняет старые подписи во всех .html и .js
"""
import json
import os
import re
import sys

from plashka import SVG, TEXT, WIDTH, CSS as LOOK

HERE = os.path.dirname(os.path.abspath(__file__))
FON = json.load(open(os.path.join(HERE, 'plashka_fon.json'), encoding='utf-8'))
CUR = ''  # какой файл сейчас меняем, путь от корня сайта
CSS = '<style id="rr-css">' + LOOK + '{KEEP}</style>'
OLD = re.compile(r'<a class="(?:rrS|rr-link|ck-rr|rr)(?: w)?"([^>]*)>(.*?)</a>', re.S)
STYLE = re.compile(r'<style id="rr-css">.*?</style>', re.S)


def white():
    rel = CUR.replace(os.sep, '/')
    if rel.startswith('./'):
        rel = rel[2:]
    if rel.endswith('.html'):
        return rel in FON['pages'] or (not os.path.dirname(rel).startswith('clients/') and FON.get('all') == 'w')
    return '/'.join(rel.split('/')[:2]) in FON['folders'] or FON.get('all') == 'w'


def sign(attrs='', inner=''):
    href = re.search(r'href="([^"]+)"', attrs)
    href = href.group(1) if href else 'https://redritmo.com/?utm_source=client_site&amp;utm_medium=badge&amp;utm_campaign=demo'
    lang = ('en' if re.search('Like this website|Made by', inner) else 'de' if re.search('Gefällt|Gestaltet', inner)
            else 'tj' if 'Сохтаи' in inner else 'ru')
    size = '' if lang == 'ru' else f' style="width:{WIDTH[lang]}px"'
    return (f'<a class="rrS{" w" if white() else ""}" href="{href}"{size} target="_blank" rel="noopener">'
            f'{SVG[lang]}<span class="h">{TEXT[lang]}</span></a>')


def podpis(text):
    if not OLD.search(text):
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
            CUR = os.path.relpath(path, sys.argv[1])
            new = podpis(old)
            if new != old:
                open(path, 'w', encoding='utf-8', newline='').write(new)
                n += 1
    print('подпись RedRitmo: обновлено файлов', n)
