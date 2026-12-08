window.__up=async function(){const sl=ms=>new Promise(r=>setTimeout(r,ms));
 const fire=(el,t)=>el.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true,view:window,button:0}));
 const src=id=>{const e=document.querySelector('.tn-elem[data-elem-id="'+id+'"] img');return e?e.src:''};
 const todo=[...document.querySelectorAll('.tn-elem[data-elem-type=image]')].map(e=>e.getAttribute('data-elem-id')).filter(id=>!/tildacdn/.test(src(id)));
 const out=[];
 for(const id of todo){const it=document.querySelector('.sui-layers__item[data-layer-elem-id="'+id+'"] .sui-layers__item_inner')||document.querySelector('.sui-layers__item[data-layer-elem-id="'+id+'"]');
  if(!it){out.push(id+':nolayer');continue}
  ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>fire(it,t)); await sl(800);
  const w=[...document.querySelectorAll('div,button')].filter(e=>e.offsetParent&&e.childElementCount<3&&/^Загрузить в\s*Tilda$/i.test((e.innerText||'').trim()));
  if(!w.length){out.push(id+':nobtn');continue}
  const b=w[w.length-1]; ['pointerdown','mousedown','pointerup','mouseup','click'].forEach(t=>fire(b,t));
  let ok=false; for(let i=0;i<30;i++){await sl(500); if(/tildacdn/.test(src(id))){ok=true;break}}
  out.push(id.slice(-4)+':'+(ok?'ok':'wait'));}
 return 'todo '+todo.length+' -> '+out.join(' ')};
