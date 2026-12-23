#!/usr/bin/env python3
"""Pawsitive Care (pawsitivecare.de): страницы превью в clients/pawsitivecare/.

Запуск: python3 tools/pawsitivecare/build.py
Фото и иконки — с CDN Тильды из проекта клиента (thb — уменьшенные, optim — webp).
"""
import json
import os

ROOT = os.path.join(os.path.dirname(__file__), '..', '..', 'clients', 'pawsitivecare')
V = '13'

TEL, TEL_TXT = '+4917641470109', '+49 176 41470109'
WA = 'https://wa.me/4917641470109'
MAIL = 'info@pawsitivecare.de'
IG = 'https://www.instagram.com/pawsitivecare.de/'
FB = 'https://www.facebook.com/share/1A68Zzefbi/'
SVG_IG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>'
SVG_FB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.5c0-.3.2-.5.5-.5z"/></svg>'
LIVE = 'https://pawsitivecare.de'


def thb(id_, name, w):
    return f'https://thb.tildacdn.com/{id_}/-/resize/{w}x/{name}'


def webp(id_, name):
    return f'https://optim.tildacdn.com/{id_}/-/format/webp/{name}.webp'


IMG = {
    'logo': ('tila6132-3130-4839-b439-633362303130', 'Logo_Header.png'),
    'hero': ('tila6139-3935-4539-a330-646336333232', 'Hund_und_Katze.png'),
    'band': ('tila3531-6439-4866-a466-646663383139', 'ChatGPT-Bild_8_Dez_2.png'),
    'about': ('tila6337-6430-4462-b861-623661306365', '2F9894A5-C484-4434-8.jpeg'),
    'dog': ('tila3864-6633-4663-b634-333137663163', '2026-05-04_17-49-42.jpeg'),
    'cat': ('tila3934-6561-4066-b866-376361636462', 'EF8FDDC8-2A63-4E65-A.jpeg'),
    'hunde': ('tila3931-3937-4031-b266-373931643564', '3B94AB11-09B0-4321-B.jpeg'),
    'katzen': ('tila6665-3931-4534-a239-656264653162', 'IMG_4890.jpeg'),
    'anna': ('tila6234-6263-4637-b631-313663646464', 'IMG_6401.jpeg'),
    'kid': ('tila3437-3865-4531-b733-616439613533', 'Eingesetzt_12_12_202.jpg'),
    'vet': ('tila6633-3131-4435-b238-366533613934', '723E23EC-0BF6-4EE8-9.jpeg'),
    'note': ('tila6530-3438-4236-b132-343638393132', 'Du_musst_nicht_allei.png'),
    'hpaw': ('tila3735-3163-4035-a333-306362363731', 'hpaw.png'),
}
ICON = {
    'ort': ('tila6539-3933-4637-a165-363738613236', 'Ortonline.png'),
    'medal': ('tila6561-3231-4639-b164-336664313733', 'Medal.png'),
    'blatt': ('tila3530-6539-4832-a534-353932623363', 'Blat.png'),
    'steth': ('tila3534-3135-4563-b861-646439393339', 'Fonendoskop.png'),
    'dog': ('tila6461-3137-4135-b935-366630396461', 'dog.png'),
    'leine': ('tila3265-3434-4739-b162-383363386231', 'leine.png'),
    'sadcat': ('tila3732-3961-4538-a636-326462613162', 'sadcat.png'),
    '2cats': ('tila6439-3763-4834-b838-373235343135', '2cats.png'),
    'post': ('tila6262-6663-4638-a237-636538343034', 'post.png'),
    'lupe': ('tila6639-3961-4431-a632-653062313136', 'lupe.png'),
    'plan': ('tila3435-6136-4134-b861-393662333732', 'plan.png'),
    'chat': ('tila6330-6663-4530-b362-626463616137', 'chat.png'),
    'angry_dog': ('tila3866-3761-4364-b565-373666393834', 'angry_dog.png'),
    'blitz': ('tila6461-3662-4562-b436-643533343130', 'blitz.png'),
    'alleine': ('tila3236-3061-4430-b361-313137646333', 'alleine.png'),
    'pfote_herz': ('tila3836-3562-4330-a564-303938326463', 'pfote_herz.png'),
    'study': ('tila3731-3538-4238-b331-613761623634', 'study.png'),
    'leine2': ('tila6362-3532-4733-b266-383432393132', 'leine2.png'),
    'bellen': ('tila3631-3939-4864-a332-363732393738', 'bellen.png'),
    'selfcontroll': ('tila3735-6162-4238-b836-646564386336', 'selfcontroll.png'),
    'new_cat': ('tila3838-3535-4165-b066-623639326230', 'new_cat.png'),
    'kratz': ('tila3538-6534-4334-b464-626661343839', 'kratz.png'),
    'catplay': ('tila3163-3264-4538-a339-353239336364', 'catplay.png'),
    '2cat': ('tila3362-3432-4537-a634-306130663464', '2cat.png'),
    'litter': ('tila3832-3335-4233-b762-633161616238', 'litter.png'),
    'angrycat': ('tila3137-6664-4036-b730-326465666531', 'angrycat.png'),
    'calm_dog': ('tila3335-6338-4230-b039-343362663164', 'calm_dog.png'),
    'pawgreen': ('tila3238-3461-4765-b536-393233323963', 'pawgreen.png'),
}

ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m-5-6 6 6-6 6"/></svg>'
SVG_TEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 3.5h2.6l1.4 4-2 1.3a12 12 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/></svg>'
SVG_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9.2 8.6c.2 2.8 3 5.6 6 6l.9-1.6-2-1-.8.8a4.6 4.6 0 0 1-2.3-2.3l.8-.8-1-2z"/></svg>'
SVG_MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/></svg>'

