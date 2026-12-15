(()=>{
'use strict';
const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q);
const gallery=[...all('[data-photo]')];
gallery.forEach(button=>button.onclick=()=>{
 gallery.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
 $('#photo').src=button.dataset.photo;
 $('#caption').textContent=$('#photo').alt=button.getAttribute('aria-label');
});
let origin;
$('#photo').addEventListener('touchstart',e=>origin=e.touches[0].clientX,{passive:true});
$('#photo').addEventListener('touchend',e=>{
 const diff=e.changedTouches[0].clientX-origin;
 if(Math.abs(diff)>48)gallery[(gallery.findIndex(b=>b.getAttribute('aria-pressed')==='true')-Math.sign(diff)+gallery.length)%gallery.length].click()
});
const nav=$('#nav'), burger=$('.burger'), form=$('#request'), modal=$('#modal'), player=$('#player'), video=$('video'), subject=$('#subject'), info=form.elements.info, phone=form.elements.phone, client=form.elements.client;
const people=$('#people'),days=$('#days'),money=n=>'от '+n.toLocaleString('ru-RU')+' ₽';
const metric=(name)=>{const id=document.documentElement.dataset.metrika;if(id && typeof window.ym==='function')window.ym(Number(id),'reachGoal',name)};
const toggle=open=>{nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',String(open))};
burger.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function update(){
 const price=Number($('input[name=meal]:checked').value);
 const ok=people.value && days.value && people.validity.valid && days.validity.valid;
 const day=price*Number(people.value);
 $('#daily').textContent=ok?money(day):'—';
 $('#monthly').textContent=ok?money(day*days.value):'—';
 return ok;
}
all('.calc input').forEach(e=>{e.addEventListener('input',update);if(e.type==='number'){
 e.required=true;e.addEventListener('change',()=>{e.value=Math.max(Number(e.min),Math.min(Number(e.max),Math.round(Number(e.value)||1)));update()});
}});
update();
for(const dialog of [modal,player]){
 dialog.querySelector('.close').onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>{if(e.target===dialog && (e.clientX<dialog.getBoundingClientRect().left||e.clientX>dialog.getBoundingClientRect().right||e.clientY<dialog.getBoundingClientRect().top||e.clientY>dialog.getBoundingClientRect().bottom))dialog.close()});
}
all('[data-film]').forEach(btn=>btn.onclick=()=>{
 video.src=btn.dataset.film;video.poster=btn.querySelector('img').src;
 player.setAttribute('aria-label',btn.getAttribute('aria-label'));player.showModal();video.play().catch(()=>{});
 metric('video_play');
});
player.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load()});
let previous='';
all('[data-go]').forEach(btn=>btn.onclick=()=>{
 previous=info.value;
 if(btn.closest('.calc')){
 if(!update()){people.reportValidity();days.reportValidity();return}
 const name=$('input[name=meal]:checked').parentNode.querySelector('strong').textContent;
 info.value=name+'. Сотрудников — '+people.value+', дней в месяц — '+days.value+'. Ориентировочно '+$('#monthly').textContent+' в месяц.'+(previous?' '+previous:'');
 }
 info.rows=btn.closest('.calc')?4:2;subject.textContent=btn.dataset.go;$('#result').hidden=true;modal.append(form);modal.showModal();modal.scrollTop=0;metric('request_open')
});
modal.addEventListener('close',()=>{$('#homeform').append(form);info.value=previous;info.rows=2;subject.textContent='Бесплатная дегустация';$('#result').hidden=true;});
all('.price').forEach(a=>a.onclick=()=>metric('price_download'));
all('[href^="tel:"]').forEach(a=>a.onclick=()=>metric('phone_click'));
form.addEventListener('input',()=>{phone.setCustomValidity('');client.setCustomValidity('');$('#result').hidden=true});
function message(){return [subject.textContent,client.value.trim(),phone.value.trim(),info.value.trim()].join('\n')}
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(message());$('#copy').textContent='Заявка скопирована'}
 catch{const t=document.createElement('textarea');t.value=message();$('#result').append(t);t.select()}
};
form.addEventListener('submit',async e=>{
 e.preventDefault();
 const digits=phone.value.replace(/\D/g,'');
 if(!client.value.trim())client.setCustomValidity('Введите ваше имя');
 if(!/^[+\d\s()\-]+$/.test(phone.value)||!/^([78]?\d{10})$/.test(digits))phone.setCustomValidity('Укажите российский номер с кодом города или оператора');
 if(!form.reportValidity())return;
 $('#copy').textContent='Скопировать заявку';$('#result').hidden=false;
 $('#result').scrollIntoView({block:'nearest'});
 metric('email_draft');
 location.href='mailto:zakaz@kakvkusno.ru?subject='+encodeURIComponent(subject.textContent+' — '+client.value.trim())+'&body='+encodeURIComponent(message());
});
})();
