"""Кастомные секции LADOGA SKY для Яндекс KIT: html, css, json schema."""
import json, os
IC = json.load(open(os.path.join(os.path.dirname(__file__), 'icons.json')))
PROD = '/products/syvorotka-ladoga-sky-s-liposomalnym-retinolom-dlya-vseh-tipov-koji-30-ml-100038'
IMG = 'https://avatars.mds.yandex.net/get-yastore/'
HERO = IMG + '19393785/rkcfg7gmhkbj9lvzlxqldq9g2474bq5j/x1920'
MOSS = IMG + '19782553/8kfvfwwkczhhv8sdnzkq8ng5x5pnmvgq/x1080'
BOX = IMG + '20900992/7tq54m4kbb42nw7npvjgp4vml2f2fgkd/x1080'


def svg(name, cls='ls-i'):
    return f'<svg class="{cls}" viewBox="0 0 24 24" aria-hidden="true">{IC[name]}</svg>'


def s(title, default):
    return {"type": "string", "title": title, "default": default}


def ta(title, default):
    return {"$ref": "#/definitions/TextArea", "title": title, "default": default}


def schema(props):
    return {"$schema": "http://json-schema.org/draft-07/schema#", "type": "object", "properties": props}


BASE = """
.ls-i{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;flex:none}
.ls-wrap{max-width:1200px;margin:0 auto;padding:0 32px;box-sizing:border-box}
.ls-sec{background:#000;color:#e8eaed;padding:112px 0;font-family:inherit;line-height:1.6;font-size:17px}
.ls-sec *{box-sizing:border-box}
.ls-sec h1,.ls-sec h2,.ls-sec p,.ls-sec ul,.ls-sec ol{margin:0;padding:0}
.ls-h2{font-family:inherit;font-weight:400;letter-spacing:.03em;line-height:1.12;text-transform:uppercase;font-size:clamp(26px,3vw,40px);margin-bottom:20px!important;color:#e8eaed}
.ls-lead{color:#c9ccd1;max-width:34em}
.ls-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#e8eaed;color:#000!important;text-decoration:none!important;border:0;cursor:pointer;font:inherit;font-size:16px;font-weight:500;line-height:1;padding:18px 28px;border-radius:999px;transition:background .2s}
.ls-btn:hover{background:#fff}
.ls-deep{background:#07080a;border-top:1px solid #24272b;border-bottom:1px solid #24272b}
@media(max-width:900px){.ls-wrap{padding:0 20px}.ls-sec{padding:72px 0}}
"""

SECTIONS = {}