PAGES = [('', 'Startseite'), ('hunde/', 'Hunde'), ('katzen/', 'Katzen'), ('ueber-mich/', 'Über mich')]


BBOX = {k: [int(x) for x in v.split(',')] for k, v in json.loads('{"ort":"320,213,86,47,232,179","medal":"320,315,71,53,247,268","blatt":"320,213,101,29,221,188","steth":"320,213,90,31,226,182","dog":"320,213,74,22,236,194","leine":"320,213,58,22,258,198","sadcat":"320,320,30,98,287,254","2cats":"320,213,21,31,297,188","post":"320,292,60,91,259,221","lupe":"320,320,59,60,259,266","plan":"320,320,91,65,228,255","chat":"320,320,51,82,260,249","angry_dog":"320,320,49,85,264,243","blitz":"320,320,113,66,206,257","alleine":"320,320,70,94,249,240","pfote_herz":"320,320,73,90,242,241","study":"320,320,62,100,256,227","leine2":"320,320,45,84,276,238","bellen":"320,320,61,89,258,242","selfcontroll":"320,320,69,109,246,221","new_cat":"320,320,50,65,277,269","kratz":"320,320,40,58,281,272","catplay":"320,320,25,52,293,265","2cat":"320,320,34,87,284,253","litter":"320,320,25,112,286,237","angrycat":"320,320,31,48,286,281","calm_dog":"320,320,66,88,265,241","pawgreen":"320,213,86,44,232,170"}').items()}


def icon(key, fill=0.62):
    """Иконка по центру своего квадрата: рисунок одного размера, где бы он ни лежал в PNG."""
    i, n = ICON[key]
    W, H, x0, y0, x1, y1 = BBOX[key]
    k = fill / max(x1 - x0, y1 - y0)
    w = W * k * 100
    left = 50 - (x0 + x1) / 2 * k * 100
    top = 50 - (y0 + y1) / 2 * k * 100
    return (f'<img src="{thb(i, n, 300)}" width="{W}" height="{H}" alt="" loading="lazy" '
            f'style="width:{w:.1f}%;left:{left:.1f}%;top:{top:.1f}%">')


def header(R, active):
    nav = '\n'.join(f'      <a href="{R}{p or "./"}"{" aria-current=\"page\"" if p == active else ""}>{t}</a>' if p else
                    f'      <a href="{R or "./"}"{" aria-current=\"page\"" if p == active else ""}>{t}</a>' for p, t in PAGES)
    mnav = '\n'.join(f'      <a class="pc-menu__l" href="{(R + p) if p else (R or "./")}"{" aria-current=\"page\"" if p == active else ""}>{t}</a>' for p, t in PAGES)
    here = (R + active) if active else (R or './')
    lang = (f'<a href="{here}" aria-current="true" lang="de" hreflang="de">DE</a>\n      <a href="{R or "./"}en/{active}" lang="en" hreflang="en">EN</a>\n'
            f'      <a href="{R or "./"}ru/{active}" lang="ru" hreflang="ru">RU</a>')
    i, n = IMG['logo']
    return f'''<header class="pc-h">
  <div class="pc-w pc-h__in">
    <a class="pc-logo" href="{R or './'}" aria-label="Pawsitive Care – Startseite"><img src="{thb(i, n, 600)}" width="180" height="60" alt="Pawsitive Care – Animal Behavior &amp; Psychology"></a>
    <nav class="pc-nav" aria-label="Hauptmenü">
{nav}
    </nav>
    <div class="pc-lang" aria-label="Sprache">
      {lang}
    </div>
    <a class="pc-btn pc-btn--sm pc-h__cta" href="#anfrage">Anfrage senden</a>
    <button class="pc-burger" type="button" aria-expanded="false" aria-controls="pc-menu" aria-label="Menü öffnen"><span></span></button>
  </div>
</header>
<div class="pc-menu" id="pc-menu" hidden>
    <nav aria-label="Menü">
{mnav}
    </nav>
    <div class="pc-lang pc-lang--m" aria-label="Sprache">
      {lang}
    </div>
    <a class="pc-btn" href="#anfrage">Kostenloses Erstgespräch vereinbaren</a>
    <div class="pc-menu__c">
      <a href="tel:{TEL}">{TEL_TXT}</a>
      <a href="mailto:{MAIL}">{MAIL}</a>
      <a href="{IG}" target="_blank" rel="noopener">Instagram</a>
      <a href="{FB}" target="_blank" rel="noopener">Facebook</a>
    </div>
</div>'''


