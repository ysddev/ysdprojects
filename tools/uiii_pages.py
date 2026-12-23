#!/usr/bin/env python3
"""UIII: главная «Спортивного мерча» (merch.html, ТЗ 25.11 1:38) и «О бренде» (about.html, ТЗ 25.11 15:09).
Стиль — выбранный клиентом вариант 2 (v2.html). Каталог на главной берётся из catalog.html (его собирает uiii_cards.py)."""
import re, html
from pathlib import Path

D = Path(__file__).resolve().parent.parent / 'clients' / 'uiii'
V2 = (D / 'v2.html').read_text()
SYMBOL = re.search(r'<svg width="0" height="0".*?</svg>', V2, re.S).group(0)
CONTACT_ICONS = {
    'tel': '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    'mail': '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
    'ig': '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    'tg': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
}
TG = 'https://t.me/UIII_online'
CONTACTS = [('tg', TG, 'Telegram', '@UIII_online'), ('tel', 'tel:+79939639843', 'Позвонить', '+7&nbsp;993&nbsp;963-98-43'),
            ('mail', 'mailto:uiiimail@mail.ru', 'Электронная почта', 'uiiimail@mail.ru'), ('ig', 'https://www.instagram.com/uiii.sport', 'Instagram', 'uiii.sport')]
ARROW = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>'


def esc(s):
    return html.escape(s, quote=False)


def ico(k):
    return f'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">{CONTACT_ICONS[k]}</svg>'


def contacts_list(cls='contacts'):
    li = ''.join(
        f'<li><a href="{h}"{" target=\"_blank\" rel=\"noopener\"" if h.startswith("http") else ""}>{ico(k)}<span><small>{t}</small>{v}</span></a></li>'
        for k, h, t, v in CONTACTS)
    return f'<ul class="{cls}">{li}</ul>'


CSS = """<style>
:focus-visible{outline-color:var(--espresso)}
.hdr{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);color:var(--espresso);transition:box-shadow .3s}
.hdr.scrolled{box-shadow:0 1px 0 rgba(66,44,33,.12)}
.hdr-in{display:flex;align-items:center;gap:32px;height:76px}
.hdr .mark{height:44px}
.nav{display:flex;gap:28px;margin-left:auto}
.nav a{text-decoration:none;font-size:15px;font-weight:500}
.nav a:hover,.nav a[aria-current]{text-decoration:underline;text-underline-offset:6px}
.burger{display:none;width:44px;height:44px;border:0;background:transparent;place-items:center}
.sec{padding:clamp(72px,10vw,140px) 0}
.h2{font-size:clamp(36px,5.2vw,76px);line-height:1;letter-spacing:-.03em}
.h2 span{display:block}
.lead{font-size:clamp(18px,1.5vw,21px);font-weight:300;line-height:1.5}
.muted{color:var(--ink-soft)}
/* появление при прокрутке */
[data-rev]{opacity:0;transform:translateY(28px);transition:opacity .9s var(--ease),transform .9s var(--ease)}
[data-rev].in{opacity:1;transform:none}
/* контакты */
.contacts{list-style:none;margin:32px 0 0;padding:0;display:grid;gap:16px}
.contacts a{display:inline-flex;align-items:center;gap:14px;text-decoration:none}
.contacts small{display:block;font-size:13px;color:var(--ink-soft);line-height:1.2}
.contacts span{font-size:18px;font-weight:500;line-height:1.3}
.contacts a:hover span{text-decoration:underline;text-underline-offset:4px}
.contacts .ico{width:44px;height:44px;padding:11px;border:1.5px solid currentColor;border-radius:50%}
/* подвал */
.ftr{background:var(--espresso);color:rgba(182,221,246,.75);padding:48px 0 56px;font-size:15px}
.ftr-in{display:grid;grid-template-columns:auto 1fr auto;gap:24px 48px;align-items:start}
.ftr .mark{height:56px;color:var(--blue)}
.ftr-c{display:flex;flex-wrap:wrap;gap:10px 28px}
.ftr a{text-decoration:none}
.ftr a:hover{color:var(--blue)}
.ftr-nav{display:flex;flex-wrap:wrap;gap:10px 24px;grid-column:2/-1}
.ftr small{grid-column:1/-1;font-size:13px;opacity:.75}
@media (max-width:860px){
  .nav{position:absolute;inset:100% 0 auto 0;flex-direction:column;gap:0;background:#fff;padding:8px var(--pad) 28px;transform:translateY(-8px);opacity:0;visibility:hidden;transition:.25s;box-shadow:0 12px 24px rgba(66,44,33,.1)}
  .nav.open{opacity:1;visibility:visible;transform:none}
  .nav a{font-size:22px;padding:14px 0;border-bottom:1px solid rgba(66,44,33,.12)}
  .burger{display:grid;margin-left:auto}
  .ftr-in{grid-template-columns:1fr}.ftr-nav{grid-column:auto}
}
@media (max-width:720px){body{font-size:16px}.hdr-in{height:64px}.hdr .mark{height:36px}}
@media (prefers-reduced-motion:reduce){[data-rev]{opacity:1;transform:none}}
"""

