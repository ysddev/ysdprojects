"""Студия переехала на redritmo.com: каждая старая работа ведёт на страницу RedRitmo про такую же задачу.
С 25.12.2026 по слову владельца («кроме элвиса остальное все перекинь») страницы в папках клиентов тоже ведут на redritmo.com:
на страницу проекта этого клиента, если она есть, иначе в «Проекты»; счета, договоры и предложения ведут на главную.
Не трогаем: папки из KEEP, демо бота (d/), 404, файлы подтверждения и все файлы, кроме .html. Картинки, видео, шрифты и PDF
в папках клиентов остаются на месте: их берут рабочие сайты kakvkusno.ru (clients/kakvkusno-v2) и uiiisport.com (clients/uiii).
Вернуть папку клиента: добавить её имя в KEEP и запустить сборку (исходники в clients/ не меняются).
Запуск: python3 tools/moved.py <папка сайта>. Старая витрина целиком — в ветке gh-pages-old."""
import os, sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else 'site'
SITE = 'https://redritmo.com/'

# старая папка → страница RedRitmo без .html
S = 'sayt-dlya-'
MAP = {
    'salon': 'beauty-salon-site', 'barber': S + 'barbershopa', 'britva': S + 'barbershopa', 'nails': S + 'studii-manikyura', 'cosmo': S + 'kosmetologii',
    'massage': S + 'massazha', 'ladon': S + 'massazha', 'tattoo': S + 'tatu-salona', 'yoga': S + 'yoga-studii', 'fitness': S + 'fitnes-kluba', 'tyaga': S + 'fitnes-kluba',
    'boxing': S + 'sportivnoy-sekcii', 'dance': S + 'tancevalnoy-studii', 'psy': S + 'psihologa', 'psiholog': S + 'psihologa',
    'dental': 'clinic-site', 'medcenter': 'clinic-site', 'vet': 'vet-site', 'fond': 'company-site', 'naydenysh': 'company-site',
    'stroy': S + 'stroitelnoy-kompanii', 'remont': 'renovation-site', 'interior': S + 'dizaynera-interera', 'okna': S + 'okon', 'metall': S + 'proizvodstva', 'gofra': S + 'proizvodstva',
    'kuhni': S + 'mebeli-na-zakaz', 'furniture': S + 'mebeli-na-zakaz', 'realty': S + 'nedvizhimosti', 'metrazh': S + 'nedvizhimosti',
    'nord': S + 'kondicionerov', 'security': S + 'videonablyudeniya', 'fix': S + 'servisnogo-centra', 'cleaning': S + 'kliningovoy-kompanii', 'belyi-list': S + 'kliningovoy-kompanii',
    'detailing': S + 'detejlinga', 'garage': S + 'avtoservisa', 'drive': S + 'prokata-avto', 'kovsh': S + 'prokata-avto', 'avtoshkola': S + 'avtoshkoly',
    'logistics': S + 'dostavki-iz-kitaya', 'pereezd': S + 'gruzoperevozok', 'novoselie': S + 'gruzoperevozok',
    'hotel': S + 'gostinicy', 'glamping': S + 'gostinicy', 'tropa': S + 'turagentstva', 'travel': S + 'turagentstva',
    'pizza': S + 'piccerii', 'bakery': S + 'pekarni', 'resto': S + 'restorana', 'ugli': S + 'restorana', 'catering': S + 'kejteringa', 'skatert': S + 'kejteringa',
    'law': S + 'yurista', 'nol': S + 'yurista', 'advokat': S + 'yurista', 'buh': S + 'buhgaltera', 'saldo': S + 'buhgaltera',
    'online': S + 'onlayn-shkoly', 'english': S + 'yazykovoy-shkoly', 'govorim': S + 'yazykovoy-shkoly', 'kidscode': S + 'shkoly-programmirovaniya', 'kids': S + 'detskogo-centra',
    'foto': S + 'fotografa', 'lunina': S + 'fotografa', 'dlen': S + 'fotografa', 'wedding': S + 'svadebnogo-agentstva', 'invite': S + 'svadebnogo-agentstva', 'belye-nochi': S + 'svadebnogo-agentstva', 'forum': S + 'event-agentstva',
    'mentor': S + 'eksperta', 'lanskaya': S + 'eksperta', 'mira': S + 'eksperta',
    'shop': 'online-store', 'shops': 'online-store', 'jewelry': 'online-store', 'farm': 'online-store', 'watches': 'online-store', 'atelier': S + 'magazina-odezhdy', 'flowers': S + 'cvetochnogo-magazina',
    'shops/shleif': S + 'magazina-kosmetiki', 'shops/myata': S + 'magazina-odezhdy', 'shops/sloy': S + 'magazina-odezhdy', 'shops/detal': S + 'magazina-avtozapchastey', 'shops/koleso': S + 'shinomontazha',
    'shops/olha': S + 'mebeli-na-zakaz', 'shops/pion': S + 'cvetochnogo-magazina', 'shops/metiz': S + 'optovoy-kompanii', 'shops/goryachiy-ceh': S + 'optovoy-kompanii', 'shops/remeslo': S + 'onlayn-shkoly',
    'dvor': 'web', 'fintech': 'web', 'saas': 'web', 'smena': 'web', 'kronverk': 'web', 'sverka': 'web', 'maket': 'web', 'redesign': 'site-redesign', 'ideas': 'sayty-dlya-biznesa',
    'apps': 'apps', 'apps/crm': 'crm', 'apps/bi': 'analytics', 'apps/warehouse': 'crm', 'apps/pm': 'crm', 'apps/service': 'crm', 'apps/dispatch': 'crm', 'apps/salon': 'onlayn-zapis-na-sayt', 'apps/kb': 'automation',
    'miniapp': 'telegram-app', 'assistant': 'ai-consultant', 'ai': 'ai', 'ai/shop': 'ai-consultant', 'ai/support': 'ai-consultant', 'ai/hotel': 'ai-consultant', 'ai/booking': 'booking-bot', 'ai/docs': 'automation',
    'bots': 'telegram-bot', 'bots/vk': 'bots', 'bots/ai': 'ai-consultant', 'bots/beauty': 'booking-bot', 'bots/dental': 'booking-bot', 'bots/brows': 'booking-bot', 'bots/tyres': 'booking-bot', 'bots/auto': 'booking-bot',
    'design': 'design', 'design/nord': 'brand', 'design/kvarc': 'brand', 'design/azimut': 'logo-design', 'design/linen': 'kartochki-dlya-marketpleysov',
    'slides': 'presentation-design',
    'collection/forma': 'company-site', 'collection/wave': 'online-store', 'collection/ember': S + 'restorana', 'collection/dal': S + 'turagentstva', 'collection/flora': S + 'cvetochnogo-magazina',
    'collection/sreda': 'web', 'collection/ritm': S + 'fitnes-kluba', 'collection/rosa': S + 'magazina-kosmetiki', 'collection/roast': S + 'kofeyni', 'collection/shift': S + 'event-agentstva',
}

