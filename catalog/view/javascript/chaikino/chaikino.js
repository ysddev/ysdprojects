/* ЧАЙКИНО — витрина поверх OpenCart 3: хиты, подбор по вкусу, карточки, фильтры, корзина. */
(function () {
  var TASTES = [
    { id: 'flower', name: 'Цветочный' }, { id: 'nut', name: 'Ореховый' }, { id: 'honey', name: 'Медовый' },
    { id: 'fruit', name: 'Фруктовый' }, { id: 'deep', name: 'Глубокий, тёмный' }
  ];
  var MOODS = [
    { id: 1, name: 'Чуть-чуть', hint: 'вечером, без бодрости' },
    { id: 3, name: 'В меру', hint: 'днём, для разговора' },
    { id: 5, name: 'Сильно', hint: 'утром, вместо кофе' }
  ];
  var HITS = ['da-hong-pao', 'shu-puer-devichye-vino-2013', 'lun-czin-si-hu'];

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function price(p) { return p == null ? '<span class="ck-muted">Цена уточняется</span>' : Number(p).toLocaleString('ru-RU') + ' ₽'; }
  function dots(s) {
    var h = '<span class="ck-str" title="Крепость ' + s + ' из 5" aria-label="Крепость ' + s + ' из 5">';
    for (var i = 1; i <= 5; i++) h += '<i class="' + (i <= s ? 'on' : '') + '"></i>';
    return h + '</span>';
  }
  function card(t) {
    return '<article class="ck-card" data-id="' + t.id + '">' +
      '<a class="ck-card-img" href="' + t.href + '"><img src="' + t.img + '" alt="' + esc(t.name) + '" loading="lazy" width="400" height="500"></a>' +
      '<div class="ck-card-body"><p class="ck-card-kind">' + esc(t.type) + dots(t.str) + '</p>' +
      '<h3 class="ck-card-name"><a href="' + t.href + '">' + esc(t.name) + '</a></h3>' +
      '<p class="ck-card-note">' + esc(t.note) + '</p>' +
      '<div class="ck-card-buy"><span class="ck-card-price">' + price(t.price) + '</span>' +
      '<button type="button" class="ck-add" data-ck-add="' + t.id + '">В корзину</button></div></div></article>';
  }

  function toast(msg) {
    var el = document.getElementById('ck-toast'); if (!el) return;
    el.innerHTML = msg; el.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }

  /* Корзина: тот же запрос, что у OpenCart, но без прыжка наверх страницы */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ck-add]'); if (!b || !window.jQuery) return;
    e.preventDefault();
    var $ = window.jQuery;
    b.disabled = true;
    $.ajax({
      url: 'index.php?route=checkout/cart/add', type: 'post', dataType: 'json',
      data: { product_id: b.getAttribute('data-ck-add'), quantity: 1 },
      success: function (json) {
        if (json.redirect) { location = json.redirect; return; }
        if (json.success) {
          $('#cart > button').html('<span id="cart-total"><i class="fa fa-shopping-cart"></i> ' + json.total + '</span>');
          $('#cart > ul').load('index.php?route=common/cart/info ul li');
          toast('Добавили в корзину. <a href="index.php?route=checkout/cart">Перейти к оформлению</a>');
        }
      },
      complete: function () { b.disabled = false; }
    });
  });

  function renderQuiz(box, teas) {
    var q = { mood: 3, taste: 'fruit' };
    box.innerHTML =
      '<div class="ck-q"><p class="ck-q-title">Насколько бодрить?</p><div class="ck-q-opts" data-q="mood">' +
      MOODS.map(function (m) { return '<button type="button" class="ck-opt" data-v="' + m.id + '" aria-pressed="' + (m.id === q.mood) + '"><b>' + m.name + '</b><span>' + m.hint + '</span></button>'; }).join('') +
      '</div></div><div class="ck-q"><p class="ck-q-title">Какой вкус ближе?</p><div class="ck-q-opts" data-q="taste">' +
      TASTES.map(function (t) { return '<button type="button" class="ck-opt" data-v="' + t.id + '" aria-pressed="' + (t.id === q.taste) + '"><b>' + t.name + '</b></button>'; }).join('') +
      '</div></div><div class="ck-q-result" aria-live="polite"></div>';
    function result() {
      var top = teas.map(function (t) { return { t: t, s: (t.taste.indexOf(q.taste) >= 0 ? 10 : 0) - Math.abs(t.str - q.mood) * 2 }; })
        .sort(function (a, b) { return b.s - a.s; }).slice(0, 3);
      box.querySelector('.ck-q-result').innerHTML = '<p class="ck-q-title">Вам подойдут</p>' + top.map(function (x) {
        var t = x.t;
        return '<div class="ck-pick"><a href="' + t.href + '"><img src="' + t.img + '" alt="" width="64" height="80" loading="lazy"></a><div><a href="' + t.href + '"><b>' + esc(t.name) + '</b></a><span>' + esc(t.type) + ' · ' + price(t.price) + '</span></div>' +
          '<button type="button" class="ck-add ck-add-s" data-ck-add="' + t.id + '" aria-label="Добавить ' + esc(t.name) + ' в корзину">+</button></div>';
      }).join('');
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.ck-opt'); if (!b) return;
      var g = b.parentNode, key = g.getAttribute('data-q');
      q[key] = key === 'mood' ? +b.getAttribute('data-v') : b.getAttribute('data-v');
      g.querySelectorAll('.ck-opt').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      result();
    });
    result();
  }

  function renderFilters(box, meta) {
    var url = new URL(location.href), path = url.pathname.replace(/\/+$/, ''), cur = url.searchParams.get('filter');
    var chip = function (href, label, on) { return '<a class="ck-chip" href="' + href + '"' + (on ? ' aria-current="true"' : '') + '>' + label + '</a>'; };
    var html = '<div class="ck-fgroup"><span class="ck-flabel">Вид</span>' + chip(meta.tea, 'Все', path === new URL(meta.tea).pathname.replace(/\/+$/, ''));
    Object.keys(meta.kinds).forEach(function (k) { var h = meta.kinds[k].href; html += chip(h, k, path === new URL(h).pathname.replace(/\/+$/, '')); });
    html += '</div><div class="ck-fgroup"><span class="ck-flabel">Крепость</span>';
    var base = url.origin + url.pathname + (url.searchParams.get('route') ? '?route=' + url.searchParams.get('route') + '&path=' + (url.searchParams.get('path') || '') + '&' : '?');
    html += chip(base.replace(/[?&]$/, ''), 'Любая', !cur);
    Object.keys(meta.str).forEach(function (k) { html += chip(base + 'filter=' + meta.str[k], k, String(meta.str[k]) === cur); });
    box.innerHTML = html + '</div>';
  }

  function init(data) {
    var teas = data.teas, meta = data.meta, byId = {};
    teas.forEach(function (t) { byId[t.id] = t; });
    var hits = document.querySelector('[data-ck-hits]');
    if (hits) hits.innerHTML = HITS.map(function (slug) {
      var t = teas.filter(function (x) { return x.href.slice(-slug.length) === slug; })[0]; if (!t) return '';
      return '<article class="ck-hit"><a class="ck-hit-img" href="' + t.href + '"><img src="' + t.img + '" alt="' + esc(t.name) + '" loading="lazy" width="640" height="576"><span class="ck-tag">хит</span></a>' +
        '<div class="ck-hit-meta"><span>' + esc(t.type) + '</span>' + dots(t.str) + '<span>' + price(t.price) + '</span></div>' +
        '<h3><a href="' + t.href + '">' + esc(t.name) + '</a></h3><button class="ck-pill ck-pill-cream" type="button" data-ck-add="' + t.id + '">В корзину</button></article>';
    }).join('');
    var quiz = document.querySelector('[data-ck-quiz]'); if (quiz) renderQuiz(quiz, teas);
    var all = document.querySelector('[data-ck-all]'); if (all) all.innerHTML = teas.map(card).join('');
    document.querySelectorAll('.ck-card[data-id]').forEach(function (c) {
      var t = byId[c.getAttribute('data-id')]; if (!t) return;
      var k = c.querySelector('[data-ck-kind]'); if (k) k.innerHTML = esc(t.type) + dots(t.str);
      var n = c.querySelector('[data-ck-note]'); if (n) n.textContent = t.note;
    });
    var pm = document.querySelector('[data-ck-pmeta]');
    if (pm && byId[pm.getAttribute('data-id')]) { var t = byId[pm.getAttribute('data-id')]; pm.innerHTML = esc(t.type) + ' · крепость ' + dots(t.str) + '<br><span class="ck-muted">' + esc(t.note) + '</span>'; }
    var f = document.querySelector('[data-ck-filters]'); if (f) renderFilters(f, meta);
  }

  fetch('catalog/view/javascript/chaikino/teas.json?v=' + Date.now().toString(36).slice(0, 6), { credentials: 'same-origin' })
    .then(function (r) { return r.json(); }).then(init).catch(function () {});
})();