MENU = [('merch.html', 'Главная'), ('catalog.html', 'Каталог'), ('merch.html#custom', 'Разработка с нуля'), ('about.html', 'О бренде'), ('#contacts', 'Контакты')]


def shell(file, title, desc, css, body, current):
    nav = ''.join(f'<a href="{h}"{" aria-current=\"page\"" if h == current else ""}>{t}</a>\n      ' for h, t in MENU)
    fnav = ''.join(f'<a href="{h}">{t}</a>' for h, t in MENU[:4])
    page = f'''<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="https://ysdprojects.space/clients/uiii/img/og.jpg?v=2">
<meta property="og:type" content="website">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="logo/UIII-logo-blue-on-espresso.svg" type="image/svg+xml">
<link rel="preload" href="fonts/commissioner-var.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="base.css?v=2">
{CSS}{css}</style>
</head>
<body class="on-light">
{SYMBOL}
<header class="hdr">
  <div class="wrap hdr-in">
    <a class="mark" href="intro.html" aria-label="UIII — на заставку"><svg viewBox="0 0 407 781.5"><use href="#uiii"/></svg></a>
    <nav class="nav" id="nav" aria-label="Разделы">
      {nav.rstrip()}
    </nav>
    <button class="burger" type="button" data-menu aria-controls="nav" aria-expanded="false" aria-label="Меню"><svg class="ico" viewBox="0 0 24 24"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg></button>
  </div>
</header>

<main id="top">
{body}
</main>

<footer class="ftr">
  <div class="wrap ftr-in">
    <span class="mark" aria-hidden="true"><svg viewBox="0 0 407 781.5"><use href="#uiii"/></svg></span>
    <div class="ftr-c"><a href="{TG}" target="_blank" rel="noopener">Telegram @UIII_online</a><a href="tel:+79939639843">+7&nbsp;993&nbsp;963-98-43</a><a href="mailto:uiiimail@mail.ru">uiiimail@mail.ru</a><a href="https://www.instagram.com/uiii.sport" target="_blank" rel="noopener">Instagram</a></div>
    <span>© UIII, 2026</span>
    <nav class="ftr-nav" aria-label="Разделы в подвале">{fnav}</nav>
    <small><a href="https://redritmo.com/" target="_blank" rel="noopener">Разработан с душой студией RedRitmo</a></small>
  </div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="app.js?v=2"></script>
<script>
(function(){{
  var els=document.querySelectorAll('[data-rev]');
  if(!('IntersectionObserver' in window)){{els.forEach(function(e){{e.classList.add('in')}});return}}
  var io=new IntersectionObserver(function(es){{es.forEach(function(e){{if(e.isIntersecting){{e.target.classList.add('in');io.unobserve(e.target)}}}})}},{{threshold:.2,rootMargin:'0px 0px -8% 0px'}});
  els.forEach(function(e){{io.observe(e)}});
}})();
</script>
{{SCRIPT}}
</body>
</html>
'''
    return page


def contacts_section():
    return f'''  <section class="sec cont" id="contacts">
    <div class="wrap cont-in">
      <div data-rev>
        <h2 class="h2"><span class="lt">Мир экстрима</span><span class="bk">теснее, чем кажется.</span></h2>
        <p class="lead" style="margin-top:28px;max-width:520px">Мы любим новые знакомства, совместные проекты и неожиданные коллаборации. Открыты к партнёрству и очень легки на подъём.</p>
        <p class="lead" style="margin-top:20px;font-weight:600">Есть идея? Давай обсудим.</p>
        {contacts_list()}
      </div>
      <form class="form" data-lead novalidate data-rev>
        <div class="field"><label for="cn">Имя</label><input id="cn" name="name" required autocomplete="name" placeholder="Как к тебе обращаться"></div>
        <div class="field"><label for="cc">Телефон, Telegram или почта</label><input id="cc" name="contact" required placeholder="+7, @username или e-mail"></div>
        <div class="field"><label for="cm">Сообщение</label><textarea id="cm" name="msg" rows="3" placeholder="Расскажи о проекте или идее"></textarea></div>
        <label class="agree"><input type="checkbox" required> <span>Согласна(ен) на обработку персональных данных</span></label>
        <div><button class="btn btn-esp" type="submit">Отправить заявку</button></div>
        <p class="form-note" role="status"></p>
      </form>
    </div>
  </section>'''


