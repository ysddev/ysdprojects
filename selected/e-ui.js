const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)),rub=n=>Math.round(n).toLocaleString('ru-RU')+' ₽',two=n=>String(n).padStart(2,'0');
function toggle(sel,fn){const els=all(sel);els.forEach((b,i)=>b.onclick=()=>{els.forEach(a=>a.setAttribute('aria-pressed',a===b));fn(i,b)})}
function swap(img,src){img.src=src;img.classList.remove('fade');void img.offsetWidth;img.classList.add('fade')}
function download(name,body,type='text/plain;charset=utf-8'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([body],{type}));a.download=name;a.href=u;a.click();setTimeout(()=>URL.revokeObjectURL(u),3000)}
function openPanel(title,html){$('dialog h2').textContent=title;$('#inner').innerHTML=html;$('#pop').showModal()}
function summary(name,body){openPanel(name,'<textarea aria-label="Ваш выбор" readonly></textarea><button class="act full" id="save">Сохранить в файл <span>↓</span></button><p class="fine">Можно сохранить этот вариант или скопировать текст. Данные остаются у вас. Оплата и отправка не выполняются.</p>');$('textarea').value=body;$('#save').onclick=()=>download(name+'.txt',body)}
$('#pop .close').onclick=()=>$('#pop').close()
$('#pop').onclick=e=>{if(e.target===$('#pop'))$('#pop').close()}
function local(d){return d.getFullYear()+'-'+two(d.getMonth()+1)+'-'+two(d.getDate())}
function tomorrow(n=1){let d=new Date();d.setDate(d.getDate()+n);return local(d)}
function fmt(d){return new Date(d+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'})}