def contact(tier='Hund'):
    opts = [('Hund', 'Hund'), ('Katze', 'Katze'), ('Hund und Katze', 'Beide')]
    radios = '\n'.join(f'            <label><input type="radio" name="tier" value="{v}"{" checked" if v == tier else ""}><span>{t}</span></label>' for v, t in opts)
    i, n = IMG['band']
    return f'''  <section class="pc-contact" id="anfrage">
    <div class="pc-band">
      <picture>
        <source type="image/webp" srcset="{webp(i, n)}">
        <img src="{thb(i, n, 1200)}" width="1680" height="560" alt="Zwei Hunde sitzen nebeneinander und blicken über eine Wiese" loading="lazy">
      </picture>
    </div>
    <div class="pc-w">
      <div class="pc-contact__txt">
        <h2 class="pc-h2">Der erste Schritt zu einem entspannten Zusammenleben beginnt mit einem Gespräch</h2>
        <p>Das Erstgespräch ist kostenlos. Erzähl mir kurz von deiner Situation – ich rufe dich an und wir machen einen Termin aus.</p>
        <div class="pc-chips">
          <a class="pc-chip" href="tel:{TEL}">{SVG_TEL}{TEL_TXT}</a>
          <a class="pc-chip" href="{WA}" target="_blank" rel="noopener">{SVG_WA}WhatsApp</a>
          <a class="pc-chip" href="mailto:{MAIL}">{SVG_MAIL}{MAIL}</a>
          <a class="pc-chip" href="{IG}" target="_blank" rel="noopener">{SVG_IG}Instagram</a>
          <a class="pc-chip" href="{FB}" target="_blank" rel="noopener">{SVG_FB}Facebook</a>
        </div>
      </div>
      <div class="pc-formcard">
        <form class="pc-form" novalidate>
          <div class="pc-row">
            <div class="pc-field"><label for="pc-name">Dein Name *</label><input id="pc-name" name="name" autocomplete="name" required></div>
            <div class="pc-field"><label for="pc-tel">Telefon für den Rückruf *</label><input id="pc-tel" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+49 …" required></div>
          </div>
          <div class="pc-field"><label for="pc-mail">E-Mail</label><input id="pc-mail" name="email" type="email" autocomplete="email"></div>
          <fieldset class="pc-field pc-seg">
            <legend>Es geht um</legend>
{radios}
          </fieldset>
          <div class="pc-field"><label for="pc-msg">Was beschäftigt dich?</label><textarea id="pc-msg" name="message" rows="4" placeholder="{'Zum Beispiel: Meine Katze geht nicht mehr aufs Katzenklo …' if tier == 'Katze' else 'Zum Beispiel: Mein Hund bellt, wenn er allein bleibt …'}"></textarea></div>
          <label class="pc-check"><input type="checkbox" name="consent" required><span>Ich habe die <a href="{LIVE}/datenschutz" target="_blank" rel="noopener">Datenschutzerklärung</a> gelesen und bin einverstanden, dass meine Angaben zur Bearbeitung meiner Anfrage verwendet werden. *</span></label>
          <button class="pc-btn" type="submit">Kostenloses Erstgespräch anfragen</button>
          <p class="pc-note">* Pflichtfelder. Deine Daten werden nur für die Antwort auf deine Anfrage genutzt.</p>
        </form>
        <div class="pc-ok" hidden>
          <h3>Danke für deine Nachricht!</h3>
          <p>Deine Anfrage ist angekommen. Ich melde mich so bald wie möglich bei dir.</p>
        </div>
      </div>
    </div>
  </section>'''


def footer(R):
    links = '\n'.join(f'      <a href="{(R + p) if p else (R or "./")}">{t}</a>' for p, t in PAGES)
    i, n = IMG['logo']
    return f'''<footer class="pc-f">
  <div class="pc-w pc-f__in">
    <div class="pc-f__brand">
      <img src="{thb(i, n, 600)}" width="180" height="60" alt="Pawsitive Care" loading="lazy">
      <p>Tierpsychologie &amp; Verhaltensberatung für Hunde und Katzen – vor Ort in Berlin, online deutschlandweit.</p>
    </div>
    <nav class="pc-f__col" aria-label="Seiten">
      <b>Seiten</b>
{links}
    </nav>
    <div class="pc-f__col">
      <b>Kontakt</b>
      <a href="tel:{TEL}">{TEL_TXT}</a>
      <a href="{WA}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="mailto:{MAIL}">{MAIL}</a>
      <a href="{IG}" target="_blank" rel="noopener">Instagram</a>
      <a href="{FB}" target="_blank" rel="noopener">Facebook</a>
      <span>14197 Berlin</span>
    </div>
  </div>
  <div class="pc-w pc-f__bottom">
    <span>© 2026 Pawsitive Care · Anna Pikaleva</span>
    <nav aria-label="Rechtliches"><a href="{LIVE}/impressum">Impressum</a><a href="{LIVE}/datenschutz">Datenschutz</a><a href="{LIVE}/agb">AGB</a></nav>
    <span>Mit Herz entwickelt vom Studio <a href="https://redritmo.com/" target="_blank" rel="noopener">RedRitmo</a></span>
  </div>
</footer>'''


def page(R, active, title, desc, body, tier='Hund'):
    return f'''<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="preconnect" href="https://thb.tildacdn.com">
<link rel="preconnect" href="https://optim.tildacdn.com">
<link rel="stylesheet" href="{R}pc.css?v={V}">
</head>
<body class="pc">

{header(R, active)}

<main>
{body}

{contact(tier)}
</main>

{footer(R)}

<script src="{R}pc.js?v={V}"></script>
</body>
</html>
'''


