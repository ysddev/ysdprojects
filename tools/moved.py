"""Студия переехала на redritmo.com (23.12.2026): страницы старых работ ведут туда, папки клиентов и демо не трогаем.
Запуск: python3 tools/moved.py <папка сайта>. Старая витрина целиком — в ветке gh-pages-old."""
import os, re, sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else 'site'


def page(url):
    return ('<!DOCTYPE html>\n<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>RedRitmo — проекты студии</title><link rel="canonical" href="%s"><meta http-equiv="refresh" content="0;url=%s"></head>'
            '<body style="font:18px/1.6 Arial,sans-serif;padding:48px 24px"><p>Наши проекты переехали. <a href="%s">Открыть RedRitmo</a></p></body></html>\n'
            % (url, url, url))


n = 0
for folder, _, files in os.walk(ROOT):
    rel = os.path.relpath(folder, ROOT).replace(os.sep, '/')
    if rel.split('/')[0] in ('clients', 'd', '.git'):
        continue
    for name in files:
        if not name.endswith('.html') or name == '404.html' or name.startswith('yandex_'):
            continue
        path = os.path.join(folder, name)
        text = open(path, encoding='utf-8', errors='ignore').read(3000)
        if re.search(r'name="robots"[^>]*noindex', text):
            continue
        home = rel == '.' and name == 'index.html'
        open(path, 'w', encoding='utf-8').write(page('https://redritmo.com/' if home else 'https://redritmo.com/Portfolio.html'))
        n += 1
print('страниц ведёт на redritmo.com:', n)