# работы, которые живут на redritmo.com целиком: старая ссылка открывает ту же самую работу
MAP.update({'collection/dal': 'dalshe/', 'collection/ember': 'zhar/', 'collection/roast': 'zerno/', 'collection/rosa': 'mera/', 'collection/wave': 'noir/', 'atelier': 'atelye-9/', 'avtoshkola': 'avtoshkola-start/', 'barber': 'kraft/', 'boxing': 'udar/', 'dance': 'pa/', 'foto': 'vera-svetlova/', 'drive': 'drayv/', 'english': 'fluent-club/', 'farm': 'zareche/', 'garage': 'garazh-116/', 'hotel': 'lesnaya-tishina/', 'interior': 'obyom/', 'jewelry': 'aurum/', 'kids': 'umka/', 'law': 'status/', 'logistics': 'vostochnyy-vektor/', 'massage': 'tonus/', 'metall': 'stalkonstrukt/', 'nails': 'lak/', 'pizza': 'drovyanaya/', 'stroy': 'osnova/', 'tattoo': 'chernila/', 'wedding': 'belyy-lyon/', 'yoga': 'prana/', 'miniapp': 'penka/', 'kovsh': 'kovsh/', 'okna': 'tyoplyy-kontur/'})


# папки клиентов, которые открываются как раньше: Элвис (три варианта) по слову владельца, ЕЛП до его решения
KEEP = {'elvis', 'elvis-b', 'elvis-c', 'elp'}
# папка клиента → страница его проекта на redritmo.com без .html
P = 'proekt-'
CLIENT = {
    '66volt': P + '66-volt', 'chaynaya-zaycev': P + 'chaykino', 'osanka': P + 'filosofiya-tela', 'homuting': P + 'homuting',
    'kakvkusno': P + 'kak-vkusno', 'kakvkusno-v2': P + 'kak-vkusno', 'kraschu': P + 'krashu-sama', 'ladoga-sky-direct-7q4m': P + 'ladoga-sky',
    'niipbss': P + 'niipbss', 'olgamarkina-psy': P + 'olga-markina', 'parketdekor': P + 'parketdekor', 'parketdekor-help': P + 'parketdekor',
    'pawsitivecare': P + 'pawsitive-care', 'perila-stroy': P + 'perilastroytorg', 'ruspirog': P + 'ruspirog', 'uiii': P + 'uiii',
    'put-k-sebe': P + 'istoriya-menya',
}