def steps(whose):
    items = [('post', 'Erstkontakt', 'Du erzählst mir kurz von deiner Situation. Ich rufe dich an und wir machen einen Termin aus.'),
             ('lupe', 'Anamnese &amp; Verhaltensanalyse', f'Wir besprechen alles im Detail und schauen uns das Verhalten {whose} genau an.'),
             ('plan', 'Individueller Plan', 'Du erhältst konkrete Empfehlungen und passende Trainingsmaßnahmen.'),
             ('chat', 'Begleitung', 'Ich unterstütze euch im Alltag – so lange, wie ihr es braucht.')]
    li = '\n'.join(f'        <li><span class="pc-ic pc-ic--lg">{icon(k)}</span><span class="pc-steps__n">Schritt {n}</span><h3>{h}</h3><p>{t}</p></li>'
                   for n, (k, h, t) in enumerate(items, 1))
    return f'''  <section class="pc-sec pc-steps-sec">
    <div class="pc-w">
      <h2 class="pc-h2 pc-c">So läuft die Beratung ab</h2>
      <ol class="pc-steps">
{li}
      </ol>
    </div>
  </section>'''



GMAPS = 'https://maps.app.goo.gl/D6puNB5MjWRr5jjs8'
REVIEWS = [
    ('Elizaveta P.', 'Ich habe lange gezögert, mich zu melden — ich dachte, es würde sich von selbst lösen. Mein Kater fing an, seine Katzentoilette zu ignorieren, und keine meiner Versuche, die Situation zu verbessern, hat geholfen. Nach der Beratung bei Pawsitive Care hat sich alles verändert: Die Expertin hat das Verhalten meines Katers analysiert, erklärt, was genau mit ihm los ist und wie ich richtig darauf reagieren kann. Kein Urteil, nur Unterstützung und konkrete Ratschläge. Jetzt läuft alles mit der Toilette wieder perfekt, und ich verstehe meinen kleinen Gefährten ein bisschen besser. Vielen herzlichen Dank!'),
    ('Meyve', 'Absolute Herzensempfehlung! Wir mussten unsere Katze aus persönlichen Gründen leider abgeben – ein Schritt, der uns sehr schwergefallen ist. Über Freunde, deren Katze bei ihr im Training ist, sind wir auf sie aufmerksam geworden. Und man sieht wirklich sofort die positiven Veränderungen an den Tieren durch ihr Training! Sie hat sich um unsere Katze gekümmert, als wäre es ihr eigenes Tier, und die Vermittlung lief einfach perfekt. Wer eine empathische, fachlich hervorragende und rundum engagierte Unterstützung sucht, ist hier in den allerbesten Händen. Danke von Herzen! ❤️'),
    ('Kseniya S.', 'Wir hatten so eine tolle Erfahrung mit Anna! Sie hat uns geholfen, den Raum für unsere Katzen neu zu denken und das Problem zu lösen, dass unsere Katze ihr Katzenklo gemieden hat – ihre Tipps haben super geklappt und es läuft wieder. Außerdem waren ihre tiermedizinischen Kenntnisse richtig hilfreich. Sie findet schnell einen Draht zu Tieren, ist fachlich top und liebt Tiere einfach von Herzen. Klare Empfehlung von uns!'),
]
STARS = '<span class="pc-stars" aria-label="5 von 5 Sternen">★★★★★</span>'


def reviews():
    cards = '\n'.join(f'        <figure class="pc-rev"><div class="pc-rev__top">{STARS}<span class="pc-rev__g">Google</span></div><blockquote>{t}</blockquote><figcaption>{n}</figcaption></figure>' for n, t in REVIEWS)
    return f'''  <section class="pc-sec pc-revs">
    <div class="pc-w">
      <h2 class="pc-h2 pc-c">Was meine Kundinnen und Kunden sagen</h2>
      <p class="pc-sub pc-c"><b class="pc-score">5,0</b> {STARS}</p>
      <div class="pc-revs__grid">
{cards}
      </div>
      <div class="pc-c pc-revs__more"><a class="pc-btn pc-btn--ghost" href="{GMAPS}" target="_blank" rel="noopener">Alle Bewertungen auf Google</a></div>
    </div>
  </section>'''