CONT_CSS = """.cont-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(40px,6vw,96px);border-top:1.5px solid var(--espresso);padding-top:clamp(48px,6vw,80px)}
.cont{padding-top:0}
@media (max-width:1024px){.cont-in{grid-template-columns:1fr}}
"""


# ---------------- главная «Спортивного мерча» ----------------
def catalog_items():
    src = (D / 'catalog.html').read_text()
    out = []
    for sec, body in re.findall(r'<h2>(.*?)</h2>\s*<div class="grid">(.*?)</div>', src, re.S):
        for h, im, n, pr in re.findall(r'<a class="item" href="([^"]+)"><figure><img src="([^"]+)" alt="([^"]+)".*?<span>от ([^₽]+) ₽', body, re.S):
            out.append((sec, h, im, html.unescape(n), pr.strip()))
    return out


MERCH_CSS = """
.hero{padding:clamp(28px,4vw,56px) 0 0}
.hero-top{display:grid;grid-template-columns:auto minmax(0,1fr) minmax(0,360px);gap:24px clamp(24px,4vw,56px);align-items:end;margin-bottom:clamp(28px,4vw,48px)}
.hero-mark{height:clamp(150px,19vw,280px);color:var(--espresso)}
.hero h1{font-size:clamp(40px,5vw,82px);line-height:.95;letter-spacing:-.04em}
.hero h1 span{display:block}
.hero-side p{margin-bottom:28px}
.elems{display:flex;gap:10px;height:clamp(420px,64svh,680px);padding:0 10px}
.el{position:relative;flex:1 1 0;min-width:0;overflow:hidden;border-radius:6px;transition:flex-grow .7s var(--ease);text-decoration:none;color:#fff;background:#e9eaec}
.el img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;transition:transform 1.2s var(--ease)}
.el::after{content:"";position:absolute;inset:auto 0 0 0;height:45%;background:linear-gradient(to top,rgba(0,0,0,.5),transparent)}
.el span{position:absolute;left:24px;bottom:22px;z-index:1;font-size:clamp(22px,2.2vw,32px);font-weight:200;line-height:1}
.el span b{font-weight:900;display:block}
.elems:hover .el{flex-grow:.8}
.elems .el:hover,.elems .el:focus-visible{flex-grow:1.8}
.el:hover img{transform:scale(1.04)}
html.ready .el{animation:up 1s var(--ease) both}
html.ready .el:nth-child(2){animation-delay:.12s}html.ready .el:nth-child(3){animation-delay:.24s}
html.ready .hero h1 span,html.ready .hero-mark{animation:rise .9s var(--ease) both}
html.ready .hero h1 span+span{animation-delay:.1s}
@keyframes up{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes rise{from{opacity:0;transform:translateY(.3em)}to{opacity:1;transform:none}}
/* каталог */
.cat{background:var(--blue)}
.cat-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:40px}
.arrows{display:flex;gap:10px}
.arrows button{width:56px;height:56px;border-radius:50%;border:1.5px solid var(--espresso);background:transparent;display:grid;place-items:center;transition:background .2s,color .2s}
.arrows button:hover{background:var(--espresso);color:var(--blue)}
.rail{list-style:none;padding:0 var(--pad);display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 var(--pad);scrollbar-width:none;max-width:var(--wrap);margin:0 auto}
.rail::-webkit-scrollbar{display:none}
.rail li{flex:0 0 clamp(250px,24vw,330px);scroll-snap-align:start}
.rail a{display:grid;gap:14px;text-decoration:none;position:relative}
.rail figure{margin:0;aspect-ratio:3/4;overflow:hidden;background:#fff;border-radius:6px}
.rail img{width:100%;height:100%;object-fit:cover;object-position:top;transition:transform .8s var(--ease)}
.rail a:hover img{transform:scale(1.05)}
.rail small{font-size:13px;font-weight:500;color:var(--ink-soft)}
.rail b{display:block;font-size:20px;font-weight:800;line-height:1.15;margin-top:2px}
.rail em{font-style:normal;font-size:15px;color:var(--ink-soft)}
.rail i{position:absolute;top:12px;right:12px;width:44px;height:44px;border-radius:50%;background:var(--espresso);color:var(--blue);display:grid;place-items:center;transition:transform .3s var(--ease)}
.rail a:hover i{transform:rotate(45deg)}
.cat-more{display:flex;justify-content:flex-end;margin-top:40px}
/* с нуля */
.cust-in{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:clamp(32px,6vw,96px);align-items:center}
.cust p{margin-top:24px;max-width:540px}
.cust .btn{margin-top:36px}
.cust-ph{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cust-ph div{aspect-ratio:3/4;overflow:hidden;border-radius:6px}
.cust-ph div:last-child{margin-top:22%}
.cust-ph img{width:100%;height:100%;object-fit:cover}
/* окно «с нуля» */
dialog.ask{border:0;padding:0;width:min(640px,calc(100vw - 24px));max-height:calc(100dvh - 24px);border-radius:24px;background:#fff;color:var(--espresso);overflow:auto}
dialog.ask::backdrop{background:rgba(30,20,15,.6);backdrop-filter:blur(4px)}
dialog.ask[open]{animation:rise .35s var(--ease)}
.ask-in{padding:clamp(28px,5vw,48px)}
.ask h3{font-size:clamp(26px,3vw,34px);font-weight:200;line-height:1.1;letter-spacing:-.02em;margin-right:40px}
.ask h3 b{font-weight:900}
.ask-tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:24px 0 28px;padding:5px;background:#eef3f7;border-radius:999px}
.ask-tabs button{border:0;background:transparent;border-radius:999px;min-height:46px;padding:0 14px;font-size:15px;font-weight:600}
.ask-tabs button[aria-selected=true]{background:var(--espresso);color:var(--blue)}
.ask [role=tabpanel] > p{color:var(--ink-soft);margin-bottom:20px}
.ask .contacts{margin-top:4px}
.ask-x{position:absolute;top:14px;right:14px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;display:grid;place-items:center;box-shadow:0 2px 10px rgba(0,0,0,.12)}
/* персонализация */
.pers{background:var(--espresso);color:var(--blue);overflow:hidden}
.pers .lead{color:rgba(182,221,246,.88);max-width:620px;margin-top:28px}
.pers .lead+.lead{margin-top:16px}
.pers-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:clamp(40px,5vw,72px);padding:0 10px}
.pers-grid figure{margin:0;overflow:hidden;border-radius:6px;aspect-ratio:3/4;background:#2d1e16}
.pers-grid figure:nth-child(even){margin-top:12%}
.pers-grid img{width:100%;height:100%;object-fit:cover}
.pers-grid figcaption{display:none}
.pers [data-rev]:nth-child(2){transition-delay:.12s}.pers [data-rev]:nth-child(3){transition-delay:.24s}
.pers-grid figure[data-rev]:nth-child(2){transition-delay:.1s}.pers-grid figure[data-rev]:nth-child(3){transition-delay:.2s}.pers-grid figure[data-rev]:nth-child(4){transition-delay:.3s}.pers-grid figure[data-rev]:nth-child(5){transition-delay:.4s}
/* опыт */
.exp-in{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(32px,6vw,96px);align-items:center}
.exp h3{font-size:clamp(20px,1.8vw,24px);font-weight:600;margin-top:20px}
.exp p{margin-top:22px;max-width:580px}
.exp blockquote{margin:36px 0 0;padding:24px 0 0;border-top:1.5px solid var(--espresso);max-width:580px}
.exp blockquote p{margin:0;font-size:clamp(22px,2.2vw,30px);font-weight:200;line-height:1.25;letter-spacing:-.01em}
.exp blockquote footer{margin-top:12px;font-size:15px;color:var(--ink-soft)}
.exp .btn{margin-top:36px}
.exp-ph{aspect-ratio:4/5;overflow:hidden;border-radius:6px}
.exp-ph img{width:100%;height:100%;object-fit:cover;object-position:50% 25%}
@media (max-width:1024px){
  .hero-top{grid-template-columns:auto minmax(0,1fr)}
  .hero-side{grid-column:1/-1;max-width:560px}
  .cust-in,.exp-in{grid-template-columns:1fr}
  .exp-ph{max-width:520px}
  .pers-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .pers-grid figure:nth-child(n+4){display:none}
}
@media (max-width:720px){
  .hero-top{gap:16px}
  .hero-mark{height:96px}
  .hero h1{font-size:clamp(34px,10.5vw,52px)}
  .hero-side .btn{width:100%}
  .elems{flex-direction:column;height:auto;padding:0 var(--pad)}
  .el{flex:none;height:150px}
  .el img{object-position:50% 30%}
  .elems:hover .el,.elems .el:hover{flex-grow:0}
  .el span{left:18px;bottom:14px;font-size:22px}
  html.ready .el{animation-name:side}
  @keyframes side{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
  .arrows{display:none}
  .rail li{flex-basis:72vw}
  .pers-grid{grid-template-columns:1fr 1fr;padding:0 var(--pad)}
  .pers-grid figure:nth-child(n+4){display:none}
  .pers-grid figure:nth-child(3){grid-column:1/-1;aspect-ratio:16/10;margin-top:0}
  .ask-tabs button{font-size:14px}
}
"""

