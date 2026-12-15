// Снимает отрисованную страницу в плоский список элементов для Zero Block Тильды (одна ширина экрана).
(cfg) => {
  const W = innerWidth, grid = cfg.grid, gx = Math.round((W - grid) / 2);
  const skip = el => el.closest('.pc-formcard, .pc-menu, .pc-burger, script, style, noscript');
  const rgba = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(s => parseFloat(s)); if (p.length > 3 && p[3] === 0) return null;
    const a = p.length > 3 ? p[3] : 1, bgc = [248, 242, 233];
    return '#' + p.slice(0, 3).map((v, i) => Math.round(v * a + bgc[i] * (1 - a)).toString(16).padStart(2, '0')).join(''); };
  const vis = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; } const r = el.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const box = r => ({ x: Math.round(r.left + scrollX - gx), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height) });
  const cbox = (r, s) => { const pl = parseFloat(s.paddingLeft) + parseFloat(s.borderLeftWidth), pr = parseFloat(s.paddingRight) + parseFloat(s.borderRightWidth), pt = parseFloat(s.paddingTop) + parseFloat(s.borderTopWidth);
    return { x: Math.round(r.left + pl + scrollX - gx), y: Math.round(r.top + pt + scrollY), w: Math.round(r.width - pl - pr), h: Math.round(r.height - pt) }; };
  const fam = f => /lora/i.test(f) ? 'Lora' : /marck/i.test(f) ? 'Marck Script' : 'Montserrat';
  const font = s => ({ size: parseFloat(s.fontSize), weight: s.fontWeight, color: rgba(s.color), family: fam(s.fontFamily),
    lh: s.lineHeight === 'normal' ? 1.2 : +(parseFloat(s.lineHeight) / parseFloat(s.fontSize)).toFixed(2), ls: s.letterSpacing === 'normal' ? 0 : +(parseFloat(s.letterSpacing)).toFixed(2),
    up: s.textTransform === 'uppercase', align: s.textAlign === 'start' ? 'left' : s.textAlign, italic: s.fontStyle === 'italic' });
  const radius = s => [s.borderTopLeftRadius, s.borderTopRightRadius, s.borderBottomRightRadius, s.borderBottomLeftRadius].map(v => Math.round(parseFloat(v) || 0) + 'px').join(' ');
  const out = [];
  let n = 0;
  const key = el => el.dataset.zk || (el.dataset.zk = 'k' + (++n));
  const INLINE = new Set(['B', 'STRONG', 'I', 'EM', 'A', 'BR', 'SPAN', 'SMALL', 'SUP', 'SUB']);
  const inlineOnly = el => [...el.children].every(c => INLINE.has(c.tagName) && getComputedStyle(c).display.startsWith('inline') && inlineOnly(c));
  const html = el => { const c = el.cloneNode(true); c.querySelectorAll('*').forEach(x => { if (!INLINE.has(x.tagName)) x.replaceWith(...x.childNodes); });
    c.querySelectorAll('*').forEach(x => { [...x.attributes].forEach(a => { if (!(x.tagName === 'A' && (a.name === 'href' || a.name === 'target'))) x.removeAttribute(a.name); }); if (x.tagName === 'SPAN' || x.tagName === 'SMALL') x.replaceWith(...x.childNodes); });
    return c.innerHTML.replace(/\s+/g, ' ').trim(); };
  const done = new Set();
  const all = [...document.querySelectorAll('body *')];
  all.forEach((e, i) => { e.dataset.zk = 'k' + i; });
  for (const el of all) {
    if (skip(el) || !vis(el)) continue;
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    const k = key(el);
    const full = r.width >= W - 2;
    // кнопки и «чипсы»
    if (el.matches('.pc-btn, .pc-chip, .pc-lang a, .pc-nav a')) {
      const f = font(s);
      out.push({ k, t: 'button', ...box(r), full: false, caption: el.textContent.replace(/\s+/g, ' ').trim(), link: el.getAttribute('href') || '', target: el.getAttribute('target') || '',
        bg: rgba(s.backgroundColor), border: parseFloat(s.borderTopWidth) ? rgba(s.borderTopColor) : null, bw: parseFloat(s.borderTopWidth) || 0, radius: radius(s), f });
      el.querySelectorAll('*').forEach(c => done.add(c)); done.add(el); continue;
    }
    if (done.has(el)) continue;
    // фон / рамка / тень → фигура
    const bg = rgba(s.backgroundColor), bw = parseFloat(s.borderTopWidth) || 0;
    if ((bg || bw) && el.tagName !== 'IMG' && !el.matches('html,body,main,.pc')) {
      const onlyTop = bw && !parseFloat(s.borderBottomWidth) && !parseFloat(s.borderLeftWidth);
      if (onlyTop) { if (bg) out.push({ k: k + 'sh', t: 'shape', ...box(r), full, bg, border: null, bw: 0, radius: radius(s) });
        out.push({ k: k + 'ln', t: 'shape', ...box(r), h: 1, full, bg: rgba(s.borderTopColor), border: null, bw: 0, radius: '0px 0px 0px 0px' }); }
      else out.push({ k: k + 'sh', t: 'shape', ...box(r), full, bg, border: bw ? rgba(s.borderTopColor) : null, bw, radius: radius(s) });
    }
    // псевдоэлементы: подложка фото, галочки, стрелки шагов
    for (const ps of ['::before', '::after']) {
      const p = getComputedStyle(el, ps);
      if (!p.content || p.content === 'none' || p.display === 'none') continue;
      const pw = parseFloat(p.width), ph = parseFloat(p.height);
      const pbg = rgba(p.backgroundColor);
      if (el.matches('.pc-ticks li') && ps === '::before') {
        const lx = r.left + parseFloat(p.left || 0), ty = r.top + parseFloat(p.top || 0);
        out.push({ k: k + 'tk', t: 'tick', x: Math.round(lx + scrollX - gx), y: Math.round(ty + scrollY), w: 20, h: 20, bg: pbg });
      } else if (el.matches('.pc-hero__img') && ps === '::before') {
        const l = r.width * 0.09, rt = -18, tp = r.height * 0.14;
        const big = W > 560;
        out.push({ k: k + 'bd', t: 'shape', x: Math.round(r.left + l + scrollX - gx), y: Math.round(r.top + tp + scrollY), w: Math.round(r.width - l + (big ? 18 : 10)), h: Math.round(r.height - tp + (big ? 18 : 10)), bg: pbg, radius: big ? '34px 34px 34px 34px' : '24px 24px 24px 24px', under: true });
      } else if (/pc-steps|pc-tl/.test(el.parentElement && el.parentElement.className) && ps === '::after' && pw) {
        out.push({ k: k + 'ar', t: 'text', x: Math.round(r.right - 24 + scrollX - gx), y: Math.round(r.top + parseFloat(p.top) - 14 + scrollY), w: 24, h: 30, text: '›', f: { size: 30, weight: '400', color: rgba(p.borderTopColor), family: 'Montserrat', lh: 1, ls: 0, up: false, align: 'center' } });
      }
    }
    if (el.tagName === 'IMG') {
      const src = el.currentSrc && !el.currentSrc.startsWith('data') ? el.currentSrc : el.getAttribute('src');
      out.push({ k, t: 'image', ...box(r), full, src: src.replace(/\/-\/resize\/\d+x\//, '/').replace('thb.tildacdn.com', 'static.tildacdn.com'), radius: radius(s), fit: s.objectFit || 'cover', alt: el.alt });
      continue;
    }
    // текст: блок, в котором только строчные элементы и есть текст
    const hasText = [...el.childNodes].some(c => c.nodeType === 3 && c.textContent.trim());
    if (!s.display.startsWith('inline') || el.matches('label, .pc-pr, legend')) {
      if ((hasText || (el.children.length && inlineOnly(el) && el.textContent.trim())) && inlineOnly(el) && !el.querySelector('.pc-btn, .pc-chip, .pc-lang a, .pc-nav a')) {
        out.push({ k, t: 'text', ...cbox(r, s), text: html(el), f: font(s), link: '' });
        el.querySelectorAll('*').forEach(c => done.add(c));
        continue;
      }
    } else if (hasText && !done.has(el)) {
      // строчный текст внутри блока со смешанным содержимым (например, <b> в <p> рядом с блоками)
      out.push({ k, t: 'text', ...box(r), text: html(el), f: font(s), link: el.tagName === 'A' ? el.getAttribute('href') : '' });
      el.querySelectorAll('*').forEach(c => done.add(c));
    }
  }
  // высота артборда: до карточки формы и отдельно подвал
  // запас ширины тексту: шрифты в Тильде чуть шире, чтобы не было лишних переносов
  out.forEach(it => { if (it.t === 'text' && it.f && it.text !== '›') { const c = it.f.align === 'center', rt = it.f.align === 'right';
    it.w += 10; if (c) it.x -= 5; if (rt) it.x -= 10; } });
  const fc = document.querySelector('.pc-formcard'), ft = document.querySelector('footer');
  return { W, grid, gx, items: out, cut: fc ? Math.round(fc.getBoundingClientRect().top + scrollY) : null,
    foot: ft ? Math.round(ft.getBoundingClientRect().top + scrollY) : null, lei: (document.getElementById('leistungen') ? Math.round(document.getElementById('leistungen').getBoundingClientRect().top + scrollY) : null), total: document.documentElement.scrollHeight,
    page: getComputedStyle(document.body).backgroundColor };
}
