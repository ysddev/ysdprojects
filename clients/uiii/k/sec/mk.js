window.__mk=async function(file,form,title,descr,alias,skipT){
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const R='https://raw.githubusercontent.com/ysddev/ysdprojects/13ee3ab13db0048b8d2ccc8681c43e35d7a46cd1/clients/uiii/k/';
const recs=()=>[...document.querySelectorAll('#allrecords [id^=record]')].map(e=>[e.id.slice(6),e.getAttribute('data-record-type')]);
const btn=t=>{const el=[...document.querySelectorAll('button,div,a,td,span,input')].filter(b=>((b.value||b.innerText||'')+'').trim()===t&&b.getBoundingClientRect().width>0).pop();return {click:()=>['pointerdown','mousedown','pointerup','mouseup','click'].forEach(e=>el.dispatchEvent(new MouseEvent(e,{bubbles:true})))};};
const S=(n,v)=>{const e=[...document.querySelectorAll('[name='+n+']')].find(x=>x.offsetParent);const P=e.tagName=='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;e.focus();Object.getOwnPropertyDescriptor(P,'value').set.call(e,v);['input','change','keyup'].forEach(t=>e.dispatchEvent(new Event(t,{bubbles:true})));e.blur();};
const log=[];
if(!recs().some(r=>r[1]=='131')){tp__addRecord('131','','');for(let i=0;i<30&&!recs().some(r=>r[1]=='131');i++)await sl(300);}
const t123=recs().find(r=>r[1]=='131')[0];
if(form&&!recs().some(r=>r[1]=='396')){tp__record__bufPaste();for(let i=0;i<30&&!recs().some(r=>r[1]=='396');i++)await sl(300);}
if(form&&!recs().some(r=>r[1]=='1093')){tp__addRecord('1093','','');for(let i=0;i<30&&!recs().some(r=>r[1]=='1093');i++)await sl(300);}
await sl(800);
// T123
if(!skipT){edrec__editRecordContent(t123);for(let i=0;i<40&&!document.querySelector('.ace_editor');i++)await sl(300);
const h=await (await fetch(R+file)).text();ace.edit(document.querySelector('.ace_editor')).setValue(h,-1);await sl(300);
for(let a=0;a<4&&document.querySelector('.ace_editor');a++){const els=[...document.querySelectorAll('button,div,a,td,span')].filter(b=>(b.innerText||'').trim()==='Сохранить и закрыть'&&b.getBoundingClientRect().width>0);const el=els[a%els.length];if(a%2)el.click();else ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(e=>el.dispatchEvent(new MouseEvent(e,{bubbles:true})));for(let i=0;i<15&&document.querySelector('.ace_editor');i++)await sl(300);}
log.push('t123 '+t123+' '+h.length+' closed:'+!document.querySelector('.ace_editor'));}
await sl(800);
if(form){const z=recs().find(r=>r[1]=='396')[0],p=recs().find(r=>r[1]=='1093')[0];
 edrec__editRecordContent(p);for(let i=0;i<30&&![...document.querySelectorAll('input[name=recids]')].some(x=>x.offsetParent);i++)await sl(300);
 S('recids',z);S('linkhook','#order');await sl(500);btn('Сохранить и закрыть').click();await sl(2500);
 edrec__editRecordContent(p);await sl(2500);
 log.push('pop '+[...document.querySelectorAll('input[name=recids],input[name=linkhook]')].filter(i=>i.offsetParent).map(i=>i.name+'='+i.value).join(' '));
 edrec__closeEditForm();await sl(800);}
// settings
btn('Настройки').click();for(let i=0;i<30&&![...document.querySelectorAll('input[name=alias]')].some(x=>x.offsetParent);i++)await sl(300);
S('title',title);S('descr',descr);S('alias',alias);await sl(400);
const sv=[...document.querySelectorAll('button,input,a,div,span')].filter(b=>((b.value||b.innerText||'')+'').trim()==='Сохранить изменения'&&b.getBoundingClientRect().width>0).pop();
['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>sv.dispatchEvent(new MouseEvent(t,{bubbles:true})));await sl(3000);
log.push('title:'+document.title+' page:'+window.pageid);
return log.join(' | ');};