# ---------- Startseite ----------
def home():
    R = ''
    hi, hn = IMG['hero']
    feats = [('ort', 'Beratung vor Ort in Berlin, online deutschlandweit'), ('medal', 'Zertifizierte Tierpsychologin und Hundetrainerin'),
             ('blatt', 'Individueller und ganzheitlicher Ansatz'), ('steth', 'Veterinärmedizinische Expertise')]
    probs = [('dog', 'Angst, Überforderung und Probleme beim Alleinbleiben'), ('leine', 'Stressige Spaziergänge und Begegnungen'),
             ('sadcat', 'Unsauberkeit, Rückzug oder aggressives Verhalten'), ('2cats', 'Konflikte zwischen mehreren Katzen')]
    ni, nn = IMG['note']
    ai, an = IMG['about']
    di, dn = IMG['dog']
    ci, cn = IMG['cat']
    f = '\n'.join(f'      <li><span class="pc-ic">{icon(k)}</span><span>{t}</span></li>' for k, t in feats)
    p = '\n'.join(f'        <li><span class="pc-ic pc-ic--plain">{icon(k, 0.86)}</span><p>{t}</p></li>' for k, t in probs)
    body = f'''  <section class="pc-hero">
    <div class="pc-w pc-hero__in">
      <div class="pc-hero__txt">
        <p class="pc-kicker">Tierpsychologie &amp; Verhaltensberatung für Hunde und Katzen</p>
        <h1><span>Verhalten verstehen</span> <span class="pc-t">Vertrauen stärken</span></h1>
        <p class="pc-lead">Ich helfe dir, dein Tier besser zu verstehen und eine starke, vertrauensvolle Beziehung aufzubauen.</p>
        <div class="pc-cta">
          <a class="pc-btn" href="#anfrage">Kostenloses Erstgespräch vereinbaren</a>
          <a class="pc-btn pc-btn--ghost" href="#leistungen">Leistungen und Preise entdecken</a>
        </div>
      </div>
      <figure class="pc-hero__img">
        <picture>
          <source type="image/webp" srcset="{webp(hi, hn)}">
          <img src="{thb(hi, hn, 1200)}" width="1672" height="941" alt="Hund und Katze liegen entspannt nebeneinander auf dem Teppich" fetchpriority="high">
        </picture>
      </figure>
    </div>
  </section>

  <section class="pc-feats" aria-label="Was mich auszeichnet">
    <ul class="pc-w pc-feats__in">
{f}
    </ul>
  </section>

  <section class="pc-sec pc-probs">
    <div class="pc-w">
      <div class="pc-probs__head">
        <h2 class="pc-h2">Wenn das Zusammenleben zur Herausforderung wird …</h2>
        <img class="pc-probs__note" src="{thb(ni, nn, 860)}" width="1680" height="714" alt="Du musst damit nicht alleine bleiben." loading="lazy">
      </div>
      <ul class="pc-probs__grid">
{p}
      </ul>
    </div>
  </section>

  <section class="pc-sec pc-about">
    <div class="pc-w pc-about__in">
      <figure class="pc-about__img">
        <img src="{thb(ai, an, 860)}" width="1024" height="768" alt="Anna Pikaleva mit einem schwarzen Hund auf dem Arm im Park" loading="lazy">
      </figure>
      <div class="pc-about__txt">
        <p class="pc-kicker">Über mich – Anna Pikaleva</p>
        <h2 class="pc-h2">Tierliebe, die von Herzen kommt</h2>
        <p>Ich bin Anna – und Tiere begleiten mich schon mein ganzes Leben.</p>
        <p>Mein beruflicher Weg verbindet Tiermedizin, Kynologie und Tierpsychologie.</p>
        <p>Heute unterstütze ich Hunde- und Katzenhalter dabei, die Ursachen von Verhaltensproblemen zu verstehen und nachhaltige Veränderungen im Alltag zu erreichen.</p>
        <a class="pc-btn pc-btn--ghost" href="ueber-mich/">Mehr über mich</a>
      </div>
    </div>
  </section>

  <section class="pc-sec pc-serv" id="leistungen">
    <div class="pc-w">
      <h2 class="pc-h2 pc-c">Leistungen und Preise</h2>
      <p class="pc-sub pc-c">Für wen suchst du Unterstützung? Auf der jeweiligen Seite findest du alle Angebote mit Ablauf und Preisen.</p>
      <div class="pc-serv__grid">
        <a class="pc-card" href="hunde/">
          <img src="{thb(di, dn, 600)}" width="1680" height="2231" alt="Schwarzer Hund liegt entspannt im Gras" loading="lazy">
          <div class="pc-card__b">
            <h3>Hunde</h3>
            <ul class="pc-ticks">
              <li>Haltungsberatung</li>
              <li>Verhaltensberatung</li>
              <li>Hundetraining</li>
            </ul>
            <span class="pc-more">Zur Hundeberatung {ARROW}</span>
          </div>
        </a>
        <a class="pc-card pc-card--sage" href="katzen/">
          <img src="{thb(ci, cn, 600)}" width="1330" height="2364" alt="Getigerte Katze sitzt am Fenster" loading="lazy">
          <div class="pc-card__b">
            <h3>Katzen</h3>
            <ul class="pc-ticks">
              <li>Haltungsberatung</li>
              <li>Verhaltensberatung</li>
              <li>Mehrkatzenhaushalt</li>
            </ul>
            <span class="pc-more">Zur Katzenberatung {ARROW}</span>
          </div>
        </a>
      </div>
    </div>
  </section>

{reviews()}

{steps('deines Tieres')}'''
    return page(R, '', 'Tierpsychologie &amp; Verhaltensberatung für Hunde und Katzen in Berlin – Pawsitive Care',
                'Anna Pikaleva – Tierpsychologin und Hundetrainerin mit veterinärmedizinischem Hintergrund. Verhaltensberatung für Hunde und Katzen in Berlin und online deutschlandweit. Kostenloses Erstgespräch.', body)


# ---------- Hunde / Katzen ----------
def price_rows(rows):
    out = []
    for name, note, val in rows:
        n = f'<small>{note}</small>' if note else ''
        out.append(f'            <li><span><b>{name}</b>{n}</span><span class="pc-pr">{val}</span></li>')
    return '\n'.join(out)


def offer(title, desc, items, rows, featured=False, pack=None):
    ticks = '\n'.join(f'              <li>{t}</li>' for t in items)
    inner = f'''            <ul class="pc-ticks">
{ticks}
            </ul>'''
    if pack:
        ptitle, pitems = pack[0], pack[1]
        plead = f'\n              <p class="pc-pack__lead">{pack[2]}</p>' if len(pack) > 2 else ''
        pt = '\n'.join(f'                <li>{t}</li>' for t in pitems)
        inner = f'''            <div class="pc-pack">
              <b>{ptitle}</b>{plead}
              <ul class="pc-ticks">
{pt}
              </ul>
            </div>'''
    return f'''        <article class="pc-offer{' pc-offer--main' if featured else ''}">
          <div class="pc-offer__b">
            <h3>{title}</h3>
            <p>{desc}</p>
{inner}
          </div>
          <ul class="pc-prices">
{price_rows(rows)}
          </ul>
        </article>'''


