const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],rub=v=>v.toLocaleString("ru-RU")+" ₽",order=$("#order form"),choices=()=>[...order.querySelectorAll('select,input')],vals=()=>choices().map(x=>Number(x.value)),total=amount=>order.querySelector('output').textContent=amount;
function tabs(id,render){let buttons=all('#'+id+' button');function select(i){buttons.forEach((b,j)=>b.setAttribute("aria-pressed",j===i));render(i)}buttons.forEach((b,i)=>b.onclick=()=>select(i));select(0)}
function recalc(){update(...vals())}
function choose(n,k){choices()[n].selectedIndex=k;recalc()}
order.oninput=recalc;order.onchange=recalc;
order.onsubmit=e=>{e.preventDefault();recalc();$('#result').textContent=choices().map(s=>s.parentElement.firstChild.textContent+' — '+(s.selectedOptions?s.selectedOptions[0].textContent:s.value)).join('\n')+'\n\n'+order.querySelector('output').textContent;$('dialog').showModal()};
$('dialog button').onclick=()=>$('dialog').close();
window.addEventListener("DOMContentLoaded",recalc);