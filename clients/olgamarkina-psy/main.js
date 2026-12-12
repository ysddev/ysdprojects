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
  var key='scroll:'+location.pathname;
  try{
    if('scrollRestoration' in history) history.scrollRestoration='manual';
    var nav=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
    var saved=sessionStorage.getItem(key);
    if(nav&&nav.type==='back_forward'&&saved!==null&&!location.hash){
      var y=parseInt(saved,10);
      document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});
      window.scrollTo(0,y); window.addEventListener('load',function(){window.scrollTo(0,y)});
    }
    window.addEventListener('pagehide',function(){sessionStorage.setItem(key,String(window.scrollY))});
  }catch(e){}
})();
// выпадающая «Записаться»: закрывать по клику вне и по Esc, одна открыта за раз
(function(){
  var dds=[].slice.call(document.querySelectorAll('details.bookdd'));
  dds.forEach(function(d){ d.addEventListener('toggle',function(){ if(d.open) dds.forEach(function(o){ if(o!==d) o.open=false; }); }); });
  document.addEventListener('click',function(e){ dds.forEach(function(d){ if(d.open && !d.contains(e.target)) d.open=false; }); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') dds.forEach(function(d){ d.open=false; }); });
})();
