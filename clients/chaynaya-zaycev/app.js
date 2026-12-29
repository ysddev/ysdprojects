/* Общая логика эскизов: каталог, фильтр по виду и крепости, подбор по вкусу, корзина. */
(function () {
  var W = { glass: [600, 1100, 1500], clay: [600, 1100, 1500], cups: [500, 900, 1300] };
  /* 't/имя' — фото клиента из папки tea/ (400 и 800 px, 4:5), остальное — фото из images.txt */
  function path(name, w) {
    return name.indexOf('t/') === 0 ? 'tea/' + name.slice(2) + '-' + w + '.webp' : 'img/' + name + '-' + w + '.webp';
  }
  function widths(name) { return name.indexOf('t/') === 0 ? [400, 800] : (W[name] || [500, 900]); }
  function src(name, big) {
    var ws = widths(name);
    return path(name, big ? ws[ws.length - 1] : ws[Math.min(1, ws.length - 1)]);
  }
  function srcset(name) {
    return widths(name).map(function (w) { return path(name, w) + ' ' + w + 'w'; }).join(', ');
  }
  window.TEA_IMG = { src: src, srcset: srcset };

  var KINDS = ['Улун', 'Пуэр', 'Зелёный', 'Красный', 'Белый'];
  var STR = [
    { id: 'soft', name: 'Мягкий', test: function (s) { return s <= 2; } },
    { id: 'mid', name: 'Средний', test: function (s) { return s === 3; } },
    { id: 'hard', name: 'Крепкий', test: function (s) { return s >= 4; } }
  ];
  /* Ассортимент Павла (Telegram, 04.12). price: null — цену ещё не прислал. Крепость — наша оценка, на проверку клиенту. */
  var TEAS = [
    { id: 1, name: 'Шу пуэр «Девичье вино» 2013', kind: 'Пуэр', str: 5, price: null, img: 't/devichye-vino-1', note: 'Выдержанный: тёмный шоколад, какао и финики', taste: ['deep', 'fruit'] },
    { id: 2, name: 'Я Бао', kind: 'Белый', str: 1, price: null, img: 'jars', note: 'Редкие почки: весенние цветы, абрикос и свежесть', taste: ['flower', 'fruit'] },
    { id: 3, name: 'Шу пуэр «Чайные головы» 2023', kind: 'Пуэр', str: 5, price: null, img: 't/chaynye-golovy-1', note: 'Густой и маслянистый: орехи, шоколад, сливки', taste: ['deep', 'nut'] },
    { id: 4, name: 'Те Гуаньинь', kind: 'Улун', str: 2, price: null, img: 't/te-guanyin-1', note: 'Сирень, орхидея и сливочно-медовые ноты', taste: ['flower', 'honey'] },
    { id: 5, name: 'Бай Му Дань «Белый Пион»', kind: 'Белый', str: 1, price: null, img: 't/bai-mu-dan-1', note: 'Цветы, цитрус и ваниль, шелковистый вкус', taste: ['flower', 'fruit'] },
    { id: 6, name: 'ГАБА-улун Алишань', kind: 'Улун', str: 3, price: null, img: 't/gaba-alishan-1', note: 'Тайвань: орехи, пропечённый хлеб и курага', taste: ['nut', 'fruit'] },
    { id: 7, name: 'Да Хун Пао сильной прожарки', kind: 'Улун', str: 4, price: null, img: 't/da-hong-pao-2', note: 'Спелые ягоды, тёмный шоколад, хлебная корочка', taste: ['deep', 'fruit'] },
    { id: 8, name: 'Лун Цзин Си Ху', kind: 'Зелёный', str: 1, price: null, img: 't/long-jing-1', note: 'Жареный каштан и весенняя зелень', taste: ['nut', 'flower'] },
    { id: 9, name: 'Дянь Хун Цзинь Хао', kind: 'Красный', str: 3, price: null, img: 't/dian-hong-1', note: 'Золотые почки: мёд, карамель, сухофрукты', taste: ['honey', 'fruit'] },
    { id: 10, name: 'Шэн пуэр Мэнку «Владыка чайного дерева»', kind: 'Пуэр', str: 4, price: null, img: 't/mengku-1', note: 'Цветочно-медовый, с янтарным настоем', taste: ['flower', 'honey'] }
  ];
  var TASTES = [
    { id: 'flower', name: 'Цветочный' }, { id: 'nut', name: 'Ореховый' }, { id: 'honey', name: 'Медовый' },
    { id: 'fruit', name: 'Фруктовый' }, { id: 'deep', name: 'Глубокий, землистый' }
  ];
  var MOODS = [
    { id: 1, name: 'Чуть-чуть', hint: 'вечером, без бодрости' },
    { id: 3, name: 'В меру', hint: 'днём, для разговора' },
    { id: 5, name: 'Сильно', hint: 'утром, вместо кофе' }
  ];

  function rub(n) { return n == null ? 'цена уточняется' : n.toLocaleString('ru-RU') + ' ₽'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function strength(s) {
    var h = '<span class="str" title="Крепость ' + s + ' из 5" aria-label="Крепость ' + s + ' из 5">';
    for (var i = 1; i <= 5; i++) h += '<i class="' + (i <= s ? 'on' : '') + '"></i>';
    return h + '</span>';
  }
  function card(t) {
    return '<article class="card">' +
      '<div class="card-img"><img src="' + src(t.img) + '" srcset="' + srcset(t.img) + '" sizes="(max-width:700px) 50vw, 300px" alt="' + esc(t.name) + '" loading="lazy" width="900" height="1125"></div>' +
      '<div class="card-body">' +
      '<p class="card-kind">' + t.kind + strength(t.str) + '</p>' +
      '<h3 class="card-name">' + esc(t.name) + '</h3>' +
      '<p class="card-note">' + esc(t.note) + '</p>' +
      '<div class="card-buy"><span class="card-price">' + (t.price == null ? '<small>Цена уточняется</small>' : rub(t.price) + '<small> / 50 г</small>') + '</span>' +
      '<button class="add" type="button" data-add="' + t.id + '">В корзину</button></div>' +
      '</div></article>';
  }

  /* Каталог с фильтрами */
  var state = { kind: '', str: '' };
  function renderCatalog() {
    var box = document.querySelector('[data-catalog]');
    if (!box) return;
    var list = TEAS.filter(function (t) {
      var okK = !state.kind || t.kind === state.kind;
      var st = STR.filter(function (x) { return x.id === state.str; })[0];
      var okS = !st || st.test(t.str);
      return okK && okS;
    });
    box.innerHTML = list.length ? list.map(card).join('') :
      '<p class="empty">Такого сочетания пока нет. Снимите один из фильтров — подберём ближайшее.</p>';
    var cnt = document.querySelector('[data-count]');
    if (cnt) cnt.textContent = list.length + ' ' + plural(list.length, 'чай', 'чая', 'чаёв');
  }
  function plural(n, a, b, c) { var m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : (m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c); }
  function renderFilters() {
    var box = document.querySelector('[data-filters]');
    if (!box) return;
    function group(label, key, items) {
      return '<div class="fgroup" role="group" aria-label="' + label + '"><span class="flabel">' + label + '</span>' +
        '<button type="button" class="chip" data-f="' + key + '" data-v="" aria-pressed="true">Все</button>' +
        items.map(function (it) { return '<button type="button" class="chip" data-f="' + key + '" data-v="' + it.v + '" aria-pressed="false">' + it.n + '</button>'; }).join('') + '</div>';
    }
    box.innerHTML = group('Вид', 'kind', KINDS.map(function (k) { return { v: k, n: k }; })) +
      group('Крепость', 'str', STR.map(function (s) { return { v: s.id, n: s.name }; }));
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]'); if (!b) return;
      state[b.dataset.f] = b.dataset.v;
      box.querySelectorAll('[data-f="' + b.dataset.f + '"]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      renderCatalog();
    });
    document.querySelectorAll('[data-go-kind]').forEach(function (a) {
      a.addEventListener('click', function () {
        var v = a.dataset.goKind, btn = box.querySelector('[data-f="kind"][data-v="' + v + '"]');
        if (btn) btn.click();
      });
    });
  }

  /* Подбор по вкусу */
  function renderQuiz() {
    var box = document.querySelector('[data-quiz]');
    if (!box) return;
    var q = { mood: 3, taste: 'fruit' };
    box.innerHTML =
      '<div class="q"><p class="q-title">Насколько бодрить?</p><div class="q-opts" data-q="mood">' +
      MOODS.map(function (m) { return '<button type="button" class="opt" data-v="' + m.id + '" aria-pressed="' + (m.id === q.mood) + '"><b>' + m.name + '</b><span>' + m.hint + '</span></button>'; }).join('') +
      '</div></div>' +
      '<div class="q"><p class="q-title">Какой вкус ближе?</p><div class="q-opts" data-q="taste">' +
      TASTES.map(function (t) { return '<button type="button" class="opt" data-v="' + t.id + '" aria-pressed="' + (t.id === q.taste) + '"><b>' + t.name + '</b></button>'; }).join('') +
      '</div></div>' +
      '<div class="q-result" aria-live="polite"></div>';
    function result() {
      var top = TEAS.map(function (t) {
        var s = (t.taste.indexOf(q.taste) >= 0 ? 10 : 0) - Math.abs(t.str - q.mood) * 2;
        return { t: t, s: s };
      }).sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
      box.querySelector('.q-result').innerHTML = '<p class="q-title">Вам подойдут</p>' + top.map(function (x) {
        var t = x.t;
        return '<div class="pick"><img src="' + src(t.img) + '" alt="" width="64" height="80" loading="lazy"><div><b>' + esc(t.name) + '</b><span>' + t.kind + ' · ' + rub(t.price) + '</span></div>' +
          '<button type="button" class="add add-s" data-add="' + t.id + '" aria-label="Добавить ' + esc(t.name) + ' в корзину">+</button></div>';
      }).join('');
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.opt'); if (!b) return;
      var g = b.parentNode, key = g.dataset.q;
      q[key] = key === 'mood' ? +b.dataset.v : b.dataset.v;
      g.querySelectorAll('.opt').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      result();
    });
    result();
  }

  /* Корзина */
  var cart = {};
  function cartCount() { var n = 0; for (var k in cart) n += cart[k]; return n; }
  function renderCart() {
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { var n = cartCount(); el.textContent = n; el.hidden = !n; });
    var list = document.querySelector('[data-cart-list]'); if (!list) return;
    var ids = Object.keys(cart), sum = 0, noPrice = false;
    list.innerHTML = ids.length ? ids.map(function (id) {
      var t = TEAS.filter(function (x) { return x.id == id; })[0]; sum += (t.price || 0) * cart[id]; if (t.price == null) noPrice = true;
      return '<li><img src="' + src(t.img) + '" alt="" width="56" height="70"><div><b>' + esc(t.name) + '</b><span>' + cart[id] + ' шт.</span></div><strong>' + (t.price == null ? '—' : rub(t.price * cart[id])) + '</strong></li>';
    }).join('') : '<li class="empty">Корзина пуста. Добавьте чай из каталога или из подбора.</li>';
    var s = document.querySelector('[data-cart-sum]'); if (s) s.textContent = noPrice ? 'уточняется' : rub(sum);
  }
  function openCart(open) {
    var d = document.getElementById('cart'); if (!d) return;
    if (open) { d.hidden = false; requestAnimationFrame(function () { d.classList.add('open'); }); d.querySelector('.cart-close').focus(); }
    else { d.classList.remove('open'); setTimeout(function () { d.hidden = true; }, 250); }
  }
  function toast(msg) {
    var t = document.getElementById('toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) { var id = a.dataset.add; cart[id] = (cart[id] || 0) + 1; renderCart(); var t = TEAS.filter(function (x) { return x.id == id; })[0]; toast('«' + t.name + '» в корзине'); return; }
    if (e.target.closest('[data-cart-open]')) { openCart(true); return; }
    if (e.target.closest('.cart-close') || e.target.id === 'cart') { openCart(false); return; }
    if (e.target.closest('[data-checkout]')) { toast('Оформление и оплату подключим на следующем этапе'); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') openCart(false); });

  /* Переключатель вариантов */
  function renderSwitch() {
    var cur = document.body.dataset.variant;
    var bar = document.createElement('nav');
    bar.className = 'vswitch'; bar.setAttribute('aria-label', 'Варианты эскиза');
    bar.innerHTML = '<span>Эскиз главной страницы</span>' + [['1', 'index.html', 'Лавка'], ['2', 'v2.html', 'Церемония'], ['3', 'v3.html', 'Подбор'], ['4', 'v4.html', 'Тёмный']].map(function (v) {
      return '<a href="' + v[1] + '"' + (v[0] === cur ? ' aria-current="page"' : '') + '>Вариант ' + v[0] + ' · ' + v[2] + '</a>';
    }).join('');
    document.body.insertBefore(bar, document.body.firstChild);
  }

  renderSwitch(); renderFilters(); renderCatalog(); renderQuiz(); renderCart();
})();
