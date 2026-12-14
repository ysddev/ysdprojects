import json, os, sys, asyncio
from playwright.async_api import async_playwright
HERE=os.path.dirname(os.path.abspath(__file__))
Z=json.load(open(os.path.join(HERE,'zero.json')))
FONTS='''@font-face{font-family:Lora;src:url(/pawsitivecare/fonts/lora.woff)}@font-face{font-family:Montserrat;src:url(/pawsitivecare/fonts/montserrat.woff)}@font-face{font-family:"Marck Script";src:url(/pawsitivecare/fonts/marck-latin.woff2)}@font-face{font-family:"Marck Script";src:url(/pawsitivecare/fonts/marck-cyrillic.woff2);unicode-range:U+0400-04FF}'''
def page(pk,part,w):
    d=Z[pk][part]; h=Z[pk]['h'+part][str(w)]; sfx='' if w==1200 else f'-res-{w}'
    out=[f'<!doctype html><meta charset=utf-8><style>{FONTS}body{{margin:0;background:#f8f2e9}}.ab{{position:relative;width:{w}px;height:{h}px;overflow:hidden}}.e{{position:absolute;box-sizing:border-box}}a{{color:inherit}}</style><div class=ab>']
    for e in d['data']:
        p=e['props']; g=lambda k:p.get(k+sfx,p.get(k))
        if g('hidden')=='y': continue
        unit='%' if p.get('widthunits')=='%' else 'px'
        st=f"left:{g('left')}{'px' if unit=='px' else '%'};top:{g('top')}px;width:{g('width')}{unit};z-index:{p['zindex']};"
        t=p['elem_type']
        if t in('shape','image','button'): st+=f"height:{g('height')}px;border-radius:{p.get('borderradius','0')};"
        if t=='shape':
            st+=f"background:{p.get('bgcolor') or 'transparent'};"+(f"border:{p['borderwidth']}px solid {p['bordercolor']};" if p.get('borderwidth') else '')
            out.append(f'<div class=e style="{st}"></div>')
        elif t=='image':
            out.append(f'<div class=e style="{st}background:#cfd8d6"></div>')
        elif t=='button':
            st+=f"background:{p.get('bgcolor') or 'transparent'};color:{p['color']};font:{p['fontweight']} {g('fontsize')}px {p['fontfamily']};display:flex;align-items:center;justify-content:center;"+(f"border:{p['borderwidth']}px solid {p['bordercolor']};" if p.get('borderwidth') else '')
            out.append(f'<div class=e style="{st}">{p["caption"]}</div>')
        else:
            st+=f"color:{p['color']};font-family:'{p['fontfamily']}';font-weight:{p['fontweight']};font-size:{g('fontsize')}px;line-height:{g('lineheight')};text-align:{g('align') or 'left'};letter-spacing:{g('letterspacing') or 0}px;text-transform:{'uppercase' if p.get('lettercase')=='uppercase' else 'none'}"
            out.append(f'<div class=e style="{st}">{p["text"]}</div>')
    out.append('</div>')
    return ''.join(out)
async def main(pk,ws):
    os.makedirs('/tmp/zprev',exist_ok=True)
    async with async_playwright() as pw:
        b=await pw.chromium.launch()
        for w in ws:
            for part in 'AB':
                fn=f"/home/claude/ysdprojects/clients/_zprev_{part}.html"; open(fn,'w').write(page(pk,part,w))
                pg=await b.new_page(viewport={'width':w,'height':900})
                await pg.goto(f'http://localhost:8790/_zprev_{part}.html'); await pg.wait_for_timeout(400)
                await pg.screenshot(path=f'/tmp/zprev/{pk.replace("/","_")}{w}{part}.png',full_page=True)
        await b.close()
asyncio.run(main(sys.argv[1],[int(x) for x in sys.argv[2].split(',')]))