# 1. Первый экран: фото на весь экран, текст внизу на тёмной воде, ниже флаконов и коробок
SECTIONS['LS · Первый экран'] = dict(
    html=f"""<div class="ls-sec ls-hero-s">
<div class="ls-hero">
  <div class="ls-hero__pic"><img src="{{{{settings.imageUrl}}}}" alt="{{{{settings.imageAlt}}}}" fetchpriority="high"></div>
  <div class="ls-wrap ls-hero__tx">
    <h1 class="ls-hero__h">{{{{settings.title}}}}</h1>
    <div class="ls-hero__side">
      <p class="ls-hero__p">{{{{settings.text}}}}</p>
      <div class="ls-hero__row">
        <a class="ls-btn" href="{{{{settings.buttonUrl}}}}">{svg('bag')}{{{{settings.buttonText}}}}</a>
        {{{{#if settings.linkText}}}}<a class="ls-hero__ghost" href="{{{{settings.linkUrl}}}}">{{{{settings.linkText}}}}</a>{{{{/if}}}}
      </div>
      {{{{#if settings.note}}}}<p class="ls-hero__note">{{{{settings.note}}}}</p>{{{{/if}}}}
    </div>
  </div>
</div>
<div class="ls-facts"><div class="ls-wrap"><ul>
  <li>{svg('drops')}{{{{settings.fact1}}}}</li>
  <li>{svg('spark')}{{{{settings.fact2}}}}</li>
  <li>{svg('shield')}{{{{settings.fact3}}}}</li>
  <li>{svg('moon')}{{{{settings.fact4}}}}</li>
</ul></div></div>
</div>""",
    css=BASE + """
.ls-hero-s{padding:0}
.ls-hero{position:relative;display:flex;align-items:flex-end;min-height:max(600px,calc(46.4vw + 250px));background:#000;overflow:hidden}
.ls-hero__pic{position:absolute;inset:0}
.ls-hero__pic img{width:100%;height:100%;object-fit:cover;object-position:50% 0;display:block}
.ls-hero__pic:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#000 0,#000 90px,rgba(0,0,0,.82) 190px,rgba(0,0,0,0) 330px)}
.ls-hero__tx{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:end;padding-bottom:44px}
.ls-hero__h{font-family:inherit;font-weight:400;letter-spacing:.03em;line-height:1.12;text-transform:uppercase;font-size:clamp(32px,3.3vw,52px);max-width:11em;color:#e8eaed}
.ls-hero__p{color:#d5d7db;max-width:30em;margin-bottom:22px!important;font-size:16px}
.ls-hero__row{display:flex;align-items:center;gap:22px;flex-wrap:wrap}
.ls-hero__ghost{color:#fff!important;text-decoration:none!important;border-bottom:1px solid rgba(255,255,255,.4);padding-bottom:3px;font-size:16px}
.ls-hero__note{font-size:14px;color:#8c9096;margin-top:14px!important}
.ls-facts{border-top:1px solid #24272b;border-bottom:1px solid #24272b}
.ls-facts ul{list-style:none;display:grid;grid-template-columns:repeat(4,1fr)}
.ls-facts li{display:flex;align-items:center;gap:12px;padding:22px 0;font-size:15px;color:#c9ccd1}
.ls-facts li+li{padding-left:24px;border-left:1px solid #24272b}
@media(max-width:900px){
 .ls-hero{display:block;min-height:0}
 .ls-hero__pic{position:relative;inset:auto}
 .ls-hero__pic img{height:auto;aspect-ratio:1920/1434;object-fit:cover}
 .ls-hero__pic:after{background:linear-gradient(0deg,#000 0,rgba(0,0,0,0) 30%)}
 .ls-hero__tx{grid-template-columns:1fr;gap:16px;padding-top:8px;padding-bottom:40px}
 .ls-facts ul{grid-template-columns:1fr 1fr}.ls-facts li{padding:16px 0;font-size:14px}.ls-facts li+li{padding-left:0;border-left:0}
 .ls-facts li:nth-child(even){padding-left:16px;border-left:1px solid #24272b}.ls-facts li:nth-child(n+3){border-top:1px solid #24272b}
}
""",
    schema=schema({
        "title": s("Заголовок", "Уход за кожей без лишних этапов"),
        "text": ta("Текст", "Сыворотка с липосомальным ретинолом 0,3% — первый шаг системы LADOGA SKY. Наносите вечером, крем и тоник после неё не нужны."),
        "buttonText": s("Текст кнопки", "Купить за 3 000 ₽"),
        "buttonUrl": s("Ссылка кнопки", PROD),
        "linkText": s("Вторая ссылка — текст", "Что внутри"),
        "linkUrl": s("Вторая ссылка — адрес", "#inside"),
        "note": s("Мелкий текст под кнопкой", "Сплит: 4 платежа по 750 ₽ без переплаты. Доставка по России."),
        "imageUrl": s("Фото (ссылка)", HERO),
        "imageAlt": s("Описание фото", "Флаконы и коробки LADOGA SKY на ночной воде под звёздами"),
        "fact1": s("Факт 1", "Ретинол 0,3% в липосомах"),
        "fact2": s("Факт 2", "10 активов, без отдушек"),
        "fact3": s("Факт 3", "Чёрный airless-флакон"),
        "fact4": s("Факт 4", "Один шаг вечером"),
    }),
)

