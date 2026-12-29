// ЭЛВИС-ПЛЮС — общие сценарии демо: меню, поиск, формы в модальных окнах.
// На WordPress формы отправляют письма на адреса из панели управления; здесь показывается проверка полей и итог.
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const base = document.documentElement.dataset.base || '';

/* ---------- Меню: раскрывается по нажатию ---------- */
const toggles = $$('.nav-link[aria-controls]');
function closeMenus(except) {
  toggles.forEach(t => {
    if (t === except) return;
    t.setAttribute('aria-expanded', 'false');
    document.getElementById(t.getAttribute('aria-controls')).classList.remove('open');
  });
}
toggles.forEach(t => t.addEventListener('click', e => {
  e.stopPropagation();
  const open = t.getAttribute('aria-expanded') !== 'true';
  closeMenus(t);
  t.setAttribute('aria-expanded', String(open));
  document.getElementById(t.getAttribute('aria-controls')).classList.toggle('open', open);
}));
const nav = $('.nav');
const burger = $('.burger');
burger.addEventListener('click', e => {
  e.stopPropagation();
  const open = !nav.classList.contains('open');
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.querySelector('use').setAttribute('href', open ? '#x' : '#bars');
  search.classList.remove('open');
});
document.addEventListener('click', e => {
  if (!e.target.closest('.nav')) closeMenus();
  if (!e.target.closest('.head')) {
    nav.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.querySelector('use').setAttribute('href', '#bars');
    search.classList.remove('open');
  }
});
$$('.nav a').forEach(a => a.addEventListener('click', () => {
  closeMenus();
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  burger.querySelector('use').setAttribute('href', '#bars');
}));
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  closeMenus();
  search.classList.remove('open');
});

/* ---------- Поиск ---------- */
const index = [
  ['Семейство продуктов ЗАСТАВА', 'Продукт', base + '#products'],
  ['ОПЛОТ — базовый доверенный модуль', 'Продукт', base + '#products'],
  ['Калькулятор продуктов ЗАСТАВА', 'Сервис', base + 'calculator/'],
  ['Наши компетенции', 'Экспертиза', base + '#expertise'],
  ['Реализованные проекты', 'Экспертиза', base + '#expertise'],
  ['Стать партнёром', 'Партнёрам', base + '#partners'],
  ['Найти партнёра', 'Партнёрам', base + '#partners'],
  ['ЭЛВИС-ПЛЮС и SafeTech Lab подтвердили совместимость «ЗАСТАВА» и SafeTech CA', 'Новость', base + '#press'],
  ['ЗАСТАВА 9 для организаций любого масштаба', 'Новость', base + '#press'],
  ['Контакты и реквизиты', 'О компании', base + '#contacts']
];
const search = $('.search-panel');
const searchInput = $('#search-q');
const results = $('.search-results');
const empty = $('.search-empty');
$('.search-toggle').addEventListener('click', e => {
  e.stopPropagation();
  const open = !search.classList.contains('open');
  search.classList.toggle('open', open);
  nav.classList.remove('open');
  if (open) searchInput.focus();
});
function find() {
  const q = searchInput.value.trim().toLowerCase();
  results.replaceChildren();
  const found = q.length < 2 ? [] : index.filter(([t, k]) => (t + ' ' + k).toLowerCase().includes(q));
  found.slice(0, 6).forEach(([t, k, u]) => {
    const li = document.createElement('li');
    li.innerHTML = '<a><span></span><small></small></a>';
    li.firstChild.href = u;
    li.querySelector('span').textContent = t;
    li.querySelector('small').textContent = k;
    li.firstChild.addEventListener('click', () => search.classList.remove('open'));
    results.append(li);
  });
  empty.hidden = !(q.length >= 2 && !found.length);
}
searchInput.addEventListener('input', find);
$('.search-field').addEventListener('submit', e => { e.preventDefault(); find(); });