def species(kind):
    dog = kind == 'hund'
    R = '../'
    hi, hn = IMG['hunde' if dog else 'katzen']
    help_items = ([('blitz', 'Angst, Unsicherheit und Stress'), ('angry_dog', 'Aggressionsverhalten (z.&nbsp;B. gegenüber Menschen oder Hunden)'),
                   ('leine2', 'Leinenreaktivität und schwierige Begegnungen'), ('alleine', 'Trennungsstress und Alleinbleiben'),
                   ('selfcontroll', 'Frustration und Impulskontrolle'), ('bellen', 'Übermäßiges Bellen und andere Auffälligkeiten'),
                   ('study', 'Alltagstraining, Orientierung und Welpentraining'), ('pfote_herz', 'Individuelle Herausforderungen im Zusammenleben')]
                  if dog else
                  [('blitz', 'Stress, Rückzug und Ängstlichkeit'), ('angrycat', 'Aggressionsverhalten (z.&nbsp;B. gegenüber Menschen)'),
                   ('litter', 'Unsauberkeit (Urinieren oder Kotabsatz außerhalb der Katzentoilette)'), ('kratz', 'Unerwünschtes Kratzen und Markieren'),
                   ('2cat', 'Konflikte zwischen Katzen'), ('catplay', 'Nächtliche Aktivität und Übererregung'),
                   ('study', 'Langeweile und Unterforderung'), ('new_cat', 'Veränderungen im Alltag (z.&nbsp;B. Umzug, neue Tiere oder Familienzuwachs)')])
    hl = '\n'.join(f'        <li><span class="pc-ic pc-ic--lg">{icon(k)}</span><p>{t}</p></li>' for k, t in help_items)
    who = 'deinem Hund' if dog else 'deiner Katze'
    basic_items = ['Haltung und Zusammenleben', 'Ernährung und Fütterung', 'Pflege und Beschäftigung', 'Körpersprache verstehen',
                   'Eingewöhnung und Anpassung', 'Weitere allgemeine Fragen']
    # 14.12 Анна прислала колонку: «Erstberatung (ca. 4 Stunden) inklusive» + список, «Feedback-Termine»; цены — как на сайте
    pack = ('Einsteigerpaket', ['ausführlicher Anamnese', 'Termin vor Ort oder online', 'Verhaltensanalyse',
                                'Erstellung eines Therapieplans', 'Begleitung durch 3 Feedback-Termine (innerhalb von 6&nbsp;Wochen nach der Beratung)'],
            'Erstberatung (ca. 4&nbsp;Stunden) inklusive')
    o1 = offer('Haltungsberatung', f'Allgemeine Beratung rund um Haltung, Ernährung und Alltag mit {who}.', basic_items,
               [('Beratung online', '60–90&nbsp;Minuten', '90&nbsp;€')])
    o2 = offer('Verhaltensberatung bei Verhaltensauffälligkeiten',
               'Individuelle Unterstützung, um die Ursachen des Verhaltens zu verstehen und nachhaltige Veränderungen zu erreichen.', [],
               [('Einsteigerpaket', 'Erstberatung inkl. 3 Feedback-Gespräche', ('200' if dog else '150') + '&nbsp;€'), ('Weiterer Feedback-Termin', 'ca. 15–30&nbsp;Minuten online', '35&nbsp;€')],
               featured=True, pack=pack)
    if dog:
        o3 = offer('Hundetraining', 'Strukturierte Trainingsprogramme für einen entspannten Alltag.',
                   ['Praxisnahes Einzeltraining', 'Individuelle Trainingsziele', 'Umsetzung im Alltag', 'Stärkung der Bindung zwischen dir und deinem Hund'],
                   [('Einzelstunde', '60&nbsp;Minuten', '80&nbsp;€'), ('Paket: 4 Stunden', '', '300&nbsp;€')])
    else:
        o3 = offer('Mehrkatzenhaushalt', 'Verhaltensberatung für ein harmonisches Zusammenleben mehrerer Katzen.',
                   ['Alles aus dem Einsteigerpaket', 'Analyse der Gruppendynamik', 'Erkennen und Lösen von Konflikten',
                    'Optimierung der Ressourcen (Futterplätze, Toiletten, Rückzugsorte)'],
                   [('Einsteigerpaket PLUS', 'Erstberatung inkl. 3 Feedback-Gespräche', '200&nbsp;€')])
    title = 'Hundeverhalten' if dog else 'Katzenverhalten'
    body = f'''  <section class="pc-hero pc-hero--page">
    <div class="pc-w pc-hero__in">
      <div class="pc-hero__txt">
        <p class="pc-kicker">Verhaltensberatung für {'Hunde' if dog else 'Katzen'}</p>
        <h1>{title}</h1>
        <p class="pc-lead">Verhalten verstehen, Ursachen erkennen und gemeinsam positive Veränderungen im Alltag erreichen.</p>
        <div class="pc-cta">
          <a class="pc-btn" href="#anfrage">Erstgespräch vereinbaren</a>
          <a class="pc-btn pc-btn--ghost" href="#leistungen">Leistungen und Preise</a>
        </div>
      </div>
      <figure class="pc-hero__img">
        <img src="{thb(hi, hn, 1200)}" width="{1024 if dog else 1680}" height="{768 if dog else 945}" alt="{'Anna Pikaleva mit drei Airedale Terriern auf einer Wiese' if dog else 'Katze in entspannter Haltung zu Hause'}" fetchpriority="high">
      </figure>
    </div>
  </section>

  <section class="pc-sec pc-help">
    <div class="pc-w">
      <h2 class="pc-h2 pc-c">Wobei ich dir und {who} helfen kann</h2>
      <ul class="pc-help__grid">
{hl}
      </ul>
    </div>
  </section>

  <section class="pc-sec pc-offers" id="leistungen">
    <div class="pc-w">
      <h2 class="pc-h2 pc-c">Leistungen und Preise</h2>
      <p class="pc-sub pc-c">Alle Beratungen sind vor Ort in Berlin oder online deutschlandweit möglich. Das Erstgespräch ist kostenlos.</p>
      <div class="pc-offers__grid">
{o1}
{o2}
{o3}
      </div>
    </div>
  </section>

{steps('deines Hundes' if dog else 'deiner Katze')}'''
    if dog:
        return page(R, 'hunde/', 'Verhaltensberatung und Training für Hunde in Berlin – Pawsitive Care',
                    'Hundeverhalten verstehen: Verhaltensberatung, Haltungsberatung und Hundetraining in Berlin und online deutschlandweit. Kostenloses Erstgespräch.', body, 'Hund')
    return page(R, 'katzen/', 'Verhaltensberatung für Katzen in Berlin – Pawsitive Care',
                'Katzenverhalten verstehen: Verhaltensberatung, Haltungsberatung und Beratung im Mehrkatzenhaushalt in Berlin und online deutschlandweit. Kostenloses Erstgespräch.', body, 'Katze')


