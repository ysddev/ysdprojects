const $=s=>document.querySelector(s), root=$('#view'), {areas,dir,items}=catalog;
const tones=[['#d8caff','#21103a'],['#e3f596','#15210d'],['#ffb787','#421a0c'],['#164338','#e7ffc1'],['#f5c5df','#301526'],['#2733b4','#f2f5ff'],['#fed667','#30220a'],['#c8ebf6','#102840'],['#e95128','#fff4dc'],['#242328','#c9fbde']];
const fmt=n=>n.toLocaleString('ru-RU'),rub=n=>fmt(n)+' ₽', k=s=>'<div class="k">'+s+'</div>';
function motif(i){return '<svg viewBox="-180 -150 360 300" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">'+Array.from({length:34},(_,n)=>'<ellipse rx="'+(132-n*1.35)+'" ry="'+(49+15*Math.sin(i))+'" transform="rotate('+(n*(3+i%5)) +') translate(0 '+(Math.cos(i)*20)+')"/>').join('')+'</svg>'}
function palette(i){let [a,b]=tones[i%10];return '--tone:'+a+';--type:'+b}
function tile(w,i){let local=w.args!==undefined,art=local?k(w.sub)+motif(i)+'<b>'+w.brand+'</b>':'<img alt="" loading="lazy" src="'+w.cover+'">';return '<a class="tile" href="'+(local?'#'+w.url.split('#').pop():w.url)+'" '+(local?'':'target="_blank" rel="noopener"')+'><div style="'+palette(local?w.idx+i:i)+'" class="cover">'+art+'<i>↗</i></div><small>'+w.sub+(w.field?' · '+areas[w.field]:'')+'</small><h3>'+w.title+'</h3></a>'}
function picker(mode,key){
 const industry=mode==='field', source=industry?areas:dir, rows=Object.values(items);
 const by=v=>rows.filter(w=>w[mode]===v).sort((a,b)=>Number(!!b.args)-Number(!!a.args));
 const keys=Object.keys(source).filter(v=>by(v).length).sort((a,b)=>source[a].localeCompare(source[b],'ru'));
 if(!keys.includes(key))key=industry?'dental':'site';
 const current=by(key);
 root.innerHTML='<section class="intro"><div><h1>Работы под<br>вашу задачу</h1><p>Выберите отрасль или услугу. Откройте проект и пройдите путь клиента от первого экрана до заявки.</p></div><div class="orbit">'+motif(2)+'</div></section><div class="chooser"><div class="switch"><button data-pick="field" aria-pressed="'+industry+'">Отрасли</button><button data-pick="dir" aria-pressed="'+!industry+'">Услуги</button></div><select aria-label="Подборка">'+keys.map(v=>'<option value="'+v+'" '+(v===key?'selected':'')+'>'+source[v]+' · '+by(v).length+'</option>').join('')+'</select></div><section class="results"><div class="row"><h2>'+source[key]+'</h2>'+k('Проектов · '+current.length)+'</div><div class="tiles">'+current.map(tile).join('')+'</div></section><div class="allfields"><h3>'+(industry?'Все отрасли':'Все услуги')+'</h3><div class="pill">'+keys.map(v=>'<button class="tag" aria-pressed="'+(v===key)+'" data-val="'+v+'">'+source[v]+'</button>').join('')+'</div></div>';
 root.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{if(mode!==b.dataset.pick)location.hash=b.dataset.pick+'-'+(industry?'site':'dental')});
 root.querySelectorAll('[data-val]').forEach(b=>b.onclick=()=>{if(b.dataset.val!==key)location.hash=mode+'-'+b.dataset.val;else $('.chooser').scrollIntoView()});
 $('select').onchange=e=>location.hash=mode+'-'+e.target.value;
}
function buttons(names,render){
 let host=$('#buttons');host.innerHTML=names.map(n=>'<button>'+n+'</button>').join('');
 const show=i=>{Array.from(host.children).forEach((el,j)=>el.setAttribute('aria-pressed',j===i));render(i)};
 Array.from(host.children).forEach((el,i)=>el.onclick=()=>show(i));show(0)
}
const snippet=(name,h,p,cta='')=>'<div class="snippet"><small>'+name+'</small><b>'+h+'</b><p>'+p+'</p>'+(cta?'<span class="cta">'+cta+'</span>':'')+'</div>';
function seo(w){
 const [category,q1,q2,q3,h,p,url,change,goal]=w.args;
 $('#board').innerHTML='<div class="panel tint">'+k('01 · Поиск')+'<h3 style="margin-top:24px">Три запроса клиента</h3><div id="buttons" class="controls"></div><div id="preview"></div></div><div class="panel">'+k('02 · Структура')+'<h3 style="margin-top:24px">'+category+'</h3><p class="article">'+change+'</p><div class="goal">'+k('Цель на сайте')+'<strong>'+goal+'</strong><p>Сравним показы и клики по целевым запросам за два равных периода. В аналитике сайта отдельно проверим переходы из поиска, которые привели к цели.</p></div></div>';
 buttons([q1,q2,q3],i=>{
 let title=[w.brand+' · '+category,category+' · '+q2[0].toUpperCase()+q2.slice(1),h][i],address=['/',url.slice(0,url.lastIndexOf('/')+1),url+'/'][i];
 $('#preview').innerHTML=snippet('Демо выдачи · '+address,title,[w.title+'. '+p.split('.')[0]+'.',p,h+'. '+p][i])+'<p>'+['Общий запрос ведёт к выбору раздела.','Уточняющий запрос открывает нужную группу.','Готовый к действию посетитель попадает на целевую страницу.'][i]+'</p>';
 })
}
function ads(w){
 const [query,headline,desc,cta,minus,landing,cpc,percent]=w.args;
 $('#board').innerHTML='<div class="panel tint">'+k('Поисковое объявление')+'<p>Запрос · '+query+'</p>'+snippet('Реклама · '+w.brand,headline,desc,cta)+'<p>Исключаем запросы со словами «'+minus.split(', ').join('», «')+'».</p><div class="goal">'+k('Посадочная страница')+'<strong>'+landing+'</strong></div></div><div class="panel invert">'+k('Модель кампании')+'<label>Расход в месяц<input type="range" min="5000" max="200000" value="50000" step="5000" id="budget"></label><div class="num" id="budgetVal"></div><label>Конверсия сайта <b id="rateVal"></b><input type="range" min="1" max="15" value="'+percent+'" id="rate"></label><div id="output" aria-live="polite"></div><small>Цена клика для примера · '+rub(+cpc)+'. Сценарий на условных данных. Фактическая стоимость и число заявок зависят от аукциона и сайта.</small></div>';
 function calc(){let sum=+$('#budget').value,pct=+$('#rate').value,clicks=Math.floor(sum/cpc),leads=Math.round(clicks*pct/100);$('#budgetVal').textContent=rub(sum);$('#rateVal').textContent=pct+'%';$('#output').innerHTML='<div class="pair"><div>Клики<b>'+fmt(clicks)+'</b></div><div>Заявки<b>'+fmt(leads)+'</b></div><div>За заявку<b>'+(leads?rub(Math.round(sum/leads)):'—')+'</b></div></div><p></p>'}
 $('#budget').oninput=$('#rate').oninput=calc;calc()
}
function support(w){
 const [bug,hint,label,a,b,c]=w.args,[p,k0,extra]=[+a,+b,+c],i=w.idx;
 const [min,max,step,v]=[[1,12,1,6],[1,60,1,15],[1,12,1,9],[1,8,1,3],[0,12,1,10],[10,500,5,120],[1,6,1,2],[1,30,1,5],[6,42,1,17],[1,40,1,12]][i];
 $('#board').innerHTML='<div class="panel"><div class="chip">Задача</div><h3 style="margin:22px 0">'+bug+'</h3><p class="article">'+hint+'</p><div class="goal">'+k('Проверить границы')+'<div class="controls" id="tests"></div></div></div><div class="panel tint screen">'+k('Рабочая версия')+'<label>'+label+'<input type="range" id="amount" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label><div class="num" id="value"></div><div id="output" aria-live="polite"></div></div>';
 let input=$('#amount');
 function calc(){
 let n=+input.value;
 let [result,detail]=[
 ()=>[rub(n*p*(n>=k0 ? 0.9 : 1)),n>=k0?'Скидка '+rub(n*p*.1):'До скидки '+(k0-n)+' шт.'],
 ()=>[rub(p+Math.max(0,n-k0)*extra),'Сверх тарифа · '+Math.max(0,n-k0)+' км'],
 ()=>[n>p?'Лист ожидания':'Место доступно',n>p?'Позиция в очереди · '+(n-p):'После записи останется · '+(p-n)],
 ()=>[rub(n*p+(n*p>=k0?0:extra)),n*p>=k0?'Доставка бесплатно':'Доставка '+rub(extra)],
 ()=>[p-n+' из '+p,n===p?'Абонемент закончился':p-n<=k0?'Пора продлить абонемент':'Абонемент действует'],
 ()=>[rub(Math.ceil(n/k0)*k0/100*p),'Длина отреза · '+Math.ceil(n/k0)*k0+' см'],
 ()=>[rub(Math.ceil(12/n)*p),'За 12 недель · '+Math.ceil(12/n)+' посылок'],
 ()=>[rub(n*p*k0),'Экономия за год · '+rub(n*p*(12-k0))],
 ()=>[rub(p+Math.max(0,n-k0)*extra),'Дополнительных разворотов · '+Math.max(0,n-k0)],
 ()=>[[45,70,100,150,200,250,300].find(x=>x>=n*p+k0)+' м²','Минимум по расчёту · '+(n*p+k0)+' м²']
 ][i]();
 $('#value').textContent=n;$('#output').innerHTML='<h2>'+result+'</h2><p>'+detail+'</p>';
 }
 const boundary=[5,10,8,4,10,125,4,10,12,12][i];$('#tests').innerHTML=[min,boundary,max].map(v=>'<button>'+v+'</button>').join('');Array.from($('#tests').children).forEach(btn=>btn.onclick=()=>{input.value=btn.textContent;calc()});input.oninput=calc;calc()
}
function social(w){
 const [image,title,question,main,extra,cta,topic]=w.args;
 $('#board').innerHTML='<div class="panel tint"><div class="canvas" id="canvas"><img alt="" src="/collection/img/'+image+'-1600.webp"><b>'+w.brand+'</b><strong id="visual"></strong></div></div><div class="panel">'+k(topic)+'<div class="controls" id="buttons"></div><div id="output" aria-live="polite"></div><div class="goal">'+k('Задача публикации')+'<strong id="purpose"></strong></div><p><a style="text-decoration:underline" target="_blank" rel="noopener" id="credit">Фото · Unsplash</a></p></div>';
 $('#credit').href=credits[image];
 buttons(['Пост','Карточка','История'],i=>{$('#canvas').dataset.i=i;$('#visual').textContent=[title,question,cta][i];$('#output').innerHTML='<h3>'+[question,title,title][i]+'</h3><p class="article">'+[main+' '+extra,main,extra][i]+'</p><b>'+cta+'</b>';$('#purpose').textContent=['Познакомить с предложением','Объяснить одну деталь','Пригласить к действию'][i]})
}
function detail(w){
 document.title=w.title+' · YSD DEV';
 root.innerHTML='<div class="row bar"><a href="#field-'+w.field+'">← '+areas[w.field]+'</a><a href="#dir-'+w.dir+'">'+dir[w.dir]+' ↗</a></div><section class="headline">'+k(w.sub+' / Демонстрация')+'<h1>'+w.title+'</h1></section><section id="board" class="board" style="'+palette(w.idx)+'"></section><div class="row footlink"><small>Концепт YSD DEV. Данные для примера. Заявки не отправляются.</small><a class="btn" href="#dir-'+w.dir+'">Другие примеры →</a></div>';
 ({seo,ads,support,social})[w.dir](w)
}
function route(){
 const key=location.hash.slice(1).replace(/\/$/,'');
 let [mode,value]=key.split('-');document.title='Подборки по отраслям · YSD DEV';
 if(Object.hasOwn(items,key)&&items[key].args){detail(items[key]);window.scrollTo(0,0)}
 else {picker(mode==='dir'?'dir':'field',value);if(key) $('.chooser').scrollIntoView();else window.scrollTo(0,0)}
}
window.addEventListener('hashchange',route);route();