/* ---------- Формы ---------- */
const topics = [
  ['Приобретение продуктов', 'в коммерческое подразделение'],
  ['Партнёрское сотрудничество', 'в партнёрское подразделение, partners@elvis.ru'],
  ['Техническая поддержка', 'в подразделение технической поддержки'],
  ['Маркетинг и взаимодействие со СМИ', 'в департамент внешних и внутренних коммуникаций'],
  ['Другие вопросы', 'на общую почту компании']
];
const consent = '<label class="consent"><input type="checkbox" name="consent" required> <span>Согласен на <a href="#" data-doc>обработку персональных данных</a></span></label>';
const F = {
  name: '<label class="field">ФИО<input name="name" autocomplete="name" required><span class="err">Укажите ФИО</span></label>',
  org: '<label class="field">Наименование организации<input name="org" autocomplete="organization" required><span class="err">Укажите организацию</span></label>',
  phone: '<label class="field">Телефон<input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7" required data-check="phone"><span class="err">Телефон — не меньше 10 цифр</span></label>',
  email: '<label class="field">Электронная почта<input name="email" type="email" autocomplete="email" required data-check="email"><span class="err">Проверьте адрес почты</span></label>',
  inn: '<label class="field">ИНН<input name="inn" inputmode="numeric" required data-check="inn"><span class="err">ИНН — 10 или 12 цифр</span></label>',
  innkpp: '<label class="field">ИНН/КПП<input name="inn" required data-check="innkpp" placeholder="7735003794 / 773501001"><span class="err">ИНН — 10 или 12 цифр, КПП — 9 цифр</span></label>',
  position: '<label class="field">Должность<input name="position" autocomplete="organization-title" required><span class="err">Укажите должность</span></label>',
  comment: '<label class="field">Комментарий<textarea name="comment"></textarea></label>'
};
const forms = {
  contact: {
    title: 'Связаться с нами', lead: 'Выберите тему — обращение попадёт в нужное подразделение.',
    body: '<label class="field">Тема обращения<select name="topic" required><option value="">Выберите тему</option>' +
      topics.map((t, i) => '<option value="' + i + '">' + t[0] + '</option>').join('') + '</select><span class="err">Выберите тему</span></label>' +
      F.name + F.org + '<div class="row2">' + F.phone + F.email + '</div>' +
      '<label class="field">Текст обращения<textarea name="message" required></textarea><span class="err">Напишите, чем мы можем помочь</span></label>' + consent,
    button: 'Отправить обращение',
    done: d => 'Обращение уйдёт ' + topics[d.topic][1] + ', подтверждение — на ' + d.email + '.'
  },
  partner: {
    title: 'Стать партнёром', lead: 'Расскажите о компании — партнёрский отдел свяжется с вами.',
    body: F.org + '<div class="row2">' + F.innkpp + '<label class="field">Регион<input name="region" required><span class="err">Укажите регион</span></label></div>' +
      '<label class="field">Сайт организации<input name="site" inputmode="url" placeholder="https://"></label>' +
      F.name + F.position + '<div class="row2">' + F.phone + F.email + '</div>' + F.comment + consent,
    button: 'Отправить заявку',
    done: d => 'Заявка уйдёт на partners@elvis.ru, подтверждение — на ' + d.email + '.'
  },
  login: {
    title: 'Партнёрский кабинет', lead: 'Вход по корпоративной почте. Доступ выдаёт ЭЛВИС-ПЛЮС после проверки организации.',
    body: '<label class="field">Корпоративная почта<input name="email" type="email" autocomplete="off" required data-check="email"><span class="err">Проверьте адрес почты</span></label>' +
      '<label class="field">Пароль<input name="password" type="password" autocomplete="off" required><span class="err">Введите пароль</span></label>' +
      '<a class="more" href="#" data-modal="restore">Забыли пароль?</a>',
    button: 'Войти',
    extra: '<p class="lead" style="margin:18px 0 10px">Нет учётной записи?</p><button class="btn btn-line" type="button" data-modal="access" style="width:100%">Получить доступ</button>',
    done: () => 'На рабочем сайте здесь откроется кабинет партнёра: проекты, прайс-лист, материалы и сертификат.'
  },
  restore: {
    title: 'Восстановление пароля', lead: 'Пришлём ссылку для создания нового пароля.',
    body: '<label class="field">Корпоративная почта<input name="email" type="email" autocomplete="off" required data-check="email"><span class="err">Проверьте адрес почты</span></label>',
    button: 'Получить ссылку',
    done: d => 'Ссылка для создания пароля придёт на ' + d.email + ', если такая учётная запись есть.'
  },
  access: {
    title: 'Получить доступ к кабинету', lead: 'Заявку проверит сотрудник ЭЛВИС-ПЛЮС и назначит роль в организации.',
    body: F.org + F.innkpp + F.name + F.position + '<div class="row2">' + F.phone +
      '<label class="field">Корпоративная почта<input name="email" type="email" autocomplete="email" required data-check="email"><span class="err">Проверьте адрес почты</span></label></div>' + F.comment + consent,
    button: 'Отправить заявку',
    done: d => 'Заявка уйдёт в партнёрский отдел. После проверки на ' + d.email + ' придёт ссылка для создания пароля.'
  },
  subscribe: {
    title: 'Подписка на новости', lead: 'Новости компании и продуктов на вашу почту.',
    body: '<label class="field">Электронная почта<input name="email" type="email" autocomplete="email" required data-check="email"><span class="err">Проверьте адрес почты</span></label>' +
      '<label class="consent"><input type="checkbox" name="ads" required> <span>Согласен получать информационные и рекламные рассылки</span></label>' + consent,
    button: 'Подписаться',
    done: d => 'Адрес ' + d.email + ' получит ответственный сотрудник и добавит его в рассылку.'
  }
};
window.elvisForms = forms;

