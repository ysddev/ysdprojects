/* ЧАЙКИНО — окно выбора пункта выдачи СДЭК: город, поиск, список и карта. */
(function () {
  var R = 'index.php?route=extension/shipping/ck_delivery/', L_DIR = 'catalog/view/javascript/chaikino/leaflet/';
  var box, map, layer, pts = [], marks = {}, cur = null, opener = null, seq = 0, tm;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function $(s) { return box.querySelector(s); }
  function norm(s) { return String(s).toLowerCase().replace(/ё/g, 'е'); }
  function call(path, post) {
    var o = { credentials: 'same-origin', cache: 'no-store' };
    if (post) { o.method = 'POST'; o.headers = { 'Content-Type': 'application/x-www-form-urlencoded' }; o.body = new URLSearchParams(post).toString(); }
    return fetch(R + path, o).then(function (r) { return r.json(); });
  }
  function load(src) {
    return new Promise(function (ok, no) {
      var css = /\.css/.test(src), e = document.createElement(css ? 'link' : 'script');
      if (css) { e.rel = 'stylesheet'; e.href = src; } else e.src = src;
      e.onload = ok; e.onerror = no; document.head.appendChild(e);
    });
  }
  var lib;
  function leaflet() {
    if (!lib) lib = Promise.all([load(L_DIR + 'leaflet.css'), load(L_DIR + 'MarkerCluster.css'), load(L_DIR + 'leaflet.js')])
      .then(function () { return load(L_DIR + 'leaflet.markercluster.js'); }).catch(function (e) { lib = null; throw e; });
    return lib;
  }

  function build() {
    box = document.createElement('div');
    box.className = 'ck-pvz'; box.hidden = true;
    box.innerHTML = '<div class="ck-pvz-win" role="dialog" aria-modal="true" aria-labelledby="ck-pvz-h">' +
      '<div class="ck-pvz-head"><h2 id="ck-pvz-h">Пункт выдачи СДЭК</h2><button type="button" class="ck-pvz-x" aria-label="Закрыть">×</button></div>' +
      '<div class="ck-pvz-top"><div class="ck-pvz-city"><label for="ck-pvz-c">Город</label><input id="ck-pvz-c" class="form-control" type="text" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="ck-pvz-s"><div id="ck-pvz-s" class="ck-pvz-sug" role="listbox" hidden></div></div>' +
      '<div class="ck-pvz-find"><label for="ck-pvz-q">Улица или метро</label><input id="ck-pvz-q" class="form-control" type="search" autocomplete="off"></div></div>' +
      '<p class="ck-pvz-info" aria-live="polite"></p>' +
      '<div class="ck-pvz-body"><div class="ck-pvz-map" aria-hidden="true"></div><div class="ck-pvz-list"></div></div>' +
      '<div class="ck-pvz-foot" hidden><div class="ck-pvz-sel"></div><button type="button" class="ck-pill ck-pill-red">Забрать здесь</button></div></div>';
    document.body.appendChild(box);
    $('.ck-pvz-x').onclick = close;
    box.addEventListener('mousedown', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') { if (!$('.ck-pvz-sug').hidden) sug([]); else close(); }
      if (e.key === 'Tab') {
        var f = [].filter.call(box.querySelectorAll('button,input'), function (x) { return x.offsetParent && !x.disabled; }), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    var c = $('#ck-pvz-c');
    c.addEventListener('focus', function () { c.select(); });
    c.addEventListener('input', function () {
      clearTimeout(tm); var q = c.value.trim();
      if (q.length < 2) return sug([]);
      tm = setTimeout(function () {
        var n = ++seq;
        call('suggest&q=' + encodeURIComponent(q)).then(function (j) { if (n === seq) sug(j.cities || [], j.error || 'Такого города нет в списке СДЭК'); }).catch(function () { if (n === seq) sug([], 'Нет связи, попробуйте ещё раз'); });
      }, 250);
    });
    c.addEventListener('keydown', function (e) {
      var o = box.querySelectorAll('.ck-pvz-sug button');
      if (e.key === 'ArrowDown' && o[0]) { e.preventDefault(); o[0].focus(); }
      if (e.key === 'Enter') { e.preventDefault(); if (o[0]) o[0].click(); }
    });
    $('.ck-pvz-sug').addEventListener('keydown', function (e) {
      var a = document.activeElement;
      if (e.key === 'ArrowDown' && a.nextElementSibling) { e.preventDefault(); a.nextElementSibling.focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (a.previousElementSibling || c).focus(); }
    });
    $('.ck-pvz-sug').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      c.value = b.textContent; c.setAttribute('data-ok', b.textContent); sug([]); $('#ck-pvz-q').value = '';
      wait('Считаем доставку…');
      go(call('city', { code: b.getAttribute('data-code') }));
    });
    c.addEventListener('blur', function () { setTimeout(function () { if (!box.contains(document.activeElement) || !document.activeElement.closest('.ck-pvz-city')) { sug([]); c.value = c.getAttribute('data-ok') || c.value; } }, 180); });
    $('#ck-pvz-q').addEventListener('input', function () { list(); fit(); });
    $('.ck-pvz-list').addEventListener('click', function (e) { var b = e.target.closest('button[data-c]'); if (b) pick(b.getAttribute('data-c'), true); });
    $('.ck-pvz-foot button').onclick = done;
  }

  function sug(a, empty) {
    var s = $('.ck-pvz-sug'), c = $('#ck-pvz-c');
    s.innerHTML = a.map(function (x) { return '<button type="button" role="option" data-code="' + x.code + '">' + esc(x.name) + '</button>'; }).join('') || (empty ? '<p>' + esc(empty) + '</p>' : '');
    s.hidden = !s.innerHTML; c.setAttribute('aria-expanded', s.hidden ? 'false' : 'true');
  }
  function info(t, err) { var i = $('.ck-pvz-info'); i.textContent = t; i.classList.toggle('err', !!err); }
  function wait(t) { info(t); pts = []; cur = null; foot(); list(); draw(); }

  /* Обновляем названия и цены на странице, не перерисовывая шаг */
  function paint(q) {
    if (!q) return;
    var have = {};
    document.querySelectorAll('[data-ck-quote]').forEach(function (r) {
      var c = r.getAttribute('data-ck-quote'), x = q[c]; have[c] = 1;
      if (c.indexOf('ck_delivery.') !== 0) return;
      r.hidden = !x; if (!x) { var i = r.querySelector('input'); if (i.checked) i.checked = false; return; }
      r.querySelector('.ck-ship-title').textContent = x.title; r.querySelector('.ck-ship-text').textContent = x.text;
    });
    var base = document.querySelector('[data-ck-quote="ck_delivery.cdek"]');
    if (q['ck_delivery.courier'] && !have['ck_delivery.courier'] && base) {
      var d = document.createElement('div'), x = q['ck_delivery.courier']; d.className = 'radio ck-ship'; d.setAttribute('data-ck-quote', 'ck_delivery.courier');
      d.innerHTML = '<label><input type="radio" name="shipping_method" value="ck_delivery.courier"> <span class="ck-ship-title">' + esc(x.title) + '</span> <span class="ck-ship-text">' + esc(x.text) + '</span></label>';
      base.after(d);
    }
  }

  function go(p) {
    var n = ++seq;
    p.then(function (j) {
      if (n !== seq) return;
      paint(j.quotes);
      if (j.error) return info(j.error, true);
      var c = $('#ck-pvz-c');
      if (j.city) { c.value = j.city.name; c.setAttribute('data-ok', j.city.name); }
      if (!j.city) { info('Начните вводить город и выберите его из списка.'); c.focus(); return; }
      if (!j.ok) { info(j.city.name + ': доставка в пункт выдачи сейчас недоступна. Выберите другой город.', true); return; }
      pts = j.points || [];
      info(pts.length ? 'Доставка ' + j.text + '.' : 'В этом городе нет пунктов выдачи. Выберите соседний город.', !pts.length);
      list(); draw();
      if (j.point) pick(j.point.code, true);
    }).catch(function () { if (n === seq) info('Нет связи с сайтом. Проверьте интернет и попробуйте ещё раз.', true); });
  }

  function found() {
    var q = norm($('#ck-pvz-q').value.trim()).split(/\s+/).filter(Boolean);
    return pts.filter(function (p) { var t = norm(p.a + ' ' + p.m + ' ' + p.c); return q.every(function (w) { return t.indexOf(w) >= 0; }); });
  }
  function list() {
    var a = found(), el = $('.ck-pvz-list'), q = $('#ck-pvz-q').value.trim();
    if (map && !q && pts.length) {
      var b = map.getBounds(), c = map.getCenter(), v = a.filter(function (p) { return p.y && b.contains([p.y, p.x]); });
      if (v.length) a = v;
      var k = Math.cos(c.lat * Math.PI / 180);
      a = a.slice().sort(function (m, n) { var f = function (p) { var dy = p.y - c.lat, dx = (p.x - c.lng) * k; return dx * dx + dy * dy; }; return f(m) - f(n); });
    }
    el.innerHTML = a.slice(0, 80).map(function (p) {
      return '<button type="button" data-c="' + esc(p.c) + '" aria-pressed="' + (cur === p.c) + '"><b>' + esc(p.a) + '</b>' + (p.m ? '<span>' + esc(p.m) + '</span>' : '') + (p.t ? '<span>' + esc(p.t) + '</span>' : '') + '</button>';
    }).join('') + (a.length > 80 ? '<p>Показаны 80 из ' + a.length + '. Введите улицу или приблизьте карту.</p>' : '') + (pts.length && !a.length ? '<p>Ничего не нашли. Попробуйте другую улицу или метро.</p>' : '');
  }

  function draw() {
    if (!window.L || !window.L.markerClusterGroup || !box || box.hidden) return;
    var L = window.L;
    if (!map) {
      map = L.map($('.ck-pvz-map'), { attributionControl: true, zoomControl: true, keyboard: false }).setView([55.75, 37.62], 10);
      map.attributionControl.setPrefix('');
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' }).addTo(map);
      map.on('moveend', function () { if (!$('#ck-pvz-q').value.trim()) list(); });
    }
    map.invalidateSize();
    if (layer) map.removeLayer(layer);
    marks = {};
    layer = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 46, iconCreateFunction: function (c) { return L.divIcon({ className: 'ck-pvz-cl', html: c.getChildCount(), iconSize: [38, 38] }); } });
    pts.forEach(function (p) {
      if (!p.y || !p.x) return;
      var m = L.marker([p.y, p.x], { icon: icon(p.c === cur), title: p.a });
      m.on('click', function () { pick(p.c, false); }); marks[p.c] = m; layer.addLayer(m);
    });
    map.addLayer(layer); fit();
  }
  function icon(on) { return window.L.divIcon({ className: 'ck-pvz-pin' + (on ? ' on' : ''), iconSize: on ? [28, 28] : [20, 20] }); }
  function fit() {
    if (!map) return;
    var a = found().filter(function (p) { return p.y && p.x; }).map(function (p) { return [p.y, p.x]; });
    if (a.length) map.fitBounds(a, { padding: [30, 30], maxZoom: 16, animate: false });
  }
  function by(c) { return pts.filter(function (p) { return p.c === c; })[0]; }
  function pick(c, move) {
    var p = by(c); if (!p) return;
    if (cur && marks[cur]) marks[cur].setIcon(icon(false));
    cur = c;
    if (marks[c]) { marks[c].setIcon(icon(true)); if (move && map) map.setView([p.y, p.x], Math.max(map.getZoom(), 16), { animate: false }); }
    box.querySelectorAll('.ck-pvz-list button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-c') === c ? 'true' : 'false'); });
    var s = box.querySelector('.ck-pvz-list [aria-pressed="true"]'); if (s) { var l = $('.ck-pvz-list'); l.scrollTop = s.offsetTop - l.offsetTop - 8; }
    foot();
  }
  function foot() {
    var p = cur && by(cur), f = $('.ck-pvz-foot'); f.hidden = !p;
    if (p) $('.ck-pvz-sel').innerHTML = '<b>' + esc(p.a) + '</b>' + (p.t ? '<span>' + esc(p.t) + '</span>' : '');
  }
  function done() {
    var b = $('.ck-pvz-foot button'); b.disabled = true;
    call('select', { code: cur }).then(function (j) {
      b.disabled = false; paint(j.quotes);
      if (j.error || !j.point) return info(j.error || 'Не получилось сохранить пункт, попробуйте ещё раз.', true);
      if (opener) opener.textContent = 'Выбрать другой пункт';
      var i = document.querySelector('input[name="shipping_method"][value="ck_delivery.cdek"]'); if (i) i.checked = true;
      var w = document.querySelector('#collapse-shipping-method .alert-danger'); if (w) w.remove();
      close();
    }).catch(function () { b.disabled = false; info('Нет связи с сайтом. Попробуйте ещё раз.', true); });
  }

  function open(btn) {
    if (!box) build();
    opener = btn; box.hidden = false; document.documentElement.classList.add('ck-pvz-open');
    var c = $('#ck-pvz-c'), n = btn.getAttribute('data-city') || ''; c.value = n; c.setAttribute('data-ok', n); $('#ck-pvz-q').value = ''; sug([]);
    $('.ck-pvz-x').focus();
    wait('Загружаем пункты выдачи…');
    go(call('points'));
    leaflet().then(function () { draw(); list(); if (cur) pick(cur, true); }).catch(function () { box.classList.add('nomap'); });
  }
  function close() {
    seq++; box.hidden = true; document.documentElement.classList.remove('ck-pvz-open'); if (opener) opener.focus();
  }

  /* Открылся следующий шаг — показываем его начало, а не подвал */
  if (window.jQuery) window.jQuery(document).on('shown.bs.collapse', '#checkout-checkout #accordion .panel-collapse', function () {
    var h = this.parentNode.querySelector('.panel-heading') || this, top = document.querySelector('.ck-top'), o = (top ? top.offsetHeight : 0) + 12, r = h.getBoundingClientRect();
    if (r.top < o || r.top > window.innerHeight * 0.6) window.scrollTo({ top: Math.max(0, window.pageYOffset + r.top - o) });
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ck-cdek]'); if (!b) return;
    e.preventDefault();
    var i = document.querySelector('input[name="shipping_method"][value="ck_delivery.cdek"]'); if (i) i.checked = true;
    open(b);
  });
})();