MERCH_SCRIPT = """<script>
document.querySelectorAll('[data-scroll]').forEach(function(b){b.addEventListener('click',function(){var g=document.getElementById('rail');g.scrollBy({left:(+b.getAttribute('data-scroll'))*g.querySelector('li').offsetWidth*1.05,behavior:'smooth'})})});
(function(){
  var d=document.getElementById('ask');if(!d)return;
  document.querySelectorAll('[data-ask]').forEach(function(b){b.addEventListener('click',function(){d.showModal()})});
  d.querySelector('.ask-x').addEventListener('click',function(){d.close()});
  d.addEventListener('click',function(e){if(e.target===d)d.close()});
  var tabs=[].slice.call(d.querySelectorAll('[role=tab]'));
  function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on})}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?i+1:e.key==='ArrowLeft'?i-1:null;if(n===null)return;n=(n+tabs.length)%tabs.length;sel(tabs[n]);tabs[n].focus()})});
})();
</script>"""


def merch():
    items = catalog_items()
    rail = ''.join(
        f'      <li><a href="{h}"><figure><img src="{im}" alt="{esc(n)}" loading="lazy"></figure>'
        f'<span><small>{esc(sec)}</small><b>{esc(n)}</b><em>от {pr} ₽ при тираже от 30</em></span><i>{ARROW}</i></a></li>\n'
        for sec, h, im, n, pr in items)
    pers_imgs = [('kofta/06-brand', 'Места для логотипа, флага и логотипов партнёров на кофте'), ('kofta/07-back', 'Название команды на спине кофты'),
                 ('gloves/03-tag-variants', 'Варианты текстильных бирок'), ('towel/05-tag', 'Брендированная бирка на полотенце'),
                 ('longsleeve/02-design', 'Индивидуальный дизайн лонгслива')]
    pers = ''.join(f'      <figure data-rev><img src="img/{s}.webp" alt="{esc(a)}" loading="lazy"></figure>\n' for s, a in pers_imgs)
    body = f'''  <section class="hero" aria-label="Спортивный мерч UIII">
    <div class="wrap hero-top">
      <span class="mark hero-mark" aria-hidden="true"><svg viewBox="0 0 407 781.5"><use href="#uiii"/></svg></span>
      <h1><span class="lt">От твоих идей</span><span class="bk">до высочайших вершин планеты.</span></h1>
      <div class="hero-side">
        <p class="lead">Разрабатываем и производим спортивную экипировку и мерч для команд, экспедиций и компаний.</p>
        <a class="btn btn-esp" href="catalog.html">Смотреть каталог</a>
      </div>
    </div>
    <div class="elems">
      <a class="el" href="catalog.html"><img src="img/longsleeve/01-team.webp" alt="Команда в лонгсливах Black Tiger Team" width="941" height="1672" fetchpriority="high"><span class="lt">Для <b>команд</b></span></a>
      <a class="el" href="catalog.html"><img src="img/kofta/03-team.webp" alt="Участники экспедиции во флисовых кофтах UIII" width="1100" height="1204"><span class="lt">Для <b>экспедиций</b></span></a>
      <a class="el" href="catalog.html"><img src="img/vest/01-couple.webp" alt="Двое в двусторонних флисовых жилетах UIII" width="1024" height="1534"><span class="lt">Для <b>компаний</b></span></a>
    </div>
  </section>

  <section class="sec cat" id="catalog" style="margin-top:clamp(72px,10vw,140px)">
    <div class="wrap cat-top">
      <h2 class="h2"><span class="lt">Выбери экипировку</span><span class="bk">для своей команды</span></h2>
      <div class="arrows">
        <button type="button" data-scroll="-1" aria-label="Назад"><svg class="ico" viewBox="0 0 24 24" style="transform:rotate(180deg)"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>
        <button type="button" data-scroll="1" aria-label="Вперёд"><svg class="ico" viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></button>
      </div>
    </div>
    <ul class="rail" id="rail">
{rail}    </ul>
    <div class="wrap cat-more"><a class="btn btn-esp" href="catalog.html">Весь каталог</a></div>
  </section>

  <section class="sec cust" id="custom">
    <div class="wrap cust-in">
      <div data-rev>
        <h2 class="h2"><span class="lt">Не нашёл подходящее в каталоге?</span><span class="bk">Разработаем с нуля.</span></h2>
        <p class="lead">От спортивных носков до сложной технологичной мембранной куртки.</p>
        <p class="lead" style="margin-top:12px">Пришлём каталог тканей на выбор, изготовим образец и произведём партию.</p>
        <button class="btn btn-esp" type="button" data-ask>Создать изделие с нуля</button>
      </div>
      <div class="cust-ph" data-rev>
        <div><img src="img/fabrics.webp" alt="Рулоны технологичных тканей" loading="lazy" width="1086" height="1448"></div>
        <div><img src="img/seam.webp" alt="Пошив изделия на швейной машине" loading="lazy" width="1086" height="1448"></div>
      </div>
    </div>
  </section>

  <section class="sec pers" id="personal">
    <div class="wrap">
      <h2 class="h2" data-rev><span class="lt">Добавим то, что важно</span><span class="bk">именно тебе</span></h2>
      <p class="lead" data-rev>Нанесём твоё имя, логотип, название экспедиции, логотипы спонсоров, девиз команды или флаг страны. А если захочешь — даже любимый анекдот на бирке.</p>
      <p class="lead" data-rev>Каждое изделие можно сделать частью истории твоей команды.</p>
    </div>
    <div class="pers-grid">
{pers}    </div>
  </section>

  <section class="sec exp" id="experience">
    <div class="wrap exp-in">
      <div data-rev>
        <h2 class="h2"><span class="lt">Спортивный опыт</span><span class="bk">в основе каждого решения</span></h2>
        <h3>Знаем, что производим. Проверяли в деле.</h3>
        <p class="lead">За плечами команды UIII — пять лет опыта работы в сфере спортивной одежды, более 80 разработанных изделий и сотрудничество с профессиональными спортсменами и экспедициями в рамках предыдущих проектов.</p>
        <blockquote><p>«В теории нет разницы между теорией и практикой. На практике она есть».</p><footer>Йоги Берра</footer></blockquote>
        <p class="lead">Мы проверяем, работает ли то, что производим, и честно говорим о результатах. Это наш принцип.</p>
        <a class="btn btn-esp" href="about.html">О бренде</a>
      </div>
      <div class="exp-ph" data-rev><img src="img/ekaterina.webp" alt="Екатерина, основательница UIII" loading="lazy" width="1695" height="2400"></div>
    </div>
  </section>

{contacts_section()}

<dialog class="ask" id="ask" aria-labelledby="ask-h">
  <div class="ask-in">
    <h3 id="ask-h"><span class="lt">Создать изделие</span> <b>с нуля</b></h3>
    <div class="ask-tabs" role="tablist" aria-label="Способ связи">
      <button role="tab" id="at1" aria-controls="ap1" aria-selected="true">Расскажи о своей идее</button>
      <button role="tab" id="at2" aria-controls="ap2" aria-selected="false" tabindex="-1">Напиши нам напрямую</button>
    </div>
    <section role="tabpanel" id="ap1" aria-labelledby="at1">
      <p>Коротко напиши, что хочешь создать, и мы свяжемся с тобой в ближайшее время — уже с первыми предложениями и идеями для твоего проекта.</p>
      <form class="form" data-lead novalidate>
        <div class="field"><label for="ai">Твоя идея</label><textarea id="ai" name="idea" rows="4" required placeholder="Что хочешь создать: изделие, количество, сроки"></textarea></div>
        <div class="field"><label for="ac">Как с тобой связаться</label><input id="ac" name="contact" required placeholder="Телефон, @username в Telegram или e-mail"></div>
        <label class="agree"><input type="checkbox" required> <span>Согласна(ен) на обработку персональных данных</span></label>
        <div><button class="btn btn-esp" type="submit">Отправить заявку</button></div>
        <p class="form-note" role="status"></p>
      </form>
    </section>
    <section role="tabpanel" id="ap2" aria-labelledby="at2" hidden>
      <p>Выбери удобный способ — ответим в ближайшее время.</p>
      {contacts_list()}
    </section>
  </div>
  <button class="ask-x" type="button" aria-label="Закрыть"><svg class="ico" viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
</dialog>'''
    page = shell('merch.html', 'UIII — спортивный мерч и экипировка для команд',
                 'Разрабатываем и производим спортивную экипировку и мерч для команд, экспедиций и компаний. Каталог изделий, разработка с нуля, персонализация.',
                 MERCH_CSS + CONT_CSS, body, 'merch.html').replace('{SCRIPT}', MERCH_SCRIPT)
    (D / 'merch.html').write_text(page)
    print('ok merch.html', len(items), 'items')


