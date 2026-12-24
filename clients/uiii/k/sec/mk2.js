(function(){
const B='https://raw.githubusercontent.com/ysddev/ysdprojects/13ee3ab13db0048b8d2ccc8681c43e35d7a46cd1/clients/uiii/k/';
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const recs=()=>[...document.querySelectorAll('#allrecords [id^=record]')].map(e=>[e.id.slice(6),e.getAttribute('data-record-type')]);
const S=(n,v)=>{const e=[...document.querySelectorAll('[name='+n+']')].find(x=>x.offsetParent);const P=e.tagName=='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;e.focus();Object.getOwnPropertyDescriptor(P,'value').set.call(e,v);['input','change','keyup'].forEach(t=>e.dispatchEvent(new Event(t,{bubbles:true})));e.blur();};
window.__s1=async function(file,form){
 if(!/page\/\?pageid/.test(location.href)) return 'NOT EDITOR';
 if(!recs().some(r=>r[1]=='131')){tp__addRecord('131','','');for(let i=0;i<30&&!recs().some(r=>r[1]=='131');i++)await sl(300);}
 if(form&&!recs().some(r=>r[1]=='396')){tp__record__bufPaste();for(let i=0;i<30&&!recs().some(r=>r[1]=='396');i++)await sl(300);}
 if(form&&!recs().some(r=>r[1]=='1093')){tp__addRecord('1093','','');for(let i=0;i<30&&!recs().some(r=>r[1]=='1093');i++)await sl(300);}
 await sl(600);
 const t=recs().find(r=>r[1]=='131')[0];
 edrec__editRecordContent(t);for(let i=0;i<40&&!document.querySelector('.ace_editor');i++)await sl(300);
 const h=await (await fetch(B+file)).text();ace.edit(document.querySelector('.ace_editor')).setValue(h,-1);await sl(500);
 return 'ok '+recs().map(r=>r.join(':')).join(' ')+' len '+h.length;};
window.__s2=async function(){
 const z=recs().find(r=>r[1]=='396'),p=recs().find(r=>r[1]=='1093'); if(!z||!p) return 'no popup';
 edrec__editRecordContent(p[0]);for(let i=0;i<30&&![...document.querySelectorAll('input[name=recids]')].some(x=>x.offsetParent);i++)await sl(300);
 S('recids',z[0]);S('linkhook','#order');await sl(400);return 'pop set '+z[0];};
window.__s3=async function(title,descr,alias){
 edrec__closeEditForm&&document.querySelector('.ace_editor')&&0;
 [...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Настройки'&&b.getBoundingClientRect().width>0).click();
 for(let i=0;i<30&&![...document.querySelectorAll('input[name=alias]')].some(x=>x.offsetParent);i++)await sl(300);
 S('title',title);S('descr',descr);S('alias',alias);await sl(400);return 'settings set';};
})();