# ---------- Über mich ----------
def about():
    R = '../'
    ai, an = IMG['anna']
    ki, kn = IMG['kid']
    vi, vn = IMG['vet']
    pi, pn = IMG['hpaw']
    tl = [('2011', 'calm_dog', 'Ausbildung zur Kynologin und Hundetrainerin', 'Beginn meiner praktischen Arbeit mit Hunden.'),
          ('2017', 'steth', 'Abschluss der Veterinärmedizin', 'Abschluss des Studiums an der Veterinärakademie Moskau. Tätigkeit als Tierärztin in der Klinik.'),
          ('2025', 'study', 'Weiterbildung zur Tierpsychologin', 'Spezialisierung auf Tierverhalten und Verhaltensberatung für Hunde und Katzen.'),
          ('2026', 'medal', 'Erlaubnis nach §&nbsp;11 Tierschutzgesetz', 'Erhalt der behördlichen Erlaubnis zur gewerbsmäßigen Tätigkeit.')]
    tli = '\n'.join(f'''        <li><span class="pc-ic pc-ic--lg">{icon(k)}</span><span class="pc-tl__y">{y}</span><h3>{h}</h3><p>{t}</p></li>''' for y, k, h, t in tl)
    vals = [('Jedes Tier als Individuum sehen', 'Jedes Tier hat seine eigene Persönlichkeit, Geschichte, Bedürfnisse und sein eigenes Tempo.'),
            ('Verständnis schaffen', 'Hinter jedem Verhalten steckt ein Grund. Mir ist wichtig, aufmerksam hinzuschauen und die Bedürfnisse von Tier und Mensch ernst zu nehmen.'),
            ('Mensch und Tier gemeinsam begleiten', 'Veränderungen gelingen am besten, wenn Mensch und Tier gemeinsam einen Weg finden, der zu ihrem Alltag passt.')]
    vl = '\n'.join(f'          <li><h3>{h}</h3><p>{t}</p></li>' for h, t in vals)
    body = f'''  <section class="pc-hero pc-hero--page">
    <div class="pc-w pc-hero__in">
      <div class="pc-hero__txt">
        <p class="pc-kicker">Über mich</p>
        <h1><span>Hallo, ich bin</span> <span class="pc-t">Anna Pikaleva</span></h1>
        <p class="pc-lead">Meine Liebe zu Tieren begleitet mich schon mein ganzes Leben. Heute ist sie nicht nur meine Leidenschaft, sondern auch mein Beruf.</p>
        <div class="pc-cta">
          <a class="pc-btn" href="#anfrage">Kostenloses Erstgespräch vereinbaren</a>
        </div>
      </div>
      <figure class="pc-hero__img">
        <img src="{thb(ai, an, 1200)}" width="1680" height="975" alt="Anna Pikaleva sitzt mit ihrem Hund auf einer Wiese" fetchpriority="high">
      </figure>
    </div>
  </section>

  <section class="pc-sec pc-story">
    <div class="pc-w pc-story__in">
      <div class="pc-story__head">
        <h2 class="pc-h2">Meine Geschichte – wie alles begann</h2>
        <img class="pc-story__doodle" src="{thb(pi, pn, 600)}" width="1645" height="956" alt="" loading="lazy">
      </div>
      <div class="pc-story__txt">
        <p>Tiere gehören schon immer zu meinem Leben.</p>
        <p>Ich bin mit einem Deutschen Schäferhund und drei Katzen aufgewachsen. Schon als kleines Mädchen wusste ich, dass ich später mit Tieren arbeiten möchte.</p>
        <p>Ihre Persönlichkeit, ihr Verhalten und die besondere Verbindung zwischen Mensch und Tier haben mich von Anfang an fasziniert.</p>
        <p>Damals war es ein Kindheitstraum. Heute ist daraus mein Beruf und eine Herzensangelegenheit geworden.</p>
      </div>
      <figure class="pc-story__img">
        <img src="{thb(ki, kn, 600)}" width="1408" height="1392" alt="Anna als Kind mit einem Deutschen Schäferhund" loading="lazy">
      </figure>
    </div>
  </section>

  <section class="pc-sec pc-tl-sec">
    <div class="pc-w">
      <h2 class="pc-h2 pc-c">Meine berufliche Reise</h2>
      <ol class="pc-tl">
{tli}
      </ol>
      <div class="pc-focus">
        <span class="pc-ic pc-ic--lg">{icon('pawgreen')}</span>
        <div>
          <h3>Mein Fokus heute</h3>
          <p>Die Verhaltensberatung für Hunde und Katzen – wissenschaftlich fundiert, individuell und mit viel Empathie.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="pc-sec pc-values">
    <div class="pc-w pc-values__in">
      <figure class="pc-values__img">
        <img src="{thb(vi, vn, 860)}" width="768" height="1024" alt="Anna Pikaleva hält eine Katze im Arm" loading="lazy">
      </figure>
      <div>
        <h2 class="pc-h2">Was mir wichtig ist</h2>
        <ul class="pc-values__list">
{vl}
        </ul>
        <a class="pc-btn" href="#anfrage">Kostenloses Erstgespräch vereinbaren</a>
      </div>
    </div>
  </section>'''
    return page(R, 'ueber-mich/', 'Über mich – Anna Pikaleva, Tierpsychologin und Hundetrainerin in Berlin – Pawsitive Care',
                'Anna Pikaleva: Tierärztin, Kynologin und Tierpsychologin. Verhaltensberatung für Hunde und Katzen in Berlin und online – wissenschaftlich fundiert und mit viel Empathie.', body, 'Hund')