CHEV = '<svg class="ls-i" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'
FLASK = '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>'
DROP = '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>'
TRUCK = '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>'
BELL = '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>'
IC.update(flask=FLASK, drop=DROP, truck=TRUCK, bell=BELL)

# 2. Один флакон вместо трёх
why_items = [("drops", "Ретинол в липосомах", "Микрокапсулы отдают ретинол постепенно, поэтому он мягче к коже, чем в чистом виде."),
             ("flask", "Защита барьера внутри", "Ниацинамид, пантенол и центелла поддерживают кожу, пока работает ретинол."),
             ("drop", "Увлажнение без крема", "Гиалуронат, глицерин и сквалан — после сыворотки не нужен отдельный крем.")]
props = {"title": s("Заголовок", "Один флакон вместо трёх баночек"),
         "lead": ta("Подзаголовок", "Мы собрали в сыворотке то, за чем обычно идут к трём средствам: ретинол, защиту барьера и увлажнение.")}
lis = ''
for n, (icn, t, d) in enumerate(why_items, 1):
    props[f"r{n}t"] = s(f"Причина {n} — заголовок", t)
    props[f"r{n}d"] = ta(f"Причина {n} — текст", d)
    lis += f'{{{{#if settings.r{n}t}}}}<li>{svg(icn)}<div><b>{{{{settings.r{n}t}}}}</b><span>{{{{settings.r{n}d}}}}</span></div></li>{{{{/if}}}}\n'
props.update({"buttonText": s("Текст кнопки", "Купить за 3 000 ₽"), "buttonUrl": s("Ссылка кнопки", PROD),
              "imageUrl": s("Фото (ссылка)", MOSS), "imageAlt": s("Описание фото", "Флакон LADOGA SKY на мокрых камнях со мхом")})
SECTIONS['LS · Один флакон'] = dict(
    html=f"""<div class="ls-sec" id="why"><div class="ls-wrap ls-why">
  <div class="ls-why__ph"><img src="{{{{settings.imageUrl}}}}" alt="{{{{settings.imageAlt}}}}" loading="lazy"></div>
  <div>
    <h2 class="ls-h2">{{{{settings.title}}}}</h2>
    <p class="ls-lead">{{{{settings.lead}}}}</p>
    <ul class="ls-why__list">
{lis}    </ul>
    <a class="ls-btn" href="{{{{settings.buttonUrl}}}}">{{{{settings.buttonText}}}}</a>
  </div>
</div></div>""",
    css=BASE + """
.ls-why{display:grid;grid-template-columns:5fr 6fr;gap:64px;align-items:center}
.ls-why__ph{aspect-ratio:4/5;border-radius:4px;overflow:hidden}
.ls-why__ph img{width:100%;height:100%;object-fit:cover;display:block}
.ls-why__list{list-style:none;display:grid;gap:26px;margin:32px 0 36px!important}
.ls-why__list li{display:grid;grid-template-columns:28px minmax(0,1fr);gap:16px}
.ls-why__list b{display:block;font-weight:500;color:#fff;margin-bottom:2px}
.ls-why__list span{color:#b9bcc1}
@media(max-width:900px){.ls-why{grid-template-columns:1fr;gap:36px}}
""", schema=schema(props))

# 3. Что внутри и сколько
conc = [("0,3%", "Липосомальный ретинол", "Главный актив: обновляет кожу и выравнивает тон"),
        ("5%", "Ниацинамид", "Укрепляет защитный барьер, регулирует жирность"),
        ("2%", "Д-пантенол", "Успокаивает и помогает коже восстанавливаться"),
        ("3%", "Сквалан растительный", "Увлажняет и не забивает поры"),
        ("1%", "Гиалуронат натрия", "Удерживает влагу без эффекта маски"),
        ("1%", "Экстракт центеллы", "Успокаивает кожу"),
        ("0%", "Отдушки и эфирные масла", "Не добавляем, чтобы не раздражать кожу и не мешать спать"),
        ("", "", "")]
