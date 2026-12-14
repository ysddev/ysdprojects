#!/usr/bin/env python3
"""Снимки страниц Pawsitive Care на ширинах Тильды → JSON для Zero Block. Запуск: python3 snap.py"""
import asyncio, json, os, subprocess, sys, time
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.abspath(os.path.join(HERE, '..', '..', '..', 'clients'))
RES = [1200, 960, 640, 480, 360]
PAGES = ['', 'hunde/', 'katzen/', 'ueber-mich/']
LANGS = ['', 'en/', 'ru/']
EXPORT_CSS = '''
.pc-h{position:static!important;backdrop-filter:none!important}
@media (max-width:1080px){
 .pc-burger{display:none!important}
 .pc-h__in{flex-wrap:wrap;height:auto!important;padding-top:12px;padding-bottom:12px;row-gap:8px;justify-content:space-between}
 .pc-h .pc-nav{display:flex!important;order:3;width:100%;margin:0;justify-content:flex-start;flex-wrap:wrap;gap:2px}
 .pc-h .pc-nav a{padding:6px 10px!important;font-size:14px!important}
 .pc-h .pc-lang{display:flex!important}
 .pc-h__cta{display:none!important}
}
*{transition:none!important;animation:none!important}
'''
async def main():
    js = open(os.path.join(HERE, 'extract.js')).read()
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8790'], cwd=SITE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    out = {}
    try:
        async with async_playwright() as p:
            b = await p.chromium.launch()
            for L in LANGS:
                for P in PAGES:
                    page_key = (L + P) or 'de/'
                    out[page_key] = {}
                    for w in RES:
                        pg = await b.new_page(viewport={'width': w, 'height': 900})
                        await pg.route('**/*tildacdn.com/**', lambda r: r.abort())
                        await pg.goto(f'http://localhost:8790/pawsitivecare/{L}{P}', wait_until='domcontentloaded')
                        await pg.add_style_tag(content=EXPORT_CSS)
                        await pg.evaluate("document.fonts.ready")
                        await pg.wait_for_timeout(300)
                        out[page_key][w] = await pg.evaluate(js, {'grid': w})
                        await pg.close()
                    print(page_key, {w: len(out[page_key][w]['items']) for w in RES})
            await b.close()
    finally:
        srv.terminate()
    json.dump(out, open(os.path.join(HERE, 'snap.json'), 'w'), ensure_ascii=False)
asyncio.run(main())