def client_target(name):
    if name.startswith(('dogovor-', 'schet-', 'kp-')):
        return ''
    hit = CLIENT.get(name)
    return hit + '.html' if hit else 'Portfolio.html'


def target(rel):
    if rel == '.':
        return ''
    parts = rel.split('/')
    for i in range(len(parts), 0, -1):  # shops/olha/x → shops/olha → shops
        hit = MAP.get('/'.join(parts[:i]))
        if hit:
            return hit if hit.endswith('/') else hit + '.html'
    return 'Portfolio.html'


def page(rel, to=None):
    url = SITE + (target(rel) if to is None else to)
    tag = rel.replace('/', '-') if rel != '.' else 'home'
    full = url + '?utm_source=ysdprojects&utm_medium=redirect&utm_campaign=' + tag
    return ('<!DOCTYPE html>\n<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<title>RedRitmo — сайты, боты, дизайн</title><link rel="canonical" href="%s">'
            '<script>location.replace(%r+location.hash)</script><meta http-equiv="refresh" content="0;url=%s"></head>'
            '<body style="font:18px/1.6 Arial,sans-serif;padding:48px 24px"><p>Наши проекты теперь на сайте RedRitmo. <a href="%s">Открыть</a></p></body></html>\n'
            % (url, full, url, url))


if __name__ == '__main__':
    n = 0
    for folder, _, files in os.walk(ROOT):
        rel = os.path.relpath(folder, ROOT).replace(os.sep, '/')
        if rel.split('/')[0] in ('clients', 'd', '.git'):
            continue
        for name in files:
            if not name.endswith('.html') or name == '404.html' or name.startswith('yandex_'):
                continue
            open(os.path.join(folder, name), 'w', encoding='utf-8').write(page(rel))
            n += 1
    print('страниц ведёт на redritmo.com:', n)
    c = k = 0
    croot = os.path.join(ROOT, 'clients')
    for folder, _, files in os.walk(croot):
        rel = os.path.relpath(folder, croot).replace(os.sep, '/')
        if rel == '.':
            continue
        name = rel.split('/')[0]
        for f in files:
            if not f.endswith('.html') or f.startswith(('yandex_', 'google')):
                continue
            if name in KEEP:
                k += 1
                continue
            open(os.path.join(folder, f), 'w', encoding='utf-8').write(page('clients/' + name, client_target(name)))
            c += 1
    print('страниц клиентов ведёт на redritmo.com:', c, '| оставлено как есть:', k, sorted(KEEP))
