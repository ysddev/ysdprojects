window.__run=async function(n,R){const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const it=[...document.querySelectorAll('.tn-more-popup__item')].find(e=>e.innerText.trim()==='Импорт из HTML'); it.click(); await sl(1500);
 let h=await (await fetch(R+'sec/'+n)).text(); h=h.replace(/(src|href)="\.\.\//g,'$1="'+R);
 const ta=document.querySelector('.tn-import-popup__code'); Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,h); ta.dispatchEvent(new Event('input',{bubbles:true})); await sl(500);
 [...document.querySelectorAll('input.tn-import-popup__btn')].find(b=>/Подготовить/.test(b.value)&&b.offsetParent).click();
 let imp; for(let i=0;i<60&&!imp;i++){await sl(500); imp=[...document.querySelectorAll('button.btn_primary')].find(b=>b.offsetParent&&b.innerText.trim()==='Импортировать');}
 if(!imp) return 'no import btn'; await sl(4000); let bad=''; try{bad=[...document.querySelector('iframe').contentDocument.querySelectorAll('img')].filter(i=>!i.naturalWidth).map(i=>i.src.split('/').pop()).join(',')}catch(e){}
 imp.click(); for(let i=0;i<60;i++){await sl(500); if(![...document.querySelectorAll('button.btn_primary')].some(b=>b.offsetParent&&b.innerText.trim()==='Импортировать'))break;} await sl(4000);
 return n+' len:'+h.length+' elems:'+document.querySelectorAll('.tn-elem').length+' bad:'+bad};
