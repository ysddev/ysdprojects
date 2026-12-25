// Калькулятор ЗАСТАВА по прайс-листу от 01.10.2026. Цены в прайсе — с НДС 22%; цена без НДС = цена / 1,22.
// В теме WordPress позиции, цены и подсказки редактируются в панели управления, расчёт уходит письмом с файлом Excel.
(() => {
const priceDate = '01.10.2026';
const VAT = 0.22;
const money = new Intl.NumberFormat('ru-RU', {maximumFractionDigits:0});
const rub = n => money.format(Math.round(n)) + '\u00a0₽';
const net = n => n / (1 + VAT);
const one = s => document.querySelector(s);

const catalog = {};
function product(code, name, price, unit, object, t1, et1, hint) {
  catalog[code] = {art:'P-ZSTV-UL-' + code, name, price, unit, object, t1, et1, hint};
}
const tpName = (level, object) => 'Сертификат на ' + (level === 'T1' ? 'стандартную' : 'расширенную') + ' техническую поддержку ' + object + ' сроком на 1 год';
const soft = (kind, cls) => (cls === 'KC1' ? 'программного' : 'программно-аппаратного') + ' комплекса «VPN/FW «ЗАСТАВА-' + kind + '», версия 8 ' + (cls === 'KC1' ? 'КС1' : 'КС3');
const virt = 'Может быть установлено как в виртуальную инфраструктуру, так и на аппаратную платформу Заказчика.';

product('ZM-KC1', 'Лицензия на право использования программного комплекса «ЗАСТАВА-Управление», версия 8 КС1', 123000, 'лиц.', soft('Управление','KC1'), 24600, 36900,
  'Нужен при создании новой сети. ' + virt);
product('ZM-KC3', 'Лицензия на право использования программно-аппаратного комплекса «ЗАСТАВА-Управление», версия 8 КС3', 123000, 'лиц.', soft('Управление','KC3'), 24600, 36900,
  'Нужен при создании новой сети. Устанавливается только на аппаратную платформу с сертифицированным аппаратным модулем датчика случайных чисел.');
product('ZM-APK-1500', 'Аппаратно-программный комплекс «ЗАСТАВА-Управление 1500», версия 8 КС3', 980000, 'шт.', 'продукта АПК «VPN/FW ЗАСТАВА-Управление-1500»', 196000, 294000,
  'Нужен при создании новой сети. Сервер 1U с предустановленным ПО; до 1 000 VPN-клиентов или до 50 VPN-шлюзов.');
product('ZM-APK-6000', 'Аппаратно-программный комплекс «ЗАСТАВА-Управление 6000», версия 8 КС3', 2650000, 'шт.', 'продукта АПК «VPN/FW ЗАСТАВА-Управление-6000»', 530000, 795000,
  'Нужен при создании новой сети. Сервер 2U с предустановленным ПО; свыше 1 000 VPN-клиентов или свыше 50 VPN-шлюзов.');
product('ZO-KC1', 'Лицензия на право использования программного комплекса «VPN/FW «ЗАСТАВА-Офис», версия 8 КС1', 123000, 'лиц.', soft('Офис','KC1'), 24600, 36900, virt);
product('ZO-KC3', 'Лицензия на право использования и управления программно-аппаратного комплекса «VPN/FW «ЗАСТАВА-Офис», версия 8 КС3', 123000, 'лиц.', soft('Офис','KC3'), 24600, 36900,
  'Устанавливается на аппаратную платформу с сертифицированным ФСБ России АПМДЗ «Соболь».');
const datasheet = {
  150: ['6×1 GbE'], 1500: ['4×1 GbE, 2×1 Gb SFP','8×1 GbE, 2×1 Gb SFP','12×1 GbE, 2×1 Gb SFP','4×1 GbE, 10×1 Gb SFP','4×1 GbE, 2×1 Gb SFP, 4×10 Gb SFP+'],
  6000: ['4×10 SFP+, 4×1 GbE','4×1 GbE, 4×1 Gb SFP, 4×10/25 Gb SFP28','8×1 GbE, 4×10/25 Gb SFP28','4×1 GbE, 8×10 Gb SFP+'],
  10000: ['5×1 GbE, 4×10 Gb SFP+','1×1 GbE, 8×10 Gb SFP+','1×1 GbE, 4×10 Gb SFP+, 4×10/25 GbE SFP28']
};
const speed = {150:[590,650,500], 1500:[1170,1200,1000], 6000:[13480,24500,5000], 10000:[19950,24650,12000]};
const apkHint = (model, set) => {
  const [crypto, fw, clients] = speed[model];
  return 'Интерфейсы: ' + datasheet[model][set - 1] + '. Шифрование до ' + money.format(crypto) + ' Мб/с, межсетевой экран до ' + money.format(fw) +
    ' Мб/с, до ' + money.format(clients) + ' одновременно подключаемых VPN-клиентов.';
};
product('ZO-APK-150', 'Аппаратно-программный комплекс «VPN/FW ЗАСТАВА-150»', 270000, 'шт.', 'продукта АПК «VPN/FW ЗАСТАВА-150»', 54000, 81000, apkHint(150, 1));
const series = {
  1500: [[980000,196000,294000],[1180000,236000,354000],[1250000,250000,375000],[1305000,261000,391500],[1370000,274000,411000]],
  6000: [[2750000,550000,825000],[2830000,566000,849000],[2910000,582000,873000],[2980000,596000,894000]],
  10000: [[6120000,1224000,1836000],[6250000,1250000,1875000],[6580000,1316000,1974000]]
};
Object.entries(series).forEach(([model, sets]) => sets.forEach(([price, t1, et1], i) => {
  product('ZO-APK-' + model + '-K' + (i + 1), 'Аппаратно-программный комплекс «VPN/FW ЗАСТАВА-' + model + '» комплектация ' + (i + 1), price, 'шт.',
    'продукта АПК «VPN/FW ЗАСТАВА-' + model + '» комплектация ' + (i + 1), t1, et1, apkHint(model, i + 1));
}));
catalog.TK = {art:'P-ZSTV-UL-APK-TK', name:'Аппаратно-программный комплекс «VPN/FW ЗАСТАВА-ТК», версия 6', price:240000, unit:'шт.', object:'продукта АПК «VPN/FW ЗАСТАВА-ТК»', t1:48000, et1:72000, tpCode:'APK-TK'};
// ЗАСТАВА-Клиент: цена за место по шкале 1–50, 51–250, 251–500, более 500
const clientTiers = [[50,'50',8300,1660,2490],[250,'250',8000,1600,2400],[500,'500',7300,1460,2190],[Infinity,'999',5800,1160,1740]];
const clientName = cls => 'Лицензия на право использования ' + (cls === 'KC1' ? 'программного' : 'программно-аппаратного') + ' комплекса «VPN/FW «ЗАСТАВА-Клиент», версия 8 ' + (cls === 'KC1' ? 'КС1' : 'КС3');
const extras = {
  token: {art:'P-ZSTV-UL-ESMART-TG', name:'USB-носитель ESMART Token ГОСТ Metal Gold', price:23500, unit:'шт.'},
  card: {art:'P-ZSTV-UL-ESMART-T', name:'Смарт-карта ESMART Token ГОСТ', price:12800, unit:'шт.'},
  mount: {art:'P-ZSTV-APK-150-MK', name:'Монтажный комплект для АПК «VPN/FW «ЗАСТАВА-150»', price:7200, unit:'шт.'}
};
const kitNames = {ZM:'«ЗАСТАВА-Управление»', ZO:'«VPN/FW «ЗАСТАВА-Офис»', ZC:'«VPN/FW «ЗАСТАВА-Клиент»'};

const estimate = one('#estimate');
const fields = estimate.elements;
let spec = [];

function option(select, value, text, group = select) { group.append(new Option(text, value)); }
const labels = {'ZM-KC1':'ПО «ЗАСТАВА-Управление», КС1','ZM-KC3':'ПО «ЗАСТАВА-Управление», КС3','ZM-APK-1500':'АПК «ЗАСТАВА-Управление 1500»','ZM-APK-6000':'АПК «ЗАСТАВА-Управление 6000»'};
option(fields.manager, '', 'Не нужен — сервер управления уже есть');
Object.keys(labels).forEach(code => option(fields.manager, code, labels[code] + ' — ' + rub(catalog[code].price)));
fields.manager.value = 'ZM-KC1';
option(fields.gateway, '', 'Без VPN-шлюза');
function group(label) {
  const node = document.createElement('optgroup');
  node.label = label;
  fields.gateway.append(node);
  return node;
}
let g = group('Программные');
option(fields.gateway, 'ZO-KC1', 'ПО «ЗАСТАВА-Офис», КС1 — ' + rub(123000), g);
option(fields.gateway, 'ZO-KC3', 'ПО «ЗАСТАВА-Офис», КС3 — ' + rub(123000), g);
g = group('ЗАСТАВА-150');
option(fields.gateway, 'ZO-APK-150', 'ЗАСТАВА-150 — ' + rub(270000), g);
option(fields.gateway, 'ZO-APK-150+MK', 'ЗАСТАВА-150 с монтажным комплектом в стойку — ' + rub(277200), g);
Object.entries(series).forEach(([model, sets]) => {
  g = group('ЗАСТАВА-' + model);
  sets.forEach(([price], i) => option(fields.gateway, 'ZO-APK-' + model + '-K' + (i + 1), 'ЗАСТАВА-' + model + ', комплектация ' + (i + 1) + ' — ' + rub(price), g));
});
fields.gateway.value = 'ZO-APK-150';

const priceLine = (withVat, suffix = '') => 'Цена с НДС: ' + rub(withVat) + suffix + ', без НДС: ' + rub(net(withVat)) + suffix + '.';
function tier(count) { return clientTiers.find(([limit]) => count <= limit); }
function line(art, name, unit, qty, price) { if (qty > 0) spec.push({art, name, unit, qty, price}); }
function build() {
  spec = [];
  const years = Number(fields.support.value.split('-')[1] || 0);
  const level = fields.support.value.split('-')[0].toUpperCase();
  const supported = [];
  const kits = new Set();
  const take = (code, qty) => {
    const item = catalog[code];
    line(item.art, item.name, item.unit, qty, item.price);
    if (qty > 0) supported.push([item, qty, code]);
  };
  if (fields.manager.value) {
    take(fields.manager.value, 1);
    if (/KC\d$/.test(fields.manager.value)) kits.add(fields.manager.value);
  }
  const gateways = fields.gateways.valueAsNumber || 0;
  const gateway = fields.gateway.value;
  if (gateway && gateways > 0) {
    take(gateway.replace('+MK', ''), gateways);
    if (gateway.endsWith('+MK')) line(extras.mount.art, extras.mount.name, extras.mount.unit, gateways, extras.mount.price);
    if (/KC\d$/.test(gateway)) kits.add(gateway);
  }
  const seats = fields.seats.valueAsNumber || 0;
  const cls = fields.clientClass.value;
  const [, suffix, seatPrice, seatT1, seatET1] = tier(Math.max(seats, 1));
  line('P-ZSTV-UL-ZC-' + cls, clientName(cls), 'лиц.', seats, seatPrice);
  if (seats > 0) kits.add('ZC-' + cls);
  take('TK', fields.thin.valueAsNumber || 0);
  line(extras.token.art, extras.token.name, extras.token.unit, fields.tokens.valueAsNumber || 0, extras.token.price);
  line(extras.card.art, extras.card.name, extras.card.unit, fields.cards.valueAsNumber || 0, extras.card.price);
  if (fields.kits.checked) kits.forEach(code => {
    const [family, kc] = code.split('-');
    line('P-ZSTV-' + family + '-' + kc + '-INST', 'Установочный комплект ' + kitNames[family] + ', версия 8 ' + (kc === 'KC1' ? 'КС1' : 'КС3'), 'шт.', 1, 1850);
  });
  if (years) {
    supported.forEach(([item, qty, code]) => {
      line('P-ZSTV-' + level + '-' + (item.tpCode || code), tpName(level, item.object), 'шт.', qty * years, level === 'T1' ? item.t1 : item.et1);
    });
    line('P-ZSTV-' + level + '-ZC-' + cls + '-' + suffix, tpName(level, soft('Клиент', cls)), 'шт.', seats * years, level === 'T1' ? seatT1 : seatET1);
  }
  return spec.reduce((t, r) => t + r.qty * r.price, 0);
}
function cell(tag, text, cls) {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  if (tag === 'td' && cls) n.dataset.label = {unit:'Ед.', qty:'Кол-во', pnet:'Цена без НДС', pvat:'Цена с НДС', snet:'Сумма без НДС', svat:'Сумма с НДС'}[cls.split(' ')[0]] || '';
  return n;
}
const sumBox = one('#sum'), netBox = one('#sum-net'), vatBox = one('#sum-vat'), countBox = one('#count');
const tbody = one('#spec tbody'), foot = one('#spec tfoot'), note = one('#calc-note');
const buttons = [one('#send-calc'), one('#ask-kp')];
let total = 0;
function plural(n) { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'позиция' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'позиции' : 'позиций'; }
function calculate() {
  fields.gateways.disabled = !fields.gateway.value;
  const valid = ['gateways','seats','thin','tokens','cards'].every(n => fields[n].disabled || fields[n].validity.valid);
  const m = fields.manager.value, gw = fields.gateway.value.replace('+MK', '');
  one('#hint-manager').textContent = m ? priceLine(catalog[m].price) + ' ' + catalog[m].hint : 'Сервер управления в расчёт не добавлен.';
  one('#hint-gateway').textContent = gw ? priceLine(catalog[gw].price + (fields.gateway.value.endsWith('+MK') ? extras.mount.price : 0), ' за шлюз') + ' ' + catalog[gw].hint : 'VPN-шлюз в расчёт не добавлен.';
  const seats = fields.seats.valueAsNumber || 0;
  one('#hint-seats').textContent = seats > 0 ? priceLine(tier(seats)[2], ' за место') : 'Шкала цены: 1–50, 51–250, 251–500, более 500 мест.';
  tbody.replaceChildren();
  if (!valid) {
    spec = []; total = 0;
    note.textContent = 'Укажите количество целым числом от 0.';
  } else {
    total = build();
    note.textContent = 'Прайс-лист от ' + priceDate + '. Стандартная техподдержка (8/5) предоставляется бесплатно в первый год владения.';
    spec.forEach((r, i) => {
      const tr = document.createElement('tr');
      tr.append(cell('td', String(i + 1), 'n'), cell('td', r.art, 'art'), cell('td', r.name, 'name'), cell('td', r.unit, 'unit'), cell('td', money.format(r.qty), 'qty num'),
        cell('td', rub(net(r.price)), 'pnet num'), cell('td', rub(r.price), 'pvat num'), cell('td', rub(net(r.qty * r.price)), 'snet num'), cell('td', rub(r.qty * r.price), 'svat num'));
      tbody.append(tr);
    });
  }
  if (!spec.length) {
    const tr = document.createElement('tr');
    tr.className = 'empty';
    tr.append(cell('td', valid ? 'Позиции не выбраны — укажите оборудование или лицензии выше.' : 'Проверьте количество в полях выше.'));
    tr.firstChild.colSpan = 9;
    tbody.append(tr);
  }
  const has = spec.length > 0;
  sumBox.textContent = has ? rub(total) : '—';
  netBox.textContent = has ? rub(net(total)) : '—';
  vatBox.textContent = has ? rub(total - net(total)) : '—';
  countBox.textContent = has ? spec.length + ' ' + plural(spec.length) : 'Нет позиций';
  foot.hidden = !has;
  one('#foot-net').textContent = rub(net(total));
  one('#foot-vat').textContent = rub(total);
  buttons.forEach(b => b.disabled = !has);
}
estimate.addEventListener('input', calculate);
estimate.addEventListener('change', calculate);
estimate.addEventListener('submit', e => e.preventDefault());

/* ---------- Файл Excel, который уходит письмом ---------- */
const crcTable = Array.from({length:256}, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
function crc32(bytes) { let c = 0xFFFFFFFF; for (const b of bytes) c = crcTable[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zip(files) {
  const enc = new TextEncoder(), parts = [], central = [];
  let offset = 0;
  const put = (view, list) => list.forEach(([at, v, size]) => size === 4 ? view.setUint32(at, v, true) : view.setUint16(at, v, true));
  files.forEach(([name, content]) => {
    const nb = enc.encode(name), data = typeof content === 'string' ? enc.encode(content) : content, crc = crc32(data);
    const head = new DataView(new ArrayBuffer(30));
    put(head, [[0,0x04034b50,4],[4,20,2],[6,0x0800,2],[8,0,2],[10,0,2],[12,0x21,2],[14,crc,4],[18,data.length,4],[22,data.length,4],[26,nb.length,2],[28,0,2]]);
    const dir = new DataView(new ArrayBuffer(46));
    put(dir, [[0,0x02014b50,4],[4,20,2],[6,20,2],[8,0x0800,2],[10,0,2],[12,0,2],[14,0x21,2],[16,crc,4],[20,data.length,4],[24,data.length,4],[28,nb.length,2],[30,0,2],[32,0,2],[34,0,2],[36,0,2],[38,0,4],[42,offset,4]]);
    parts.push(head, nb, data); central.push(dir, nb);
    offset += 30 + nb.length + data.length;
  });
  const size = central.reduce((n, p) => n + p.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  put(end, [[0,0x06054b50,4],[4,0,2],[6,0,2],[8,files.length,2],[10,files.length,2],[12,size,4],[16,offset,4],[20,0,2]]);
  return new Blob([...parts, ...central, end], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function workbook() {
  const logo = new Uint8Array(await (await fetch('../img/logo-xlsx.png')).arrayBuffer());
  const today = new Date().toLocaleDateString('ru-RU');
  const T = (ref, v, s = 0) => '<c r="' + ref + '" t="inlineStr" s="' + s + '"><is><t xml:space="preserve">' + esc(v) + '</t></is></c>';
  const N = (ref, v, s = 0, f = '') => '<c r="' + ref + '" s="' + s + '">' + (f ? '<f>' + f + '</f>' : '') + '<v>' + v + '</v></c>';
  const rows = [];
  rows.push('<row r="1" ht="20" customHeight="1">' + T('I1', 'Дата формирования: ' + today, 7) + '</row>');
  rows.push('<row r="2">' + T('I2', 'АО «ЭЛВИС-ПЛЮС»', 7) + '</row>');
  rows.push('<row r="3">' + T('I3', '8 (495) 276-02-11', 8) + '</row>');
  rows.push('<row r="4">' + T('I4', 'www.elvis.ru', 8) + '</row>');
  rows.push('<row r="6" ht="24" customHeight="1">' + T('A6', 'Спецификация', 1) + '</row>');
  rows.push('<row r="7">' + T('A7', 'Предварительный расчёт по прайс-листу от ' + priceDate + '. Цены в рублях, НДС 22%.', 9) + '</row>');
  const head = ['№','Артикул','Наименование','Ед.','Кол-во','Цена без НДС, ₽','Цена с НДС, ₽','Сумма без НДС, ₽','Сумма с НДС, ₽'];
  rows.push('<row r="9" ht="36" customHeight="1">' + head.map((h, i) => T('ABCDEFGHI'[i] + 9, h, 2)).join('') + '</row>');
  spec.forEach((r, i) => {
    const n = i + 10;
    rows.push('<row r="' + n + '">' + N('A' + n, i + 1, 5) + T('B' + n, r.art, 5) + T('C' + n, r.name, 4) + T('D' + n, r.unit, 5) + N('E' + n, r.qty, 5) +
      N('F' + n, (r.price / 1.22).toFixed(2), 3, 'ROUND(G' + n + '/1.22,2)') + N('G' + n, r.price, 3) +
      N('H' + n, (r.qty * r.price / 1.22).toFixed(2), 3, 'ROUND(I' + n + '/1.22,2)') + N('I' + n, r.qty * r.price, 3, 'E' + n + '*G' + n) + '</row>');
  });
  const last = spec.length + 9, a = last + 2;
  const sumNet = spec.reduce((t, r) => t + Math.round(r.qty * r.price / 1.22 * 100) / 100, 0);
  rows.push('<row r="' + a + '">' + T('G' + a, 'Итого без НДС', 10) + N('I' + a, sumNet.toFixed(2), 6, 'SUM(H10:H' + last + ')') + '</row>');
  rows.push('<row r="' + (a + 1) + '">' + T('G' + (a + 1), 'НДС 22%', 10) + N('I' + (a + 1), (total - sumNet).toFixed(2), 6, 'I' + (a + 2) + '-I' + a) + '</row>');
  rows.push('<row r="' + (a + 2) + '">' + T('G' + (a + 2), 'Итого с НДС', 11) + T('H' + (a + 2), '', 11) + N('I' + (a + 2), total, 12, 'SUM(I10:I' + last + ')') + '</row>');
  const sheet = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ySplit="9" topLeftCell="A10" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
    '<cols><col min="1" max="1" width="5" customWidth="1"/><col min="2" max="2" width="27" customWidth="1"/><col min="3" max="3" width="58" customWidth="1"/><col min="4" max="4" width="7" customWidth="1"/><col min="5" max="5" width="8" customWidth="1"/><col min="6" max="9" width="15" customWidth="1"/></cols>' +
    '<sheetData>' + rows.join('') + '</sheetData><mergeCells count="2"><mergeCell ref="A6:C6"/><mergeCell ref="A7:F7"/></mergeCells>' +
    '<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/><drawing r:id="rId1"/></worksheet>';
  const font = (b, i, color, sz = 10) => '<font>' + (b ? '<b/>' : '') + (i ? '<i/>' : '') + '<sz val="' + sz + '"/><color rgb="' + color + '"/><name val="Arial"/></font>';
  const xf = (fmt, fnt, fill, border, h, v, wrap) => '<xf numFmtId="' + fmt + '" fontId="' + fnt + '" fillId="' + fill + '" borderId="' + border + '" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment' + (h ? ' horizontal="' + h + '"' : '') + ' vertical="' + v + '"' + (wrap ? ' wrapText="1"' : '') + '/></xf>';
  const styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0"/></numFmts>' +
    '<fonts count="6">' + font(0,0,'FF1D272D') + font(1,0,'FF1D272D',16) + font(1,1,'FFFFFFFF') + font(1,0,'FF1D272D') + font(0,0,'FF55636B',9) + font(1,0,'FF1D272D',12) + '</fonts>' +
    '<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF3F4549"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF3E7D4"/><bgColor indexed="64"/></patternFill></fill></fills>' +
    '<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFC9CFD2"/></left><right style="thin"><color rgb="FFC9CFD2"/></right><top style="thin"><color rgb="FFC9CFD2"/></top><bottom style="thin"><color rgb="FFC9CFD2"/></bottom><diagonal/></border></borders>' +
    '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="13">' +
    xf(0,0,0,0,'', 'bottom') +            // 0
    xf(0,1,0,0,'', 'center') +            // 1 заголовок
    xf(0,2,2,1,'center','center',1) +     // 2 шапка таблицы — как в прайсе
    xf(164,0,0,1,'right','top') +         // 3 деньги
    xf(0,0,0,1,'left','top',1) +          // 4 наименование
    xf(0,0,0,1,'center','top') +          // 5 по центру
    xf(164,3,0,0,'right','center') +      // 6 итоги
    xf(0,3,0,0,'right','center') +        // 7 реквизиты справа, жирные
    xf(0,0,0,0,'right','center') +        // 8 реквизиты справа
    xf(0,4,0,0,'left','center') +         // 9 пояснение
    xf(0,0,0,0,'right','center') +        // 10 подписи итогов
    xf(0,5,3,0,'right','center') +        // 11 «Итого с НДС»
    xf(164,5,3,0,'right','center') +      // 12 сумма с НДС
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  const drawing = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
    '<xdr:oneCellAnchor><xdr:from><xdr:col>0</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>0</xdr:row><xdr:rowOff>38100</xdr:rowOff></xdr:from><xdr:ext cx="2560320" cy="585216"/>' +
    '<xdr:pic><xdr:nvPicPr><xdr:cNvPr id="2" name="Логотип ЭЛВИС-ПЛЮС"/><xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr></xdr:nvPicPr><xdr:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></xdr:blipFill>' +
    '<xdr:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="2560320" cy="585216"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></xdr:spPr></xdr:pic><xdr:clientData/></xdr:oneCellAnchor></xdr:wsDr>';
  const rel = (id, type, target) => '<Relationship Id="' + id + '" Type="http://schemas.openxmlformats.org/' + type + '" Target="' + target + '"/>';
  const rels = body => '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + body + '</Relationships>';
  return zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/drawings/drawing1.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/></Types>'],
    ['_rels/.rels', rels(rel('rId1', 'officeDocument/2006/relationships/officeDocument', 'xl/workbook.xml'))],
    ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Спецификация" sheetId="1" r:id="rId1"/></sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>'],
    ['xl/_rels/workbook.xml.rels', rels(rel('rId1', 'officeDocument/2006/relationships/worksheet', 'worksheets/sheet1.xml') + rel('rId2', 'officeDocument/2006/relationships/styles', 'styles.xml'))],
    ['xl/worksheets/sheet1.xml', sheet],
    ['xl/worksheets/_rels/sheet1.xml.rels', rels(rel('rId1', 'officeDocument/2006/relationships/drawing', '../drawings/drawing1.xml'))],
    ['xl/drawings/drawing1.xml', drawing],
    ['xl/drawings/_rels/drawing1.xml.rels', rels(rel('rId1', 'officeDocument/2006/relationships/image', '../media/logo.png'))],
    ['xl/media/logo.png', logo],
    ['xl/styles.xml', styles]
  ]);
}
async function showFile(e) {
  e.preventDefault();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(await workbook());
  a.download = 'ELVIS-PLUS-specifikaciya-' + new Date().toISOString().slice(0, 10) + '.xlsx';
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
window.elvisWorkbook = workbook;

/* ---------- Две кнопки: расчёт на почту и запрос КП ---------- */
const forms = window.elvisForms;
const attach = () => '<div class="attach"><svg class="icon" aria-hidden="true"><use href="#paper"/></svg><span>Спецификация Excel: ' + spec.length + ' ' + plural(spec.length) + ', ' + rub(total) + ' с НДС — приложим автоматически</span></div>';
const after = box => {
  const p = document.createElement('p');
  p.className = 'demo-note';
  p.innerHTML = 'Посмотреть файл, который придёт письмом: <a href="#">спецификация Excel</a>';
  p.querySelector('a').addEventListener('click', showFile);
  box.append(p);
};
forms.sendcalc = {
  title: 'Отправить расчёт на почту', lead: 'Пришлём спецификацию файлом Excel. Копия расчёта придёт в ЭЛВИС-ПЛЮС.',
  body: '<label class="field">Электронная почта<input name="email" type="email" autocomplete="email" required data-check="email"><span class="err">Проверьте адрес почты</span></label>' +
    '<label class="field">Телефон<input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7" required data-check="phone"><span class="err">Телефон — не меньше 10 цифр</span></label>' +
    '<label class="consent"><input type="checkbox" name="consent" required> <span>Согласен на <a href="#" data-doc>обработку персональных данных</a></span></label>',
  button: 'Отправить расчёт',
  done: d => 'Спецификация (' + spec.length + ' ' + plural(spec.length) + ', ' + rub(total) + ' с НДС) придёт на ' + d.email + ', копия — в ЭЛВИС-ПЛЮС.'
};
forms.kp = {
  title: 'Запросить коммерческое предложение', lead: 'Сотрудник ЭЛВИС-ПЛЮС подготовит КП по вашей спецификации.',
  body: '<label class="field">ФИО<input name="name" autocomplete="name" required><span class="err">Укажите ФИО</span></label>' +
    '<label class="field">Наименование организации<input name="org" autocomplete="organization" required><span class="err">Укажите организацию</span></label>' +
    '<label class="field">ИНН<input name="inn" inputmode="numeric" required data-check="inn"><span class="err">ИНН — 10 или 12 цифр</span></label>' +
    '<div class="field" role="radiogroup" aria-label="Вы представляете">Вы представляете<div class="radios"><label><input type="radio" name="kind" value="Конечный заказчик" required> Конечного заказчика</label><label><input type="radio" name="kind" value="Партнёр/интегратор" required> Партнёра или интегратора</label></div><span class="err">Выберите вариант</span></div>' +
    '<div class="row2"><label class="field">Телефон<input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7" required data-check="phone"><span class="err">Телефон — не меньше 10 цифр</span></label>' +
    '<label class="field">Электронная почта<input name="email" type="email" autocomplete="email" required data-check="email"><span class="err">Проверьте адрес почты</span></label></div>' +
    '<label class="field">Комментарий<textarea name="comment"></textarea></label>' +
    '<label class="consent"><input type="checkbox" name="consent" required> <span>Согласен на <a href="#" data-doc>обработку персональных данных</a></span></label>',
  button: 'Запросить КП',
  done: d => 'Запрос со спецификацией Excel уйдёт в коммерческое подразделение ЭЛВИС-ПЛЮС, подтверждение — на ' + d.email + '.'
};
one('#send-calc').addEventListener('click', () => { calculate(); if (spec.length) window.elvisOpenForm('sendcalc', {attach: attach(), after}); });
one('#ask-kp').addEventListener('click', () => { calculate(); if (spec.length) window.elvisOpenForm('kp', {attach: attach(), after}); });
calculate();
})();
