(function () {
  var h = document.querySelector('.pc-h');
  var b = document.querySelector('.pc-burger');
  var m = document.getElementById('pc-menu');

  function onScroll() { if (h) h.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function setMenu(open) {
    if (!b || !m) return;
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    var L = { de: ['Menü schließen', 'Menü öffnen'], en: ['Close menu', 'Open menu'], ru: ['Закрыть меню', 'Открыть меню'] }[document.documentElement.lang] || ['Menü schließen', 'Menü öffnen'];
    b.setAttribute('aria-label', open ? L[0] : L[1]);
    m.hidden = !open;
    document.documentElement.classList.toggle('pc-lock', open);
  }
  if (b && m) {
    b.addEventListener('click', function () { setMenu(m.hidden); });
    m.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) setMenu(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080 && !m.hidden) setMenu(false); });
  }

  document.querySelectorAll('.pc-lang a[href="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });

  var f = document.querySelector('.pc-form');
  var ok = document.querySelector('.pc-ok');
  if (f && ok) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      f.querySelectorAll('[required]').forEach(function (el) {
        var good = el.type === 'checkbox' ? el.checked : el.value.trim().length > 1;
        var box = el.type === 'checkbox' ? el.closest('.pc-check') : el;
        box.classList.toggle('is-bad', !good);
        if (!good && !bad) bad = el;
      });
      if (bad) { bad.focus(); return; }
      f.hidden = true;
      ok.hidden = false;
      ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    f.addEventListener('input', function (e) {
      var el = e.target;
      if (el.classList.contains('is-bad') && el.value.trim().length > 1) el.classList.remove('is-bad');
      if (el.type === 'checkbox' && el.checked) el.closest('.pc-check').classList.remove('is-bad');
    });
  }
})();
