#!/usr/bin/env python3
"""snap.json → буфер копирования Zero Block (tn_store_buffer__copy-paste) + высоты артбордов + превью."""
import json, os, time, html as H
HERE = os.path.dirname(os.path.abspath(__file__))
RES = [1200, 960, 640, 480, 360]
snap = json.load(open(os.path.join(HERE, 'snap.json')))
LINKS = {}  # относительные ссылки превью → адреса страниц на Тильде
def tlink(href, lang):
    if not href: return ''
    if href.startswith(('http', 'tel:', 'mailto:')): return href
    if href.startswith('#'): return href
    # ../hunde/ , ./ , ../../en/katzen/ …
    parts = [x for x in href.split('/') if x not in ('', '.', '..')]
    path = '/'.join(parts)
    if not path: return '/' + (lang + '/' if lang else '')
    if path.split('/')[0] in ('en', 'ru'): return '/' + path.rstrip('/')
    return '/' + ((lang + '/') if lang else '') + path.rstrip('/')
def hexc(c, dflt='#000000'):
    return (c or dflt).split('|')[0]
def build(page_key, part):
    lang = page_key.split('/')[0] if page_key.split('/')[0] in ('en', 'ru') else ''
    by = {}
    order = []
    heights = {}
    for w in RES:
        s = snap[page_key][str(w)]
        # 15.12: A делим по секции «Leistungen» (A — до неё, A2 — от неё до формы): у блока A2 своя ссылка #rec…,
        # иначе кнопки «Leistungen und Preise» некуда вести — внутри Zero-блока якорей нет
        lei = s.get('lei') if s.get('lei') and s['lei'] < s['cut'] else None
        top, bottom = {'A': (0, lei or s['cut']), 'A2': (lei or s['cut'], s['cut']), 'B': (s['foot'], s['total'])}[part]
        heights[w] = bottom - top
        for it in s['items']:
            if part in ('A', 'A2') and not (top <= it['y'] < bottom): continue
            if part == 'B' and it['y'] < s['foot']: continue
            k = it['k']
            if k not in by: by[k] = {}; order.append(k)
            by[k][w] = dict(it, y=it['y'] - top)
    # подложки (under) ставим прямо перед ближайшей следующей картинкой
    for k in [k for k in order if any(v.get('under') for v in by[k].values())]:
        i = order.index(k); nxt = next((j for j in range(i + 1, len(order)) if any(v['t'] == 'image' for v in by[order[j]].values())), None)
        if nxt is not None: order.insert(nxt - 1, order.pop(i))
    data = []
    z = 0
    ts = int(time.time() * 1000)
    for k in order:
        vs = by[k]
        base_w = 1200 if 1200 in vs else next(w for w in RES if w in vs)
        b = vs[base_w]
        z += 1
        def pos(p, it, sfx):
            if it.get('full'):
                p['left' + sfx], p['width' + sfx] = '0', '100'
            else:
                p['left' + sfx], p['width' + sfx] = str(it['x']), str(max(it['w'], 4))
            p['top' + sfx], p['height' + sfx] = str(it['y']), str(max(it['h'], 2))
            # логотип 3:1 вписан в рамку (object-fit: contain): Тильда обрезает картинку по рамке — ставим высоту по пропорции
            if it.get('t') == 'image' and 'Logo_Header' in (it.get('src') or '') and it['w'] / max(it['h'], 1) < 3:
                h = round(it['w'] / 3)
                p['top' + sfx], p['height' + sfx] = str(it['y'] + (it['h'] - h) // 2), str(h)
            f = it.get('f')
            if f:
                p['fontsize' + sfx] = str(round(f['size']))
                p['lineheight' + sfx] = str(f['lh'])
                if sfx: p['align' + sfx] = f['align']
                if f['ls']: p['letterspacing' + sfx] = str(f['ls'])
        def elem(t, extra, kid=k):
            p = {'elem_type': t, 'zindex': str(z), 'container': 'grid', 'axisx': 'left', 'axisy': 'top', 'leftunits': 'px', 'topunits': 'px',
                 'widthunits': '%' if b.get('full') else 'px', 'heightunits': 'px', 'hidden': 'n' if 1200 in vs else 'y', 'opacity': '1', 'rotate': '0'}
            if b.get('full'): p['container'] = 'window'
            p.update(extra)
            pos(p, b, '')
            for w in RES[1:]:
                sfx = f'-res-{w}'
                if w in vs:
                    pos(p, vs[w], sfx)
                    if p['hidden'] == 'y' or any(x not in vs for x in RES if x > w): p['hidden' + sfx] = 'n'
                else:
                    p['hidden' + sfx] = 'y'
            eid = str(ts) + str(len(data)).zfill(4)
            p['id'] = eid
            if p.get('name'): p['layer'] = p['name'][:40]
            data.append({'id': eid, 'index': len(data) + 1, 'type': 'element', 'isSelected': False, 'props': p})
            return p
        t = b['t']
        if t == 'text':
            f = b['f']
            txt = b['text']
            for a_old in set(__import__('re').findall(r'href="([^"]*)"', txt)):
                txt = txt.replace(f'href="{a_old}"', f'href="{tlink(a_old, lang)}"')
            elem('text', {'text': txt, 'fontfamily': f['family'], 'fontweight': f['weight'], 'color': hexc(f['color']), 'align': f['align'],
                          'textfit': 'autoheight', 'lettercase': 'uppercase' if f['up'] else '', 'link': tlink(b.get('link', ''), lang), 'name': H.unescape(__import__('re').sub('<[^>]+>', '', txt))[:40]})
        elif t == 'button':
            f = b['f']
            ex = {'caption': b['caption'], 'link': tlink(b['link'], lang), 'linktarget': b.get('target', ''), 'bgcolor': hexc(b['bg'], '') if b['bg'] else '',
                  'color': hexc(f['color']), 'fontfamily': f['family'], 'fontweight': f['weight'], 'borderradius': b['radius'], 'align': 'center', 'textfit': 'fixedsize',
                  'speedhover': '0.2', 'name': b['caption'][:40]}
            if b['bw']: ex.update({'borderwidth': str(round(b['bw'])), 'bordercolor': hexc(b['border']), 'borderstyle': 'solid'})
            elem('button', ex)
        elif t == 'shape':
            ex = {'bgcolor': hexc(b['bg'], '') if b['bg'] else '', 'borderradius': b.get('radius', '0px 0px 0px 0px'), 'name': 'Фон'}
            if b.get('bw'): ex.update({'borderwidth': str(round(b['bw'])), 'bordercolor': hexc(b['border']), 'borderstyle': 'solid'})
            elem('shape', ex)
        elif t == 'image':
            elem('image', {'img': b['src'], 'imagefit': 'contain' if ('logo' in b['src'].lower() or 'logo' in b.get('alt', '').lower() or b['src'].lower().endswith(('.png', '.svg')) and not b.get('radius', '').startswith(('1', '2', '3'))) else 'cover', 'imageposition': 'center center', 'borderradius': b['radius'], 'alt': b.get('alt', ''), 'name': b.get('alt', '')[:40] or 'Фото'})
        elif t == 'tick':
            elem('shape', {'bgcolor': hexc(b['bg'], '#4f8f8b'), 'borderradius': '20px 20px 20px 20px', 'name': 'Галочка'})
            z += 1
            p = elem('text', {'text': '✓', 'fontfamily': 'Montserrat', 'fontweight': '700', 'color': '#ffffff', 'align': 'center', 'textfit': 'autoheight', 'name': '✓'})
            for sfx in [''] + [f'-res-{w}' for w in RES[1:]]:
                if 'fontsize' + sfx in p or ('top' + sfx in p):
                    p['fontsize' + sfx] = '13'; p['lineheight' + sfx] = '1.55'
    for i, e in enumerate(data): e['index'] = len(data) - i  # Тильда кладёт в DOM по убыванию index: верхние слои — меньший index
    return {'res': 1200, 'data': data, 'timestamp': int(time.time() * 1000)}, heights
if __name__ == '__main__':
    out = {}
    for pk in snap:
        A, ha = build(pk, 'A'); B, hb = build(pk, 'B')
        out[pk] = {'A': A, 'hA': ha, 'B': B, 'hB': hb}
        if snap[pk]['1200'].get('lei'):
            A2, ha2 = build(pk, 'A2'); out[pk].update({'A2': A2, 'hA2': ha2})
        print(pk, len(A['data']), len(B['data']), ha, hb)
    json.dump(out, open(os.path.join(HERE, 'zero.json'), 'w'), ensure_ascii=False)