props = {"mark": s("Большая цифра", "1"), "markSup": s("Индекс у цифры", "3"),
         "title": s("Заголовок", "Что внутри и сколько"),
         "lead": ta("Подзаголовок", "Мы не прячем состав. Каждая концентрация подобрана так, чтобы был результат без лишнего раздражения.")}
lis = ''
for n, (v, t, d) in enumerate(conc, 1):
    props[f"c{n}v"] = s(f"Строка {n} — процент", v)
    props[f"c{n}t"] = s(f"Строка {n} — компонент", t)
    props[f"c{n}d"] = s(f"Строка {n} — пояснение", d)
    lis += f'{{{{#if settings.c{n}t}}}}<li><span class="ls-conc__v">{{{{settings.c{n}v}}}}</span><div><div class="ls-conc__n">{{{{settings.c{n}t}}}}</div><div class="ls-conc__d">{{{{settings.c{n}d}}}}</div></div></li>{{{{/if}}}}\n'
SECTIONS['LS · Что внутри'] = dict(
    html=f"""<div class="ls-sec ls-deep" id="inside"><div class="ls-wrap ls-label">
  <div>
    <div class="ls-mark" aria-hidden="true">{{{{settings.mark}}}}<sup>{{{{settings.markSup}}}}</sup></div>
    <h2 class="ls-h2">{{{{settings.title}}}}</h2>
    <p class="ls-lead">{{{{settings.lead}}}}</p>
  </div>
  <ul class="ls-conc">
{lis}  </ul>
</div></div>""",
    css=BASE + """
.ls-label{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:72px;align-items:start}
.ls-mark{font-family:inherit;font-size:clamp(120px,17vw,230px);line-height:.8;color:#e8eaed;letter-spacing:-.02em;margin:8px 0 28px}
.ls-mark sup{font-size:.42em;vertical-align:top;position:relative;top:.06em;margin-left:.02em;line-height:1}
.ls-conc{list-style:none;border-top:1px solid #3a3e44}
.ls-conc li{display:grid;grid-template-columns:7.2em minmax(0,1fr);gap:24px;align-items:baseline;padding:18px 0;border-bottom:1px solid #24272b}
.ls-conc__v{font-size:34px;line-height:1;color:#fff;white-space:nowrap}
.ls-conc__n{color:#fff;font-weight:500}
.ls-conc__d{color:#a7abb1;font-size:15px}
@media(max-width:900px){.ls-label{grid-template-columns:1fr;gap:36px}.ls-mark{margin-bottom:8px}.ls-conc li{grid-template-columns:5.4em minmax(0,1fr);gap:14px}.ls-conc__v{font-size:28px}}
""", schema=schema(props))

# 4. Как применять
steps = [("Вечером очистите кожу", "Сыворотка работает ночью — наносите её последним шагом перед сном."),
         ("Нанесите немного средства", "Распределите на лицо и шею лёгкими движениями до полного впитывания. Крем после не нужен."),
         ("Утром — солнцезащитный крем", "Ретинол делает кожу чувствительнее к солнцу, поэтому днём защищайте её SPF.")]
props = {"title": s("Заголовок", "Как применять")}
lis = ''
for n, (t, d) in enumerate(steps, 1):
    props[f"s{n}t"] = s(f"Шаг {n} — заголовок", t)
    props[f"s{n}d"] = ta(f"Шаг {n} — текст", d)
    lis += f'{{{{#if settings.s{n}t}}}}<li><b>{{{{settings.s{n}t}}}}</b><span>{{{{settings.s{n}d}}}}</span></li>{{{{/if}}}}\n'