const dialog = document.createElement('dialog');
dialog.className = 'modal';
dialog.setAttribute('aria-labelledby', 'modal-title');
document.body.append(dialog);
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

function check(input) {
  const v = input.value.trim();
  const box = input.closest('.field');
  let ok = input.type === 'checkbox' ? input.checked : (!input.required || v !== '');
  if (input.type === 'radio') ok = !input.required || !!input.form.querySelector('[name="' + input.name + '"]:checked');
  const digits = v.replace(/\D/g, '');
  if (ok && v) {
    if (input.dataset.check === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (input.dataset.check === 'phone') ok = digits.length >= 10 && digits.length <= 15;
    if (input.dataset.check === 'inn') ok = /^\d{10}$|^\d{12}$/.test(digits);
    if (input.dataset.check === 'innkpp') {
      const [inn, kpp = ''] = v.split(/[\s\/,;]+/).filter(Boolean);
      ok = /^\d{10}$|^\d{12}$/.test(inn || '') && (!kpp || /^\d{9}$/.test(kpp));
    }
  }
  if (box) box.classList.toggle('bad', !ok);
  else input.closest('.consent')?.classList.toggle('bad', !ok);
  return ok;
}

function openForm(key, preset = {}) {
  const f = forms[key];
  if (!f) return;
  dialog.innerHTML = '<div class="modal-in"><div class="modal-top"><h2 id="modal-title"></h2>' +
    '<button class="icon-btn close" type="button" aria-label="Закрыть"><svg class="icon" aria-hidden="true"><use href="#x"/></svg></button></div>' +
    '<p class="lead"></p><form class="form" novalidate>' + (preset.attach || '') + f.body +
    '<button class="btn btn-amber" type="submit"></button></form>' + (f.extra ? '<div class="modal-extra">' + f.extra + '</div>' : '') +
    '<div class="done" role="status"><span class="tile"><svg class="icon" aria-hidden="true"><use href="#check"/></svg></span><h3>Форма заполнена верно</h3><p class="done-text"></p>' +
    '<p class="demo-note">Это тестовая версия сайта: письма пока не отправляются. На рабочем сайте всё уйдёт автоматически.</p></div></div>';
  $('#modal-title', dialog).textContent = f.title;
  $('.lead', dialog).textContent = preset.lead || f.lead;
  $('[type=submit]', dialog).textContent = f.button;
  $('.close', dialog).onclick = () => dialog.close();
  const form = $('form', dialog);
  Object.entries(preset.values || {}).forEach(([n, v]) => { if (form.elements[n]) form.elements[n].value = v; });
  $$('input,select,textarea', form).forEach(i => {
    i.addEventListener('input', () => { if (i.closest('.bad')) check(i); });
    i.addEventListener('change', () => { if (i.closest('.bad')) check(i); });
  });
  $$('[data-modal]', dialog).forEach(b => b.addEventListener('click', e => { e.preventDefault(); openForm(b.dataset.modal); }));
  $$('[data-doc]', dialog).forEach(a => a.addEventListener('click', e => e.preventDefault()));
  let sent = false;
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (sent) return;
    const all = $$('input,select,textarea', form).filter(i => i.required || (i.value && i.type !== 'radio'));
    const bad = all.filter(i => !check(i));
    if (bad.length) { bad[0].focus(); return; }
    sent = true;
    const data = Object.fromEntries(new FormData(form));
    form.hidden = true;
    $$('.modal-in > .lead, .modal-extra', dialog).forEach(n => n.hidden = true);
    $('.done-text', dialog).textContent = f.done(data);
    if (preset.after) preset.after($('.done', dialog), data);
    $('.done', dialog).classList.add('show');
    $('.close', dialog).focus();
  });
  if (!dialog.open) dialog.showModal();
  const first = $('input:not([type=hidden]):not([readonly]),select,textarea', form);
  if (first && !preset.values) first.focus();
}
window.elvisOpenForm = openForm;
document.addEventListener('click', e => {
  const t = e.target.closest('[data-modal]');
  if (!t || dialog.contains(t)) return;
  e.preventDefault();
  const preset = {};
  if (t.dataset.topic !== undefined) preset.values = {topic: t.dataset.topic};
  openForm(t.dataset.modal, preset);
});
})();