# ---------------- «О бренде» ----------------
ABOUT_CSS = """
.ab-hero{padding:clamp(40px,7vw,110px) 0 clamp(56px,8vw,120px);border-bottom:1.5px solid var(--espresso)}
.ab-hero-in{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px clamp(32px,6vw,96px);align-items:end}
.ab-hero h1{font-size:clamp(52px,10.5vw,176px);line-height:.88;letter-spacing:-.05em}
.ab-hero h1 span{display:block}
.ab-hero .lead{max-width:620px;margin-top:clamp(28px,4vw,48px)}
.ab-mark{height:clamp(200px,30vw,440px);color:var(--espresso)}
html.ready .ab-hero h1 span{animation:rise 1s var(--ease) both}
html.ready .ab-hero h1 span+span{animation-delay:.15s}
html.ready .ab-mark{animation:draw 1.4s var(--ease) both .2s}
@keyframes rise{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none}}
@keyframes draw{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0 0 0 0)}}
/* расшифровка */
.dec{background:var(--espresso);color:var(--blue)}
.dec-k{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;opacity:.8;margin-bottom:clamp(28px,4vw,48px)}
.dec ol{list-style:none;margin:0;padding:0;display:grid;gap:0}
.dec li{display:grid;grid-template-columns:clamp(60px,9vw,140px) minmax(0,1fr) minmax(0,1fr);gap:16px 32px;align-items:baseline;padding:clamp(16px,2.4vw,28px) 0;border-top:1px solid rgba(182,221,246,.25)}
.dec li:last-child{border-bottom:1px solid rgba(182,221,246,.25)}
.dec .ltr{font-size:clamp(52px,8vw,120px);font-weight:900;line-height:.8}
.dec .en{font-size:clamp(30px,4.4vw,64px);font-weight:200;letter-spacing:-.03em;line-height:1}
.dec .ru{font-size:clamp(18px,1.8vw,24px);color:rgba(182,221,246,.8)}
.dec li[data-rev]:nth-child(2){transition-delay:.15s}.dec li[data-rev]:nth-child(3){transition-delay:.3s}.dec li[data-rev]:nth-child(4){transition-delay:.45s}
.dec-all{margin-top:clamp(36px,5vw,64px);font-size:clamp(22px,2.6vw,36px);font-weight:300;line-height:1.3}
.dec-all b{font-weight:900}
.dec-all span{display:block;font-size:.62em;color:rgba(182,221,246,.8);margin-top:8px}
/* история */
.who-in{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(32px,6vw,96px);align-items:center}
.who p{margin-top:28px;max-width:580px}
.who-ph{aspect-ratio:4/5;overflow:hidden;border-radius:6px}
.who-ph img{width:100%;height:100%;object-fit:cover;object-position:50% 25%}
.stats{list-style:none;margin:56px 0 0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1.5px solid var(--espresso)}
.stats li{padding:20px 16px 0 0}
.stats b{display:block;font-size:clamp(44px,5vw,76px);font-weight:900;line-height:1;letter-spacing:-.03em}
.stats span{display:block;margin-top:10px;font-size:15px;color:var(--ink-soft)}
.collab{background:var(--blue)}
.collab ul{list-style:none;margin:clamp(32px,4vw,56px) 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 48px}
.collab li{padding:18px 0;border-top:1px solid rgba(66,44,33,.2);font-size:clamp(19px,1.8vw,24px);font-weight:500}
.free-in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(32px,6vw,96px);align-items:center}
.free p{margin-top:28px;max-width:520px}
.free-ph{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.free-ph div{aspect-ratio:3/4;overflow:hidden;border-radius:6px}
.free-ph div:nth-child(2){margin-top:18%}
.free-ph img{width:100%;height:100%;object-fit:cover}
@media (max-width:1024px){
  .ab-hero-in,.who-in,.free-in{grid-template-columns:1fr}
  .ab-mark{order:-1;height:140px}
  .who-ph{max-width:520px;order:-1}
  .stats{grid-template-columns:repeat(2,minmax(0,1fr));row-gap:28px}
}
@media (max-width:720px){
  .dec li{grid-template-columns:52px minmax(0,1fr)}
  .dec .ru{grid-column:2}
  .collab ul{grid-template-columns:1fr}
}
"""