SECTIONS['LS · Как применять'] = dict(
    html=f"""<div class="ls-sec" id="use"><div class="ls-wrap">
  <h2 class="ls-h2">{{{{settings.title}}}}</h2>
  <ol class="ls-steps">
{lis}  </ol>
</div></div>""",
    css=BASE + """
.ls-steps{list-style:none;display:grid;grid-template-columns:repeat(3,1fr);gap:40px;counter-reset:s;margin-top:44px!important}
.ls-steps li{counter-increment:s;border-top:1px solid #3a3e44;padding-top:22px}
.ls-steps li:before{content:counter(s);font-size:44px;line-height:1;display:block;margin-bottom:18px;color:#8c9096}
.ls-steps b{display:block;font-weight:500;color:#fff;margin-bottom:6px}
.ls-steps span{color:#b9bcc1}
@media(max-width:900px){.ls-steps{grid-template-columns:1fr;gap:28px}}
""", schema=schema(props))

# 5. Система 1–3
props = {"title": s("Заголовок", "Система «1–3»"),
         "lead": ta("Подзаголовок", "Сыворотка — первый шаг. Следующие средства системы уже в работе: подпишитесь на наш Telegram-канал, и вы первыми узнаете о запуске."),
         "p1img": s("Товар 1 — фото (ссылка)", IMG + '20900992/7tq54m4kbb42nw7npvjgp4vml2f2fgkd/x640'),
         "p1tag": s("Товар 1 — метка", "В продаже"), "p1t": s("Товар 1 — название", "Сыворотка с ретинолом 0,3%"),
         "p1m": s("Товар 1 — цена и объём", "3 000 ₽ · 30 мл"), "p1b": s("Товар 1 — кнопка", "Купить"), "p1u": s("Товар 1 — ссылка", PROD),
         "p2word": s("Товар 2 — слово на плашке", "SPF"), "p2t": s("Товар 2 — название", "Лёгкий SPF"),
         "p3word": s("Товар 3 — слово на плашке", "Полишер"), "p3t": s("Товар 3 — название", "Мягкий полишер"),
         "soonTag": s("Метка «скоро»", "Скоро"), "soonM": s("Подпись «скоро»", "Цена — при запуске"),
         "soonB": s("Кнопка «скоро»", "Узнать о запуске"), "soonU": s("Ссылка кнопки «скоро»", "https://t.me/beauty_startup_story")}
soon = lambda n: f"""<article class="ls-sp"><div class="ls-sp__pic ls-sp__pic--soon"><span class="ls-sp__word">{{{{settings.p{n}word}}}}</span><span class="ls-tag ls-tag--s">{{{{settings.soonTag}}}}</span></div><div class="ls-sp__b"><div class="ls-sp__t">{{{{settings.p{n}t}}}}</div><div class="ls-sp__m">{{{{settings.soonM}}}}</div><div class="ls-sp__act"><a class="ls-out" href="{{{{settings.soonU}}}}" target="_blank" rel="noopener">{svg('bell')}{{{{settings.soonB}}}}</a></div></div></article>"""
SECTIONS['LS · Система 1–3'] = dict(
    html=f"""<div class="ls-sec ls-deep" id="system"><div class="ls-wrap">
  <h2 class="ls-h2">{{{{settings.title}}}}</h2>
  <p class="ls-lead">{{{{settings.lead}}}}</p>
  <div class="ls-sys">
    <article class="ls-sp"><div class="ls-sp__pic"><img src="{{{{settings.p1img}}}}" alt="{{{{settings.p1t}}}}" loading="lazy"><span class="ls-tag">{{{{settings.p1tag}}}}</span></div><div class="ls-sp__b"><div class="ls-sp__t">{{{{settings.p1t}}}}</div><div class="ls-sp__m">{{{{settings.p1m}}}}</div><div class="ls-sp__act"><a class="ls-btn" href="{{{{settings.p1u}}}}">{{{{settings.p1b}}}}</a></div></div></article>
    {soon(2)}
    {soon(3)}
  </div>
</div></div>""",
    css=BASE + """
.ls-sys{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:44px}
.ls-sp{border:1px solid #24272b;border-radius:4px;overflow:hidden;display:flex;flex-direction:column;background:#07080a}
.ls-sp__pic{aspect-ratio:1/1;background:#0d0e10;position:relative;overflow:hidden}
.ls-sp__pic img{width:100%;height:100%;object-fit:cover;object-position:50% 100%;display:block}
.ls-sp__pic--soon{display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 45%,#16181c,#050506 70%)}
.ls-sp__word{font-size:clamp(28px,3.4vw,44px);color:#3b3f46;letter-spacing:.08em;text-transform:uppercase}
.ls-tag{position:absolute;top:14px;left:14px;font-size:13px;line-height:1.4;padding:5px 11px;border-radius:999px;background:#e8eaed;color:#000}
.ls-tag--s{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.35)}
.ls-sp__b{padding:20px;display:flex;flex-direction:column;gap:6px;flex:1}
.ls-sp__t{font-weight:500;color:#fff}
.ls-sp__m{color:#8c9096;font-size:15px;margin-bottom:12px}
.ls-sp__act{margin-top:auto}
.ls-out{display:inline-flex;align-items:center;gap:8px;color:#fff!important;text-decoration:none!important;border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:12px 18px;font-size:15px}
.ls-out:hover{border-color:#fff}
@media(max-width:900px){.ls-sys{grid-template-columns:1fr}.ls-sp__pic{aspect-ratio:16/10}}
""", schema=schema(props))

