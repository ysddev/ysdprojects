(function(){
  var d=document, hdr=d.querySelector('.hdr');
  function onScroll(){ if(hdr) hdr.classList.toggle('scrolled', window.scrollY>8); }
  onScroll(); window.addEventListener('scroll', onScroll, {passive:true});

  var burger=d.querySelector('.burger');
  if(burger){
    burger.addEventListener('click', function(){
      var open=d.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open?'true':'false');
    });
    d.querySelectorAll('.nav a').forEach(function(a){ a.addEventListener('click', function(){ d.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded','false'); }); });
  }

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'});
    d.querySelectorAll('.rv').forEach(function(el){ io.observe(el); });
  } else { d.querySelectorAll('.rv').forEach(function(el){ el.classList.add('in'); }); }

  // предвыбор типа заявки по ссылке (#book?type=supervision или data-type)
  d.querySelectorAll('[data-pick]').forEach(function(a){
    a.addEventListener('click', function(){
      var r=d.querySelector('input[name="type"][value="'+a.getAttribute('data-pick')+'"]');
      if(r) r.checked=true;
    });
  });

  // фильтр статей
  var fl=d.querySelector('.filters');
  if(fl){
    fl.addEventListener('click', function(e){
      var b=e.target.closest('button'); if(!b) return;
      fl.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed', x===b?'true':'false'); });
      var c=b.getAttribute('data-cat');
      d.querySelectorAll('.art[data-cat]').forEach(function(a){ a.style.display=(c==='all'||a.getAttribute('data-cat')===c)?'':'none'; });
    });
  }

  // форма заявки (на черновике данные никуда не отправляются)
  d.querySelectorAll('form.f').forEach(function(f){
    f.addEventListener('submit', function(e){
      e.preventDefault();
      var ok=true;
      f.querySelectorAll('[data-req]').forEach(function(w){
        var inp=w.querySelector('input,textarea,select');
        var bad = inp.type==='checkbox' ? !inp.checked : !inp.value.trim();
        w.classList.toggle('invalid', bad); if(bad) ok=false;
      });
      if(!ok){ var first=f.querySelector('.invalid input, .invalid textarea'); if(first) first.focus(); return; }
      f.classList.add('done');
      var okEl=f.querySelector('.ok'); if(okEl){ okEl.setAttribute('tabindex','-1'); okEl.focus(); }
    });
  });

  var y=d.getElementById('year'); if(y) y.textContent=new Date().getFullYear();
})();
// возврат «назад» — на то же место страницы
(function(){
  // позиция прокрутки хранится в самой записи истории: при «назад» возвращаемся туда же
  // (работает и во встроенном браузере Telegram, и в Safari)
  try{
    if('scrollRestoration' in history) history.scrollRestoration='manual';
    var st=history.state, y=st&&typeof st.y==='number'?st.y:null;
    if(y===null){ try{ var k='scroll:'+location.pathname, nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
      if(nav&&nav.type==='back_forward'){ var v=sessionStorage.getItem(k); if(v) y=+v; } }catch(e){} }
    if(y!==null && !location.hash){
      var go=function(){ window.scrollTo(0,y); };
      go(); requestAnimationFrame(go); setTimeout(go,150); window.addEventListener('load',function(){ go(); setTimeout(go,250); });
    }
    var t=null, save=function(){ try{ var s2=history.state||{}; if(typeof s2!=='object') s2={}; s2.y=window.scrollY; history.replaceState(s2,''); sessionStorage.setItem('scroll:'+location.pathname,String(window.scrollY)); }catch(e){} };
    window.addEventListener('scroll',function(){ clearTimeout(t); t=setTimeout(save,120); },{passive:true});
    window.addEventListener('pagehide',save);
    document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a[href]'); if(a) save(); },true);
    window.addEventListener('pageshow',function(ev){ if(ev.persisted){ var s3=history.state; if(s3&&typeof s3.y==='number') window.scrollTo(0,s3.y); } });
  }catch(e){}
})();
// выпадающая «Записаться»: закрывать по клику вне и по Esc, одна открыта за раз
(function(){
  var dds=[].slice.call(document.querySelectorAll('details.bookdd'));
  dds.forEach(function(d){ d.addEventListener('toggle',function(){ if(d.open) dds.forEach(function(o){ if(o!==d) o.open=false; }); }); });
  document.addEventListener('click',function(e){ dds.forEach(function(d){ if(d.open && !d.contains(e.target)) d.open=false; }); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') dds.forEach(function(d){ d.open=false; }); });
})();