def write(rel, html):
    p = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'w', encoding='utf-8') as fh:
        fh.write(html)
    print('ok', rel, len(html))


# ---------- EN / RU (14.12: «переводы — на те языки, что есть на сайте»: DE, EN, RU) ----------
import html as _html
import re as _re

I18N = json.load(open(os.path.join(os.path.dirname(__file__), 'i18n.json'), encoding='utf-8'))
_ATTR = _re.compile(r'(\s(?:alt|title|aria-label|placeholder|content)=")([^"]*)(")')


def _tr(text, L):
    key = _html.unescape(text).replace('\xa0', ' ').strip()
    t = I18N.get(key, {}).get(L)
    if not t:
        return None
    lead = text[:len(text) - len(text.lstrip())]
    trail = text[len(text.rstrip()):]
    return lead + _html.escape(t, quote=False).replace(' €', '&nbsp;€') + trail


def translate(html, L, rel):
    out = []
    for part in _re.split(r'(<[^>]+>)', html):
        if part.startswith('<'):
            part = _ATTR.sub(lambda m: m.group(1) + (_html.escape(I18N.get(_html.unescape(m.group(2)).replace('\xa0', ' ').strip(), {}).get(L, ''), quote=True)
                                                     or m.group(2)) + m.group(3), part)
        elif part.strip():
            part = _tr(part, L) or part
        out.append(part)
    html = ''.join(out)
    html = html.replace('<html lang="de">', f'<html lang="{L}">')
    # 14.12 Анна: надпись-картинка «Du musst damit nicht alleine bleiben» — на EN/RU своим текстом тем же рукописным стилем
    note = {'en': "You don't have to deal with it alone.", 'ru': 'Тебе не нужно справляться со всем одному.'}[L]
    html = _re.sub(r'<img class="pc-probs__note"[^>]*>', f'<p class="pc-probs__note pc-probs__note--txt">{_html.escape(note, quote=False)}</p>', html)
    depth = rel.count('/')  # index.html → 0, hunde/index.html → 1
    up = '../' * (depth + 1)
    html = _re.sub(r'(href|src)="((?:\.\./)*)(pc\.(?:css|js)\?v=)', lambda m: f'{m.group(1)}="{m.group(2)}../{m.group(3)}', html)
    here = rel.replace('index.html', '')
    def langs(m):
        de = up + here or './'
        same = ('../' * depth or './') + here if here else ('../' * depth or './')
        other = 'ru' if L == 'en' else 'en'
        oth = up + other + '/' + here
        links = {'de': (de, ''), L: (same, ' aria-current="true"'), other: (oth, '')}
        a = '\n      '.join(f'<a href="{links[k][0]}"{links[k][1]} lang="{k}" hreflang="{k}">{k.upper()}</a>' for k in ('de', 'en', 'ru'))
        return m.group(1) + '\n      ' + a + '\n    ' + m.group(3)
    html = _re.sub(r'(<div class="pc-lang[^"]*" aria-label="[^"]*">)(.*?)(</div>)', langs, html, flags=_re.S)
    return html


if __name__ == '__main__':
    pages = {'index.html': home(), 'hunde/index.html': species('hund'), 'katzen/index.html': species('katze'),
             'ueber-mich/index.html': about()}
    for rel, doc in pages.items():
        write(rel, doc)
        for L in ('en', 'ru'):
            write(f'{L}/{rel}', translate(doc, L, rel))