def about():
    words = [('U', 'Universe', 'Вселенная'), ('I', 'Instinct', 'Инстинкт'), ('I', 'Imagination', 'Воображение'), ('I', 'Innovation', 'Инновации')]
    dec = ''.join(f'        <li data-rev><span class="ltr" aria-hidden="true">{l}</span><span class="en">{e}</span><span class="ru">{r}</span></li>\n' for l, e, r in words)
    collab = ['Федерация горнолыжного спорта России', 'Федерация альпинизма России', 'Фёдор Конюхов', 'Алина Пекова', 'Владимир Котляр',
              'Ратмир Мухаметзянов', 'Динара Фахретдинова', 'Олимпийские чемпионы']
    cl = ''.join(f'        <li data-rev>{esc(c)}</li>\n' for c in collab)
    body = f'''  <section class="ab-hero">
    <div class="wrap ab-hero-in">
      <div>
        <h1><span class="lt">Когда эмоции</span><span class="bk">громче слов</span></h1>
        <p class="lead" data-rev>Название UIII передаёт спонтанную эмоцию восторга — от скорости, первого снега, большой волны, нового маршрута или неожиданного приключения.</p>
      </div>
      <span class="mark ab-mark" aria-hidden="true"><svg viewBox="0 0 407 781.5"><use href="#uiii"/></svg></span>
    </div>
  </section>

  <section class="sec dec" aria-label="Расшифровка UIII">
    <div class="wrap">
      <p class="dec-k" data-rev>Расшифровка UIII</p>
      <ol>
{dec}      </ol>
      <p class="dec-all" data-rev><b>Universe. Instinct. Imagination. Innovation.</b><span>Вселенная. Инстинкт. Воображение. Инновации.</span></p>
    </div>
  </section>

  <section class="sec who" id="story">
    <div class="wrap who-in">
      <div data-rev>
        <h2 class="h2"><span class="lt">Опыт,</span><span class="bk">а не теория.</span></h2>
        <p class="lead">За UIII стоит Екатерина: горные лыжи с детства, восхождения, парусные и моторные суда. Пять лет она разрабатывала экипировку со спортивными федерациями, профессиональными спортсменами и путешественниками.</p>
        <ul class="stats">
          <li><b>28</b><span>лет на горных лыжах</span></li>
          <li><b>4</b><span>вершины континентов</span></li>
          <li><b>48</b><span>стран</span></li>
          <li><b>80+</b><span>изделий для экстрима</span></li>
        </ul>
      </div>
      <div class="who-ph" data-rev><img src="img/ekaterina.webp" alt="Екатерина, основательница UIII" loading="lazy" width="1695" height="2400"></div>
    </div>
  </section>

  <section class="sec collab">
    <div class="wrap">
      <h2 class="h2" data-rev><span class="lt">Сотрудничество</span><span class="bk">за время работы Екатерины</span></h2>
      <ul>
{cl}      </ul>
    </div>
  </section>

  <section class="sec free">
    <div class="wrap free-in">
      <div data-rev>
        <h2 class="h2"><span class="lt">Больше свободы</span><span class="bk">для идей</span></h2>
        <p class="lead">UIII — продолжение этого опыта, но с большей свободой для идей.</p>
        <a class="btn btn-esp" href="catalog.html" style="margin-top:36px">Смотреть каталог</a>
      </div>
      <div class="free-ph" data-rev>
        <div><img src="img/snow-ski.webp" alt="Лыжник на снежном склоне" loading="lazy" width="1122" height="1402"></div>
        <div><img src="img/wave.webp" alt="Сёрфер на большой волне" loading="lazy" width="1122" height="1402"></div>
        <div><img src="img/rock-climb.webp" alt="Альпинист на скале" loading="lazy" width="1122" height="1402"></div>
      </div>
    </div>
  </section>

{contacts_section()}'''
    page = shell('about.html', 'О бренде UIII — когда эмоции громче слов',
                 'UIII — спонтанная эмоция восторга от скорости, первого снега, большой волны и нового маршрута. Universe. Instinct. Imagination. Innovation.',
                 ABOUT_CSS + CONT_CSS, body, 'about.html').replace('{SCRIPT}', '')
    (D / 'about.html').write_text(page)
    print('ok about.html')


merch()
about()