# 6. Вопросы
faq = [("Подойдёт, если я раньше не пользовалась ретинолом?", "Да, сыворотка подходит новичкам. Ретинол в липосомах высвобождается постепенно, а пантенол и центелла успокаивают кожу. Начните с вечернего нанесения и обязательно используйте SPF днём."),
       ("Нужен ли крем после сыворотки?", "Нет. Гиалуронат, глицерин, сквалан и комплекс NMF уже увлажняют кожу, а ниацинамид и гликосфинголипиды поддерживают барьер."),
       ("Для какого типа кожи?", "Для всех типов кожи и любого возраста. Сыворотка не содержит тяжёлых масел и не забивает поры."),
       ("Почему флакон чёрный?", "Ретинол разрушается на свету и от кислорода. Плотный чёрный флакон и airless-дозатор сохраняют его до последней капли."),
       ("", ""), ("", "")]
props = {"title": s("Заголовок", "Вопросы")}
lis = ''
for n, (q, a) in enumerate(faq, 1):
    props[f"q{n}"] = s(f"Вопрос {n}", q)
    props[f"a{n}"] = ta(f"Ответ {n}", a)
    lis += f'{{{{#if settings.q{n}}}}}<details><summary>{{{{settings.q{n}}}}} {CHEV}</summary><p>{{{{settings.a{n}}}}}</p></details>{{{{/if}}}}\n'
SECTIONS['LS · Вопросы'] = dict(
    html=f"""<div class="ls-sec" id="faq"><div class="ls-wrap"><div class="ls-faq">
  <h2 class="ls-h2">{{{{settings.title}}}}</h2>
{lis}</div></div></div>""",
    css=BASE + """
.ls-faq{max-width:760px}
.ls-faq details{border-top:1px solid #24272b}
.ls-faq details:last-of-type{border-bottom:1px solid #24272b}
.ls-faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 0;font-weight:500;color:#fff}
.ls-faq summary::-webkit-details-marker{display:none}
.ls-faq summary svg{transition:transform .2s}
.ls-faq details[open] summary svg{transform:rotate(180deg)}
.ls-faq details p{color:#b9bcc1;padding:0 0 18px;font-size:16px}
""", schema=schema(props))

if __name__ == '__main__':
    os.makedirs('out', exist_ok=True)
    for i, (name, sec) in enumerate(SECTIONS.items()):
        json.dump({"name": name, "html": sec['html'], "css": sec['css'].strip(),
                   "schema": json.dumps(sec['schema'], ensure_ascii=False, indent=2)},
                  open(f'out/{i}.json', 'w'), ensure_ascii=False)
        print(i, name, len(sec['html']), len(sec['css']))
