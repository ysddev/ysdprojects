(()=>{
'use strict';
const el=document.getElementById('eat'),warn=document.getElementById('sync');
let memory={};
let permanent=true;
try{localStorage.setItem('ysdprojects:est:test','1');localStorage.removeItem('ysdprojects:est:test')}catch{permanent=false}
const store=()=>{
 if(!permanent){warn.hidden=false;warn.textContent='Хранилище недоступно. После закрытия вкладки профиль исчезнет.'}
 try{if(permanent)localStorage.setItem('ysdprojects:est:demo:v5',JSON.stringify(memory))}catch{permanent=false;store()}
};
try{memory=JSON.parse(localStorage.getItem('ysdprojects:est:demo:v5'))||{}}catch{}
if(!memory.accounts)memory.accounts=[];
store();
let tab=memory.who?'kitchen':'welcome';
let ticket=null,active=null;
const sleepTime=7*24*60*60*1000;
const member=()=>memory.accounts.find(u=>u.email===memory.who);
function about(u){
 if(!u)return {access:false,sms:'demo'};
 const now=Date.now(),ends=u.started+sleepTime;
 return {email:u.email,trial:ends,paid:0,ends,access:now<ends,started:u.started,now,sms:'demo',mode:'off'};
}
const toBytes=value=>new TextEncoder().encode(value);
async function secure(text,salt){
 if(!crypto.subtle)throw Error('Для почты открой файл в обычном браузере или выбери учебный вход по телефону.');
 const base=await crypto.subtle.importKey('raw',toBytes(text),'PBKDF2',false,['deriveBits']);
 const value=await crypto.subtle.deriveBits({name:'PBKDF2',salt:toBytes(salt),hash:'SHA-256',iterations:600000},base,256);
 return btoa(String.fromCharCode(...new Uint8Array(value)));
}
async function offline(which,data={}){
 if(which==='me')return about(member());
 if(which==='guest'){
  memory.who='Тестовый профиль';
  if(!member())memory.accounts.push({email:memory.who,started:Date.now()});
  store();return about(member());
 }
 if(which==='logout'){delete memory.who;store();return about()}
 if(which==='code'){
  if(ticket&&ticket.created+60000>Date.now())throw Error('Новый код можно получить через минуту.');
  const demoCode=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000);
  ticket={demoCode,challenge:Date.now(),created:Date.now(),attempts:0};
  return ticket;
 }
 if(which==='verify'){
  if(!ticket||ticket.challenge!==data.challenge||Date.now()-ticket.created>=180000||ticket.attempts>=5)throw Error('Запроси новый код.');
  ticket.attempts++;
  if(data.code!==ticket.demoCode)throw Error('Код не подошёл.');
  ticket=null;memory.who='+70000000000';
  if(!member())memory.accounts.push({email:memory.who,started:Date.now()});
  store();return about(member());
 }
 const email=data.email?.trim().toLowerCase(),password=data.password;
 if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)||!password||password.length<10)throw Error('Проверь почту и пароль. Длина пароля от 10 символов.');
 const user=memory.accounts.find(u=>u.email===email);
 if(which==='register'){
  if(user)throw Error('Профиль с такой почтой уже есть. Выбери «Войти».');
  const salt=btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
  const secret=await secure(password,salt);
  memory.accounts.push({email,secret,salt,started:Date.now()});
 }else if(which==='login'){
  if(!user||user.secret!==await secure(password,user.salt))throw Error('Почта или пароль не подошли.');
 }else throw Error('Эта функция доступна на сервере приложения.');
 memory.who=email;store();return about(member());
}
function screen(name){
 tab=name;
 if(active)active.abort();
 active=new AbortController();
 const signal=active.signal;
 const view=about(member());
 if(tab==='kitchen'&&!view.access)tab='account';
 const isApp=tab==='kitchen';
 document.body.className=isApp?'kitchen':'welcome';
 document.documentElement.dataset.mode=0;
 document.getElementById('est-app').dataset.mode=0;
 document.getElementById('est-app').style.colorScheme='light';
 el.replaceChildren();
 const setInterval=(handler,ms)=>{const tick=window.setInterval(handler,ms);signal.addEventListener('abort',()=>clearInterval(tick),{once:true});return tick};
 const listen=(target,type,fn)=>target.addEventListener(type,fn,{signal});
 if(isApp){
  const u=member();
  window.estMember=view;
  window.estState=u.state;
  window.saveEst=state=>{if(about(u).access&&memory.who===u.email){window.estState=u.state=state;store()}};
  window.estAccount=()=>screen('account');
  setInterval(()=>{if(!about(u).access)screen('account')},2500);
  (()=>{
"use strict";
const pics={"e":"./photos/e.svg","u":"./photos/u.svg","t":"./photos/t.svg","c":"./photos/c.svg","bread":"./photos/bread.svg","chicken":"./photos/chicken.svg","f":"./photos/f.svg","mayo":"./photos/mayo.svg","p":"./photos/p.svg","milk":"./photos/milk.svg","m":"./photos/m.svg","onion":"./photos/onion.svg","curd":"./photos/curd.svg","r":"./photos/r.svg","carrot":"./photos/carrot.svg","avo":"./photos/avo.svg","b":"./photos/b.svg","o":"./photos/o.svg","l":"./photos/l.svg","y":"./photos/y.svg","cream":"./photos/cream.svg","butter":"./photos/butter.svg","feta":"./photos/feta.svg","mozz":"./photos/mozz.svg","ham":"./photos/ham.svg","dogs":"./photos/dogs.svg","beef":"./photos/beef.svg","pork":"./photos/pork.svg","bacon":"./photos/bacon.svg","fish":"./photos/fish.svg","cod":"./photos/cod.svg","shrimp":"./photos/shrimp.svg","mushroom":"./photos/mushroom.svg","pepper":"./photos/pepper.svg","cabbage":"./photos/cabbage.svg","zucchini":"./photos/zucchini.svg","broccoli":"./photos/broccoli.svg","greens":"./photos/greens.svg","garlic":"./photos/garlic.svg","beet":"./photos/beet.svg","dill":"./photos/dill.svg","spinach":"./photos/spinach.svg","aub":"./photos/aub.svg","pumpkin":"./photos/pumpkin.svg","radish":"./photos/radish.svg","apple":"./photos/apple.svg","lemon":"./photos/lemon.svg","orange":"./photos/orange.svg","pear":"./photos/pear.svg","berry":"./photos/berry.svg","blue":"./photos/blue.svg","peaches":"./photos/peaches.svg","buck":"./photos/buck.svg","lentil":"./photos/lentil.svg","cous":"./photos/cous.svg","flour":"./photos/flour.svg","noodles":"./photos/noodles.svg","peas":"./photos/peas.svg","corn":"./photos/corn.svg","bean":"./photos/bean.svg","chick":"./photos/chick.svg","pickle":"./photos/pickle.svg","walnut":"./photos/walnut.svg","honey":"./photos/honey.svg","sugar":"./photos/sugar.svg","ketchup":"./photos/ketchup.svg","soy":"./photos/soy.svg","nut":"./photos/nut.svg","raisin":"./photos/raisin.svg","oil":"./photos/oil.svg","cherry":"./photos/cherry.svg","basil":"./photos/basil.svg","thigh":"./photos/thigh.svg","gel":"./photos/gel.svg","tart3":"./photos/tart3.svg","cookies":"./photos/cookies.svg","cheesec":"./photos/cheesec.svg","olive":"./photos/olive.svg","cake":"./photos/cake.svg","cran":"./photos/cran.svg","sticks":"./photos/sticks.svg","rosemary":"./photos/rosemary.svg","juice":"./photos/juice.svg","creamwhip":"./photos/creamwhip.svg","cocoa":"./photos/cocoa.svg","porkfil":"./photos/porkfil.svg","water":"./photos/water.svg","mineral":"./photos/mineral.svg","kvass":"./photos/kvass.svg","applejuice":"./photos/applejuice.svg","soda":"./photos/soda.svg","mors":"./photos/mors.svg","compote":"./photos/compote.svg","tea":"./photos/tea.svg","coffee":"./photos/coffee.svg","kefir":"./photos/kefir.svg","tomatoJuice":"./photos/tomatoJuice.svg","grapeJuice":"./photos/grapeJuice.svg","cherryJuice":"./photos/cherryJuice.svg","pineJuice":"./photos/pineJuice.svg","peachJuice":"./photos/peachJuice.svg","pearJuice":"./photos/pearJuice.svg","fruitJuice":"./photos/fruitJuice.svg","pomJuice":"./photos/pomJuice.svg","carrotJuice":"./photos/carrotJuice.svg","mangoJuice":"./photos/mangoJuice.svg","birchJuice":"./photos/birchJuice.svg","berryJuice":"./photos/berryJuice.svg","cola":"./photos/cola.svg","lemonSoda":"./photos/lemonSoda.svg","lemonTea":"./photos/lemonTea.svg","grapefruitJuice":"./photos/grapefruitJuice.svg","opcrack":"./photos/opcrack.svg","opwhisk":"./photos/opwhisk.svg","opfryegg":"./photos/opfryegg.svg","opscramble":"./photos/opscramble.svg","opeggwater":"./photos/opeggwater.svg","opcoolEgg":"./photos/opcoolEgg.svg","oppeelEgg":"./photos/oppeelEgg.svg","opcutEgg":"./photos/opcutEgg.svg","oppot":"./photos/oppot.svg","oppan":"./photos/oppan.svg","opsteam":"./photos/opsteam.svg","oplid":"./photos/oplid.svg","opoven":"./photos/opoven.svg","opfridge":"./photos/opfridge.svg","opfreeze":"./photos/opfreeze.svg","opserve":"./photos/opserve.svg","opwash":"./photos/opwash.svg","opdice":"./photos/opdice.svg","opslice":"./photos/opslice.svg","optomato":"./photos/optomato.svg","oponion":"./photos/oponion.svg","opcarrot":"./photos/opcarrot.svg","opherbs":"./photos/opherbs.svg","opgarlic":"./photos/opgarlic.svg","oppeel":"./photos/oppeel.svg","oppotato":"./photos/oppotato.svg","opcheese":"./photos/opcheese.svg","opbread":"./photos/opbread.svg","opmushroom":"./photos/opmushroom.svg","opapple":"./photos/opapple.svg","opbanana":"./photos/opbanana.svg","oplemon":"./photos/oplemon.svg","opricewash":"./photos/opricewash.svg","oprice":"./photos/oprice.svg","opbuck":"./photos/opbuck.svg","opoat":"./photos/opoat.svg","oppasta":"./photos/oppasta.svg","opdrain":"./photos/opdrain.svg","opmash":"./photos/opmash.svg","opsoup":"./photos/opsoup.svg","opmix":"./photos/opmix.svg","opcream":"./photos/opcream.svg","opblend":"./photos/opblend.svg","opmixer":"./photos/opmixer.svg","opdough":"./photos/opdough.svg","opcurd":"./photos/opcurd.svg","oppancake":"./photos/oppancake.svg","opblendFruit":"./photos/opblendFruit.svg","opcutChicken":"./photos/opcutChicken.svg","opchicken":"./photos/opchicken.svg","opbeef":"./photos/opbeef.svg","opmeat":"./photos/opmeat.svg","opsalmon":"./photos/opsalmon.svg","opfish":"./photos/opfish.svg","opshrimp":"./photos/opshrimp.svg","optuna":"./photos/optuna.svg","opfryveg":"./photos/opfryveg.svg","opgrillmushroom":"./photos/opgrillmushroom.svg","opbake":"./photos/opbake.svg","opprobe":"./photos/opprobe.svg","oproll":"./photos/oproll.svg","optoast":"./photos/optoast.svg","opbrush":"./photos/opbrush.svg","opgrate":"./photos/opgrate.svg","opberries":"./photos/opberries.svg","opberrycut":"./photos/opberrycut.svg","opnuts":"./photos/opnuts.svg","opchocolate":"./photos/opchocolate.svg","opgel":"./photos/opgel.svg","opbase":"./photos/opbase.svg","oplayer":"./photos/oplayer.svg","opchill":"./photos/opchill.svg","opcutveg":"./photos/opcutveg.svg","opcabbage":"./photos/opcabbage.svg","opbroccoli":"./photos/opbroccoli.svg","opportion":"./photos/opportion.svg","opwater":"./photos/opwater.svg","oppour":"./photos/oppour.svg","opstrain":"./photos/opstrain.svg","opjar":"./photos/opjar.svg","opcavity":"./photos/opcavity.svg","opribbon":"./photos/opribbon.svg","opucgrate":"./photos/opucgrate.svg","opstuff":"./photos/opstuff.svg","optgrate":"./photos/optgrate.svg","opsimmer":"./photos/opsimmer.svg","opflatCut":"./photos/opflatCut.svg","opflatPan":"./photos/opflatPan.svg","opoatMix":"./photos/opoatMix.svg","opoatPan":"./photos/opoatPan.svg","opoatSoak":"./photos/opoatSoak.svg","opbananaSlice":"./photos/opbananaSlice.svg","oppgrate":"./photos/oppgrate.svg","oppierce":"./photos/oppierce.svg","opomelet":"./photos/opomelet.svg","oppastaTest":"./photos/oppastaTest.svg","opmilkwarm":"./photos/opmilkwarm.svg","opmilkpour":"./photos/opmilkpour.svg","opyogurt":"./photos/opyogurt.svg","opavoCut":"./photos/opavoCut.svg","opdrainBeans":"./photos/opdrainBeans.svg","opbeetCut":"./photos/opbeetCut.svg","opporkChop":"./photos/opporkChop.svg","oplentils":"./photos/oplentils.svg","ophamSlice":"./photos/ophamSlice.svg","opnoodleBoil":"./photos/opnoodleBoil.svg","opcouscous":"./photos/opcouscous.svg","opbuckwash":"./photos/opbuckwash.svg","oporangePress":"./photos/oporangePress.svg","opcheesemix":"./photos/opcheesemix.svg","oprollDough":"./photos/oprollDough.svg","optossPan":"./photos/optossPan.svg","step0":"./photos/step0.svg","step1":"./photos/step1.svg","step2":"./photos/step2.svg","step3":"./photos/step3.svg","step4":"./photos/step4.svg","step5":"./photos/step5.svg","step6":"./photos/step6.svg","step7":"./photos/step7.svg","step8":"./photos/step8.svg","dish0":"./photos/dish0.svg","dish1":"./photos/dish1.svg","dish2":"./photos/dish2.svg","dish3":"./photos/dish3.svg","dish4":"./photos/dish4.svg","dish5":"./photos/dish5.svg","dish6":"./photos/dish6.svg","dish7":"./photos/dish7.svg","dish8":"./photos/dish8.svg","dish9":"./photos/dish9.svg","dish10":"./photos/dish10.svg","dish11":"./photos/dish11.svg","dish12":"./photos/dish12.svg","dish13":"./photos/dish13.svg","dish14":"./photos/dish14.svg","dish15":"./photos/dish15.svg","dish16":"./photos/dish16.svg","dish17":"./photos/dish17.svg","dish18":"./photos/dish18.svg","dish19":"./photos/dish19.svg","dish20":"./photos/dish20.svg","dish21":"./photos/dish21.svg","dish22":"./photos/dish22.svg","dish23":"./photos/dish23.svg","dish24":"./photos/dish24.svg","dish25":"./photos/dish25.svg","dish26":"./photos/dish26.svg","dish27":"./photos/dish27.svg","dish28":"./photos/dish28.svg","dish29":"./photos/dish29.svg","dish30":"./photos/dish30.svg","dish31":"./photos/dish31.svg","dish32":"./photos/dish32.svg","dish33":"./photos/dish33.svg","dish34":"./photos/dish34.svg","dish35":"./photos/dish35.svg","dish36":"./photos/dish36.svg","dish37":"./photos/dish37.svg","dish38":"./photos/dish38.svg","dish39":"./photos/dish39.svg","dish40":"./photos/dish40.svg","dish41":"./photos/dish41.svg","dish42":"./photos/dish42.svg","dish43":"./photos/dish43.svg","dish44":"./photos/dish44.svg","dish45":"./photos/dish45.svg","dish46":"./photos/dish46.svg","dish47":"./photos/dish47.svg","dish48":"./photos/dish48.svg","dish49":"./photos/dish49.svg","dish50":"./photos/dish50.svg","dish51":"./photos/dish51.svg","dish52":"./photos/dish52.svg","dish53":"./photos/dish53.svg","dish54":"./photos/dish54.svg","dish55":"./photos/dish55.svg","dish56":"./photos/dish56.svg","dish57":"./photos/dish57.svg","dish58":"./photos/dish58.svg","dish59":"./photos/dish59.svg","dish60":"./photos/dish60.svg","dish61":"./photos/dish61.svg","dish62":"./photos/dish62.svg","dish63":"./photos/dish63.svg","dish64":"./photos/dish64.svg","dish65":"./photos/dish65.svg","dish66":"./photos/dish66.svg","dish67":"./photos/dish67.svg","dish68":"./photos/dish68.svg","dish69":"./photos/dish69.svg","dish70":"./photos/dish70.svg","dish71":"./photos/dish71.svg","dish72":"./photos/dish72.svg","dish73":"./photos/dish73.svg","dish74":"./photos/dish74.svg","dish75":"./photos/dish75.svg","dish76":"./photos/dish76.svg","dish77":"./photos/dish77.svg","dish78":"./photos/dish78.svg","dish79":"./photos/dish79.svg","dish80":"./photos/dish80.svg","dish81":"./photos/dish81.svg","dish82":"./photos/dish82.svg","dish83":"./photos/dish83.svg","dish84":"./photos/dish84.svg","dish85":"./photos/dish85.svg","dish86":"./photos/dish86.svg","dish87":"./photos/dish87.svg","dish88":"./photos/dish88.svg","dish89":"./photos/dish89.svg","dish90":"./photos/dish90.svg","dish91":"./photos/dish91.svg","dish92":"./photos/dish92.svg","dish93":"./photos/dish93.svg","dish94":"./photos/dish94.svg","dish95":"./photos/dish95.svg","dish96":"./photos/dish96.svg","dish97":"./photos/dish97.svg","dish98":"./photos/dish98.svg","dish99":"./photos/dish99.svg","dish100":"./photos/dish100.svg","dish101":"./photos/dish101.svg","dish102":"./photos/dish102.svg","dish103":"./photos/dish103.svg","dish104":"./photos/dish104.svg","dish105":"./photos/dish105.svg","dish106":"./photos/dish106.svg","dish107":"./photos/dish107.svg","dish108":"./photos/dish108.svg","dish109":"./photos/dish109.svg","dish110":"./photos/dish110.svg","dish111":"./photos/dish111.svg","dish112":"./photos/dish112.svg","dish113":"./photos/dish113.svg","dish114":"./photos/dish114.svg","dish115":"./photos/dish115.svg","dish116":"./photos/dish116.svg","dish117":"./photos/dish117.svg","dish118":"./photos/dish118.svg","dish119":"./photos/dish119.svg","dish120":"./photos/dish120.svg","dish121":"./photos/dish121.svg","dish122":"./photos/dish122.svg","dish123":"./photos/dish123.svg","dish124":"./photos/dish124.svg","dish125":"./photos/dish125.svg","dish126":"./photos/dish126.svg","dish127":"./photos/dish127.svg","dish128":"./photos/dish128.svg","dish129":"./photos/dish129.svg","dish130":"./photos/dish130.svg","dish131":"./photos/dish131.svg","dish132":"./photos/dish132.svg","dish133":"./photos/dish133.svg","dish134":"./photos/dish134.svg","dish135":"./photos/dish135.svg","dish136":"./photos/dish136.svg","dish137":"./photos/dish137.svg","dish138":"./photos/dish138.svg","dish139":"./photos/dish139.svg","dish140":"./photos/dish140.svg","dish141":"./photos/dish141.svg","dish142":"./photos/dish142.svg","dish143":"./photos/dish143.svg","dish144":"./photos/dish144.svg","dish145":"./photos/dish145.svg","dish146":"./photos/dish146.svg","dish147":"./photos/dish147.svg","dish148":"./photos/dish148.svg","dish149":"./photos/dish149.svg","dish150":"./photos/dish150.svg","dish151":"./photos/dish151.svg","dish152":"./photos/dish152.svg","dish153":"./photos/dish153.svg","dish154":"./photos/dish154.svg","dish155":"./photos/dish155.svg","dish156":"./photos/dish156.svg","dish157":"./photos/dish157.svg","dish158":"./photos/dish158.svg","dish159":"./photos/dish159.svg","dish160":"./photos/dish160.svg","dish161":"./photos/dish161.svg","dish162":"./photos/dish162.svg","dish163":"./photos/dish163.svg","dish164":"./photos/dish164.svg","dish165":"./photos/dish165.svg","dish166":"./photos/dish166.svg","dish167":"./photos/dish167.svg","dish168":"./photos/dish168.svg","dish169":"./photos/dish169.svg","dish170":"./photos/dish170.svg","dish171":"./photos/dish171.svg","dish172":"./photos/dish172.svg","dish173":"./photos/dish173.svg","dish174":"./photos/dish174.svg","dish175":"./photos/dish175.svg","dish176":"./photos/dish176.svg","dish177":"./photos/dish177.svg","dish178":"./photos/dish178.svg","dish179":"./photos/dish179.svg","dish180":"./photos/dish180.svg","dish181":"./photos/dish181.svg","dish182":"./photos/dish182.svg","dish183":"./photos/dish183.svg","dish184":"./photos/dish184.svg","dish185":"./photos/dish185.svg","dish186":"./photos/dish186.svg","dish187":"./photos/dish187.svg","dish188":"./photos/dish188.svg","dish189":"./photos/dish189.svg","dish190":"./photos/dish190.svg","dish191":"./photos/dish191.svg","dish192":"./photos/dish192.svg","dish193":"./photos/dish193.svg","dish194":"./photos/dish194.svg","dish195":"./photos/dish195.svg","dish196":"./photos/dish196.svg","dish197":"./photos/dish197.svg","dish198":"./photos/dish198.svg","dish199":"./photos/dish199.svg","dish200":"./photos/dish200.svg","dish201":"./photos/dish201.svg","dish202":"./photos/dish202.svg","dish203":"./photos/dish203.svg","dish204":"./photos/dish204.svg","dish205":"./photos/dish205.svg","dish206":"./photos/dish206.svg","dish207":"./photos/dish207.svg","dish208":"./photos/dish208.svg","dish209":"./photos/dish209.svg","dish210":"./photos/dish210.svg","dish211":"./photos/dish211.svg","dish212":"./photos/dish212.svg","dish213":"./photos/dish213.svg","dish214":"./photos/dish214.svg","dish215":"./photos/dish215.svg","dish216":"./photos/dish216.svg","dish217":"./photos/dish217.svg","dish218":"./photos/dish218.svg","dish219":"./photos/dish219.svg","dish220":"./photos/dish220.svg","dish221":"./photos/dish221.svg","dish222":"./photos/dish222.svg","dish223":"./photos/dish223.svg","dish224":"./photos/dish224.svg","dish225":"./photos/dish225.svg","dish226":"./photos/dish226.svg","dish227":"./photos/dish227.svg","dish228":"./photos/dish228.svg","dish229":"./photos/dish229.svg","dish230":"./photos/dish230.svg","dish231":"./photos/dish231.svg","dish232":"./photos/dish232.svg","dish233":"./photos/dish233.svg","dish234":"./photos/dish234.svg","dish235":"./photos/dish235.svg","dish236":"./photos/dish236.svg","dish237":"./photos/dish237.svg","dish238":"./photos/dish238.svg","dish239":"./photos/dish239.svg","dish240":"./photos/dish240.svg","dish241":"./photos/dish241.svg","dish242":"./photos/dish242.svg","dish243":"./photos/dish243.svg","dish244":"./photos/dish244.svg","dish245":"./photos/dish245.svg","dish246":"./photos/dish246.svg","dish247":"./photos/dish247.svg","dish248":"./photos/dish248.svg","dish249":"./photos/dish249.svg","dish250":"./photos/dish250.svg","dish251":"./photos/dish251.svg","dish252":"./photos/dish252.svg","dish253":"./photos/dish253.svg","dish254":"./photos/dish254.svg","dish255":"./photos/dish255.svg","dish256":"./photos/dish256.svg","dish257":"./photos/dish257.svg","dish258":"./photos/dish258.svg","dish259":"./photos/dish259.svg","dish260":"./photos/dish260.svg","dish261":"./photos/dish261.svg","dish262":"./photos/dish262.svg","dish263":"./photos/dish263.svg","dish264":"./photos/dish264.svg","dish265":"./photos/dish265.svg","dish266":"./photos/dish266.svg","dish267":"./photos/dish267.svg","dish268":"./photos/dish268.svg","dish269":"./photos/dish269.svg","dish270":"./photos/dish270.svg","dish271":"./photos/dish271.svg","dish272":"./photos/dish272.svg","dish273":"./photos/dish273.svg","dish274":"./photos/dish274.svg","dish275":"./photos/dish275.svg","dish276":"./photos/dish276.svg","dish277":"./photos/dish277.svg","dish278":"./photos/dish278.svg","dish279":"./photos/dish279.svg","dish280":"./photos/dish280.svg","dish281":"./photos/dish281.svg","dish282":"./photos/dish282.svg","dish283":"./photos/dish283.svg","dish284":"./photos/dish284.svg","dish285":"./photos/dish285.svg","dish286":"./photos/dish286.svg","dish287":"./photos/dish287.svg","dish288":"./photos/dish288.svg","dish289":"./photos/dish289.svg","dish290":"./photos/dish290.svg","dish291":"./photos/dish291.svg","dish292":"./photos/dish292.svg","dish293":"./photos/dish293.svg","dish294":"./photos/dish294.svg","dish295":"./photos/dish295.svg","dish296":"./photos/dish296.svg","dish297":"./photos/dish297.svg","dish298":"./photos/dish298.svg","dish299":"./photos/dish299.svg","dish300":"./photos/dish300.svg","dish301":"./photos/dish301.svg","dish302":"./photos/dish302.svg","dish303":"./photos/dish303.svg","dish304":"./photos/dish304.svg","dish305":"./photos/dish305.svg","dish306":"./photos/dish306.svg","dish307":"./photos/dish307.svg","dish308":"./photos/dish308.svg","dish309":"./photos/dish309.svg","dish310":"./photos/dish310.svg","dish311":"./photos/dish311.svg","dish312":"./photos/dish312.svg","dish313":"./photos/dish313.svg","dish314":"./photos/dish314.svg","dish315":"./photos/dish315.svg","dish316":"./photos/dish316.svg","dish317":"./photos/dish317.svg","dish318":"./photos/dish318.svg","dish319":"./photos/dish319.svg","dish320":"./photos/dish320.svg","dish321":"./photos/dish321.svg","dish322":"./photos/dish322.svg","dish323":"./photos/dish323.svg","dish324":"./photos/dish324.svg","dish325":"./photos/dish325.svg","dish326":"./photos/dish326.svg","dish327":"./photos/dish327.svg","dish328":"./photos/dish328.svg","dish329":"./photos/dish329.svg","dish330":"./photos/dish330.svg","dish331":"./photos/dish331.svg","dish332":"./photos/dish332.svg","dish333":"./photos/dish333.svg","dish334":"./photos/dish334.svg","dish335":"./photos/dish335.svg","dish336":"./photos/dish336.svg","dish337":"./photos/dish337.svg","dish338":"./photos/dish338.svg","dish339":"./photos/dish339.svg","dish340":"./photos/dish340.svg","dish341":"./photos/dish341.svg","dish342":"./photos/dish342.svg","dish343":"./photos/dish343.svg","dish344":"./photos/dish344.svg","dish345":"./photos/dish345.svg","dish346":"./photos/dish346.svg","dish347":"./photos/dish347.svg","dish348":"./photos/dish348.svg","dish349":"./photos/dish349.svg","dish350":"./photos/dish350.svg","dish351":"./photos/dish351.svg","dish352":"./photos/dish352.svg","dish353":"./photos/dish353.svg","dish354":"./photos/dish354.svg","dish355":"./photos/dish355.svg","dish356":"./photos/dish356.svg","dish357":"./photos/dish357.svg","dish358":"./photos/dish358.svg","dish359":"./photos/dish359.svg","dish360":"./photos/dish360.svg","dish361":"./photos/dish361.svg","dish362":"./photos/dish362.svg","dish363":"./photos/dish363.svg","dish364":"./photos/dish364.svg","dish365":"./photos/dish365.svg","dish366":"./photos/dish366.svg"};
const paths={
 user:'M20 21v-1a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v1 M16.3 7a4.3 4.3 0 1 1-8.6 0 4.3 4.3 0 0 1 8.6 0Z',
 settings:'M9.6 2h4.8l.6 2.6 1.6 1 2.7-.7 2.4 4.2-2 1.9v2l2 1.9-2.4 4.2-2.7-.7-1.6 1-.6 2.6H9.6L9 19.4l-1.6-1-2.7.7-2.4-4.2 2-1.9v-2l-2-1.9 2.4-4.2 2.7.7 1.6-1Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 back:'M20 12H4m7-7-7 7 7 7',arrow:'M3 12h17m-7-7 7 7-7 7',next:'m9 6 6 6-6 6',prev:'m15 6-6 6 6 6',
 heart:'M12 21C9 18 2 14 2 8.4 2 .8 10.2 2 12 6c1.8-4 10-5.2 10 2.4C22 14 15 18 12 21Z',
 change:'M3 10a9 9 0 0 1 16-3l1 2m.5-5v5h-5M21 14a9 9 0 0 1-16 3l-1-2m-.5 5v-5h5',
 plus:'M12 5v14M5 12h14',minus:'M5 12h14',tick:'m4 12 5 5L20 6',x:'M6 6l12 12M6 18 18 6',
 home:'M3 10l9-8 9 8v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z',
 clock:'M12 7v5l3 2M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0',
 bag:'M4 7h16l1 14H3ZM8 10V6a4 4 0 1 1 8 0v4',
 menu:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2',
 ban:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M5.7 5.7l12.6 12.6',
 checkbag:'M4 7h16l1 14H3ZM8 7V6a4 4 0 1 1 8 0v1M8 14l3 3 5-6',
 rays:'m4 10 3-7m1 11 10-7m-6 12 9-1'
};
const icon=k=>'<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>';
const cats=['Часто дома','Овощи и зелень','Молочное и яйца','Мясо и рыба','Хлеб и крупы','Фрукты и ягоды','Запасы и соусы'];
const items={
 e:['Яйца',2,'шт',10,'Яйца куриные','яйцо яиц яйц'],
 u:['Огурцы',1,'шт',1,'Огурцы свежие','огурец'],
 t:['Помидоры',1,'шт',1,'Помидоры свежие','томат'],
 c:['Сыр',2,'г',200,'Сыр полутвёрдый'],
 bread:['Хлеб',4,'ломт.',12,'Хлеб пшеничный','батон тост'],
 chicken:['Курица',3,'г',500,'Филе грудки куриное','филе грудка куриная'],
 f:['Тунец',3,'г',160,'Тунец консервированный','консервы рыба тунец в банке тунца'],
 mayo:['Майонез',6,'г',200,'Майонез'],
 p:['Картофель',1,'г',1000,'Картофель','картошка'],
 milk:['Молоко',2,'мл',1000,'Молоко'],
 m:['Макароны',4,'г',450,'Макароны','паста спагетти'],
 onion:['Лук',1,'шт',1,'Лук репчатый'],
 curd:['Творог',2,'г',180,'Творог'],
 r:['Рис',4,'г',800,'Рис'],
 carrot:['Морковь',1,'шт',1,'Морковь','морковка'],
 avo:['Авокадо',1,'шт',1,'Авокадо'],
 b:['Бананы',5,'шт',1,'Бананы'],
 o:['Овсянка',4,'г',400,'Хлопья овсяные','хлопья геркулес'],
 l:['Лаваш',4,'лист',2,'Лаваш тонкий','лепёшка'],
 y:['Йогурт',2,'г',150,'Йогурт натуральный'],
 cream:['Сметана',2,'г',300,'Сметана'],
 butter:['Масло',2,'г',180,'Масло сливочное','сливочное'],
 feta:['Фета',2,'г',200,'Сыр фета'],
 mozz:['Моцарелла',2,'г',125,'Сыр моцарелла'],
 ham:['Ветчина',3,'г',200,'Ветчина','колбаса'],
 dogs:['Колбаски',3,'г',300,'Колбаски для жарки','сосиски колбаса'],
 beef:['Фарш',3,'г',400,'Фарш говяжий','говядина'],
 pork:['Свинина',3,'г',500,'Свинина'],
 bacon:['Бекон',3,'г',150,'Бекон'],
 fish:['Лосось',3,'г',300,'Филе лосося','рыба сёмга'],
 cod:['Белая рыба',3,'г',400,'Филе трески','треска минтай'],
 shrimp:['Креветки',3,'г',400,'Креветки очищенные'],
 mushroom:['Грибы',1,'г',250,'Шампиньоны','шампиньоны'],
 pepper:['Перец',1,'шт',1,'Перец сладкий','болгарский'],
 cabbage:['Капуста',1,'г',1000,'Капуста белокочанная'],
 zucchini:['Кабачок',1,'шт',1,'Кабачок','кабачки цукини'],
 broccoli:['Брокколи',1,'г',400,'Брокколи'],
 greens:['Салат',1,'г',100,'Салат листовой','зелень листья'],
 garlic:['Чеснок',1,'зубч.',8,'Чеснок'],
 beet:['Свёкла',1,'шт',1,'Свёкла'],
 dill:['Укроп',1,'г',30,'Укроп','зелень'],
 spinach:['Шпинат',1,'г',125,'Шпинат','зелень'],
 aub:['Баклажан',1,'шт',1,'Баклажаны'],
 pumpkin:['Тыква',1,'г',500,'Тыква'],
 radish:['Редис',1,'г',250,'Редис','редиска'],
 apple:['Яблоки',5,'шт',1,'Яблоки','яблоко'],
 lemon:['Лимон',5,'шт',1,'Лимон'],
 orange:['Апельсин',5,'шт',1,'Апельсины'],
 pear:['Груша',5,'шт',1,'Груши'],
 berry:['Клубника',5,'г',250,'Клубника','ягоды'],
 blue:['Голубика',5,'г',125,'Голубика','ягоды'],
 peaches:['Персик',5,'шт',1,'Персики'],
 buck:['Гречка',4,'г',800,'Крупа гречневая','греча'],
 lentil:['Чечевица',4,'г',450,'Чечевица'],
 cous:['Кускус',4,'г',350,'Кускус'],
 flour:['Мука',4,'г',1000,'Мука пшеничная'],
 noodles:['Лапша',4,'г',200,'Лапша рисовая','рисовая'],
 peas:['Горошек',6,'г',250,'Горошек зелёный','горох'],
 corn:['Кукуруза',6,'г',250,'Кукуруза консервированная'],
 bean:['Фасоль',6,'г',240,'Фасоль консервированная'],
 chick:['Нут',6,'г',240,'Нут консервированный'],
 pickle:['Соленья',6,'шт',6,'Огурцы маринованные','огурцы солёные'],
 walnut:['Орехи',6,'г',150,'Орех грецкий','грецкие'],
 honey:['Мёд',6,'г',250,'Мёд'],
 sugar:['Сахар',6,'г',1000,'Сахар'],
 ketchup:['Кетчуп',6,'г',300,'Кетчуп'],
 soy:['Соевый соус',6,'мл',250,'Соус соевый'],
 nut:['Паста',6,'г',250,'Паста арахисовая','арахис орехи'],
 raisin:['Изюм',6,'г',150,'Изюм'],
 oil:['Раст. масло',6,'мл',900,'Масло подсолнечное','растительное']
};
const keys=Object.keys(items),titles={l:'Тонкий лаваш',f:'Тунец в банке',o:'Овсяные хлопья',nut:'Арахисовая паста',oil:'Растительное масло',butter:'Сливочное масло',mozz:'Моцарелла',bean:'Готовая фасоль',chick:'Готовый нут',chicken:'Куриное филе',dogs:'Колбаски для жарки',pickle:'Огурцы маринованные',mushroom:'Шампиньоны',greens:'Листовой салат',c:'Твёрдый сыр',cod:'Филе трески',fish:'Филе лосося',beef:'Говяжий фарш',pepper:'Сладкий перец',y:'Натуральный йогурт',cabbage:'Белокочанная капуста',shrimp:'Очищенные креветки',noodles:'Рисовая лапша',peas:'Зелёный горошек',walnut:'Грецкие орехи'};
const nameOf=k=>titles[k]||items[k][0];
const meal=['Завтрак','Обед','Ужин','Перекус'];
const all=[],groups=[];
Object.assign(items,{
 cherry:['Черри',1,'шт',12,'Помидоры черри'],
 basil:['Базилик',1,'г',30,'Базилик зелёный'],
 thigh:['Бёдра',3,'шт',4,'Бедро куриное'],
 gel:['Желатин',6,'г',10,'Желатин пищевой'],
 tart3:['Тарталетки',4,'шт',12,'Тарталетки готовые'],
 cookies:['Печенье',4,'г',200,'Печенье песочное'],
 cheesec:['Творожный сыр',2,'г',200,'Сыр творожный сливочный'],
 olive:['Маслины',6,'г',120,'Маслины без косточек'],
 cake:['Шоколад',6,'г',90,'Шоколад тёмный'],
 cran:['Клюква',5,'г',300,'Клюква'],
 sticks:['Корица',6,'шт',4,'Корица в палочках'],
 rosemary:['Розмарин',1,'г',20,'Розмарин'],
 juice:['Сок',6,'мл',1000,'Сок апельсиновый'],
 creamwhip:['Сливки',2,'мл',200,'Сливки 33%'],
 cocoa:['Какао',6,'г',100,'Какао-порошок'],
 porkfil:['Вырезка',3,'г',500,'Вырезка свиная']
});
Object.assign(titles,{cherry:'Помидоры черри',thigh:'Куриные бёдра',gel:'Пищевой желатин',cookies:'Песочное печенье',cheesec:'Сливочный творожный сыр',olive:'Маслины без косточек',creamwhip:'Сливки 33%',porkfil:'Свиная вырезка',juice:'Апельсиновый сок',sticks:'Палочки корицы',cake:'Тёмный шоколад',tart3:'Готовые тарталетки'});
keys.push(...Object.keys(items).filter(k=>!keys.includes(k)));

const events=['Новый год','8 Марта','День рождения'];
const courses=['Закуска','Салат','Горячее','Гарнир','Десерт','Напиток'];
const festiveOrder=[[189,188,190,205,191,200],[193,192,194,204,195,201],[197,196,198,205,199,202]];
const menuPools=[[189,193,197,46,13,30,6],[188,192,196,29,142,131,19,184],[190,194,198,203,138,128,148],[204,205,22,68,100,132],[191,195,199,206,119,145,103],[200,201,202,174,113]];
const softExtras={
 water:['Вода',1500,'Вода питьевая негазированная','мл'],
 mineral:['Газированная вода',1000,'Вода минеральная газированная','мл'],
 kvass:['Квас',1500,'Квас хлебный','мл'],
 applejuice:['Яблочный сок',1000,'Сок яблочный','мл'],
 soda:['Лимонад',1000,'Лимонад Тархун','мл'],
 mors:['Морс',1000,'Морс клюквенный','мл'],
 compote:['Компот',1000,'Компот ягодный','мл'],
 tea:['Чай',25,'Чай чёрный в пакетиках','пак.'],
 coffee:['Кофе',250,'Кофе молотый','г'],
 kefir:['Кефир',900,'Кефир 2,5%','мл']
};
const moreBeverages={"tomatoJuice":["Томатный сок",1000,"Томатный сок","мл"],"grapeJuice":["Виноградный сок",1000,"Виноградный сок","мл"],"cherryJuice":["Вишнёвый сок",1000,"Вишнёвый сок","мл"],"pineJuice":["Ананасовый сок",1000,"Ананасовый сок","мл"],"peachJuice":["Персиковый нектар",1000,"Персиковый нектар","мл"],"pearJuice":["Грушевый сок",1000,"Грушевый сок","мл"],"fruitJuice":["Мультифруктовый сок",1000,"Мультифруктовый сок","мл"],"pomJuice":["Гранатовый сок",1000,"Гранатовый сок","мл"],"carrotJuice":["Морковный сок",1000,"Морковный сок","мл"],"mangoJuice":["Нектар манго",1000,"Нектар манго","мл"],"birchJuice":["Берёзовый сок",1000,"Берёзовый сок","мл"],"berryJuice":["Ягодный сок",1000,"Ягодный сок","мл"],"cola":["Кола",1000,"Кола","мл"],"lemonSoda":["Лимонный лимонад",1000,"Лимонный лимонад","мл"],"lemonTea":["Холодный чай",1000,"Холодный чай","мл"],"grapefruitJuice":["Грейпфрутовый сок",1000,"Грейпфрутовый сок","мл"]};
Object.assign(softExtras,moreBeverages);
cats.push('Напитки');
for(const [k,[name,size,full,unit]] of Object.entries(softExtras)){
 items[k]=[name,cats.length-1,unit,size,full];
 titles[k]=full;keys.push(k);
}
const softKeys=[...Object.keys(softExtras).filter(k=>!moreBeverages[k]),'juice',...Object.keys(moreBeverages)];
items.juice[1]=cats.length-1;items.juice[0]='Сок апельсина';
items.creamwhip[0]='Сливки 33%';items.c[4]='Сыр российский';titles.c='Российский сыр';
const adultList=[
 ['Игристое',750,[490,850,1550],'Брют|Экстра брют|Сухое|Полусухое|Полусладкое|Розовое|Просекко|Шампанское'],
 ['Белое вино',750,[460,750,1490],'Сухое|Полусухое|Полусладкое|Сладкое|Рислинг|Шардоне|Совиньон Блан'],
 ['Красное вино',750,[480,890,1690],'Сухое|Полусухое|Полусладкое|Сладкое|Каберне Совиньон|Пино Нуар|Мерло|Саперави'],
 ['Розовое вино',750,[490,820,1450],'Сухое|Полусухое|Полусладкое|Сладкое'],
 ['Пиво',450,[80,125,230],'Светлый лагер|Тёмное|Пшеничное|Нефильтрованное|Пилснер|Эль|IPA|Стаут|Портер|Крафтовое'],
 ['Сидр',500,[120,180,310],'Яблочный сухой|Яблочный сладкий|Грушевый|Ягодный|Традиционный'],
 ['Водка',500,[430,670,1200],'Классическая|Пшеничная|Ржаная|Особая|Ароматизированная'],
 ['Коньяк',500,[890,1490,2690],'Три звезды|Пять звёзд|VS|VSOP|XO|Выдержанный'],
 ['Виски',500,[990,1800,3250],'Купажированный|Односолодовый|Зерновой|Бурбон|Ржаной|Ирландский|Шотландский'],
 ['Джин',500,[690,1050,2150],'Сухой|Лондонский сухой|Розовый|Цитрусовый|Ягодный|Пряный'],
 ['Ром',500,[850,1400,2450],'Белый|Золотой|Тёмный|Пряный|Выдержанный|Ароматизированный|Сельскохозяйственный'],
 ['Вермут',1000,[690,1090,1820],'Белый|Розовый|Красный|Сухой|Экстра драй'],
 ['Текила',700,[1350,2100,3900],'Бланко|Репосадо|Аньехо|Экстра аньехо'],
 ['Ликёр',500,[615,1120,2150],'Сливочный|Кофейный|Апельсиновый|Лимонный|Ягодный|Травяной|Ореховый'],
 ['Настойка',500,[395,675,1200],'Клюквенная|Вишнёвая|Медовая|Перцовая|На травах|Хреновуха'],
 ['Бренди',500,[725,1230,2180],'Виноградный|Яблочный|Грушевый|Вишнёвый|Абрикосовый|Кальвадос|Арманьяк'],
 ['Медовуха',500,[110,189,315],'Классическая|Пряная|Ягодная|Хмельная'],
 ['Креплёное вино',750,[590,1030,2100],'Портвейн|Херес|Мадера|Кагор|Марсала'],
 ['Аперитив',700,[750,1450,2700],'Цитрусовый|Травяной|Биттер|Амаро'],
 ['Саке',720,[950,1700,2900],'Дзюммай|Гиндзё|Дайгиндзё|Нигори'],
 ['Соджу',360,[270,440,890],'Классический|Виноградный|Персиковый|Сливовый'],
 ['Мескаль',700,[1800,2950,4900],'Молодой|Выдержанный'],
 ['Анисовые напитки',500,[590,1170,2090],'Самбука|Узо|Ракы|Арак|Пастис|Абсент'],
 ['Дистилляты',500,[650,1300,2450],'Чача|Граппа|Ракия|Сливовица|Шнапс|Кашаса|Писко'],
 ['Готовые коктейли',330,[119,209,369],'Джин-тоник|Спритц|Мохито|Коктейль в банке'],
 ['Другой напиток',500,[350,700,1400],'Свой вариант']
];
const brands18={
 0:'Абрау-Дюрсо|Новый Свет|Фанагория|Мысхако',1:'Кубань-Вино|Мысхако|Фанагория|Гай-Кодзор',2:'Фанагория|Кубань-Вино|Мысхако|Лефкадия',3:'Мысхако|Фанагория|Кубань-Вино',
 4:'Балтика|Балтика №3|Балтика №7|Балтика №9|Бад (Bud)|Жигулёвское|Хамовники|Клинское|Сибирская корона|Старый Мельник|Три медведя|Волковская пивоварня|Василеостровское|Жигули Барное|Охота|Туборг|Хугарден|Стелла Артуа',
 5:'Сидр №1|Святой Антон|Яблочный спас',6:'Беленькая|Пять озёр|Белуга|Хаски',7:'Кизляр|Дербент|Старейшина',8:'Фаулерс|Уайт Хорс|Джеймсон|Джек Дэниэлс',9:'Барристер|Грин Бабун|Бифитер',10:'Капитан Морган|Гавана Клаб|Бакарди|Барсело|Оакхарт|Рон Баррильо',11:'Деласи|Мартини|Чинзано'
};
const drinks=adultList.map(row=>row[0]);
const juiceNames=['juice','applejuice',...Object.keys(moreBeverages).filter(k=>k.endsWith('Juice'))];
const drinkSections=['Соки','Вода и газировка','Другие','18+'];
const liquidSizes=[200,250,330,450,500,700,750,900,950,1000,1250,1500,1750,2000,3000,5000];
const drinkSize=(f,i)=>f.softMl?.[i]||items[softKeys[i]][3];
const mlLabel=n=>n<1000?n+' мл':format(n/1000)+' л';
const packLabel=(k,n)=>items[k][2]==='мл'?mlLabel(n):quantities(k,n);
const countDrinks=f=>(f.soft||[]).reduce((a,b)=>a+b,0)+(f.wine||[]).reduce((a,b)=>a+b,0);
const feastOptions=()=>({event:0,n:5,ids:festiveOrder[0].slice(),include:courses.map(()=>true),wine:drinks.map(()=>0),soft:softKeys.map(()=>0),wineData:[],softMl:[],adults:false});
function normalizeDrinks(f){
 if(!f)return;
 f.soft=softKeys.map((k,i)=>st.exclude.includes(k)?0:(f.soft?.[i]||0));
 f.wineData||=[];f.softMl||=[];
 f.wine=Array.from({length:Math.max(drinks.length,f.wine?.length||0)},(_,i)=>f.adults?f.wine?.[i]||0:0);
}
function bottle(f,i){
 const row=f.wineData?.[i]||{},id=row.ref??i;
 const [name,base,prices,types]=adultList[id];
 const size=row.size||base;
 const rate=row.cost||Math.round(prices[st.tier]*size/base);
 return {id,name,types:types.split('|'),type:row.type||types.split('|')[0],brand:row.brand||'',size,rate,cost:row.cost};
}
const drinkBucket=p=>p.party?p.feast:p.draftDrinks;
function adultCost(p){
 const f=drinkBucket(p);
 return (f?.wine||[]).reduce((sum,n,i)=>sum+(n&&!p.wineDone?.includes(i)?n*bottle(f,i).rate:0),0);
}
function wineBox(p,shopping=false){
 const f=drinkBucket(p);if(!f)return '';
 const {wine,soft}=f;
 let out=shopping?'':soft.map((n,i)=>n?line('<b>'+items[softKeys[i]][0]+'</b>',n+' × '+packLabel(softKeys[i],drinkSize(f,i))):'').join('');
 if(!wine.some(Boolean))return out;
 return out+field('Отдельно · 18+',wine.map((n,i)=>{
  if(!n)return '';
  const row=bottle(f,i),label='<span class="fill">'+row.name+note(clean([row.type,row.brand].filter(Boolean).join(' · ')))+note(n+' × '+mlLabel(row.size))+'</span><b>≈ '+rub(n*row.rate)+'</b>';
  const done=!!p.wineDone?.includes(i);
  return shopping?btn('wineDone:'+i,'measure',check(done)+label,'aria-pressed="'+done+'"'):'<div class="measure">'+label+'</div>';
 }).join('')+note('Только личный список. В доставку и копируемый текст эти позиции не попадают.'));
}
function drinkOptions(f){
 const n=countDrinks(f);
 return rowSetting('partyDrinks','Напитки'+(n?' · '+n+' уп.':''),'Соки, вода, лимонады, выбор объёма и 18+',icon('plus'));
}
function optList(arr,v){return arr.map(t=>'<option '+(t===v?'selected ':'')+'value="'+clean(t)+'">'+clean(t)+'</option>').join('')}
function sizePicker(i,volume,alcohol,k){
 let list=alcohol?[50,100,200,250,330,400,440,450,470,500,650,700,720,750,900,1000,1350,1500,2000,3000]:k==='tea'?[10,20,25,50,100]:k==='coffee'?[50,100,150,200,250,450,500,1000]:liquidSizes;
 list=[...new Set([...list,volume])].sort((a,b)=>a-b);
 const info=alcohol?'Алкоголь':nameOf(k);
 return '<select aria-label="Объём упаковки · '+info+'" data-pour="'+(alcohol?'wine':'soft')+'" data-index="'+i+'">'+list.map(x=>'<option value="'+x+'" '+(x===volume?'selected':'')+'>'+(alcohol?mlLabel(x):packLabel(k,x))+'</option>').join('')+(alcohol||items[k][2]==='мл'?'<option value="own">Свой объём…</option>':'')+'</select>';
}
function customVolume(el,i){
 const current=el.dataset.pour==='wine'?bottle(st.draft,i).size:drinkSize(st.draft,i);
 el.value=String(current);
 const dialog=document.createElement('dialog');
 dialog.className='custom-volume';dialog.setAttribute('aria-labelledby','volume-title');
 dialog.innerHTML='<form method="dialog" class="stack"><h2 id="volume-title">Свой объём</h2><label>Миллилитров в упаковке<input autofocus inputmode="numeric" type="number" step="1" min="1" max="50000" required value="'+current+'"></label>'+note('Например, для 1,2 л введи 1200.')+'<button type="submit" class="action" value="apply">Применить</button><button type="button" class="alt">Отмена</button></form>';
 app.append(dialog);
 const input=dialog.querySelector('input');
 dialog.querySelector('.alt').onclick=()=>dialog.close('cancel');
 dialog.onclose=()=>{
  const ok=dialog.returnValue==='apply'&&el.isConnected&&input.checkValidity();
  dialog.remove();
  if(!ok||Number(input.value)===current)return;
  const option=document.createElement('option');option.value=input.value;option.textContent=mlLabel(+input.value);
  el.append(option);el.value=input.value;drinkChange(el);
 };
 dialog.showModal();input.select();
}
const quickDrinks=['Все','Пиво','Ром','Вино','Свой'];
const drinkFind=['','Пиво','Ром','Вино','Другой напиток'];
function drinkRows(f,category){
 const search='<label class="search">'+icon('search')+'<input type="search" id="drink-search" placeholder="'+(category===3?'Пиво, ром, Балтика…':'Поиск по названию…')+'" aria-label="Найти напиток"></label>';
 if(category===3)return (f.adults?'':note('Алкоголь можно добавить только в личный список. Количество выбираешь самостоятельно.')+actBtn('consent','Мне уже есть 18 лет','tick'))+
 (f.adults?stack(note('Для личного списка без доставки. Цены примерные, их можно менять.')+search+
 '<div class="quickdrinks">'+quickDrinks.map((k,i)=>chip('shortDrink:'+i,k,drinkQuery===drinkFind[i])).join('')+'</div>'+
 f.wine.map((n,i)=>{
  const x=bottle(f,i),brands=(brands18[x.id]||'').split('|').filter(Boolean),custom=x.brand&&!brands.includes(x.brand);
  const own=x.id===25;
  const title='<span class="fill"><b>'+x.name+'</b><span id="rate-'+i+'" class="sm">≈ '+rub(x.rate)+' за '+mlLabel(x.size)+'</span></span>';
  const style='<label>Вид<select data-liquid="type" data-index="'+i+'">'+optList(x.types,x.type)+'</select></label>';
  const mark=brands.length?'<label>Марка<select data-liquid="brand" data-index="'+i+'">'+optList(['Любая',...brands,'Своя марка'],custom?'Своя марка':x.brand||'Любая')+'</select></label>':'';
  const self='<label>Название или марка<input data-liquid="text" data-index="'+i+'" maxlength="55" placeholder="Напиши название" value="'+clean(x.brand==='Своя марка'?'':x.brand)+'"></label>';
  return '<article class="drink-row" data-filter="'+clean([x.name,...x.types,...brands,x.brand].join(' '))+'">'+line(title,stepper('bottle:'+i,n,0,99))+
  '<div class="pair5">'+(own?self:style)+'<label>Объём'+sizePicker(i,x.size,true)+'</label></div>'+
  (own?'':mark+(!mark||custom||x.brand==='Своя марка'?self:''))+
  '<details id="cost18-'+i+'"><summary>Указать свою цену</summary><label>Цена за упаковку, ₽<input data-liquid="rate" data-index="'+i+'" inputmode="decimal" placeholder="'+x.rate+'" value="'+(x.cost||'')+'"></label></details>'+
  (n&&f.wine.length<60?link('duplicate:'+i,'Ещё один вариант','plus'):'')+'</article>';
 }).join('')+link('forgetAdult','Скрыть и убрать алкоголь'),'tight'):'');
 const gaseous=['water','mineral','soda','kvass','cola','lemonSoda'];
 const group=category===0?juiceNames:category===1?gaseous:softKeys.filter(k=>![...juiceNames,...gaseous].includes(k));
 return stack(search+group.filter(k=>!st.exclude.includes(k)).map(k=>{
  const i=softKeys.indexOf(k),n=f.soft[i],vol=drinkSize(f,i);
  const cost=Math.round(book[k][1][st.tier]*vol/book[k][0]);
  return '<div class="drink-row" data-filter="'+clean([nameOf(k),items[k][0],...book[k][2]].join(' '))+'">'+
  line(smallImg(k),'<div class="fill"><b>'+nameOf(k)+'</b>'+note('≈ '+rub(cost)+' за '+packLabel(k,vol))+'</div>')+
  line(sizePicker(i,vol,false,k),stepper('softDrink:'+i,n,0,99))+'</div>';
 }).join(''),'tight');
}
let drinkQuery='';
function drinkSearch(v){
 drinkQuery=v;
 const s=normalize(v);
 app.querySelectorAll('.quickdrinks button').forEach((el,i)=>el.setAttribute('aria-pressed',String(normalize(drinkFind[i])===s)));
 let visible=0;
 app.querySelectorAll('[data-filter]').forEach(n=>{
  const text=normalize(n.dataset.filter);
  const match=s==='ром'||s==='пиво'?text.startsWith(s+' '):text.includes(s);n.hidden=!match;if(match)visible++;
 });
 const none=app.querySelector('#none-drink');if(none)none.hidden=visible!==0;
}
function drinkSummary(f){
 const total=countDrinks(f);
 const amount=adultCost({draftDrinks:f})+f.soft.reduce((sum,n,i)=>{const a=book[softKeys[i]];return sum+n*Math.round(a[1][st.tier]*drinkSize(f,i)/a[0])},0);
 return total?'Готово · '+total+' уп. · ≈ '+rub(amount):'Готово';
}
function drinksPage(){
 const f=st.draft,category=st.drinkTab;
 return top('Напитки',link('finishDrinks','Готово'))+stack(
 '<div class="mix">'+drinkSections.map((t,i)=>chip('liquidTab:'+i,t,i===category)).join('')+'</div>'+
 drinkRows(f,category)+'<div class="sm" id="none-drink" hidden>В этом разделе совпадений нет.</div>'+
 '<div class="fix-action">'+actBtn('finishDrinks','<span id="drink-summary">'+drinkSummary(f)+'</span>','tick')+'</div>','tight');
}
function drinkChange(el){
 if(!el.hasAttribute('data-pour')&&!el.hasAttribute('data-liquid'))return false;
 const i=+el.dataset.index,f=st.draft;
 if(el.dataset.pour&&el.value==='own'){customVolume(el,i);return true}
 const row=f.wineData[i]||={};
 const v=el.value;
 if(el.dataset.pour==='soft')f.softMl[i]=Number(v);
 else if(el.dataset.pour==='wine'){row.size=Number(v);delete row.cost}
 else if(el.dataset.liquid==='type')row.type=v;
 else if(el.dataset.liquid==='brand')row.brand=v==='Любая'?'':v;
 else if(el.dataset.liquid==='text')row.brand=v.trim().slice(0,55);
 else if(el.dataset.liquid==='rate'){
  const price=Number(v.replace(',','.'));row.cost=price>=.01&&price<1000000?Math.round(price*100)/100:0;
  const x=bottle(f,i);
  app.querySelector('#rate-'+i).textContent='≈ '+rub(x.rate)+' за '+mlLabel(x.size);
  app.querySelector('#drink-summary').textContent=drinkSummary(f);
 }
 if(el.tagName==='SELECT'){
  const y=el.getBoundingClientRect().top;const selector=el.dataset.pour?'[data-pour="'+el.dataset.pour+'"]':'[data-liquid="'+el.dataset.liquid+'"]';
  render();const next=app.querySelector(selector+'[data-index="'+i+'"]');if(next)window.scrollBy(0,next.getBoundingClientRect().top-y);
 }
 save();return true;
}
function drinkAct(a,i){
 const p=st.plan,f=st.draft;
 switch(a){
 case 'shopDrinks':case 'partyDrinks':{
  st.editDrinks=a==='shopDrinks'?'list':'table';drinkQuery='';st.drinkTab=0;
  const source=st.editDrinks==='table'?st.fest:drinkBucket(p);
  st.draft=source?clone(source):feastOptions();normalizeDrinks(st.draft);go('drinksPage');break;
 }
 case 'liquidTab':st.drinkTab=i;drinkQuery='';break;
 case 'shortDrink':drinkQuery=drinkFind[i];break;
 case 'consent':f.adults=true;break;
 case 'forgetAdult':f.adults=false;f.wine=drinks.map(()=>0);f.wineData=[];break;
 case 'duplicate':{
  const x=bottle(f,i);f.wineData[f.wine.length]={ref:x.id};f.wine.push(0);st.newLine=f.wine.length-1;drinkQuery='';break;
 }
 case 'finishDrinks':{
  drinkQuery='';
  const copy={wine:f.wine,soft:f.soft,wineData:f.wineData,softMl:f.softMl,adults:f.adults};
  if(st.editDrinks==='table')Object.assign(st.fest,copy);
  else{
   const prev=drinkBucket(p)||{};
   p.wineDone=(p.wineDone||[]).filter(j=>prev.wine?.[j]===f.wine[j]&&JSON.stringify(prev.wineData?.[j])===JSON.stringify(f.wineData[j]));
   softKeys.forEach((k,j)=>{
    if(!f.soft[j]&&!prev.soft?.[j])return;
    if(prev.soft?.[j]!==f.soft[j]||drinkSize(prev,j)!==drinkSize(f,j))p.done=p.done.filter(id=>!id.startsWith(k+'.'));
    if(f.soft[j])delete st.manual[k];
    for(const id of Object.keys(p.packs))if(id.startsWith(k+'.'))delete p.packs[id];
   });
   if(p.party){Object.assign(p.feast,copy);st.fest=clone(p.feast)}
   else {p.draftDrinks={...copy,week:p.days===30?(p.week<0?Math.floor(p.day/7):p.week):-1}}
  }
  delete st.draft;go('back');break;
 }
 default:return false;
 }
 return true;
}
const unitInfo={
 p:[150,'шт.'],chicken:[150,'филе'],fish:[160,'куска'],porkfil:[450,'вырезки'],c:[20,'ломт.'],ham:[22,'ломт.'],bacon:[20,'полоски'],bread:[1,'ломт.'],mozz:[15,'шарика'],mayo:[15,'ст. л.'],y:[20,'ст. л.'],cream:[20,'ст. л.'],cheesec:[22,'ст. л.'],butter:[14,'ст. л.'],oil:[5,'ч. л.'],sugar:[5,'ч. л.'],flour:[10,'ст. л.'],honey:[7,'ч. л.'],soy:[5,'ч. л.'],nut:[16,'ст. л.'],ketchup:[15,'ст. л.'],mushroom:[25,'шт.'],shrimp:[12,'шт.'],radish:[20,'шт.'],berry:[18,'ягод'],o:[10,'ст. л.'],milk:[200,'стак.'],juice:[200,'стак.'],curd:[180,'пачки'],r:[15,'ст. л.'],buck:[15,'ст. л.'],m:[80,'горсти'],lentil:[15,'ст. л.'],cous:[14,'ст. л.'],gel:[3,'ч. л.'],f:[130,'банки'],corn:[250,'банки'],bean:[240,'банки'],chick:[240,'банки'],peas:[250,'банки'],cod:[150,'филе'],broccoli:[25,'соцвет.'],cookies:[10,'шт.'],cake:[90,'плитки'],greens:[10,'листьев'],feta:[200,'упаковки'],dogs:[75,'шт.'],walnut:[20,'горсти'],raisin:[12,'ст. л.'],dill:[30,'пучка'],spinach:[30,'горсти'],cran:[110,'стак.'],blue:[125,'стак.'],beef:[400,'упаковки'],creamwhip:[200,'стак.'],pumpkin:[200,'ломтика'],cabbage:[1000,'кочана'],olive:[4,'шт.'],pork:[150,'куска'],basil:[.5,'листьев'],rosemary:[2,'веточки'],noodles:[200,'пачки']};
const weights={bread:30,e:55,t:120,u:120,l:70,carrot:100,b:120,orange:160,lemon:110,apple:150,pear:160,avo:150,pepper:140,onion:100,garlic:5,beet:170,zucchini:220,peaches:120,aub:250,thigh:200,cherry:15,tart3:10,pickle:70};
function needed(k,count){return ['e','sticks','thigh','cherry','l','bread','tart3'].includes(k)?Math.ceil(count):Math.round(count*1000)/1000}
function humanUnit(k,q){
 if(weights[k])return '≈ '+Math.round(weights[k]*q)+' г';
 const x=unitInfo[k];if(!x)return '';
 const n=q/x[0];
 const pluralUnits={'пачки':['пачка','пачки','пачек'],'банки':['банка','банки','банок'],'упаковки':['упаковка','упаковки','упаковок'],'куска':['кусок','куска','кусков'],'горсти':['горсть','горсти','горстей'],'полоски':['полоска','полоски','полосок'],'шарика':['шарик','шарика','шариков'],'ломтика':['ломтик','ломтика','ломтиков'],'плитки':['плитка','плитки','плиток'],'пучка':['пучок','пучка','пучков'],'веточки':['веточка','веточки','веточек'],'кочана':['кочан','кочана','кочанов'],'вырезки':['вырезка','вырезки','вырезок'],'листьев':['лист','листа','листьев'],'ягод':['ягода','ягоды','ягод']};const names=pluralUnits[x[1]],val=Math.round(n*10)/10;const unit=names?(Number.isInteger(val)?plural(val,...names):names[1]):x[1];const num=n<.155?'⅛':n<.29?'¼':n<.4?'⅓':n<.59?'½':n<.72?'⅔':n<.86?'¾':format(Math.round(n*10)/10);
 return '≈ '+num+' '+unit;
}
menuPools[0].push(213);menuPools[1].push(216,222);menuPools[2].push(207,208);menuPools[3].push(209,217);menuPools[4].push(212,215,218);menuPools[5].push(210,219);
weights.sticks=3;unitInfo.cocoa=[3,'ч. л.'];
const plans=[[93,94,95,96,1,97,107,4,7,106,8,19],[2,100,102,98,101,109,103,5,110,105,14,108],[0,99,104,108,105,111,109,98,3,13,110,11,101],[106,6,12,9,107,18,19,7,15,1,93,14]];
// Семейство, приёмы пищи, название, количество на порцию, шутка, шаги, минуты, подача.
[
[0,"0123","Пицца на лаваше",{"l":1,"e":2,"t":1,"c":50},"Итальянцам пока не звоним. Сначала попробуем.",["Вымой помидоры и нарежь кружочками по 3 мм. Натри сыр. Если готовишь несколько порций, раздели продукты поровну между листами лаваша.","Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Уложи лаваш в холодную антипригарную сковороду. Подними края бортиком. Внутрь налей порцию взбитых яиц, разложи помидоры и посыпь сыром.","Поставь на слабый огонь, накрой и готовь 8–10 минут. Если низ быстро темнеет, убавь нагрев. Яйца в середине должны полностью схватиться.","Лопаткой перенеси на доску. Дай сыру слегка остыть и разрежь на дольки."],[4,2,2,10,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[0,"0123","Хрустящие конвертики",{"l":1,"e":2,"t":1,"c":50},"Итальянцам пока не звоним. Сначала попробуем.",["Положи яйца в кастрюлю в один слой. Залей водой на 2 см выше яиц, доведи до кипения и вари ещё 10 минут при слабом кипении.","Переложи в холодную воду на 4 минуты. Легко постучи скорлупой по столу и очисти с широкого конца.","Нарежь яйца мелкими кубиками. Вымой помидоры, удали жидкую середину и нарежь так же. Натри сыр и смешай с яйцами и помидорами.","Разрежь каждый лист пополам. Выложи смесь в центр половинок. Заверни левый и правый края внутрь, затем нижний и верхний.","На прогретой сухой сковороде подрумянь конвертики по 2 минуты с каждой стороны. Начинай со шва."],[12,4,4,3,4],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[0,"0123","Рулет с омлетом",{"l":1,"e":2,"t":1,"c":50},"Итальянцам пока не звоним. Сначала попробуем.",["Вымой и тонко нарежь помидор. Натри сыр.","Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Влей яйца на сковороду и посыпь сыром. Сверху прижми лист лаваша. Держи на небольшом огне до полной готовности яиц, около 4–5 минут.","Накрой сковороду тарелкой, переверни, затем сдвинь рулет обратно лавашом вниз. Разложи помидор по омлету и прогрей минуту.","Подогни боковые края лаваша к середине, накрой начинку ближним краем и плотно сверни от себя. Положи швом вниз, разрежь по диагонали."],[3,2,1,5,2,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[1,"03","Овсянка с бананом",{"o":50,"b":1,"y":150},"Выглядит как завтрак из кафе. Чек оставь себе.",["Залей овсяные хлопья питьевой водой из расчёта примерно 2,5 части воды на одну часть хлопьев по объёму.","Доведи до слабого кипения и вари 5–10 минут, часто мешая. У хлопьев разной толщины время отличается, сверь его с упаковкой.","Очисти бананы. Половину разомни в миске вилкой, вторую половину нарежь кружочками.","Сними кашу с огня и слегка остуди. Вмешай йогурт и размятый банан. Разложи по мискам, сверху добавь кружочки банана."],[2,8,2,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[1,"03","Банановое парфе",{"o":50,"b":1,"y":150},"Выглядит как завтрак из кафе. Чек оставь себе.",["Перемешивай хлопья на сухой сковороде на среднем огне 3–4 минуты до лёгкого золотистого цвета. Пересыпь на тарелку и остуди.","Очисти бананы. Половину разомни в миске вилкой, вторую половину нарежь кружочками.","Размешай пюре с йогуртом. Положи в стаканы слой крема, банановые кружочки и хлопья. Повтори слои."],[4,2,3],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[2,"12","Рисовый боул с тунцом",{"f":100,"r":70,"u":1},"Палочки по желанию. Большая ложка тоже в деле.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь половинки огурца полосками. Разложи рис в миски. Выложи тунец с одной стороны, огурец с другой. Полей рис ложкой жидкости из банки."],[3,17,5,2,2,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[2,"12","Огуречные лодочки",{"f":100,"r":70,"u":1},"Палочки по желанию. Большая ложка тоже в деле.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Вымой и разрежь огурцы вдоль. Ложкой вынь середину, оставляя стенки толщиной около 5 мм. Поруби вынутую мякоть.","Смешай мякоть огурца, рис и тунца. Разложи смесь в половинки огурцов, остаток подай рядом."],[3,17,5,2,3,3],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[3,"012","Картошка под шубкой",{"p":250,"c":40,"e":1},"Вот теперь у картошки официально есть корона.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Натри сыр, размешай с яйцами. Разложи картофель на антипригарной сковороде, равномерно залей яично-сырной смесью.","Накрой и готовь на слабом огне около 5–7 минут. Дождись, когда в центре не останется жидкого яйца. Для яичных блюд ориентир внутри 71 °C."],[5,18,2,2,6],"Оставь на минуту, нарежь и подавай тёплым."],
[3,"012","Картофельные лепёшки",{"p":250,"c":40,"e":1},"Вот теперь у картошки официально есть корона.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Разомни картофель без жидкости и остуди 5 минут. Натри сыр, добавь в пюре вместе с яйцами и перемешай.","Смочи руки. Сформируй плоские лепёшки толщиной 1 см, чтобы середина успела приготовиться.","Прогрей антипригарную сковороду. Жарь под крышкой на умеренном огне 4–5 минут с каждой стороны. Проверь, что середина плотная и прогрелась до 71 °C."],[5,18,5,3,10],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[4,"012","Яйца в томатах",{"e":2,"t":2},"Сковородку на стол можно. Мы тут все свои.",["Вымой помидоры, нарежь кубиками по 1 см. Переложи на сковороду с ложкой воды.","Туши под крышкой на среднем огне, пока помидоры не размягчатся. Сделай ложкой по лунке для каждого яйца.","Разбей яйца по одному в лунки. Убавь огонь, накрой и дождись готовности белков и желтков, обычно 6–8 минут."],[3,5,7],"Оставь на минуту, нарежь и подавай тёплым."],
[4,"012","Томатный скрэмбл",{"e":2,"t":2},"Сковородку на стол можно. Мы тут все свои.",["Вымой помидоры, разрежь пополам. Вынь ложкой сердцевины и мелко нарежь их. Оставь половинки для подачи.","Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Потуши измельчённую мякоть на среднем огне, чтобы часть жидкости выпарилась.","Влей яйца. Мешай лопаткой 3–4 минуты, пока не исчезнут жидкие участки. Выложи получившийся скрэмбл в половинки помидоров."],[3,2,3,4],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[5,"12","Паста с тунцом",{"m":80,"f":100,"t":1},"Кастрюля одна. Желающих добавки обычно больше.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Вымой помидоры, мелко нарежь и прогрей в кастрюле с двумя ложками оставленного отвара 4–5 минут до мягкости.","Вмешай тунец и готовые макароны в томатный соус. Прогрей, аккуратно помешивая."],[6,10,2,6,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[5,"12","Салат с пастой и тунцом",{"m":80,"f":100,"t":1},"Кастрюля одна. Желающих добавки обычно больше.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Обдай макароны прохладной питьевой водой и хорошо слей её. Нарежь помидоры кубиками.","Смешай помидоры, тунец и остывшие макароны. Добавь ложку сока из банки для сочности."],[6,10,2,5,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[6,"03","Роллы с огурцом",{"l":1,"u":1,"c":50},"Хруст слышно даже из соседней комнаты.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурец длинными тонкими полосками. Натри сыр и разложи его на лаваше, оставив 2 см по краям. Поверх сыра выложи огурец.","Подогни боковые края лаваша к середине, накрой начинку ближним краем и плотно сверни от себя. Положи швом вниз, разрежь по диагонали.","Нарежь рулет шайбами шириной 3 см."],[2,3,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[6,"03","Сырные чипсы с огурцом",{"l":1,"u":1,"c":50},"Хруст слышно даже из соседней комнаты.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурец палочками и отложи. Натри сыр, разложи на одной половине лаваша, накрой второй и слегка прижми.","Разрежь на треугольники. Подрумянь на сухой сковороде на среднем огне примерно по 2 минуты с каждой стороны. Подавай с огурцом."],[2,3,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[7,"03","Банановая каша",{"o":60,"b":1},"Банан взял на себя всю сладкую работу.",["Залей овсяные хлопья питьевой водой из расчёта примерно 2,5 части воды на одну часть хлопьев по объёму.","Доведи до слабого кипения и вари 5–10 минут, часто мешая. У хлопьев разной толщины время отличается, сверь его с упаковкой.","Очисти бананы. Половину разомни в миске вилкой, вторую половину нарежь кружочками.","Вмешай банановое пюре в горячую кашу, сверху разложи кружочки."],[2,8,2,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[7,"03","Овсяные оладьи",{"o":60,"b":1},"Банан взял на себя всю сладкую работу.",["Очисти бананы. Половину разомни в миске вилкой, вторую половину нарежь кружочками.","Разомни оставшиеся кружочки банана. Добавь мелкие хлопья и столовую ложку воды на порцию. Перемешай и оставь на 5 минут.","Выложи ложкой небольшие оладьи на тёплую антипригарную сковороду. Готовь на слабом огне по 3–4 минуты с каждой стороны."],[2,5,8],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[8,"023","Омлет с сыром",{"e":2,"c":40},"Сыр тянется. Завтрак можно и растянуть.",["Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Натри сыр. Влей яйца в тёплую антипригарную сковороду и распредели сыр сверху.","Накрой и готовь на слабом огне около 5–7 минут. Дождись, когда в центре не останется жидкого яйца. Для яичных блюд ориентир внутри 71 °C.","Поддень край лопаткой и сложи омлет пополам."],[2,2,6,1],"Оставь на минуту, нарежь и подавай тёплым."],
[8,"023","Яичные рулетики",{"e":2,"c":40},"Сыр тянется. Завтрак можно и растянуть.",["Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Натри сыр. Разогрей антипригарную сковороду на небольшом огне.","Наливай яичную смесь тонким слоем. Готовь каждый блин до схватывания, переверни и прожарь с другой стороны до полной готовности.","Распредели по тёплым блинам сыр. Сверни плотными рулетиками и верни под крышку на минуту. Нарежь поперёк."],[2,2,6,2],"Оставь на минуту, нарежь и подавай тёплым."],
[9,"123","Хрустящий салат",{"u":1,"t":2},"Самый громкий ингредиент здесь огурец.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Слегка придави огурец дном кружки и нарежь кусочками. Вымой помидоры, нарежь дольками.","Одну дольку разомни в миске для заправки. Добавь остальные овощи и перемешай."],[2,3,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[9,"123","Холодный томатный суп",{"u":1,"t":2},"Самый громкий ингредиент здесь огурец.",["Вымой огурцы и помидоры, срежь кончики и плодоножки. Нарежь крупными кусками. Отложи немного огурца и нарежь его мелкими кубиками.","Переложи продукты в высокий стакан для блендера. Погрузи насадку, затем включи и взбивай короткими импульсами до однородности.","Разлей суп по мискам, посыпь огуречными кубиками."],[4,2,1],"Подавай сразу или охлади 20 минут в холодильнике."],
[10,"12","Картошка с корочкой",{"p":300},"У картошки редко бывает плохое настроение.",["Вымой мелкую картошку и залей водой. Вари около 20 минут до мягкости. Пока она варится, разогрей духовку до 220 °C.","Слей воду. Разложи картофель на пергаменте и слегка раздави дном кружки до толщины 1,5 см.","Запекай 18–22 минуты до румяных краёв. Дай остыть пару минут."],[20,4,20],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[10,"12","Воздушное пюре",{"p":300},"У картошки редко бывает плохое настроение.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Пока картофель горячий, разомни толкушкой. По ложке добавляй отвар и перемешивай до мягкой однородной массы. Блендер здесь сделает пюре клейким."],[5,18,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[11,"12","Сырная паста",{"m":90,"c":50},"Если сыр тянется до подбородка, всё по плану.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","Натри сыр на мелкой тёрке. Сними кастрюлю с огня, верни в неё макароны и добавь пару ложек отвара.","Всыпай сыр небольшими порциями и мешай, пока он не покроет пасту тягучим соусом."],[6,10,3,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[11,"12","Гнёзда под сыром",{"m":90,"c":50},"Если сыр тянется до подбородка, всё по плану.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","Натри сыр. Разложи пасту небольшими горками на сухой сковороде, посыпь тёртым сыром.","Плесни ложку воды между горками. Готовь под крышкой на слабом огне, пока сыр не расплавится."],[6,10,3,4],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[12,"03","Банановый смузи",{"y":200,"b":1},"Блендер поработал, ты молодец.",["Очисти бананы, разломи на кусочки и добавь холодный йогурт.","Переложи продукты в высокий стакан для блендера. Погрузи насадку, затем включи и взбивай короткими импульсами до однородности."],[2,2],"Разлей по стаканам и выпей сразу."],
[12,"03","Тёплый банан с йогуртом",{"y":200,"b":1},"Блендер поработал, ты молодец.",["Очисти банан и разрежь вдоль на две части.","Прогрей антипригарную сковороду на среднем огне. Выложи банан срезом вниз и держи 2–3 минуты до золотистого цвета.","Выложи йогурт в тарелку. Поверх положи тёплый банан."],[2,3,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[13,"12","Томатный рис с сыром",{"r":80,"t":2,"c":40},"Для красоты хватит одной глубокой тарелки.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Вымой помидоры и натри до кожицы. Туши мякоть в сковороде около 5 минут, пока она не загустеет.","Вмешай рис. Натри сыр поверх и накрой на минуту, чтобы сыр расплавился."],[3,17,5,6,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[13,"12","Помидоры с начинкой",{"r":80,"t":2,"c":40},"Для красоты хватит одной глубокой тарелки.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Включи духовку на 190 °C. Вымой томаты и срежь верхушки. Достань мякоть ложкой, не повреди стенки.","Натри сыр. Поруби мякоть помидоров и смешай с рисом и половиной сыра. Заполни помидоры, остаток смеси положи рядом. Посыпь оставшимся сыром.","Запекай в прогретой духовке 12 минут до расплавления сыра."],[3,17,5,5,6,12],"Дай постоять 5 минут, внутри очень горячий сок."],
[14,"0123","Салат с тунцом и яйцом",{"e":2,"f":80,"u":1},"Тунец уже приплыл. Осталось позвать своих.",["Положи яйца в кастрюлю в один слой. Залей водой на 2 см выше яиц, доведи до кипения и вари ещё 10 минут при слабом кипении.","Переложи в холодную воду на 4 минуты. Легко постучи скорлупой по столу и очисти с широкого конца.","Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Нарежь огурцы кубиками, перемешай с тунцом и ложкой сока из банки. Нарежь яйца четвертинками и выложи поверх."],[12,4,2,2,3],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[14,"0123","Яйца с тунцом",{"e":2,"f":80,"u":1},"Тунец уже приплыл. Осталось позвать своих.",["Положи яйца в кастрюлю в один слой. Залей водой на 2 см выше яиц, доведи до кипения и вари ещё 10 минут при слабом кипении.","Переложи в холодную воду на 4 минуты. Легко постучи скорлупой по столу и очисти с широкого конца.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Разрежь яйца вдоль. Разомни желтки с тунцом. Заполни смесью белки.","Вымой огурец, нарежь толстыми кружками и разложи на них фаршированные половинки."],[12,4,2,4,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[15,"023","Лаваш с тягучим сыром",{"l":1,"c":55},"Уголок с самым хрустящим сыром по праву твой.",["Натри сыр и разложи его по половине лаваша. Сложи лист пополам и прижми.","Прогрей сухую сковороду и жарь свёрток на среднем огне по 2 минуты с каждой стороны. Когда сыр расплавится, нарежь треугольниками."],[3,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[15,"023","Сырные трубочки",{"l":1,"c":55},"Уголок с самым хрустящим сыром по праву твой.",["Нарежь сыр брусками толщиной 1 см, лаваш полосками чуть шире бруска. Положи сыр по краю и заверни в трубочку.","Уложи швом вниз на тёплую антипригарную сковороду. Перекатывай каждые 1–2 минуты до золотистой корочки."],[4,6],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[16,"12","Паста в томатном соусе",{"m":90,"t":2},"Соус можно вытереть последней макарониной.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","Вымой и разрежь помидоры. Натри мякоть до кожицы и туши на сковороде около 5 минут до загустения.","Вмешай пасту. Если соус слишком густой, добавь пару ложек отвара. Прогрей вместе."],[6,10,6,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[16,"12","Томатный суп с пастой",{"m":90,"t":2},"Соус можно вытереть последней макарониной.",["Вымой томаты, удали плодоножки и измельчи мякоть блендером.","Перелей в кастрюлю, добавь по 250 мл воды на порцию и доведи до кипения.","Засыпь макароны и вари на умеренном огне по инструкции до мягкости, обычно 8–12 минут. Помешивай каждые 2 минуты."],[4,6,10],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[17,"012","Рис с яйцом",{"r":70,"e":2},"Рисинки разбежались. Ложка в помощь.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Влей яйца в тёплую антипригарную сковороду и мешай на небольшом огне 3–4 минуты до готовности.","Добавь рис к яйцам, аккуратно перемешай и прогрей."],[3,17,5,2,4,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[17,"012","Омлет с рисовой начинкой",{"r":70,"e":2},"Рисинки разбежались. Ложка в помощь.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Влей яйца на тёплую антипригарную сковороду и распредели тонким слоем.","Накрой и готовь на слабом огне около 5–7 минут. Дождись, когда в центре не останется жидкого яйца. Для яичных блюд ориентир внутри 71 °C.","Выложи горячий рис на половину готового омлета и лопаткой накрой свободной частью."],[3,17,5,2,1,6,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[18,"023","Томаты под сыром",{"t":2,"c":60},"Сочность на месте. Салфетки рядом?",["Вымой и нарежь помидоры кружками толщиной 1 см. Натри сыр.","Разложи кружки в один слой на антипригарной сковороде, посыпь сыром. Готовь на слабом огне под крышкой 5–7 минут, пока сыр не расплавится."],[3,7],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[18,"023","Сырные башенки",{"t":2,"c":60},"Сочность на месте. Салфетки рядом?",["Вымой помидоры. Нарежь их кружками по 5 мм, сыр тонкими ломтиками.","Чередуй на тарелке помидор и сыр. Делай невысокие башенки из двух-трёх слоёв. Раскроши остатки сыра сверху."],[3,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[19,"03","Овсяный крем",{"o":50,"y":180},"Утро началось. Посуды пока одна миска.",["Залей овсяные хлопья питьевой водой из расчёта примерно 2,5 части воды на одну часть хлопьев по объёму.","Доведи до слабого кипения и вари 5–10 минут, часто мешая. У хлопьев разной толщины время отличается, сверь его с упаковкой.","Сними с огня, переложи в миску и дай остыть 5 минут. Добавь йогурт.","Переложи продукты в высокий стакан для блендера. Погрузи насадку, затем включи и взбивай короткими импульсами до однородности."],[2,8,5,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[19,"03","Йогурт с хрустящими хлопьями",{"o":50,"y":180},"Утро началось. Посуды пока одна миска.",["Разогрей сухую сковороду на слабом огне. Подрумянь хлопья за 3–4 минуты, непрерывно перемешивая.","Высыпь хлопья тонким слоем на тарелку и остуди. Разложи йогурт по мискам и посыпь хлопьями."],[4,4],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[20,"0123","Яичница под крышкой",{"e":2},"Масло закончилось? Вода тоже умеет работать.",["Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Влей столовую ложку воды, наклони сковороду, чтобы смочить дно. Разбей яйца по одному в чашку и аккуратно перелей на сковороду. ~Если скорлупа решила поучаствовать, откажи ей сразу.","Накрой крышкой и готовь на слабом огне 5–7 минут. Если вода выпарилась раньше, подлей одну ложку по краю. Дождись плотного белка и желтков.","Сними крышку от себя, чтобы не обжечься паром. Поддень яйца широкой лопаткой и перенеси на тарелку."],[1,1,6,1],"Оставь на минуту, нарежь и подавай тёплым."],
[20,"0123","Яйца вкрутую",{"e":2},"Завтрак, который сам упакован с завода.",["Уложи яйца в кастрюлю одним слоем. Налей холодную воду на 2 см выше скорлупы. На среднем огне дождись первых устойчивых пузырьков.","Убавь огонь, чтобы яйца не бились о стенки. С момента закипания отсчитай 10 минут для плотного желтка.","Ложкой переложи яйца в миску с холодной водой на 3 минуты. Если вода стала тёплой, смени её.","Постучи скорлупой о стол, слегка прокатай яйцо под ладонью. Сними скорлупу и плёнку с тупого конца. Ополосни от осколков.","Ополосни яйца питьевой водой, чтобы убрать остатки скорлупы. Разрежь пополам. ~За эти минуты чай успел и завариться, и передумать."],[5,10,3,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[20,"0123","Нежный скрэмбл",{"e":2},"В кафе это скрэмбл. Дома — яичница, которую вовремя помешали.",["Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Вылей яйца. Сдвигай сворачивающуюся массу лопаткой от краёв к центру на слабом огне. ~Собирай мягкие складки, как будто тебе платят за нежность.","Как только не останется жидких участков, переложи на тарелку, чтобы не пересушить."],[1,1,1,3,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[20,"0123","Омлет на пару",{"e":2},"У яиц сегодня банный день.",["Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Добавь 2 столовые ложки воды на порцию. Перемешай и перелей в жаропрочную миску. В кастрюле доведи до кипения 3–4 см воды.","Поставь миску на решётку выше уровня воды. Накрой кастрюлю и готовь при слабом кипении 10–14 минут. Если середина ещё жидкая, оставь на пару минут до готовности.","Выключи плиту. Прихватками достань миску и дай ей немного остыть."],[2,4,14,2],"Оставь на минуту, нарежь и подавай тёплым."],
[20,"0123","Яичная лапша",{"e":2},"Пасты нет, а лапша есть. Фокус за девять минут.",["Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Налей тонкий слой яиц. Жарь 1–2 минуты до схватывания, переверни и прожарь с другой стороны до готовности. Повтори с оставшейся смесью.","Сверни блины в рулон. Нарежь поперёк полосками шириной 5 мм и расправь вилкой."],[2,1,5,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[21,"0123","Яйца с майонезом",{"e":2,"mayo":15},"Тот самый вкус, когда «просто попробую» заканчивается пустой тарелкой.",["Положи яйца в кастрюлю в один слой. Залей водой на 2 см выше яиц, доведи до кипения и вари ещё 10 минут при слабом кипении.","Переложи в холодную воду на 4 минуты. Легко постучи скорлупой по столу и очисти с широкого конца.","Разрежь яйца вдоль. Ложкой вынь желтки в миску, белки оставь целыми.","Разотри желтки вилкой с майонезом до кремовой текстуры. ~Одну ложку можно снять на контроль качества.","Разложи начинку по углублениям в белках чайной ложкой. Для красивого края выдавливай из пакета со срезанным уголком."],[12,4,2,2,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[22,"0123","Яйцо в тосте",{"e":1,"bread":1},"Пригодится даже дырка от хлеба.",["Вырежи стаканом в каждом ломтике хлеба круг диаметром около 5 см. Подрумянь хлеб и вырезанные кружки на сухой сковороде.","Переверни ломтики, разбей в каждое отверстие по яйцу. Готовь на слабом огне под крышкой 5–7 минут, пока белок и желток не станут плотными. Подай с кружками хлеба."],[2,7],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[23,"0123","Высокий омлет",{"e":2,"milk":60},"Воздушный настолько, что на секунду поверишь в свои кондитерские способности.",["Разогрей духовку до 180 °C. Возьми маленькую силиконовую форму с высокими бортами.","Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Влей молоко и размешай вилкой. Наполни форму не выше двух третей. ~Задача — омлет, а не монтажная пена.","Выпекай 15–20 минут. При лёгком покачивании в центре не должно быть жидкой массы. Ориентир внутри 71 °C."],[12,2,1,18],"Оставь на минуту, нарежь и подавай тёплым."],
[24,"0123","Сливочная болтунья",{"e":2,"butter":10},"Просто яйца, которым выдали премию сливочным маслом.",["Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","На слабом огне растопи масло. Не жди, пока оно потемнеет.","Влей яйца. Сдвигай мягкие складки лопаткой к центру, пока не исчезнут жидкие участки. Сразу сними с огня."],[2,2,4],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[25,"0123","Глазунья с хрустящим краем",{"e":2,"oil":5},"Вот этот румяный краешек обычно съедают первым.",["На среднем огне прогрей масло до лёгкого блеска, без дыма.","Разбей яйца по одному в чашку и перелей на сковороду. Дай краям белка подрумяниться.","Убавь нагрев, накрой крышкой и готовь до плотного белка и желтка. Лопаткой перенеси на тарелку."],[2,2,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[26,"0123","Омлет с ветчиной",{"e":2,"ham":60},"Ветчина спасена от скучной карьеры в бутерброде.",["Нарежь готовую ветчину узкими полосками и прогрей на антипригарной сковороде около 2 минут.","Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Залей ветчину яйцами и распределяй по дну ровным слоем.","Накрой и готовь на слабом огне около 5–7 минут. Дождись, когда в центре не останется жидкого яйца. Для яичных блюд ориентир внутри 71 °C.","Поддень край лопаткой и сложи омлет пополам."],[4,2,1,6,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[27,"0123","Огуречные лодочки с яйцом",{"e":2,"u":1},"Ни одного паруса, зато хрустят как надо.",["Положи яйца в кастрюлю в один слой. Залей водой на 2 см выше яиц, доведи до кипения и вари ещё 10 минут при слабом кипении.","Переложи в холодную воду на 4 минуты. Легко постучи скорлупой по столу и очисти с широкого конца.","Вымой и разрежь огурцы вдоль, выскреби середину ложкой, сохраняя стенки. Мякоть мелко поруби.","Разомни яйца вилкой с огуречной мякотью, наполни половинки и разрежь каждую пополам."],[12,4,3,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[28,"03","Банановые панкейки",{"e":2,"b":1},"Муку не забыли. Она просто сегодня не приглашена.",["Разомни очищенный банан вилкой до состояния пюре. Добавь яйца и перемешай.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Выкладывай по столовой ложке теста на слабый огонь. Через 2–3 минуты аккуратно переверни. Прожарь с другой стороны до полной готовности внутри. При необходимости повтори партиями."],[3,1,8],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[29,"0123","Зелёный омлет",{"e":2,"spinach":70},"Шпинат сначала займёт всю сковородку. Через минуту будешь его искать.",["Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Промой шпинат и выложи на сковороду с ложкой воды. Подержи под крышкой до уменьшения объёма.","Разровняй шпинат и влей яйца.","Накрой и готовь на слабом огне около 5–7 минут. Дождись, когда в центре не останется жидкого яйца. Для яичных блюд ориентир внутри 71 °C."],[2,3,1,6],"Оставь на минуту, нарежь и подавай тёплым."],
[30,"0123","Тонкие блинчики на воде",{"e":2,"flour":50},"Первый блин официально считается дегустацией.",["Разбей яйца в чашку по одному. Вилкой размешай белки и желтки, пока цвет не станет равномерным.","Постепенно всыпь муку и размешай венчиком, затем влей 100 мл воды на порцию. Разотри все комки. Оставь на 5 минут.","Разогрей антипригарную сковороду на среднем огне. Налей немного теста и наклони сковороду по кругу. Пеки по 1–2 минуты с каждой стороны до полной готовности. Повтори со всем тестом."],[2,6,10],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[31,"0123","Яйца с тунцом",{"e":2,"f":80},"Закуска как на праздник. Повод — ты проснулась.",["Положи яйца в кастрюлю в один слой. Залей водой на 2 см выше яиц, доведи до кипения и вари ещё 10 минут при слабом кипении.","Переложи в холодную воду на 4 минуты. Легко постучи скорлупой по столу и очисти с широкого конца.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Разрежь яйца вдоль и разотри желтки с тунцом и ложкой сока из банки. Разложи массу по половинкам белка."],[12,4,2,3],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[32,"0123","Яичница с беконом",{"e":2,"bacon":40},"Будильник можно выключить. Запах бекона разбудит всех.",["Разложи бекон на холодной сковороде. Поставь на средний огонь и жарь до полной готовности по инструкции на упаковке. Переложи на чистую тарелку.","На вытопившемся жире приготовь яйца под крышкой на слабом огне 5–7 минут. Белки и желтки должны стать плотными.","Выложи яйца на тарелку и добавь рядом полоски бекона."],[7,6,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[33,"0123","Битые огурцы без заправки",{"u":1},"За плохой день ответит огурец. В меру.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Положи половинки в чистый плотный пакет и слегка придави дном небольшой кастрюли. Остановись, когда мякоть треснет.","Разломи на кусочки по 2–3 см и выложи в миску. Полей соком, который остался в пакете."],[2,1,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[34,"0123","Ледяная огуречная стружка",{"u":1},"Для тех случаев, когда готовить жарко даже в мыслях.",["Вымой огурец и положи в холодильник на 15 минут.","Срежь концы, проведи овощечисткой от одного конца к другому. Поворачивай огурец, пока в руке не останется только мягкая середина.","Сверни ленты вилкой в гнёзда и натри сверху оставшуюся серединку."],[15,3,1],"Сразу на стол, пока огурец холодный и хрустящий."],
[35,"0123","Густой томатный суп",{"t":2},"Миска супа без многочасового дежурства у плиты.",["Вымой помидоры, разрежь пополам. Натри мякоть в миску до кожицы, оставшуюся шкурку выброси.","Перелей в сотейник, доведи до появления пузырьков. Убавь огонь и прогревай 10–12 минут, помешивая каждые 2 минуты.","Сними с огня. Если суп густоват, подмешай по ложке горячей воды до нужной густоты."],[4,12,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[36,"0123","Томаты из духовки",{"t":2},"Помидоры сами сделают соус. Их не придётся уговаривать.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Разрежь чистые помидоры поперёк, удали жёсткую часть у плодоножки. Выложи половинки срезом вверх в форму с бортиками.","Запекай на среднем уровне 20 минут. Мякоть должна стать мягкой. Переложи помидоры на тарелку и полей соком из формы."],[12,3,20],"Подожди 5 минут. Внутри горячий сок."],
[37,"0123","Сырные чипсы",{"c":60},"Сыр внезапно превратился в чипсы. Расследование ничего не даст.",["Разогрей духовку до 180 °C. Застели противень пергаментом.","Мелко натри сыр, разложи по столовой ложке на пергамент. Оставь по 4 см между порциями.","Выпекай 5–7 минут до золотистых краёв. Вынь противень, оставь кружки на бумаге на 5 минут и аккуратно сними лопаткой."],[12,4,6],"Подавай остывшими, тогда чипсы хрустят."],
[38,"0123","Паштет из тунца",{"f":120},"Одна банка, одна вилка и ровно ноль желания мыть блендер.",["Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Разотри рыбу тыльной стороной вилки о стенку миски.","Подмешивай отложенный сок по чайной ложке, пока тунец не станет легко размазываться."],[2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[39,"0123","Хрустящий лаваш",{"l":1},"Треугольники вкуснее квадратов. Проверить можно только опытным путём.",["Нарежь лаваш ножницами на треугольники со стороной около 4 см.","Разложи на сухой сковороде без нахлёста. Подсуши на среднем огне по 1–2 минуты с каждой стороны. Перенеси на тарелку и повтори с остатком."],[2,4],"Дай остыть 3–5 минут. За это время появится хруст."],
[40,"0123","Сухарики на сковороде",{"bread":2},"Перекус из серии «я только один».",["Нарежь хлеб кубиками со стороной 1,5 см.","Пересыпь на сухую сковороду. Подсуши 5–6 минут на небольшом огне, помешивая каждую минуту. Когда появится корочка, ссыпь на тарелку."],[2,6],"Дай остыть 3–5 минут. За это время появится хруст."],
[41,"0123","Картофель по-деревенски",{"p":300},"Без масла и без чистки. Кожура сегодня на своей смене.",["Разогрей духовку до 220 °C. Застели противень пергаментом.","Вымой картофель щёткой и разрежь вдоль на дольки толщиной около 2 см. Вскипяти воду в кастрюле.","Опусти дольки в воду, вари 6 минут после повторного закипания. Слей воду и слегка встряхни картофель под крышкой, чтобы взрыхлить края.","Выложи дольки в один слой, переверни через 15 минут. Запекай ещё 10–15 минут до золотистой корки. В середине картофель должен легко прокалываться."],[12,5,6,28],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[42,"0123","Паста в собственном соусе",{"m":90},"Секретный ингредиент обычно сливают в раковину.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","Верни макароны в кастрюлю. Добавь по 3 столовые ложки отвара на порцию и активно перемешивай минуту на слабом огне. Когда вода загустеет и покроет пасту, сними с огня."],[6,10,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[43,"0123","Рассыпчатый рис",{"r":70},"Крышка прозрачная? Отлично. Поднимать её каждую минуту не придётся.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой."],[3,17,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[44,"0123","Рисовая каша на воде",{"r":60},"Почти крем. Только кастрюля знает, что это рис.",["Промой круглозёрный рис. Переложи его в кастрюлю и влей 5 чашек воды на каждую чашку крупы.","Доведи до кипения, убавь огонь до слабого. Вари 25–30 минут без крышки, помешивая раз в пару минут. Если рис ещё твёрдый, а воды мало, подлей немного кипятка.","Когда зёрна станут совсем мягкими, выключи плиту и оставь под крышкой на 5 минут."],[3,28,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[45,"0123","Кремовая овсянка",{"o":60},"Молока нет, но овсянке об этом не скажем.",["Залей овсяные хлопья питьевой водой из расчёта примерно 2,5 части воды на одну часть хлопьев по объёму.","Доведи до слабого кипения и вари 5–10 минут, часто мешая. У хлопьев разной толщины время отличается, сверь его с упаковкой.","Когда хлопья размягчатся, сними с огня. Разотри часть хлопьев ложкой о стенку кастрюли и оставь набухать под крышкой 3 минуты."],[2,8,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[46,"0123","Овсяные хлебцы",{"o":50},"Тот редкий случай, когда каша хрустит по плану.",["Разогрей духовку до 180 °C. Застели противень пергаментом.","Залей мелкие хлопья равным объёмом кипятка, размешай и подожди 5 минут.","Размажь ложкой по силиконовому коврику слоем около 2 мм. Наметь ножом квадраты.","Пеки при 180 °C 20–25 минут. Когда края подсохнут и начнут золотиться, вынь и разломи по линиям после остывания."],[12,5,3,22],"Дай остыть 3–5 минут. За это время появится хруст."],
[47,"0123","Гречка с ореховым ароматом",{"buck":75},"Орехов нет. Нужный запах даст сама крупа.",["Перебери гречку, промой в сите, дай воде стечь. На каждую чашку крупы отмерь 2 чашки горячей воды.","Прогрей обсушенную гречку в сухом сотейнике 2 минуты. Залей крупу водой, доведи до кипения и убавь нагрев. Вари под крышкой 15–17 минут до мягкости. На дне не должно остаться воды.","Выключи плиту. Подожди под крышкой 5 минут и разрыхли вилкой."],[3,17,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[48,"0123","Чечевичная похлёбка",{"lentil":80},"Половину разминаем. Остальные пусть сохраняют индивидуальность.",["Промой красную чечевицу, перебери и высыпь в кастрюлю. Добавь воду в пропорции 4 к 1 по объёму.","Доведи до кипения, сними пенку и вари 15–20 минут на малом огне, помешивая. Если на пачке другое время, сверься с ним.","Когда чечевица легко разминается, раздави половину зёрен ложкой о стенки кастрюли. Перемешай и прогрей ещё минуту."],[3,20,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[49,"0123","Воздушный кускус",{"cous":70},"Самый трудный шаг — найти крышку от миски.",["Насыпь сухой кускус быстрого приготовления в жаропрочную миску. Залей равным объёмом кипятка или следуй пропорциям на пачке.","Накрой тарелкой на 5 минут. Сними её от себя и разрыхли вилкой, чтобы крупинки отделялись друг от друга."],[3,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[50,"0123","Тёплая рисовая лапша",{"noodles":80},"Миска лапши быстрее, чем решение, что заказать.",["Вскипяти воду, возьми около литра на 100 г лапши. Переложи лапшу в жаропрочную миску.","Залей кипятком на 3–5 минут. Если на упаковке указана варка, отвари по инструкции. Когда лапша станет гибкой и мягкой в середине, откинь на дуршлаг."],[3,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[51,"0123","Лепёшки на воде",{"flour":90},"У нас тут маленькая пекарня. Сотрудник один, зато главный.",["Отложи ложку муки для раскатки. На каждые 90 г муки возьми около 50 мл тёплой воды. Понемногу вливай воду в муку и вымешивай руками 5 минут.","Накрой тесто перевёрнутой миской на 10 минут.","Раздели тесто на кусочки величиной со сливу. Припыли стол мукой и раскатай каждый в круг толщиной 2 мм.","Прогрей сухую сковороду на среднем огне. Пеки по одной лепёшке 1–2 минуты с каждой стороны. На поверхности появятся румяные пятна, внутри не должно остаться сырого теста."],[5,10,4,6],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[52,"0123","Куриное филе в пергаменте",{"chicken":180},"Сковородка сегодня отдыхает. И раковина заодно.",["Разогрей духовку до 190 °C. Застели противень пергаментом.","Выложи курицу на пергамент, накрой вторым листом и выровняй скалкой до толщины 2 см. Плотно подверни края бумаги. Вымой руки и рабочую поверхность.","Пеки 20–25 минут при 190 °C. В самом толстом месте должно быть 74 °C. Если нужно, допеки и снова проверь.","Осторожно разверни бумагу от себя, оставь филе на 4 минуты. Нарежь поперёк волокон и полей соком из конверта."],[12,4,23,4],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[53,"0123","Рубленые котлеты без хлеба",{"beef":160},"Хлеб в отпуске. Котлеты справятся.",["Вымеси фарш до липкости. Мокрыми руками сделай котлеты толщиной 1,5 см, чуть вдави середину и вымой руки.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Подрумянь на среднем огне по 3 минуты с каждой стороны. Переворачивай широкой лопаткой.","Добавь 2 ст. л. воды, накрой и готовь ещё 4–6 минут. Проверь центр котлеты термометром, нужно минимум 71 °C. Переложи на чистую тарелку."],[4,1,6,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[54,"0123","Медальоны в собственном соку",{"pork":180},"Мясу тоже нужен отдых. В данном случае три минуты.",["Нарежь свинину поперёк волокон на ломтики толщиной 2 см. Обсуши бумажным полотенцем. Вымой руки, нож и доску.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Подрумянь медальоны на среднем огне по 3 минуты с обеих сторон.","Влей 3 ст. л. воды и туши под крышкой ещё 5–7 минут до 63 °C в центре целого куска.","Переложи на чистую тарелку. Подожди минимум 3 минуты перед нарезкой."],[4,1,6,6,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[55,"0123","Румяные колбаски",{"dogs":150},"Вместо мангала сегодня сковородка. Соседи оценят.",["Удали несъедобную оболочку, если она есть. Выложи колбаски на сковороду в один слой, добавь воду на 5 мм от дна.","Накрой и туши на среднем огне 12–15 минут, переверни в середине. Для крупных колбасок время уточни на упаковке.","Открой, дай воде выпариться и подрумянь колбаски со всех сторон. Перед подачей проверь, что внутри не меньше 74 °C."],[2,14,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[56,"0123","Хрустящие ломтики бекона",{"bacon":70},"Проверка хруста входит в обязанности повара.",["Раздели полоски бекона и разложи в один слой по дну холодной сковороды.","Включи средний огонь. Через 3 минуты переверни щипцами. Продолжай переворачивать каждые 1–2 минуты до полной готовности по инструкции на пачке.","Переложи полоски на бумажное полотенце, чтобы оно впитало лишний жир."],[2,8,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[57,"0123","Чипсы из ветчины",{"ham":80},"Один ломтик оставь для сравнения. Если получится.",["Разогрей духовку до 180 °C. Застели противень пергаментом.","Нарежь готовую ветчину пластинками толщиной 1–2 мм и разложи так, чтобы края не перекрывали друг друга.","Подсуши при 180 °C около 10–12 минут. После 8-й минуты следи, чтобы края стали румяными, но не сгорели."],[12,3,12],"Дай остыть 3–5 минут. За это время появится хруст."],
[58,"0123","Лосось в пергаменте",{"fish":180},"Сочность останется внутри. Главное — не забыть про таймер.",["Разогрей духовку до 190 °C. Застели противень пергаментом.","Размороженное филе проверь на косточки. Положи в центр пергамента кожей вниз и плотно заверни края сверху и с боков.","Запекай 15–20 минут при 190 °C до 63 °C внутри самой толстой части. Вскрой конверт от себя, дай выход пару."],[12,4,18],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[59,"0123","Треска на пару",{"cod":180},"Сочность останется внутри. Главное — не забыть про таймер.",["Если филе заморожено, разморозь заранее в холодильнике. Проверь, нет ли косточек. Разрежь филе на порции одинаковой толщины.","Вскипяти воду в кастрюле. Выложи рыбу на решётку над водой, накрой и готовь 10–15 минут до 63 °C в центре. Готовая мякоть непрозрачна и легко делится на слои.","Сними с решётки широкой лопаткой. Раздели филе на крупные хлопья двумя вилками."],[5,13,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[60,"0123","Креветки на пару",{"shrimp":150},"Разморозить заранее — это почти приготовить.",["Заранее разморозь креветки в холодильнике. Проверь, что панцирь и кишечная жилка удалены. Вскипяти воду в пароварке.","Положи креветки на решётку в один слой выше уровня воды и накрой.","Держи сырые креветки над паром около 4–6 минут до плотной непрозрачной мякоти. Уже варёные только прогрей по инструкции на пачке."],[4,2,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[61,"0123","Шампиньоны в собственном соку",{"mushroom":220},"Сначала целая гора. Через минуту станет понятно, куда она делась.",["Быстро ополосни шампиньоны, обсуши и срежь тёмные кончики ножек. Нарежь пластинками по 5 мм.","Выложи на разогретую антипригарную сковороду. Первые 3 минуты держи под крышкой, затем открой и готовь ещё 6 минут на среднем огне. Вода должна выкипеть, а грибы подрумяниться."],[4,9],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[62,"0123","Крем из авокадо",{"avo":1},"Если авокадо мягкое, поздравляю. Ты поймала те самые счастливые полчаса.",["Вымой авокадо. Обведи косточку ножом вдоль плода, поверни половинки в разные стороны. Достань косточку ложкой, затем выскреби мякоть.","Вилкой разомни авокадо о стенку миски. Если крем густой, вмешай чайную ложку прохладной питьевой воды."],[2,2],"Ешь сразу, на воздухе авокадо темнеет."],
[63,"0123","Банановое мороженое",{"b":1},"Две минуты работы. Остальное время стажируется морозилка.",["Очисти спелые бананы. Нарежь кружками толщиной 1 см и разложи в один слой на доске с пергаментом.","Заморозь на 2 часа или до полного затвердевания.","Дай кружкам 5 минут полежать при комнатной температуре.","Переложи в блендер, рассчитанный на замороженные продукты. Взбивай короткими импульсами до кремовой текстуры. Останавливай мотор перед тем, как соскрести массу со стенок."],[3,120,5,2],"Сразу разложи по чашкам, мороженое быстро тает."],
[64,"0123","Сладкий банан на сковороде",{"b":1},"Сахар не зови. Банан сам пришёл со сладким.",["Очисти плотный спелый банан и нарежь наискосок ломтиками по 1,5 см.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Готовь на среднем огне около 2 минут до золотистого низа. Переверни лопаткой и прогрей вторую сторону ещё минуту."],[2,1,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[65,"0123","Воздушный творожный крем",{"curd":180},"Пара минут, и творог перестаёт притворяться строительным материалом.",["Разомни творог вилкой. Если крупинки крупные, протри через сито ложкой.","Подмешай по столовой ложке питьевой воды на порцию. Влажному творогу хватит чайной ложки.","Переложи продукты в высокий стакан для блендера. Погрузи насадку, затем включи и взбивай короткими импульсами до однородности."],[2,1,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[66,"0123","Замороженные йогуртовые кусочки",{"y":180},"Всё, что требуется от тебя, — место в морозилке.",["Положи пергамент на небольшую доску. Чайной ложкой выложи на него густой йогурт отдельными каплями. Между ними оставь 2 см.","Поставь доску горизонтально в морозилку на 2 часа. Капли должны стать твёрдыми.","Сними с бумаги и дай немного размягчиться 3–5 минут."],[4,120,4],"Ешь слегка подтаявшими, остатки храни в закрытом контейнере в морозилке."],
[67,"0123","Тёплое взбитое молоко",{"milk":250},"Пенка как в кофейне. Кофе сегодня не вышел на смену.",["Налей молоко в сотейник с запасом места для пены.","Прогрей на среднем огне 3–4 минуты, помешивая. Сними при появлении мелких пузырьков у стенок, до кипения.","Взбивай венчиком около минуты и сразу перелей в кружку."],[1,4,1],"Пей тёплым, проверь температуру первым маленьким глотком."],
[68,"0123","Картофель в мундире",{"p":260},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой картофель щёткой и обсуши. Наколи кожицу вилкой в нескольких местах. Выбери небольшие клубни одного размера.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 40 мин. Проверь середину ножом. Если встречаешь сопротивление, верни ещё на 5–10 минут. Разрежь вдоль и разрыхли мякоть."],[12,4,40],"Подавай тёплым, когда перестанет обжигать."],
[69,"0123","Сладкая печёная морковь",{"carrot":2},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Очисти морковь, отрежь оба конца и разрежь вдоль на бруски примерно в палец толщиной.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 24 мин. Переверни через 12 минут. Морковь должна легко протыкаться вилкой."],[12,4,24],"Подавай тёплым, когда перестанет обжигать."],
[70,"0123","Румяные кружочки кабачка",{"zucchini":1},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой кабачок. Срежь концы и нарежь кружками толщиной около 1 см. Промокни обе стороны.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 18 мин. Переверни через 10 минут. Когда серединка мягкая, а края золотистые, доставай."],[12,4,18],"Подавай тёплым, когда перестанет обжигать."],
[71,"0123","Запечённая тыква",{"pumpkin":260},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Очисти тыкву, ложкой вынь волокна и семена. Порежь на дольки толщиной около 2 см.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 25 мин. На середине времени переверни. Мякоть должна легко разминаться вилкой."],[12,4,25],"Подавай тёплым, когда перестанет обжигать."],
[72,"0123","Сладкий печёный лук",{"onion":2},"Сначала плачешь ты. Потом тает лук.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Почисти лук и разрежь пополам от корешка к верхушке. Уложи срезом вниз.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 32 мин. Проверь центр вилкой. Если он мягкий, переверни срезом вверх и подрумянь ещё пару минут."],[12,4,32],"Подавай тёплым, когда перестанет обжигать."],
[73,"0123","Стейки из капусты",{"cabbage":250},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Сними верхние листья капусты. Нарежь кочан поперёк ломтями по 2 см, сохраняя слои.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 28 мин. Через 15 минут осторожно переверни лопаткой. У мягкой капусты края станут коричневато-золотистыми."],[12,4,28],"Подавай тёплым, когда перестанет обжигать."],
[74,"0123","Печёный сладкий перец",{"pepper":2},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой перец, вырежи плодоножку и семена. Нарежь четвертинками и положи кожицей вверх.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 24 мин. Когда кожица начнёт пузыриться, переложи перцы в миску. Накрой на 5 минут и сними кожицу за край."],[12,4,24],"Подавай тёплым, когда перестанет обжигать."],
[75,"0123","Брокколи с хрустящими краями",{"broccoli":230},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Промой брокколи, раздели на соцветия по 3 см. Стебель очисти от жёсткой кожуры и нарежь тонко.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 16 мин. Перемешай через 8 минут. Достань, когда края начнут темнеть, а ножка станет мягче."],[12,4,16],"Подавай тёплым, когда перестанет обжигать."],
[76,"0123","Свёкла из духовки",{"beet":1},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой свёклу, сними кожуру овощечисткой и нарежь дольками толщиной 1 см.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 36 мин. Переверни через 18 минут. Проткни самую толстую дольку, остриё должно входить легко."],[12,4,36],"Подавай тёплым, когда перестанет обжигать."],
[77,"0123","Икра из печёного баклажана",{"aub":1},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой баклажан, разрежь вдоль и надрежь мякоть сеточкой глубиной 1 см. Положи срезом вниз.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 30 мин. Когда мякоть размягчится, дай остыть 5 минут. Выскреби её ложкой из кожицы и разомни вилкой в пюре."],[12,4,30],"Подавай тёплым, когда перестанет обжигать."],
[78,"0123","Запечённое яблоко",{"apple":1},"Пахнет шарлоткой, а гора посуды так и не появилась.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой яблоко и вырежи сердцевину со стороны хвостика. Дно сохрани целым. Влей в углубление ложку воды.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 22 мин. Достань, когда бока легко протыкаются вилкой. Сок внутри горячий, подожди 5 минут."],[12,4,22],"Подавай тёплым, когда перестанет обжигать."],
[79,"0123","Груша в собственном соку",{"pear":1},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой грушу, разрежь вдоль. Выскреби семечки ложкой и вырежи хвостик. Разложи срезами вверх.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 18 мин. Проверь мякоть вилкой и полей соком с противня."],[12,4,18],"Подавай тёплым, когда перестанет обжигать."],
[80,"0123","Тёплые персики",{"peaches":2},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой персики. Разрежь вокруг косточки, поверни половинки в разные стороны и удали косточки. Разложи срезами вверх.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 12 мин. Сок начнёт пузыриться, а края слегка потемнеют. Подожди 3 минуты перед подачей."],[12,4,12],"Подавай тёплым, когда перестанет обжигать."],
[81,"0123","Хрустящий нут",{"chick":150},"Разогревай духовку. Сегодня у неё основная роль, у тебя гонорар едой.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Откинь готовый нут из банки на сито. Промой и тщательно обсуши полотенцем, чтобы получилась корочка.","Разложи в один слой. Запекай на средней полке при 200 °C примерно 23 мин. Встряхивай противень каждые 8 минут. Попробуй остывшее зёрнышко, снаружи должна получиться хрустящая корочка."],[12,4,23],"Дай остыть 3–5 минут. За это время появится хруст."],
[82,"0123","Паштет из фасоли",{"bean":160},"Блендер шумит за двоих. Ты пока можешь молчать.",["Открой банку, переложи фасоль в сито и дай жидкости стечь.","Переложи в сотейник и добавь 2 ст. л. воды на порцию. Прогревай на среднем огне 4–5 минут, помешивая.","Сними с плиты. Немного остуди и разомни толкушкой или погружным блендером на малой скорости. Добавляй горячую воду по ложке до консистенции мягкого пюре."],[2,5,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[83,"0123","Пюре из горошка",{"peas":160},"Блендер шумит за двоих. Ты пока можешь молчать.",["Открой банку, переложи зелёный горошек в сито и дай жидкости стечь.","Переложи в сотейник и добавь 2 ст. л. воды на порцию. Прогревай на среднем огне 4–5 минут, помешивая.","Сними с плиты. Немного остуди и разомни толкушкой или погружным блендером на малой скорости. Добавляй горячую воду по ложке до консистенции мягкого пюре."],[2,5,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[84,"0123","Кукурузный крем-суп",{"corn":180},"Блендер шумит за двоих. Ты пока можешь молчать.",["Открой банку, переложи кукурузу в сито и дай жидкости стечь.","Переложи в сотейник и добавь 150 мл воды на порцию. Прогревай на среднем огне 4–5 минут, помешивая.","Сними с плиты. Немного остуди и разомни толкушкой или погружным блендером на малой скорости. Добавляй горячую воду по ложке до консистенции густого супа. Протри через сито."],[2,5,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[85,"0123","Крем из нута",{"chick":180},"Блендер шумит за двоих. Ты пока можешь молчать.",["Открой банку, переложи нут в сито и дай жидкости стечь.","Переложи в сотейник и добавь 2 ст. л. воды на порцию. Прогревай на среднем огне 4–5 минут, помешивая.","Сними с плиты. Немного остуди и разомни толкушкой или погружным блендером на малой скорости. Добавляй горячую воду по ложке до консистенции мягкого пюре."],[2,5,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[86,"0123","Клубничный лёд",{"berry":180},"Мороженое, которое загадочно исчезает ещё на этапе пюре.",["Вымой клубнику, обсуши и отрежь зелёные хвостики. Разомни вилкой в пюре.","Разложи по небольшим силиконовым формам, оставив сверху 5 мм.","Закрой и поставь ровно в морозилку на 2 часа или до застывания."],[3,2,120],"Дай льду чуть подтаять 5 минут. Добавляй в напитки."],
[87,"0123","Тёплый ягодный соус",{"blue":150},"Ягоды лопаются сами. Белую футболку лучше пощадить.",["Перебери голубику, промой и положи в сотейник с ложкой воды на порцию.","Грей на небольшом огне, пока ягоды не начнут лопаться. Раздави половину ягод лопаткой.","Томи ещё 3 минуты, помешивая до загустения."],[2,4,3],"Можно подать тёплым или остудить. Холодный соус гуще."],
[88,"0123","Апельсиновый фреш с мякотью",{"orange":2},"Витрину с соками можно сегодня пропустить.",["Вымой апельсины и покатай ладонью по столу. Разрежь поперёк на половинки.","Выжми сок в стакан, прижимая мякоть к ручной соковыжималке или вращая в ней вилку.","Удали косточки и добавь ложкой немного мякоти без жёстких плёнок."],[2,3,1],"Выпей сразу после приготовления."],
[89,"0123","Тёплый шпинат",{"spinach":180},"До готовки — гора, после — аккуратный гарнир.",["Тщательно промой листья и срежь грубые стебли. Дай стечь воде.","Выложи на сковороду с 2 ложками воды. Накрой и держи на среднем огне, пока листья не уменьшатся в объёме.","Открой, перемешай и дай остаткам воды выпариться."],[3,3,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[90,"0123","Взбитая фета",{"feta":80},"У сыра сегодня переезд из кубиков в крем.",["Слей рассол и раскроши фету пальцами в чашу.","Добавь по чайной ложке воды на порцию и разомни вилкой.","Переложи продукты в высокий стакан для блендера. Погрузи насадку, затем включи и взбивай короткими импульсами до однородности."],[1,1,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[91,"0123","Подсушенные орехи",{"walnut":50},"Готовность слышно из соседней комнаты. По крайней мере, так говорят домочадцы.",["Перебери очищенные орехи, проверь, нет ли кусочков скорлупы. Разложи на сухой сковороде.","Помешивай на слабом огне 4–5 минут. Когда появится ореховый аромат, сразу пересыпь на прохладную тарелку."],[2,5],"Дай остыть 3–5 минут. За это время появится хруст."],
[92,"0123","Редис на сковороде",{"radish":150},"Да, редис можно греть. Никто не придёт забирать салатницу.",["Вымой редис, срежь хвостики и ботву. Разрежь пополам, крупные головки на четверти.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Выложи срезом вниз. Оставь на среднем огне на 4 минуты до румяной корочки.","Влей 2 ст. л. воды, накрой и готовь ещё 5 минут. Проверь вилкой, серединка должна стать мягче."],[3,1,4,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[93,"03","Творожный мусс с бананом",{"curd":170,"b":1,"y":50},"Выглядит на полчаса работы. Ничего не опровергай.",["Очисти бананы. Нарежь половину тонкими кружочками и отложи. Остальное разомни вилкой в пюре.","Разотри творог с йогуртом и банановым пюре. Если творог зернистый, протри через мелкое сито.","Переложи продукты в высокий стакан для блендера. Погрузи насадку, затем включи и взбивай короткими импульсами до однородности.","Разложи мусс по пиалам и укрась оставшимися кружочками банана."],[3,2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[93,"03","Творожный десерт слоями",{"curd":170,"b":1,"y":50},"Выглядит на полчаса работы. Ничего не опровергай.",["Очисти бананы. Нарежь половину тонкими кружочками и отложи. Остальное разомни вилкой в пюре.","В одной миске разомни творог с половиной йогурта. В другой смешай оставшийся йогурт с банановым пюре.","Положи на дно стакана творог, сверху слой кружочков и банановый крем. Повтори слои до верха."],[3,2,3],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[94,"0123","Тосты с авокадо",{"bread":2,"avo":1,"t":1},"Пора открывать свою кофейню. Хотя бы до обеда.",["Подсуши хлеб на сухой сковороде на среднем огне по 1–2 минуты с каждой стороны. Переложи на тарелку.","Вымой авокадо. Обведи косточку ножом вдоль плода, поверни половинки в разные стороны. Достань косточку ложкой, затем выскреби мякоть.","Разомни мякоть вилкой и распредели по тостам до краёв.","Вымой помидоры, вырежи жёсткую часть и нарежь тонкими кружками. Промокни от сока и выложи поверх авокадо."],[4,2,2,2],"Подавай сразу, пока хлеб хрустит."],
[94,"0123","Хлебный салат",{"bread":2,"avo":1,"t":1},"Пора открывать свою кофейню. Хотя бы до обеда.",["Нарежь хлеб кубиками со стороной 1,5 см.","Пересыпь на сухую сковороду. Подсуши 5–6 минут на небольшом огне, помешивая каждую минуту. Когда появится корочка, ссыпь на тарелку.","Вымой авокадо. Обведи косточку ножом вдоль плода, поверни половинки в разные стороны. Достань косточку ложкой, затем выскреби мякоть.","Вымой помидоры, вырежи основание плодоножки и нарежь мякоть кубиками примерно по 1 см.","Нарежь авокадо кубиками, смешай с томатами и соком, оставшимся на доске. Хлеб добавь в последнюю очередь."],[2,6,2,2,2],"Ешь сразу, иначе сухарики размокнут."],
[95,"03","Молочная овсянка с яблоком",{"o":50,"milk":180,"apple":1},"Каша, которая пахнет пирогом. Форму для выпечки искать не придётся.",["Вымой яблоко, разрежь на четверти. Вырежи семечки и плодоножку. Нарежь мякоть небольшими кубиками.","Влей молоко в кастрюлю с толстым дном. Когда у стенок появятся мелкие пузырьки, всыпь хлопья и перемешай.","Вари на слабом огне 5–10 минут или по инструкции на пачке. Мешай по дну каждую минуту. Когда хлопья станут мягкими, выключи плиту и накрой.","Вмешай яблоко в горячую кашу. Оставь под крышкой на 3 минуты, чтобы кусочки слегка размягчились."],[3,2,8,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[95,"03","Яблочная овсянка с хрустом",{"o":50,"milk":180,"apple":1},"Каша, которая пахнет пирогом. Форму для выпечки искать не придётся.",["Вымой яблоко, разрежь на четверти. Вырежи семечки и плодоножку. Нарежь мякоть небольшими кубиками.","Отложи столовую ложку хлопьев на порцию. Помешивая, подсуши их на сковороде 2–3 минуты до золотистого цвета и пересыпь в чашку.","Влей молоко в кастрюлю с толстым дном. Когда у стенок появятся мелкие пузырьки, всыпь хлопья и перемешай.","Вари на слабом огне 5–10 минут или по инструкции на пачке. Мешай по дну каждую минуту. Когда хлопья станут мягкими, выключи плиту и накрой.","Выложи кашу в миску. Сверху положи яблоко и посыпь хрустящими хлопьями."],[3,4,2,8,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[96,"03","Сырники на сухой сковороде",{"curd":150,"e":1,"flour":25},"Лепим как получится. Геометрия на вкус не влияет.",["Разотри сухой творог вилкой. Разбей яйца в отдельную чашку, взболтай и добавь к творогу. Вмешай муку, оставив чайную ложку для подпыла. Если тесто липкое, работай влажными руками.","Сформируй по 3–4 шарика на порцию. Слегка приплюсни до толщины 1,5 см и обваляй с двух сторон в оставшейся муке.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","На слабом огне готовь под крышкой по 4 минуты с каждой стороны. Проверь, что внутри нет сырой массы и температура не ниже 71 °C. При необходимости подержи ещё несколько минут."],[4,4,1,8],"Оставь на тарелке на 3 минуты, чтобы сырники держали форму."],
[96,"03","Ленивые вареники",{"curd":150,"e":1,"flour":25},"Лепим как получится. Геометрия на вкус не влияет.",["Разотри сухой творог вилкой. Разбей яйца в отдельную чашку, взболтай и добавь к творогу. Вмешай муку, оставив чайную ложку для подпыла. Если тесто липкое, работай влажными руками.","Вскипяти в кастрюле 1 л воды на порцию. Посыпь доску оставшейся мукой. Скатай тесто в жгуты диаметром 2 см и нарежь поперёк на кусочки по 2 см.","Опускай вареники небольшими партиями в слабо кипящую воду. Перемешай по дну. После всплытия вари ещё 3–4 минуты. Проверь готовность в середине, минимум 71 °C.","Вылови шумовкой и дай стечь воде. Переложи на тарелку."],[4,5,6,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[97,"0123","Горячий ролл с ветчиной",{"l":1,"ham":60,"c":40},"Сыр тянется. А мы тянем время до первого созвона.",["Нарежь готовую ветчину узкими полосками, сыр натри крупно. Раздели продукты на равные части по числу листов.","Разложи лаваш. На нижнюю треть каждого листа выложи сыр и ветчину, отступив по 4 см от краёв.","Подогни боковые края лаваша к середине, накрой начинку ближним краем и плотно сверни от себя. Положи швом вниз.","На сухой сковороде подрумянь на среднем огне по 2 минуты с каждой стороны, начиная со шва. Разрежь пополам."],[3,2,2,4],"Подожди 2 минуты, расплавленный сыр очень горячий."],
[97,"0123","Лаваш с сыром и ветчиной",{"l":1,"ham":60,"c":40},"Сыр тянется. А мы тянем время до первого созвона.",["Нарежь готовую ветчину узкими полосками, сыр натри крупно. Раздели продукты на равные части по числу листов.","Накрой половину листа смесью ветчины и сыра. Сложи свободный край поверх и слегка прижми ладонью.","Подсуши на сухой сковороде на слабом огне под крышкой 3 минуты, переверни и прогрей ещё 2 минуты, пока сыр не расплавится.","Переложи на доску и разрежь на треугольники."],[3,2,5,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[98,"12","Рис с курицей и брокколи",{"chicken":150,"r":70,"broccoli":120},"Курица и рис снова вместе. Брокколи взяла на себя переговоры.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Промой брокколи, раздели на соцветия размером с грецкий орех. Крупные разрежь пополам.","На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной около 1 см. Вымой руки, нож и доску.","Прогрей антипригарную сковороду на среднем огне 1 минуту. Выложи курицу в один слой. Если места мало, готовь партиями.","Обжаривай полоски 3 минуты, переверни и добавь 2 ложки воды. Накрой и готовь ещё 4–6 минут. Проверь термометром самую толстую часть, внутри нужно 74 °C. При необходимости готовь ещё по минуте.","Переложи на чистую тарелку и оставь на 3 минуты, чтобы сок остался внутри мяса.","На той же сковороде прогрей брокколи с 3 ст. л. воды под крышкой около 5 минут до мягкости ножек.","Добавь рис и курицу к брокколи. Помешивая, прогрей всё вместе ещё 2 минуты."],[3,17,5,3,4,1,8,3,5,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[98,"12","Куриный суп с рисом",{"chicken":150,"r":70,"broccoli":120},"Курица и рис снова вместе. Брокколи взяла на себя переговоры.",["Промой рис. Вымой брокколи, раздели на соцветия по 2–3 см. На отдельной доске нарежь курицу кубиками по 2 см и вымой руки.","Налей в кастрюлю по 550 мл воды на порцию и доведи до кипения. Опусти курицу, дождись повторного закипания и сними пенку.","Добавь рис и вари при тихом кипении 12–14 минут, иногда помешивая по дну.","Опусти брокколи и вари ещё 5–7 минут. Рис должен стать мягким, курица прогреться внутри до 74 °C. Разлей по тарелкам."],[4,6,13,6],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[99,"12","Лосось с картофелем",{"fish":150,"p":220,"u":1},"Рыбный день можно устроить в любой день недели. Даже во вторник.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Если филе заморожено, разморозь заранее в холодильнике. Проверь, нет ли косточек. Разрежь филе на порции одинаковой толщины.","Вскипяти воду в кастрюле. Выложи рыбу на решётку над водой, накрой и готовь 10–15 минут до 63 °C в центре. Готовая мякоть непрозрачна и легко делится на слои.","Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурец полукружьями по 3 мм. Горячий картофель слегка раздави вилкой и положи рядом лосось и свежий огурец."],[5,18,5,13,2,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[99,"12","Тёплый салат с лососем",{"fish":150,"p":220,"u":1},"Рыбный день можно устроить в любой день недели. Даже во вторник.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Если филе заморожено, разморозь заранее в холодильнике. Проверь, нет ли косточек. Разрежь филе на порции одинаковой толщины.","Вскипяти воду в кастрюле. Выложи рыбу на решётку над водой, накрой и готовь 10–15 минут до 63 °C в центре. Готовая мякоть непрозрачна и легко делится на слои.","Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурец кубиками. Раздели лосось вилкой на крупные хлопья. Соедини с тёплым картофелем и огурцом.","Добавь ложку картофельного отвара на порцию и бережно перемешай снизу вверх."],[5,18,5,13,2,3,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[100,"12","Гречка с шампиньонами",{"buck":70,"mushroom":150,"onion":1},"Грибы уменьшатся втрое. Это физика, а не кража.",["Перебери гречку, промой в сите, дай воде стечь. На каждую чашку крупы отмерь 2 чашки горячей воды.","Залей крупу водой, доведи до кипения и убавь нагрев. Вари под крышкой 15–17 минут до мягкости. На дне не должно остаться воды.","Выключи плиту. Подожди под крышкой 5 минут и разрыхли вилкой.","Быстро ополосни шампиньоны, обсуши и срежь тёмные кончики ножек. Нарежь пластинками по 5 мм.","Выложи на разогретую антипригарную сковороду. Первые 3 минуты держи под крышкой, затем открой и готовь ещё 6 минут на среднем огне. Вода должна выкипеть, а грибы подрумяниться.","Очисти лук и нарежь мелкими кубиками. Добавь к грибам с двумя ложками воды. Накрой и туши 5–6 минут до прозрачности лука.","Переложи гречку в сковороду, перемешай с грибами и луком и прогрей на слабом огне."],[3,17,5,4,9,6,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[100,"12","Грибная похлёбка",{"buck":70,"mushroom":150,"onion":1},"Грибы уменьшатся втрое. Это физика, а не кража.",["Быстро ополосни шампиньоны, обсуши и срежь тёмные кончики ножек. Нарежь пластинками по 5 мм.","Выложи на разогретую антипригарную сковороду. Первые 3 минуты держи под крышкой, затем открой и готовь ещё 6 минут на среднем огне. Вода должна выкипеть, а грибы подрумяниться.","Мелко нарежь очищенный лук. Туши вместе с грибами и ложкой воды на слабом огне около 5 минут. Промой гречку.","Переложи грибы и лук в кастрюлю. Долей 500 мл кипятка на порцию и всыпь крупу. Перемешай и вари при слабом кипении 17–20 минут до мягкой гречки."],[4,9,5,20],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[101,"12","Макароны с мясным соусом",{"beef":130,"m":80,"t":1},"Соус один. Белых футболок в зоне риска может быть несколько.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","Вымой помидоры, вырежи основание плодоножки и нарежь мякоть кубиками примерно по 1 см.","Разогрей антипригарную сковороду на среднем огне. Выложи фарш, разбей крупные комки лопаткой. Готовь 7–9 минут, постоянно разделяя кусочки. Температура мяса внутри должна достичь 71 °C.","Выложи помидоры к фаршу. Влей по 2 ложки отвара от макарон на порцию и туши 6 минут, раздавливая помидоры лопаткой.","Смешай макароны с горячим мясным соусом и прогрей 2 минуты."],[6,10,2,8,6,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[101,"12","Томатный суп с фаршем",{"beef":130,"m":80,"t":1},"Соус один. Белых футболок в зоне риска может быть несколько.",["Вымой помидоры, вырежи основание плодоножки и нарежь мякоть кубиками примерно по 1 см.","Разогрей антипригарную сковороду на среднем огне. Выложи фарш, разбей крупные комки лопаткой. Готовь 7–9 минут, постоянно разделяя кусочки. Температура мяса внутри должна достичь 71 °C.","Переложи фарш и томаты в кастрюлю, влей по 500 мл горячей воды на порцию. Доведи до кипения, провари 5 минут.","Добавь макароны и помешай по дну. Вари при слабом кипении, пока макароны не станут мягкими. Точное время смотри на упаковке."],[2,8,6,10],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[102,"12","Чечевичный крем-суп",{"lentil":75,"carrot":1,"onion":1},"Ничего замачивать со вчерашнего дня не придётся. Берём красную чечевицу.",["Очисти морковь и лук, срежь концы. Лук мелко поруби, морковь натри на крупной тёрке.","Влей в кастрюлю 3 ст. л. воды на порцию, добавь лук и морковь. Туши под крышкой 5 минут на среднем огне, перемешай дважды.","Промой красную чечевицу, засыпь к овощам и добавь по 400 мл горячей воды на порцию. Доведи до кипения. Томи 15–20 минут до полной мягкости, периодически помешивая.","Сними кастрюлю с огня и дай кипению прекратиться. Отлей четверть отвара в чашку. Погрузи насадку блендера полностью и взбивай на малой скорости, не поднимая её над поверхностью. По ложке верни отвар до желаемой густоты."],[4,5,20,4],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[102,"12","Чечевица с овощами",{"lentil":75,"carrot":1,"onion":1},"Ничего замачивать со вчерашнего дня не придётся. Берём красную чечевицу.",["Очисти морковь и лук, срежь концы. Лук мелко поруби, морковь натри на крупной тёрке.","Влей в кастрюлю 3 ст. л. воды на порцию, добавь лук и морковь. Туши под крышкой 5 минут на среднем огне, перемешай дважды.","Промой чечевицу и добавь к луку и моркови. Влей 2,5 части воды на часть чечевицы по объёму. Доведи до кипения, вари под крышкой на слабом огне до мягкости, обычно 15–20 минут для красной. Если сухо, добавь ложку горячей воды.","Выключи нагрев и дай постоять 4 минуты под крышкой, затем перемешай."],[4,5,20,4],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[103,"12","Треска с кускусом",{"cod":160,"cous":70,"pepper":1},"Главная задача — найти крышку для миски. Кускус дальше сам.",["Вымой сладкий перец, разрежь вдоль. Удали семена, белые перегородки и плодоножку. Мякоть нарежь кубиками по 1 см.","Если филе заморожено, разморозь заранее в холодильнике. Проверь, нет ли косточек. Разрежь филе на порции одинаковой толщины.","Вскипяти воду в кастрюле. Выложи рыбу на решётку над водой, накрой и готовь 10–15 минут до 63 °C в центре. Готовая мякоть непрозрачна и легко делится на слои.","Насыпь сухой кускус быстрого приготовления в жаропрочную миску. Залей равным объёмом кипятка или следуй пропорциям на пачке.","Накрой тарелкой на 5 минут. Сними её от себя и разрыхли вилкой, чтобы крупинки отделялись друг от друга.","Переложи перец в сковороду с 2 ложками воды, туши на среднем огне 4 минуты до лёгкой мягкости. Вмешай в кускус. На каждую порцию выложи кусок трески."],[3,5,13,3,5,4],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[103,"12","Рыбная похлёбка",{"cod":160,"cous":70,"pepper":1},"Главная задача — найти крышку для миски. Кускус дальше сам.",["Вымой сладкий перец, разрежь вдоль. Удали семена, белые перегородки и плодоножку. Мякоть нарежь кубиками по 1 см.","Вскипяти в кастрюле 500 мл воды на порцию. У размороженной трески удали кости и нарежь её на кубики по 3 см.","Положи в воду перец и треску, вари при слабом кипении 7–9 минут. Мякоть должна стать непрозрачной и прогреться до 63 °C.","Всыпь кускус быстрого приготовления, перемешай и сними кастрюлю с огня. Оставь под крышкой 5 минут или следуй инструкции на пачке."],[3,5,8,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[104,"12","Ролл с курицей и огурцом",{"chicken":150,"l":1,"u":1,"y":50},"Очередь за шаурмой сегодня состоит из одного очень важного человека.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Положи половинки огурца срезом вниз. Разрежь на отрезки по 6–8 см, затем вдоль на тонкие брусочки толщиной 3–4 мм. Промокни салфеткой.","На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной около 1 см. Вымой руки, нож и доску.","Прогрей антипригарную сковороду на среднем огне 1 минуту. Выложи курицу в один слой. Если места мало, готовь партиями.","Обжаривай полоски 3 минуты, переверни и добавь 2 ложки воды. Накрой и готовь ещё 4–6 минут. Проверь термометром самую толстую часть, внутри нужно 74 °C. При необходимости готовь ещё по минуте.","Переложи на чистую тарелку и оставь на 3 минуты, чтобы сок не размочил лаваш.","Разложи каждый лист лаваша длинной стороной к себе. Размешай густой натуральный йогурт. На нижней трети каждого листа распредели примерно 2½ ст. л. йогурта, отступая по 4 см от края.","Раздели готовую курицу и огуречные брусочки поровну между листами. На полоску йогурта положи курицу в один ряд, сверху вдоль курицы уложи огурец. Оставь края пустыми.","Загни левый и правый края внутрь на 3–4 см. Ближним краем лаваша накрой курицу с огурцом. Слегка подтяни этот край к себе, чтобы убрать пустоты.","Удерживая бока пальцами, скрути лаваш от себя в плотный рулет. Положи швом вниз и разрежь наискосок пополам."],[2,2,4,1,8,3,2,2,1,1],"Можно есть сразу. Если готовишь заранее, держи компоненты в холодильнике отдельно и собери ролл перед едой, чтобы лаваш не размок."],
[104,"12","Салат с чипсами из лаваша",{"chicken":150,"l":1,"u":1,"y":50},"Очередь за шаурмой сегодня состоит из одного очень важного человека.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурец полукружьями толщиной 3 мм и выложи в салатник.","Нарежь лаваш ножницами на треугольники со стороной около 4 см.","Разложи на сухой сковороде без нахлёста. Подсуши на среднем огне по 1–2 минуты с каждой стороны. Перенеси на тарелку и повтори с остатком.","На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной около 1 см. Вымой руки, нож и доску.","Прогрей антипригарную сковороду на среднем огне 1 минуту. Выложи курицу в один слой. Если места мало, готовь партиями.","Обжаривай полоски 3 минуты, переверни и добавь 2 ложки воды. Накрой и готовь ещё 4–6 минут. Проверь термометром самую толстую часть, внутри нужно 74 °C. При необходимости готовь ещё по минуте.","Переложи на чистую тарелку и оставь на 3 минуты, чтобы сок остался внутри мяса.","Нарежь куриные полоски поперёк на кусочки по 2 см. Добавь к огурцу, заправь йогуртом и перемешай. Сверху разложи чипсы из лаваша."],[2,2,2,4,4,1,8,3,2],"Подавай сразу. Если салат ждёт гостей, добавь чипсы в последний момент."],
[105,"12","Салат с фасолью и кукурузой",{"bean":150,"t":1,"corn":80,"pepper":1},"Открыть две банки тоже считается готовкой. Мы проверили.",["Консервированные фасоль и кукурузу откинь на дуршлаг. Промой прохладной питьевой водой и хорошо встряхни, чтобы стёк рассол.","Вымой сладкий перец, разрежь вдоль. Удали семена, белые перегородки и плодоножку. Мякоть нарежь кубиками по 1 см.","Вымой помидоры, вырежи основание плодоножки и нарежь мякоть кубиками примерно по 1 см.","Смешай фасоль с кукурузой, сладким перцем и помидорами. Обязательно добавь сок, который остался от нарезки помидоров."],[2,3,2,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[105,"12","Быстрое овощное рагу",{"bean":150,"t":1,"corn":80,"pepper":1},"Открыть две банки тоже считается готовкой. Мы проверили.",["Консервированные фасоль и кукурузу откинь на дуршлаг. Промой прохладной питьевой водой и хорошо встряхни, чтобы стёк рассол.","Вымой сладкий перец, разрежь вдоль. Удали семена, белые перегородки и плодоножку. Мякоть нарежь кубиками по 1 см.","Вымой помидоры, вырежи основание плодоножки и нарежь мякоть кубиками примерно по 1 см.","Переложи помидоры и перец в сотейник, влей по 2 ст. л. воды на порцию. Накрой и туши 8 минут на среднем огне. Перец должен стать мягким.","Добавь готовые фасоль и кукурузу. Туши ещё 5 минут без крышки, помешивая, пока жидкость слегка не загустеет."],[2,3,2,8,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[106,"03","Йогурт с клубникой",{"y":150,"berry":100,"walnut":20},"Десерт на завтрак. Разрешение выдал отдел хорошего настроения.",["Вымой и обсуши ягоды. Удали хвостики и разрежь клубнику на четыре части. Проверь орехи на осколки скорлупы и поруби их ножом.","Выложи половину клубники в миску и слегка раздави вилкой. Добавь натуральный йогурт и перемешай.","Разложи оставшиеся дольки клубники по поверхности и посыпь орехами."],[3,1,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[106,"03","Клубничный крем",{"y":150,"berry":100,"walnut":20},"Десерт на завтрак. Разрешение выдал отдел хорошего настроения.",["Вымой и обсуши ягоды. Удали хвостики и разрежь клубнику на четыре части. Проверь орехи на осколки скорлупы и поруби их ножом.","Положи клубнику и йогурт в высокий стакан. Взбей погружным блендером до ровного розового цвета.","Перелей в креманки. Посыпь измельчёнными орехами перед подачей."],[3,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[107,"03","Тосты с творожным кремом",{"bread":2,"curd":90,"u":1},"Хрустит так, что микрофон на созвоне лучше выключить.",["Подсуши хлеб на сухой сковороде на среднем огне по 1–2 минуты с каждой стороны. Переложи на тарелку.","Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурцы очень тонкими полукружьями. Творог разотри вилкой с чайной ложкой питьевой воды до кремовой текстуры.","Смажь остывшие тосты творожным кремом. Выложи полукружья огурца внахлёст."],[4,2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[107,"03","Салат с хлебными кубиками",{"bread":2,"curd":90,"u":1},"Хрустит так, что микрофон на созвоне лучше выключить.",["Нарежь хлеб кубиками со стороной 1,5 см.","Пересыпь на сухую сковороду. Подсуши 5–6 минут на небольшом огне, помешивая каждую минуту. Когда появится корочка, ссыпь на тарелку.","Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурцы кубиками по 1 см и выложи в миску. Добавь творог, разбирая крупные комки вилкой.","Аккуратно перемешай и посыпь хлебными кубиками."],[2,6,2,2,1],"Лучше есть сразу, чтобы сухарики остались хрустящими."],
[108,"12","Лапша с креветками",{"shrimp":130,"noodles":70,"soy":10,"carrot":1},"Доставка уже бы спросила номер подъезда, а тут можно садиться за стол.",["Разморозь креветки заранее в холодильнике. Удали остатки панциря и тёмную жилку. Очисти морковь и нарежь тонкой соломкой или натри крупно.","Вскипяти воду, возьми около литра на 100 г лапши. Переложи лапшу в жаропрочную миску.","Залей кипятком на 3–5 минут. Если на упаковке указана варка, отвари по инструкции. Когда лапша станет гибкой и мягкой в середине, откинь на дуршлаг.","Туши морковь на сковороде с 2 ст. л. воды под крышкой 4 минуты до мягкости.","Добавь креветки и готовь сырые 3–5 минут до упругой непрозрачной мякоти, перевернув один раз. Уже варёные только прогрей по инструкции.","Добавь лапшу и соевый соус. Перемешай щипцами и прогрей ещё 1–2 минуты."],[3,3,5,4,4,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[108,"12","Суп с креветками",{"shrimp":130,"noodles":70,"soy":10,"carrot":1},"Доставка уже бы спросила номер подъезда, а тут можно садиться за стол.",["Разморозь креветки заранее в холодильнике. Удали остатки панциря и тёмную жилку. Очисти морковь и нарежь тонкой соломкой или натри крупно.","Вскипяти воду, возьми около литра на 100 г лапши. Переложи лапшу в жаропрочную миску.","Залей кипятком на 3–5 минут. Если на упаковке указана варка, отвари по инструкции. Когда лапша станет гибкой и мягкой в середине, откинь на дуршлаг.","Вскипяти по 400 мл воды на порцию, положи морковь и вари около 5 минут до мягкости.","Добавь креветки. Сырые вари при слабом кипении 3–5 минут до плотной непрозрачной мякоти, для варёных следуй инструкции на упаковке.","Сними суп с огня, вмешай соевый соус. Разложи лапшу по мискам и залей бульоном с креветками и морковью."],[3,3,5,8,4,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[109,"12","Картошка с грибами в сметане",{"p":240,"mushroom":120,"cream":35},"Посуды будет чуть больше, чем хотелось. Зато соус съедят до капли.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Быстро ополосни шампиньоны, обсуши и срежь тёмные кончики ножек. Нарежь пластинками по 5 мм.","Выложи на разогретую антипригарную сковороду. Первые 3 минуты держи под крышкой, затем открой и готовь ещё 6 минут на среднем огне. Вода должна выкипеть, а грибы подрумяниться.","Добавь картошку к грибам и аккуратно перемешай. В чашке разведи сметану двумя ложками тёплого отвара на порцию.","Убавь огонь, влей сметану и прогревай 2–3 минуты, не доводя до бурного кипения."],[5,18,4,9,2,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[109,"12","Грибной крем-суп",{"p":240,"mushroom":120,"cream":35},"Посуды будет чуть больше, чем хотелось. Зато соус съедят до капли.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Быстро ополосни шампиньоны, обсуши и срежь тёмные кончики ножек. Нарежь пластинками по 5 мм.","Выложи на разогретую антипригарную сковороду. Первые 3 минуты держи под крышкой, затем открой и готовь ещё 6 минут на среднем огне. Вода должна выкипеть, а грибы подрумяниться.","Положи грибы к картофелю. Влей 200 мл горячей воды на порцию, доведи до кипения и повари 2 минуты.","Сними кастрюлю с огня и дай кипению прекратиться. Отлей четверть отвара в чашку. Погрузи насадку блендера полностью и взбивай на малой скорости, не поднимая её над поверхностью. По ложке верни отвар до желаемой густоты.","Размешай сметану с ложкой тёплого супа, затем перелей смесь в кастрюлю. Слегка подогрей без кипения."],[5,18,4,9,3,4,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[110,"12","Кускус с нутом и овощами",{"cous":75,"chick":120,"t":1,"u":1},"Прячь большую ложку. Иначе до тарелки ничего не доедет.",["Насыпь сухой кускус быстрого приготовления в жаропрочную миску. Залей равным объёмом кипятка или следуй пропорциям на пачке.","Накрой тарелкой на 5 минут. Сними её от себя и разрыхли вилкой, чтобы крупинки отделялись друг от друга.","Откинь консервированный нут на сито. Промой, оставь стекать. Вымой огурец, срежь кончики и нарежь кубиками по 1 см.","Вымой помидоры, вырежи основание плодоножки и нарежь мякоть кубиками примерно по 1 см.","Смешай помидоры и их сок с огурцом и нутом, добавь чуть остывший кускус. Перемешай вилкой."],[3,5,2,2,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[110,"12","Боул с кремом из нута",{"cous":75,"chick":120,"t":1,"u":1},"Прячь большую ложку. Иначе до тарелки ничего не доедет.",["Насыпь сухой кускус быстрого приготовления в жаропрочную миску. Залей равным объёмом кипятка или следуй пропорциям на пачке.","Накрой тарелкой на 5 минут. Сними её от себя и разрыхли вилкой, чтобы крупинки отделялись друг от друга.","Откинь консервированный нут на сито. Промой, оставь стекать. Вымой огурец, срежь кончики и нарежь кубиками по 1 см.","Вымой помидоры, вырежи основание плодоножки и нарежь мякоть кубиками примерно по 1 см.","Взбей нут погружным блендером с двумя ложками воды на порцию. Если масса очень густая, добавь ещё ложку воды.","Уложи в миску кускус. С одной стороны выложи крем из нута, с другой огурец и помидоры. Полей соком от нарезки томатов."],[3,5,2,2,3,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[111,"12","Рис со свининой и капустой",{"r":65,"pork":130,"cabbage":150},"Ленивые голубцы добрались до стадии, где ничего не надо заворачивать.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Сними верхние листья капусты, вырежи кочерыжку. Положи кусок плоским срезом на доску и нашинкуй короткими полосками шириной 3 мм.","Нарежь свинину поперёк волокон полосками толщиной до 1 см. Вымой руки и доску.","Выложи в один слой на прогретую антипригарную сковороду. Подрумянь по 2 минуты с двух сторон. Добавь немного воды и туши под крышкой ещё 5 минут. Проверь не менее 63 °C в самом толстом куске.","Засыпь капусту к свинине, добавь 3 ст. л. воды на порцию. Накрой и туши на слабом огне около 12 минут, пока капуста не станет мягкой.","Смешай рис со свининой и капустой и прогрей 3 минуты, перемешивая со дна."],[3,17,5,3,4,9,12,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[111,"12","Щи с рисом",{"r":65,"pork":130,"cabbage":150},"Ленивые голубцы добрались до стадии, где ничего не надо заворачивать.",["Сними верхние листья капусты, вырежи кочерыжку. Положи кусок плоским срезом на доску и нашинкуй короткими полосками шириной 3 мм.","Нарежь свинину поперёк волокон полосками толщиной до 1 см. Вымой руки и доску.","Выложи в один слой на прогретую антипригарную сковороду. Подрумянь по 2 минуты с двух сторон. Добавь немного воды и туши под крышкой ещё 5 минут. Проверь не менее 63 °C в самом толстом куске.","Переложи свинину с соком в кастрюлю, добавь по 500 мл горячей воды на порцию. Вскипяти и засыпь промытый рис. Вари 5 минут.","Опусти нашинкованную капусту. Вари на слабом огне ещё 15 минут до мягкости риса и капусты.","Накрой крышкой и дай настояться 5 минут на выключенной плите."],[3,4,9,6,15,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[112,"0123","Тосты с маслом",{"bread":2,"butter":15},"Хлеб, масло и абсолютное отсутствие сложных решений.",["Подсуши хлеб на сухой сковороде на среднем огне по 1–2 минуты с каждой стороны. Переложи на тарелку.","Срежь с масла несколько тонких пластинок. Разложи на горячих тостах, оставь на полминуты.","Когда масло подтает, размажь его плоской стороной ножа до краёв."],[4,1,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[113,"0123","Горячие бутерброды",{"bread":2,"c":50},"Горячий бутерброд — маленькая пицца с ипотекой.",["Натри сыр крупно. Разложи ровным слоем поверх каждого ломтика хлеба.","Поставь антипригарную сковороду на небольшой огонь и прогревай около минуты. Не раскаляй до дыма.","Положи хлеб сыром вверх на сухую сковороду. Накрой и держи на маленьком огне 4–5 минут. Сыр должен расплавиться, низ хлеба подрумяниться."],[2,1,5],"Подожди минуту, сыр внутри горячий."],
[114,"0123","Тосты с арахисовой пастой",{"bread":2,"nut":30},"Ложку от пасты можно облизать. Это прописано в рецепте.",["Подсуши хлеб на сухой сковороде на среднем огне по 1–2 минуты с каждой стороны. Переложи на тарелку.","Перемешай арахисовую пасту в банке, чтобы масло не оставалось сверху.","Раздели пасту поровну между тостами и размажь обратной стороной ложки."],[4,1,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[115,"0123","Огурцы в сметане",{"u":1,"cream":30},"Огурец даст сок. Приготовься спасать заправку ложкой.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь половинки огурца тонкими полукружьями. Положи в миску и промокни лишнюю влагу бумажной салфеткой.","Выложи сметану поверх огурцов и перемешай, чтобы каждый ломтик покрылся тонким слоем."],[2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[116,"0123","Салат из огурца",{"u":1,"mayo":15},"Три минуты, если найти открывалку от пакета. То есть ножницы.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Положи половинки огурца срезом вниз. Разрежь на отрезки по 6–8 см, затем вдоль на тонкие брусочки толщиной 3–4 мм. Промокни салфеткой.","Сложи соломку в миску, добавь майонез и перемешай двумя вилками снизу вверх."],[2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[117,"0123","Огурцы с укропом",{"u":1,"dill":8},"Хрустит на весь подъезд.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурец ломтиками по 5 мм. Промой укроп и промокни полотенцем. Оторви мягкие веточки, толстые стебли убери.","Мелко поруби укроп, посыпь огурцы и перемешай."],[2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[118,"0123","Салат с томатной заправкой",{"greens":80,"t":1},"Нож для салата можешь не искать. Руки уже на месте.",["Промой листья салата в миске с прохладной водой. Обсуши на полотенце и порви на небольшие кусочки.","Вымой помидоры. Половину нарежь дольками, остальное натри на тёрке, оставив кожицу в руке. Перелей тёртую мякоть с соком в салатник.","Добавь листовой салат и дольки помидоров. Перемешай щипцами, поднимая заправку со дна."],[2,3,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[119,"0123","Намазка из тунца",{"f":100,"mayo":18},"Лучший друг вчерашнего хлеба.",["Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Разотри рыбу вилкой до мелких волокон. Добавь майонез и перемешай до однородности.","Проверь ложкой, легко ли размазывается паста. Если суховата, вмешай чайную ложку сока из банки."],[2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[120,"0123","Салат с тунцом",{"f":100,"u":1},"От банки до тарелки — две минуты.",["Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Нарежь огурец кубиками размером 1 см. Переложи к тунцу, добавь немного отложенного сока из банки и аккуратно перемешай."],[2,2,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[121,"0123","Тосты с тунцом",{"f":90,"bread":2},"Консервная банка была открыта не зря.",["Подсуши хлеб на сухой сковороде на среднем огне по 1–2 минуты с каждой стороны. Переложи на тарелку.","Открой банку тунца. Отложи ложку жидкости, остальное слей. Разбери тунец вилкой на небольшие кусочки.","Подмешай к тунцу немного отложенного сока и разотри вилкой. Раздели на равные порции и выложи на тосты."],[4,2,1],"Подавай сразу, пока хлеб хрустит."],
[122,"0123","Свёкла с чесноком",{"beet":1,"garlic":1},"Перед свиданием оцени смелость обоих участников.",["Вымой свёклу, очисти и разрежь на четвертинки. Залей в кастрюле водой на 2 см выше овощей.","Доведи до кипения и вари 25–35 минут до мягкости. Проверь вилкой самую толстую часть. Слей воду.","Переложи свёклу на тарелку и остуди 15 минут. Очисти чеснок и натри на мелкой тёрке.","Свёклу натри крупно. Смешай с чесноком, начиная с половины, и попробуй, прежде чем добавить остальной."],[4,32,15,3],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[123,"0123","Картофельный салат",{"p":220,"pickle":2},"Своя заправка уже ждала в банке.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Нарежь маринованные огурцы кубиками вдвое мельче картошки. Оставь немного рассола в чашке.","Соедини с тёплым картофелем. Добавь чайную ложку рассола на порцию и осторожно перемешай."],[5,18,3,2],"Можно есть тёплым или охладить под крышкой в холодильнике 30 минут."],
[124,"0123","Помидоры с фетой",{"feta":70,"t":2},"Соль сегодня вполне справедливо осталась без работы.",["Вымой помидоры, вырежи основание плодоножки и нарежь мякоть кубиками примерно по 1 см.","Достань фету из рассола и обсуши. Нарежь кубиками по 1,5 см или раскроши руками.","Выложи помидоры на плоскую тарелку, посыпь фетой и полей соком, оставшимся на доске."],[2,1,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[125,"0123","Томаты с моцареллой",{"mozz":100,"t":2},"Итальянское настроение без очереди в аэропорту.",["Вымой помидоры и срежь основания плодоножек. Нарежь поперёк ровными кружками толщиной 5 мм.","Слей рассол с моцареллы. Большой шарик нарежь такими же кружками, маленькие шарики разрежь пополам.","Поочерёдно разложи помидоры и моцареллу по кругу на тарелке, слегка перекрывая предыдущий ломтик."],[2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[126,"0123","Овсянка с изюмом",{"o":50,"raisin":20},"Изюминка в этом рецепте есть. Даже несколько.",["Перебери изюм, удали хвостики и тщательно промой в сите. Насыпь в кастрюлю вместе с хлопьями.","Залей овсяные хлопья питьевой водой из расчёта примерно 2,5 части воды на одну часть хлопьев по объёму.","Доведи до слабого кипения и вари 5–10 минут, часто мешая. У хлопьев разной толщины время отличается, сверь его с упаковкой.","Выключи плиту, перемешай кашу и оставь под крышкой на 3 минуты. Изюм должен стать мягким."],[2,2,8,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[127,"0123","Медовый йогурт",{"y":150,"honey":12},"Десерт без горы сахарной пудры на кухне.",["Размешай густой йогурт ложкой до однородности и разложи по пиалам.","Набери мёд чайной ложкой и полей йогурт тонкой струйкой.","Проведи ложкой по поверхности по спирали, чтобы оставить медовые полоски."],[1,1,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[128,"0123","Банановый коктейль",{"milk":200,"b":1},"Усы из пенки — бонус.",["Очисти бананы и поломай мякоть на небольшие кусочки. Положи в чашу блендера.","Влей половину холодного пастеризованного молока. Взбей до исчезновения кусочков.","Добавь оставшееся молоко и взбей ещё 20–30 секунд до пены."],[2,1,1],"Перелей в стаканы и пей сразу, пока пена не осела."],
[129,"0123","Овсянка на молоке",{"milk":200,"o":50},"За молоком присматривай. У него талант к побегам.",["Влей молоко в кастрюлю с толстым дном. Когда у стенок появятся мелкие пузырьки, всыпь хлопья и перемешай.","Вари на слабом огне 5–10 минут или по инструкции на пачке. Мешай по дну каждую минуту. Когда хлопья станут мягкими, выключи плиту и накрой.","Оставь под крышкой на 3 минуты. Перемешай и разложи по тарелкам. Если каша густая, добавь ложку горячей воды."],[2,8,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[130,"0123","Домашний лимонад",{"lemon":1,"sugar":25},"Здесь лимоны в жизни пригодились буквально.",["Налей в жаропрочную кружку по 50 мл горячей воды на порцию, всыпь сахар и размешивай до полного растворения.","Вымой лимон, разрежь поперёк. Выжми сок в кувшин через сито, чтобы задержать косточки.","Влей сахарный сироп и по 300 мл холодной питьевой воды на порцию. Перемешай и попробуй. Если кисло, добавь воды."],[3,3,2],"Можно пить сразу или охладить в холодильнике 30 минут."],
[131,"0123","Макароны с томатной глазурью",{"m":90,"ketchup":25},"Закроем дверь, чтобы итальянцы не видели.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","В кастрюле размешай кетчуп с двумя ложками отвара на порцию до однородного соуса.","Верни макароны и прогрей на слабом огне, постоянно помешивая, пока соус не покроет пасту."],[6,10,1,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[132,"0123","Макароны с маслом",{"m":90,"butter":15},"Рецепт, с которого начиналась самостоятельная жизнь.",["Вскипяти около 1 л воды на каждые 100 г макарон. Засыпь макароны в кипящую воду, перемешай, чтобы они не слиплись.","Вари при умеренном кипении. Начни пробовать через 8 минут, точное время смотри на пачке. Когда середина станет мягкой, отлей немного отвара в чашку и слей остальную воду через дуршлаг.","Верни макароны в тёплую кастрюлю и добавь сливочное масло небольшими кубиками.","Не включая плиту, перемешай с ложкой отвара до полного растворения масла."],[6,10,1,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[133,"0123","Пюре со сливочным маслом",{"p":250,"butter":18},"Блендер убери. Нам нужно пюре, а не клей.",["Вымой и очисти картофель, нарежь кубиками по 2 см. Залей в кастрюле холодной водой на 2 см выше кусочков.","Вскипяти и вари на умеренном огне 15–18 минут. Вилка должна входить без усилия. Отлей немного отвара в чашку, остальное слей.","Нарежь сливочное масло небольшими кусочками. Выложи на горячий картофель и дай подтаять.","Пока картофель горячий, разомни толкушкой. По ложке добавляй отвар и перемешивай до мягкой однородной массы. Блендер здесь сделает пюре клейким."],[5,18,1,3],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[134,"0123","Жареная картошка",{"p":250,"oil":12},"Очень важно не проверять готовность всей сковородой.",["Очисти и вымой картошку. Нарежь соломкой толщиной около 7 мм, ополосни в холодной воде и тщательно обсуши полотенцем.","На среднем огне нагрей растительное масло. Когда оно станет текучим, выложи сухой картофель без горки.","Оставь без крышки и не мешай первые 4–5 минут. Когда снизу появится корочка, переверни широкой лопаткой.","Продолжай жарить ещё 12–15 минут, переворачивая каждые 3–4 минуты. Проверь самый толстый брусочек вилкой, внутри он должен быть мягким."],[5,2,5,13],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[135,"0123","Рис с соевым соусом",{"r":75,"soy":10},"Три движения лопаткой, и рис уже с характером.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","Разведи соевый соус таким же количеством тёплой воды.","Полей горячий рис сначала половиной соуса, разрыхли вилкой и попробуй. Добавь оставшийся соус по вкусу."],[3,17,5,1,1],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[136,"0123","Курица с картошкой",{"chicken":160,"p":200},"Всё в одном конверте. Ответного письма не потребуется.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Очисти и нарежь картофель кубиками по 2 см. Разложи в форме, добавь по 2 ложки воды на порцию. Накрой фольгой.","Запекай 15 минут. На отдельной доске нарежь куриное филе кусочками по 3 см, затем вымой руки, доску и нож.","Сними фольгу от себя, добавь к картофелю курицу и перемешай. Запекай ещё 20–25 минут. Картофель должен стать мягким, курица прогреться внутри до 74 °C."],[12,6,15,23],"Дай блюду постоять в форме 3 минуты и подавай."],
[137,"0123","Рис с курицей",{"chicken":160,"r":70},"Самое сложное — не поднимать крышку каждые двадцать секунд.",["Промой рис в сите и переложи в кастрюлю. Для обычного длиннозёрного риса возьми примерно две части воды на одну часть риса по объёму. Если на пачке указана другая пропорция, следуй ей.","Доведи до кипения. Убавь огонь до минимума и вари под крышкой около 15–17 минут или по инструкции на пачке. Зёрна должны стать мягкими, вода впитаться.","Выключи плиту, оставь рис под крышкой на 5 минут и разрыхли вилкой.","На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной около 1 см. Вымой руки, нож и доску.","Прогрей антипригарную сковороду на среднем огне 1 минуту. Выложи курицу в один слой. Если места мало, готовь партиями.","Обжаривай полоски 3 минуты, переверни и добавь 2 ложки воды. Накрой и готовь ещё 4–6 минут. Проверь термометром самую толстую часть, внутри нужно 74 °C. При необходимости готовь ещё по минуте.","Переложи на чистую тарелку и оставь на 3 минуты, чтобы сок остался внутри мяса.","Выложи рис в сковороду, где жарилась курица. Добавь 2 ст. л. воды на порцию, перемешай со сковородочным соком и прогрей 2 минуты. Разложи по тарелкам и выложи сверху полоски филе."],[3,17,5,4,1,8,3,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[138,"0123","Гречка с курицей",{"chicken":160,"buck":70},"Ужин и завтрашний обед помещаются в одной сковороде.",["Перебери гречку, промой в сите, дай воде стечь. На каждую чашку крупы отмерь 2 чашки горячей воды.","Залей крупу водой, доведи до кипения и убавь нагрев. Вари под крышкой 15–17 минут до мягкости. На дне не должно остаться воды.","Выключи плиту. Подожди под крышкой 5 минут и разрыхли вилкой.","На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной около 1 см. Вымой руки, нож и доску.","Прогрей антипригарную сковороду на среднем огне 1 минуту. Выложи курицу в один слой. Если места мало, готовь партиями.","Обжаривай полоски 3 минуты, переверни и добавь 2 ложки воды. Накрой и готовь ещё 4–6 минут. Проверь термометром самую толстую часть, внутри нужно 74 °C. При необходимости готовь ещё по минуте.","Переложи на чистую тарелку и оставь на 3 минуты, чтобы сок остался внутри мяса.","Выложи гречку в сковороду, где жарилась курица. Добавь 2 ст. л. воды на порцию, перемешай со сковородочным соком и прогрей 2 минуты. Разложи по тарелкам и выложи сверху полоски филе."],[3,17,5,4,1,8,3,2],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[139,"0123","Салат из моркови и яблока",{"carrot":1,"apple":1},"В детстве за это ещё хвалили. Мы тоже хвалим.",["Вымой и очисти морковь. Натри на средней тёрке в салатник.","Вымой яблоко, разрежь и удали семечки. Натри на той же тёрке вместе с кожурой.","Перемешай морковь с яблоком и соком, который выделился при натирании."],[2,2,1],"Лучше есть сразу, тёртое яблоко быстро темнеет."],
[140,"0123","Хрустящий капустный салат",{"cabbage":150,"carrot":1},"Капусте массаж, тебе салат.",["Сними верхние листья капусты, вырежи кочерыжку. Положи кусок плоским срезом на доску и нашинкуй короткими полосками шириной 3 мм.","Переложи капусту в глубокую миску и слегка помни чистыми руками до появления сока.","Очисти морковь и натри на крупной тёрке. Смешай с капустой и соком на дне миски."],[3,2,3],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[141,"0123","Банан с арахисовой пастой",{"b":1,"nut":20},"Мини-сэндвичи, которым не нужен хлеб.",["Очисти банан и нарежь кружками толщиной 1 см. Перемешай пасту в банке до однородности.","Положи на половину кружков понемногу арахисовой пасты.","Накрой оставшимися кусочками банана и слегка прижми."],[2,2,1],"Подавай сразу, чтобы банан не потемнел."],
[142,"0123","Творог со сметаной",{"curd":160,"cream":30},"Тот самый случай, когда лень дала хороший результат.",["Слей лишнюю сыворотку с творога, разомни крупные комки вилкой.","Добавь половину сметаны и разотри о стенки миски до мягкой консистенции.","Разложи по пиалам, сверху добавь оставшуюся сметану."],[1,1,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[143,"0123","Зелёный салат",{"greens":60,"u":1},"Хруст включён в стоимость.",["Промой листья салата в миске с прохладной водой. Обсуши на полотенце и порви на небольшие кусочки.","Вымой огурец, срежь кончики. Разрежь вдоль. Если серединка очень водянистая, убери семена чайной ложкой.","Нарежь огурцы полукружьями по 3 мм. Переложи к салату и аккуратно перемешай чистыми руками или двумя ложками."],[2,2,2],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[144,"0123","Оливье с курицей",{"chicken":45,"p":50,"carrot":0.2,"e":0.5,"pickle":0.5,"peas":25,"mayo":15,"dill":2},"Салатница — единица измерения Нового года. Начнём с одной.",["Вымой морковь и картофель. Нарежь их кубиками около 1 см. Подготовь чистую доску для готовых продуктов.","В одной кастрюле отвари овощи до мягкости, обычно 10–12 минут после закипания. В другой залей куриное филе водой и вари при тихом кипении 15–20 минут. В середине куска должно быть 74 °C.","Положи яйца в воду и вари 10 минут после закипания. Охлади в холодной воде и очисти. Выложи овощи и готовую курицу на отдельные тарелки тонким слоем.","Порежь курицу и яйца кубиками размером с горошину. Так же нарежь маринованные огурцы. Слей рассол с горошка и поруби укроп.","Убери курицу и овощи в холодильник на 30 минут. Смешивай, когда они холодные.","Соедини охлаждённые продукты с яйцами, огурцами и горошком. Добавь майонез и укроп, перемешай снизу вверх."],[5,20,12,12,30,3],"Подавай холодным. Если готовишь с вечера, держи компоненты в холодильнике раздельно, майонез добавь перед подачей."],
[145,"0123","Канапе с черри и моцареллой",{"cherry":4,"mozz":30,"basil":2},"Четыре движения — и у помидора уже праздничный наряд.",["Промой помидоры и базилик, обсуши. Слей рассол с мини-моцареллы. Большие шарики нарежь кубиками по 1,5 см.","На каждую шпажку надень помидор, шарик сыра, сложенный лист базилика и ещё один помидор. Сделай две шпажки на человека.","Поставь канапе на тарелку. Если черри круглые и катаются, срежь у нижнего помидора тонкий край."],[3,4,1],"Подавай сразу. Для гостей, которым неудобно есть со шпажек, собери салат из тех же продуктов."],
[146,"0123","Куриные бёдра с картофелем",{"thigh":1,"p":160,"garlic":0.5,"oil":8,"rosemary":1},"Пока духовка работает, у тебя есть законное время переодеться.",["Разогрей духовку до 200 °C. Вымой картофель, нарежь кусочками по 2–3 см. Очисти и измельчи чеснок. Сними с веточек розмарина листочки.","Смешай масло, чеснок и розмарин. Половиной смеси покрой картофель и разложи его на противне. Другой половиной смажь бёдра. Выложи курицу кожей вверх, оставив зазоры.","Запекай 40 минут на среднем уровне. Если противней два, через 20 минут поменяй их местами. В самой толстой части бедра вдали от кости должно быть 74 °C. Если нужно, допекай по 5 минут.","Проверь картошку вилкой. Если она ещё твёрдая, отложи готовую курицу на чистую тарелку и допеки картофель. Дай мясу отдохнуть 5 минут."],[12,7,40,5],"Подавай горячим с картофелем и соком с противня. На ночь оставлять не нужно."],
[147,"0123","Апельсиновое желе",{"juice":120,"orange":0.25,"gel":3},"Если кто-то потрясёт бокал и улыбнётся, значит, желе удалось.",["Отлей четверть холодного сока в миску. Рассыпь сверху желатин. Оставь набухать на 10 минут или на время, указанное на его упаковке.","Очисти апельсин, раздели на дольки и убери грубые плёнки. Разложи кусочки по небольшим стаканам.","Подогрей остальной сок в сотейнике до тёплого состояния. Сними с огня и размешай в нём набухший желатин до растворения. Не кипяти.","Разлей по стаканам поверх фруктов. Отправь в холодильник.","Охлаждай минимум 4 часа. При лёгком наклоне стакана середина должна держать форму."],[10,5,4,3,240],"Удобно сделать накануне. Оставь в холодильнике на ночь и достань перед подачей."],
[148,"0123","Салат с креветками и авокадо",{"shrimp":70,"avo":0.25,"u":0.5,"greens":30,"lemon":0.125,"oil":5},"Авокадо попалось спелое? Один праздничный сюрприз уже есть.",["Вымой салат, огурцы, авокадо и лимон. Обсуши листья. Нарежь огурцы полукружьями. Разморозь креветки заранее в холодильнике, если они замороженные.","Опусти сырые очищенные креветки в кипящую воду. Небольшие обычно готовы через 2–4 минуты, когда мякоть плотная и непрозрачная. Варёные подготовь по упаковке.","Слей воду и остуди креветки. У авокадо ложкой вынь косточку и мякоть, нарежь кубиками. Выжми сок лимона и смешай с маслом.","Порви листья в миску. Добавь огурец, авокадо и остывшие креветки, полей заправкой. Дважды аккуратно перемешай."],[5,4,5,3],"Подавай сразу, пока листья хрустят."],
[149,"0123","Тарталетки с тунцом",{"tart3":2,"f":45,"u":0.25,"cheesec":20},"Корзиночкам положено хрустеть. Поэтому у начинки поздний выход.",["Слей жидкость с тунца. Отдели крупные кусочки вилкой и разомни до мелких хлопьев.","Вымой огурец, срежь кончики и нарежь кубиками по 4 мм. Если сердцевина водянистая, вынь её чайной ложкой. Отложи немного кубиков для украшения.","Соедини тунец, творожный сыр и оставшийся огурец. Перемешай ложкой. Должна получиться густая масса, которая не стекает.","Наполни каждую тарталетку ложкой смеси, положи сверху оставшиеся кусочки огурца."],[2,4,3,3],"Начинку можно охладить заранее. Заполняй тарталетки за 5–10 минут до подачи."],
[150,"0123","Лосось с лимоном и брокколи",{"fish":160,"broccoli":120,"lemon":0.25,"oil":6},"Лимон выглядит нарядно и заодно работает соусом.",["Разогрей духовку до 200 °C. Вымой брокколи, раздели на небольшие соцветия. Лимон вымой, нарежь тонкими кружками. Проверь филе на кости.","Разложи брокколи и порционные куски рыбы в один слой в форме. Смажь маслом, положи на рыбу ломтики лимона.","Запекай 12–16 минут в зависимости от толщины кусков. Проверь середину филе. При 63 °C рыба легко делится на слои и готова к подаче. Если нужно, допекай по 2 минуты.","Дай рыбе постоять 3 минуты. Лопаткой перенеси на тарелки, рядом положи брокколи."],[12,5,15,3],"Подавай тёплым. Лимон можно выжать поверх рыбы."],
[151,"0123","Чизкейк с клубникой без выпечки",{"cookies":25,"butter":10,"cheesec":65,"creamwhip":30,"sugar":12,"berry":35,"gel":2},"Здесь готовит холодильник. Ты только занимаешь в нём полку.",["Подготовь стаканчики или разъёмную форму. Измельчи печенье в пакете скалкой. Растопи масло на слабом огне, перемешай с крошкой.","Прижми крошку ложкой ко дну и убери в холодильник. Залей желатин холодной питьевой водой по инструкции, обычно около 10 мл воды на порцию. Оставь на 10 минут.","В миске разотри сливочный сыр с сахаром. Влей холодные сливки, взбей 2–3 минуты до густого однородного крема.","Набухший желатин осторожно прогрей на водяной бане до растворения, без кипения. Смешай с двумя ложками крема, затем тонкой струёй введи в остальной крем и сразу размешай.","Разложи крем поверх основы. Разровняй, накрой и убери в холодильник.","Охлаждай не менее 6 часов, лучше всю ночь. Середина должна держать форму. Перед подачей вымой и обсуши клубнику, нарежь и положи сверху."],[8,10,5,5,3,360],"Подавай холодным. Для двух гостей удобнее собрать десерт в стаканах. Для десяти подойдёт разъёмная форма около 22 см."],
[152,"0123","Греческий салат",{"t":1,"u":0.5,"pepper":0.25,"feta":40,"olive":20,"oil":6},"Фета сама разберётся с солёностью. Сначала попробуй.",["Вымой овощи. Помидоры нарежь дольками, огурцы полукружьями. У перца удали семена, мякоть нарежь широкими полосками.","Слей рассол с маслин и феты. Нарежь фету кубиками со стороной 1,5 см.","Перемешай овощи с маслом и маслинами. Добавь фету сверху, чтобы она сохранила форму."],[5,3,2],"Сразу на стол. Если заправить заранее, овощи дадут много сока."],
[153,"0123","Рулетики из ветчины с сыром",{"ham":45,"c":25,"garlic":0.2,"mayo":10},"Первые два рулетика могут исчезнуть во время сборки. Такое бывает.",["Натри твёрдый сыр на мелкой тёрке, чеснок измельчи. Ветчину нарежь тонкими широкими ломтиками, по два на человека.","Перемешай сыр, чеснок и майонез. Начинка должна держаться на ложке.","Выложи полоску начинки вдоль одного края каждого ломтика ветчины. Сверни от этого края в рулет и положи швом вниз.","Охлади под крышкой 15 минут, чтобы начинка стала плотнее."],[4,2,4,15],"Подавай прохладными. Перед застольем держи в холодильнике."],
[154,"0123","Свиная вырезка с яблоками",{"porkfil":180,"apple":0.5,"oil":6,"rosemary":1},"Мясу после духовки полагается отдых. Повару тоже.",["Разогрей духовку до 200 °C. Вымой яблоки, удали сердцевину и нарежь дольками. Сними листочки розмарина.","Обсуши целую вырезку, смажь маслом и посыпь розмарином. Если кусков несколько, оставь между ними место. Разложи вокруг яблоки.","Запекай 20–30 минут. Измерь температуру в центре самого толстого куска. Нужно не меньше 63 °C. Если меньше, допекай по 3–5 минут.","Переложи на чистую доску и оставь минимум на 7 минут. Нарежь поперёк волокон ломтиками по 1 см."],[12,5,25,7],"Подай с запечёнными яблоками и соком из формы."],
[155,"0123","Шоколадный торт с ягодами",{"cookies":40,"milk":25,"cake":40,"creamwhip":40,"berry":40},"Самое сложное в этом торте — оставить его до утра.",["Мелко поруби шоколад. Нагрей сливки до первых маленьких пузырьков по краям, сними с огня и залей ими шоколад.","Подожди 2 минуты и размешай от центра до однородного крема.","Дай крему немного загустеть. Застели форму пищевой плёнкой. На двоих можно взять две небольшие креманки.","Налей молоко в блюдце. Окунай каждое печенье на секунду и выкладывай слоем. Сверху распредели тонкий слой шоколадного крема. Повторяй, пока ингредиенты не закончатся. Верх покрой кремом.","Закрой форму и поставь в холодильник на 8 часов. Печенье пропитается, а крем застынет.","Перед подачей вымой и обсуши ягоды. Разрежь клубнику пополам и разложи поверх торта."],[6,3,15,10,480,5],"Сделай вечером и оставь в холодильнике на ночь. Нарезай холодным ножом."],
[156,"0123","Клюквенный морс",{"cran":55,"sugar":12},"Морс яркий. Белая футболка может взять выходной.",["Перебери и промой клюкву. Положи в сотейник и слегка раздави ложкой.","Добавь по 250 мл питьевой воды на человека и сахар. Доведи до кипения, убавь нагрев и вари 5 минут.","Сними с огня и настаивай под крышкой 20 минут. Процеди, слегка прижимая ягоды ложкой."],[4,10,20],"Можно подать тёплым или охладить в холодильнике. На ночь оставлять необязательно."],
[157,"0123","Клубничный лимонад",{"berry":70,"lemon":0.25,"sugar":10},"Графин выглядит так, будто теперь у тебя собственная терраса.",["Вымой клубнику и лимон. Удали хвостики у ягод, отложи несколько ломтиков лимона для подачи.","Раствори сахар в небольшом количестве тёплой воды. Разомни клубнику, выжми сок лимона без косточек.","Смешай всё в кувшине, доведи объём водой примерно до 300 мл на гостя. Положи ломтики лимона.","Убери в холодильник на полчаса."],[3,4,2,30],"Подавай охлаждённым, перед разливом перемешай."],
[158,"0123","Апельсиновый пунш без алкоголя",{"juice":220,"orange":0.3,"sticks":0.2},"Если дома пахнет праздником, значит, корица уже на работе.",["Вымой апельсин. Нарежь тонкими кружками и убери косточки.","Налей сок в кастрюлю. Добавь по 50 мл питьевой воды на гостя, апельсин и палочки корицы. Прогревай на слабом огне до появления пара, не кипяти.","Накрой и дай настояться 10 минут. Убери корицу."],[3,8,10],"Подавай тёплым в термостойких кружках. Кипяток в холодный стеклянный кувшин не наливай."],
[159,"0123","Тыква с грибами и фетой",{"pumpkin":220,"mushroom":120,"feta":45,"oil":6},"Тыква превращается в ужин задолго до полуночи.",["Разогрей духовку до 200 °C. Очисти тыкву, убери семечки, нарежь ломтиками толщиной 2 см. Грибы разрежь пополам.","Смешай тыкву с половиной масла, разложи в один слой на противне.","Запекай 15 минут. Смешай грибы с оставшимся маслом.","Добавь грибы к тыкве и запекай вместе ещё 15 минут до мягкости тыквы и готовности грибов.","Достань противень, раскроши сверху фету и дай постоять 3 минуты."],[12,4,15,15,3],"Подавай тёплой, можно сразу в форме."],
[160,"0123","Картофель с розмарином",{"p":160,"oil":6,"rosemary":1,"garlic":0.25},"За самую хрустящую дольку обычно идёт тихая борьба.",["Разогрей духовку до 210 °C. Хорошо вымой небольшие картофелины и разрежь пополам. Крупные нарежь дольками по 3 см.","Обсуши картофель. Перемешай с маслом и листочками розмарина. Разложи срезом вниз в один слой.","Выпекай 25 минут. Измельчи чеснок.","Переверни дольки, добавь чеснок и запекай ещё 10 минут. Вилка должна входить легко."],[12,4,25,10],"Подавай через 3 минуты после духовки, пока корочка хрустит."],
[161,"0123","Морковь и брокколи с лимоном",{"carrot":1,"broccoli":80,"lemon":0.125,"oil":5},"Эти овощи сошлись во вкусах, но у них разное расписание.",["Разогрей духовку до 200 °C. Очисти морковь и нарежь брусками толщиной 1 см. Раздели брокколи на небольшие соцветия.","Смешай морковь с половиной масла и запекай на противне 15 минут.","Добавь брокколи и оставшееся масло, перемешай. Запекай ещё 12–15 минут до мягкости.","Вымой лимон, выжми немного сока на горячие овощи и перемешай."],[12,15,15,2],"Подавай тёплыми. Можно запекать на отдельной полке вместе с горячим при той же температуре."],
[162,"0123","Фруктовый салат с клубникой",{"b":1,"berry":100},"Здесь главная опасность — съесть всё ещё у доски.",["Вымой клубнику, обсуши и убери хвостики. Разрежь ягоды на четвертинки.","Очисти бананы и нарежь кружками. Смешай с клубникой в миске."],[3,2],"Подавай сразу, чтобы бананы не потемнели."],
[163,"12","Куриные бёдра с хрустящей кожицей",{"thigh":2},"Для золотистой корочки нужен самый скучный ингредиент — сухое полотенце.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Достань бёдра из упаковки. Обсуши кожу одноразовым бумажным полотенцем. Положи на противень кожей вверх, оставив между кусками по 3 см. Вымой руки.","Поставь на среднюю полку на 35–45 минут. Проверь термометром самую толстую часть, не касаясь кости. Должно быть не менее 74 °C. При необходимости допекай по 5 минут.","Перенеси бёдра на чистую тарелку и оставь на 5 минут, не накрывая, чтобы сохранить корочку."],[12,4,40,5],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[164,"12","Свиная вырезка в духовке",{"porkfil":180},"Нарезай поперёк волокон. Это тот случай, когда идти против течения полезно.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Положи вырезку на отдельную доску, срежь жёсткую серебристую плёнку. Подверни тонкий конец под мясо, чтобы кусок был одинаковой толщины. Переложи на противень, вымой руки и доску.","Запекай 20–30 минут, проверяя середину куска с 20-й минуты. Внутри вырезки нужно минимум 63 °C. При необходимости верни мясо в духовку на несколько минут и снова измерь температуру.","Дай вырезке постоять на чистой доске не менее 6 минут. Нарежь поперёк ломтиками по 1 см, полей мясным соком."],[12,4,24,6],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[165,"0123","Печёные черри",{"cherry":10},"Размером с конфету и тоже умеют исчезать с тарелки.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Сними черри с ветки. Вымой, обсуши и проколи каждый помидор зубочисткой один раз. Выложи в небольшую форму для запекания.","Запекай 15–18 минут, пока кожица не сморщится и в форме не появится сок. Положи помидоры на тарелку и полей этим соком."],[12,3,16],"Оставь на 5 минут. Внутри помидоры горячее, чем кажется."],
[166,"0123","Какао на молоке",{"cocoa":8,"milk":220},"Сначала сделаем пасту. Иначе комочки тоже захотят уюта в кружке.",["Насыпь какао в небольшой сотейник. Влей по 2 столовые ложки холодного молока на порцию и разотри венчиком до гладкой пасты.","Понемногу добавь остальное молоко, постоянно помешивая. Нагрей на среднем огне до первых пузырьков у стенок.","Убавь огонь и провари 2 минуты, проводя венчиком по дну. Перелей в кружку."],[2,4,2],"Попробуй маленький глоток, когда какао слегка остынет."],
[167,"0123","Воздушные взбитые сливки",{"creamwhip":100},"Как только венчик оставляет волны, останавливайся. Масло у нас в другом рецепте.",["Возьми хорошо охлаждённые сливки жирностью 33%. Чистую миску и венчики поставь в холодильник на 10 минут.","Вылей сливки в миску и взбивай миксером на низкой скорости около минуты.","Повысь скорость до средней. Через 2–3 минуты выключи миксер и подними венчики. Если на поверхности остаются мягкие пики, крем готов. Если нет, взбивай ещё по 10 секунд."],[10,1,3],"Подавай сразу как крем к десерту. До подачи храни в холодильнике."],
[168,"0123","Шоколадные плитки с печеньем",{"cake":60,"cookies":25},"Ломать печенье руками — обязательная часть программы.",["Поломай печенье на кусочки размером с горошину. Отдельно поруби шоколад и положи в сухую жаропрочную миску.","Вскипяти в кастрюле немного воды и убавь нагрев. Поставь миску поверх кастрюли так, чтобы дно не касалось воды. Мешай до растворения шоколада. Сними миску прихваткой.","Всыпь крошку, перемешай и разровняй на пергаменте слоем 5–7 мм.","Убери в холодильник примерно на 45 минут. Когда шоколад затвердеет, сними бумагу и разломи плитку."],[3,6,2,45],"Можно есть сразу после застывания."],
[169,"0123","Тарталетки с сырным кремом",{"tart3":3,"cheesec":65},"Тарталетка — съедобная посуда. Изобретателю спасибо.",["Выложи сливочный творожный сыр в миску, размешай ложкой до гладкости.","Переложи в чистый пищевой пакет, срежь уголок шириной примерно 1 см. Если пакета нет, возьми две чайные ложки.","Разложи крем в готовые тарталетки одинаковыми порциями. Начни с краёв и двигайся по спирали к центру."],[2,2,2],"Наполняй перед подачей. От крема корзинки постепенно размокают."],
[170,"0123","Паста из маслин",{"olive":70},"Солонку можно отправить на выходной.",["Слей рассол в чашку. Разрежь маслины пополам и проверь, нет ли косточек.","Мелко поруби маслины ножом, затем разотри плоской стороной ложки или пробей в измельчителе короткими импульсами.","Чтобы паста легко размазывалась, подмешай до чайной ложки рассола на порцию."],[2,3,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[171,"0123","Желе из апельсинового сока",{"juice":160,"gel":3},"Соку сегодня положено стоять. Буквально.",["Отлей четверть холодного сока в миску и рассыпь сверху желатин. Подожди 10 минут или столько, сколько указано на упаковке.","Подогрей оставшийся сок в сотейнике до появления пара и сними с огня. Добавь набухший желатин, перемешай до растворения крупинок. Не кипяти.","Разлей по небольшим стаканчикам. Накрой и поставь в холодильник.","Охлаждай минимум 4 часа. При лёгком покачивании желе должно сохранять форму."],[10,5,2,240],"Подавай холодным. Удобно приготовить вечером и оставить в холодильнике до утра."],
[172,"0123","Помидоры с базиликом",{"t":2,"basil":4},"Как только порвёшь базилик, кухня на минуту переедет в Италию.",["Ополосни помидоры и веточки базилика, обсуши. Оторви мягкие листья от стеблей.","Удали у помидоров твёрдую часть возле плодоножки и нарежь их поперёк кружками по 5 мм. Разложи на тарелке внахлёст.","Порви крупные листья на две части, мелкие оставь целыми. Разложи поверх помидоров и полей соком, оставшимся на доске."],[2,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[173,"0123","Картофельные дольки с розмарином",{"p":250,"rosemary":2},"Духовка сейчас будет пахнуть как хороший ресторан.",["Разогрей духовку до 200 °C. Застели противень пергаментом.","Вымой картофель щёткой и нарежь дольками толщиной 2 см. Отвари дольки в уже кипящей воде 5 минут, воду слей.","Промой розмарин, сними листочки со стебля и мелко нарежь. Встряхни картофель в кастрюле, добавь розмарин, перемешай и разложи на пергаменте.","Запекай около 30 минут. Переверни через 15 минут. Вилка должна входить легко, а края стать румяными."],[12,5,3,30],"Подавай сразу, пока блюдо тёплое. Дополнительно выдерживать не нужно."],
[174,"0123","Тёплые яблоки с корицей",{"apple":1,"sticks":0.25},"Аромат пирога есть. Мыть форму из-под теста не придётся.",["Разогрей духовку до 180 °C. Застели противень пергаментом.","Вымой яблоки и удали сердцевину. Нарежь каждое на 8 долек, выложи в форму и добавь по 2 ст. л. воды на порцию. Положи между дольками корицу.","Запекай 20–25 минут до мягкости, один раз перемешай в середине. Щипцами убери палочки корицы."],[12,4,22],"Подожди 5 минут и подавай с тёплым соком из формы."],
[175,"0123","Клюквенный напиток без сахара",{"cran":55},"Сделай первый глоток поменьше. Клюква не стесняется своей кислинки.",["Промой клюкву и раздави ягоды толкушкой на дне кастрюли. Чтобы не было брызг, добавь пару ложек воды.","Влей 300 мл воды на порцию и доведи до кипения. Провари на слабом огне 3 минуты.","Сними с плиты и оставь под крышкой на 10 минут. Процеди через сито в жаропрочную посуду. При желании разбавь питьевой водой."],[3,8,12],"Пей тёплым или охлади в холодильнике."],
[176,"0123","Шоколадный йогурт",{"y":160,"cocoa":5},"Какао уже здесь. За сладость отвечает сам йогурт.",["Просей какао в миску через мелкое сито.","Добавь по столовой ложке натурального йогурта на порцию. Разотри ложкой все сухие комочки о стенку миски.","Постепенно добавь оставшийся йогурт и размешай до ровного цвета. Вкус будет шоколадным, с лёгкой горчинкой."],[1,2,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[177,"0123","Сливочная намазка с чесноком",{"cheesec":70,"garlic":0.5},"Сначала ползубчика. У чеснока обычно большие планы.",["Очисти чеснок, натри на самой мелкой тёрке или пропусти через пресс.","Разомни творожный сыр вилкой и вмешай половину измельчённого чеснока. Попробуй и добавь остальной по вкусу.","Накрой и убери на 5 минут в холодильник, чтобы вкус распределился."],[2,1,5],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[178,"0123","Черри с фетой",{"cherry":8,"feta":45},"Черри приготовились к фотосессии ещё на ветке.",["Вымой черри, оборви хвостики и разрежь каждый помидор пополам. Переложи в миску вместе с соком.","Достань фету из рассола и обсуши. Разломи на кусочки размером с половинку черри.","Посыпь помидоры фетой и аккуратно переверни смесь ложкой два раза, чтобы сыр не размазался."],[2,1,1],"Можно есть сразу. Если подаёшь позже, накрой и поставь в холодильник."],
[0,"0123","Лодочки из лаваша с яйцом",{"l":1,"e":2,"t":1,"c":50},"Лаваш опять согласился побыть тестом. И даже не попросил час на подъём.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Разрежь лаваш пополам. Подверни длинные края, защипни кончики и уложи обе лодочки в тесную форму, чтобы бортики не упали. Выложи помидоры и сыр, оставь углубление посередине.","Разбей по яйцу в каждую лодочку. Запекай 14–18 минут. Когда белок и желток станут плотными, достань и подхвати широкой лопаткой."],[10,2,2,4,16],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[0,"0123","Омлет с рваными кусочками лаваша",{"l":1,"e":2,"t":1,"c":50},"Лаваш опять согласился побыть тестом. И даже не попросил час на подъём.",["Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Разорви лаваш руками на квадратики со стороной около 3 см. Не складывай их стопкой, иначе они слипнутся.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","На среднем огне подсуши кусочки лаваша в антипригарной сковороде 2 минуты. Добавь помидоры с соком и помешивай ещё 2 минуты.","Залей яйцами и посыпь сыром. Закрой крышкой и готовь на слабом огне 5–7 минут, пока центр не схватится и не останется жидкого яйца."],[2,2,1,1,1,4,6],"Ешь сразу, пока блюдо тёплое."],
[1,"03","Ночная овсянка с бананом",{"o":50,"b":1,"y":150},"Спелый банан с крапинками сегодня самый ценный игрок.",["Очисти банан. Нарежь поперёк кружочками толщиной примерно с карандаш.","Разомни половину кружочков, перемешай с йогуртом и овсяными хлопьями быстрого приготовления. Сверху разложи остальные кружочки.","Закрой банку и поставь в холодильник на 8 часов. Утром перемешай ложкой. Плотные хлопья должны стать мягкими."],[1,2,480],"Достань утром из холодильника и подавай сразу."],
[1,"03","Овсяные лепёшки с йогуртом",{"o":50,"b":1,"y":150},"Спелый банан с крапинками сегодня самый ценный игрок.",["Очисти спелый банан. В широкой миске разомни вилкой в пюре, чтобы не осталось крупных кусочков.","Всыпь мелкие овсяные хлопья в пюре. Хорошо перемешай и оставь на 5 минут, чтобы впиталась влага.","Разогрей антипригарную сковороду на среднем огне. Выложи массу тонкими лепёшками и подсуши по 3–4 минуты с каждой стороны. Переворачивай, когда край станет золотистым.","Переложи лепёшки на тарелку. Сверху положи холодный йогурт. Ешь сразу, пока края хрустят."],[2,5,8,1],"Можно подавать сразу после последнего шага."],
[1,"03","Питьевой завтрак с хлопьями",{"o":50,"b":1,"y":150},"Спелый банан с крапинками сегодня самый ценный игрок.",["Очисти банан. Нарежь поперёк кружочками толщиной примерно с карандаш.","Залей мелкие хлопья быстрого приготовления тёплой питьевой водой из расчёта 100 мл на порцию. Подожди 5 минут до размягчения.","Добавь кружочки банана и весь йогурт к хлопьям. Пробей блендером минуту, перелей в стакан. Густоту регулируй водой по одной ложке."],[1,5,2],"Можно подавать сразу после последнего шага."],
[2,"12","Рисовые треугольники с тунцом",{"f":100,"r":70,"u":1},"Тунец уже приготовлен. Хоть кто-то из нас пришёл подготовленным.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Сними кастрюлю с огня и оставь под крышкой на 5 минут. Ещё тёплый рис слегка разомни ложкой, чтобы крупинки лучше слипались.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Вымой огурец, отрежь оба кончика. Нарежь кружочками толщиной 2–3 мм.","Смочи руки. Расплющи горсть тёплого риса, положи в центр чайную ложку тунца и накрой ещё ложкой риса. Сожми ладонями в треугольник. Повтори с остальным рисом. Подай с кружочками огурца и оставшейся рыбой."],[2,19,5,1,2,5],"Можно подавать сразу после последнего шага."],
[2,"12","Холодный рисовый суп с огурцом",{"f":100,"r":70,"u":1},"Тунец уже приготовлен. Хоть кто-то из нас пришёл подготовленным.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Разложи рис тонким слоем по широкой чистой тарелке и сразу поставь в холодильник. Дай остыть около 15 минут, чтобы он не нагревал суп.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Вымой огурец, убери кончики. Разрежь вдоль на пластины, затем на полоски. Собери по несколько полосок вместе и поперёк нарежь кубиками по 5 мм.","Разложи охлаждённый рис, огурец и тунец по глубоким тарелкам. Влей по 150 мл холодной питьевой воды. Слегка разотри часть рыбы ложкой, перемешай и подавай сразу."],[2,19,15,1,2,3],"Можно подавать сразу после последнего шага."],
[2,"12","Рисовые лепёшки под тунцом",{"f":100,"r":70,"u":1},"Тунец уже приготовлен. Хоть кто-то из нас пришёл подготовленным.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Сними кастрюлю с огня и оставь под крышкой на 5 минут. Ещё тёплый рис слегка разомни ложкой, чтобы крупинки лучше слипались.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Вымой огурец, отрежь оба кончика. Нарежь кружочками толщиной 2–3 мм.","Смочи ладони и слепи из риса плоские кружки толщиной 1 см. На антипригарной сковороде на среднем огне подрумянь их 4 минуты с каждой стороны.","Переложи на тарелку. На каждый рисовый кружок положи тунца и ломтик огурца. Ешь, пока основание хрустит."],[2,19,5,1,2,9,2],"Можно подавать сразу после последнего шага."],
[3,"012","Картофельная фриттата",{"p":250,"c":40,"e":1},"Если сыр чуть вытечет, у повара появится личная хрустящая премия.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Вымой и очисти картошку. Отрежь маленький ломтик для устойчивости, положи на срез и нарежь пластинами толщиной 3–4 мм.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Разложи картофель в небольшой сковороде, влей 3 ложки воды на порцию. Накрой и туши на среднем огне до мягкости, около 10 минут. Если сухо, подлей ещё ложку воды.","Влей яйца, присыпь сыром и накрой. Готовь на слабом огне 6–8 минут. Центр должен схватиться по всей толщине. Нарежь клиньями."],[2,3,1,1,10,7],"Можно подавать сразу после последнего шага."],
[3,"012","Драники с сырной серединкой",{"p":250,"c":40,"e":1},"Если сыр чуть вытечет, у повара появится личная хрустящая премия.",["Вымой и очисти картошку, натри крупно. Переложи в чистое полотенце и отожми над раковиной, чтобы вода не мешала образоваться корочке.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Перемешай тёртый картофель с яйцом. Выложи по столовой ложке на антипригарную сковороду, посыпь сыром и спрячь его под вторым слоем картошки. Толщина лепёшки до 1,5 см.","Жарь на умеренном огне 5 минут, переверни лопаткой и готовь ещё 7 минут под крышкой. Проверь середину. Картофель мягкий, яйцо полностью схватилось, сыр тянется."],[4,2,1,1,3,12],"Можно подавать сразу после последнего шага."],
[3,"012","Картофельные гнёзда с яйцом",{"p":250,"c":40,"e":1},"Если сыр чуть вытечет, у повара появится личная хрустящая премия.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой и очисти картошку, натри крупно. Переложи в чистое полотенце и отожми над раковиной, чтобы вода не мешала образоваться корочке.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Выложи картофель в силиконовые формочки. Прижми ко дну и стенкам, оставь выемку для яйца. Запекай 15 минут, до золотистых краёв.","Посыпь углубления сыром, разбей в каждое по яйцу. Верни в духовку на 12–16 минут, до плотного белка и желтка. Поддень ложкой."],[10,4,2,15,15],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[4,"012","Томатный суп с яичными нитями",{"e":2,"t":2},"Наконец-то нашлось применение тому самому очень спелому помидору.",["Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Выложи помидоры с соком в сотейник, добавь две ложки воды на порцию. Туши под крышкой 6 минут на среднем огне. Раздави размякшие кусочки ложкой и прогрей без крышки ещё 2 минуты.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Влей к томатам 150 мл воды на порцию, доведи до слабого кипения. Медленно вливай яйца, помешивая по кругу. Подержи 2 минуты после появления плотных светлых нитей. Жидкого яйца остаться не должно."],[2,8,1,1,5],"Ешь сразу, пока блюдо тёплое."],
[4,"012","Запечённые томаты с яйцом",{"e":2,"t":2},"Наконец-то нашлось применение тому самому очень спелому помидору.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой помидоры. Срежь верхушки и ложкой вынь мякоть вместе с семенами. Оставь стенки толщиной 5 мм. Мякоть мелко поруби и сохрани отдельно.","Расставь помидоры в форме. На дно формы выложи вынутую мякоть. Разбей в каждый помидор по яйцу, лишний белок вылей в форму рядом.","Запекай 17–22 минуты до плотного белка и желтка. Если центр жидкий, верни ещё на 2 минуты. Выложи на тарелку вместе с томатным соусом из формы."],[10,3,3,19],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[4,"012","Салат из помидоров и яиц",{"e":2,"t":2},"Наконец-то нашлось применение тому самому очень спелому помидору.",["Уложи яйца в кастрюлю одним слоем. Налей холодную воду на 2 см выше скорлупы. На среднем огне дождись первых устойчивых пузырьков.","Убавь огонь, чтобы яйца не бились о стенки. С момента закипания отсчитай 10 минут для плотного желтка.","Ложкой переложи яйца в миску с холодной водой на 3 минуты. Если вода стала тёплой, смени её.","Постучи скорлупой о стол, слегка прокатай яйцо под ладонью. Сними скорлупу и плёнку с тупого конца. Ополосни от осколков.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Нарежь яйца дольками. Одну дольку разотри с томатным соком прямо в миске. Положи помидоры и остальные дольки, осторожно переверни ложкой."],[5,10,3,2,2,2],"Можно подавать сразу после последнего шага."],
[5,"12","Суп с макаронами и тунцом",{"m":80,"f":100,"t":1},"Макароны любят компанию. Сегодня к ним заглянул тунец.",["Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Залей помидоры 350 мл воды на порцию и доведи до кипения. Всыпь макароны, сразу помешай. Вари до мягкости, обычно 8–10 минут, сверься с пачкой.","Положи кусочки тунца в кипящий суп. Дай снова закипеть, убавь нагрев и подержи ещё минуту. Разливай, пока макароны держат форму."],[2,1,15,2],"Ешь сразу, пока блюдо тёплое."],
[5,"12","Хрустящая запеканка с тунцом",{"m":80,"f":100,"t":1},"Макароны любят компанию. Сегодня к ним заглянул тунец.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Перемешай макароны, тунца, помидоры с соком и 2 ложки отвара на порцию. Разложи в неглубокой форме, запекай 15 минут, до горячего центра и золотистых краёв."],[10,5,10,1,1,2,15],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[5,"12","Макароны с кремом из тунца",{"m":80,"f":100,"t":1},"Макароны любят компанию. Сегодня к ним заглянул тунец.",["Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Разотри вилкой две трети тунца с 2 ложками отвара на порцию. Перемешай с горячими макаронами и оставшимся тунцом. Разложи сверху свежие томаты."],[5,10,1,1,2,3],"Ешь сразу, пока блюдо тёплое."],
[6,"03","Чашечки из лаваша с огурцом",{"l":1,"u":1,"c":50},"Здесь хрустят и огурец, и лаваш. На тихий перекус не рассчитывай.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Разрежь лаваш на квадраты со стороной 10 см. Чуть смочи водой, вдави в формы для маффинов, оставив края снаружи. Запекай 6–8 минут до ломких краёв. Вынь и остуди минуту.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Вымой огурец, убери кончики. Разрежь вдоль на пластины, затем на полоски. Собери по несколько полосок вместе и поперёк нарежь кубиками по 5 мм.","Разложи в чашечки сыр, затем огурец. Подавай сразу, пока сок не размочил хрустящее дно."],[10,9,2,2,2],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[6,"03","Тёплый лаваш с огуречной соломкой",{"l":1,"u":1,"c":50},"Здесь хрустят и огурец, и лаваш. На тихий перекус не рассчитывай.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Вымой огурец, срежь кончики. Нарежь вдоль пластинками толщиной 3 мм, а их вдоль узкими брусочками. Длина одного брусочка около 6 см.","Расправь лаваш на сухой сковороде. Рассыпь сыр ровно и прогрей на слабом огне под крышкой 3 минуты. Сними с плиты, выложи холодную огуречную соломку, разрежь на четвертинки."],[2,3,4],"Можно подавать сразу после последнего шага."],
[6,"03","Салат с рваными гренками",{"l":1,"u":1,"c":50},"Здесь хрустят и огурец, и лаваш. На тихий перекус не рассчитывай.",["Разорви лаваш руками на квадратики со стороной около 3 см. Не складывай их стопкой, иначе они слипнутся.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Вымой огурец, срежь кончики. Овощечисткой сними длинные тонкие ленты вдоль всего огурца. Мягкую сердцевину мелко нарежь.","Выложи лаваш на сухую сковороду одним слоем. На среднем огне помешивай 2–3 минуты до румяных пятнышек, сними на тарелку.","Сверни ленты огурца свободными петлями, добавь нарезанную сердцевину и сыр. Сверху рассыпь сухарики из лаваша. Перемешай прямо перед едой."],[1,2,3,3,2],"Можно подавать сразу после последнего шага."],
[7,"03","Бананово-овсяное печенье",{"o":60,"b":1},"Один спелый банан берёт на себя всю работу кондитера.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Очисти спелый банан. В широкой миске разомни вилкой в пюре, чтобы не осталось крупных кусочков.","Смешай пюре с овсяными хлопьями. Оставь на 5 минут. Ложкой разложи на пергаменте кружки размером с дно стакана и слегка приплюсни.","Пеки 15–18 минут. Когда края потемнеют, вынь противень и дай печенью окрепнуть на нём 5 минут."],[10,2,5,17],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[7,"03","Банановая гранола",{"o":60,"b":1},"Один спелый банан берёт на себя всю работу кондитера.",["Очисти спелый банан. В широкой миске разомни вилкой в пюре, чтобы не осталось крупных кусочков.","Смешай хлопья и пюре, разотри вилкой в мелкие комочки. Подсушивай на сухой сковороде при слабом нагреве 10–12 минут, постоянно переворачивая. Сними и остуди 3 минуты, чтобы гранола хрустела."],[2,15],"Можно подавать сразу после последнего шага."],
[7,"03","Холодный банановый пудинг",{"o":60,"b":1},"Один спелый банан берёт на себя всю работу кондитера.",["Очисти банан. Нарежь поперёк кружочками толщиной примерно с карандаш.","Залей хлопья 180 мл воды на порцию. Доведи до кипения и вари на слабом огне до мягкости по инструкции на пачке. Помешивай со дна.","Сними с огня, переложи кашу в высокий стакан для погружного блендера. Добавь банан. Погрузи насадку полностью, пробей до однородности и выключи перед тем, как вынуть.","Перелей в порционные чашки, накрой и поставь в холодильник на час. Готовый пудинг медленно сползает с ложки."],[1,8,2,60],"Можно подавать сразу после последнего шага."],
[8,"023","Запечённые яичные облака",{"e":2,"c":40},"Сыр тянется, завтрак затягивается. Всё по плану.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Разбей яйца по одному. Чистым разделителем над сухой миской отдели белки. Желтки оставь целыми в отдельных маленьких чашках. Капля желтка в белках помешает взбиванию.","На средней скорости взбей белки миксером 3–4 минуты. При поднятии выключенного венчика должна оставаться острая верхушка, которая не падает.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Лопаткой снизу вверх вмешай сыр в пену. На противне с пергаментом сделай по холмику на каждый желток, в центре ложкой сделай ямку.","Подсуши холмики в духовке 5 минут, чтобы они держали форму.","В каждую ямку переложи по желтку. Запекай до плотного желтка, ещё 7–10 минут. Снимай лопаткой."],[10,3,4,2,2,5,9],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[8,"023","Яичный салат с сыром",{"e":2,"c":40},"Сыр тянется, завтрак затягивается. Всё по плану.",["Уложи яйца в кастрюлю одним слоем. Налей холодную воду на 2 см выше скорлупы. На среднем огне дождись первых устойчивых пузырьков.","Убавь огонь, чтобы яйца не бились о стенки. С момента закипания отсчитай 10 минут для плотного желтка.","Ложкой переложи яйца в миску с холодной водой на 3 минуты. Если вода стала тёплой, смени её.","Постучи скорлупой о стол, слегка прокатай яйцо под ладонью. Сними скорлупу и плёнку с тупого конца. Ополосни от осколков.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Разрежь яйца. Желтки разомни с чайной ложкой воды на порцию до крема, белки наруби кубиками. Смешай желтковый крем, белки и сыр."],[5,10,3,2,2,3],"Можно подавать сразу после последнего шага."],
[8,"023","Сырная лепёшка с глазуньей",{"e":2,"c":40},"Сыр тянется, завтрак затягивается. Всё по плану.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Рассыпь сыр тонким кругом на холодной антипригарной сковороде. Нагревай на среднем огне, пока по краям не появятся пузырьки.","Разбей яйца в центр. Убавь нагрев, накрой и готовь 6–8 минут, до плотного белка и желтка. Выключи, минуту подожди и поддень золотистый край лопаткой."],[2,2,7],"Можно подавать сразу после последнего шага."],
[9,"123","Карпаччо из огурца и помидоров",{"u":1,"t":2},"В этот раз огурец с помидором решили выйти за пределы салатницы.",["Вымой помидоры, вырежи плодоножку. Острым ножом нарежь поперёк тонкими кружками. Собери сок с доски.","Вымой огурец, отрежь оба кончика. Нарежь кружочками толщиной 2–3 мм.","Чередуя помидор и огурец, выложи тонкие ломтики по спирали внахлёст. Сбрызни соком помидоров и дай постоять 2 минуты."],[2,2,2],"Можно подавать сразу после последнего шага."],
[9,"123","Огуречные чашечки с томатами",{"u":1,"t":2},"В этот раз огурец с помидором решили выйти за пределы салатницы.",["Вымой огурец, нарежь поперёк цилиндрами высотой 3 см. Чайной ложкой вынь сердцевину, оставив дно толщиной 5 мм.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Поруби огуречную мякоть, смешай с помидорами. Положи по ложке смеси в каждую чашечку, остаток выложи рядом как соус."],[3,2,2],"Можно подавать сразу после последнего шага."],
[9,"123","Печёные помидоры с огуречной лентой",{"u":1,"t":2},"В этот раз огурец с помидором решили выйти за пределы салатницы.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Разрежь вымытые помидоры пополам и убери плодоножки. Разложи срезом вверх в форме. Запекай 18–22 минуты, пока края не сморщатся и не пойдёт сок.","Вымой огурец, срежь кончики. Овощечисткой сними длинные тонкие ленты вдоль всего огурца. Мягкую сердцевину мелко нарежь.","Остуди томаты до тёплого состояния. Выложи на каждый по завитку огурца и полей соком из формы. Сердцевину добавь рядом."],[10,20,3,2],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[10,"12","Рёшти из картофеля",{"p":300},"Картошка уже шестой раз за неделю меняет образ. А ты говоришь, нечего надеть.",["Вымой и очисти картошку, натри крупно. Переложи в чистое полотенце и отожми над раковиной, чтобы вода не мешала образоваться корочке.","Прижми картофель лопаткой к сухой антипригарной сковороде слоем в 1 см. Жарь под крышкой на умеренном огне 8 минут. Широкой лопаткой переверни частями, подрумянь без крышки 7–8 минут. В середине картошка должна быть мягкой."],[4,16],"Ешь сразу, пока блюдо тёплое."],
[10,"12","Картошка гармошкой",{"p":300},"Картошка уже шестой раз за неделю меняет образ. А ты говоришь, нечего надеть.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой картофель. Положи между двумя деревянными палочками. Сделай поперечные надрезы через 3 мм, не дорезая до конца. Палочки остановят нож.","Запекай на пергаменте разрезами вверх 45–55 минут. Готовая картошка раскрывается веером, нож доходит до середины без усилия."],[10,5,50],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[10,"12","Картофельный крем-суп",{"p":300},"Картошка уже шестой раз за неделю меняет образ. А ты говоришь, нечего надеть.",["Вымой и очисти картофель. Нарежь его ровными кубиками со стороной примерно 2 см, чтобы все сварились одновременно.","Залей картофель водой на палец выше кусочков. Доведи до кипения и вари 15 минут при слабом бурлении. Вилка должна входить без усилия. Сохрани кружку отвара, остальное слей.","Разомни горячую картошку толкушкой. По две ложки подливай отвар и размешивай до густоты жидкой сметаны. Прогрей ещё минуту, не взбивая блендером."],[4,20,3],"Ешь сразу, пока блюдо тёплое."],
[11,"12","Запечённые макароны под сырной корочкой",{"m":90,"c":50},"Если сыр потянулся за вилкой до самой кухни, всё получилось.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Смешай тёплые макароны с половиной сыра и двумя ложками отвара на порцию. Выложи в форму, присыпь остальным сыром. Запекай до золотистой корочки и горячей середины, около 15 минут."],[10,5,10,1,2,15],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[11,"12","Паста с сырными чипсами",{"m":90,"c":50},"Если сыр потянулся за вилкой до самой кухни, всё получилось.",["Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","На сухой антипригарной сковороде разложи сыр тонкими кругами. Грей на среднем огне 2–3 минуты до золотистого края. Переложи лопаткой на пергамент и остуди до хруста.","Разломи половину чипсов и перемешай с макаронами и ложкой горячего отвара. Поставь оставшиеся чипсы сверху перед подачей."],[5,10,1,2,5,2],"Ешь сразу, пока блюдо тёплое."],
[11,"12","Сырный суп с макаронами",{"m":90,"c":50},"Если сыр потянулся за вилкой до самой кухни, всё получилось.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","На порцию вскипяти 400 мл воды. Всыпь макароны и вари по инструкции на упаковке до мягкости, примерно 10 минут. Не сливай воду.","Сними с плиты. Маленькими щепотками всыпай сыр, энергично размешивая между порциями. Подавай, когда сыр расплавится и слегка загустит бульон."],[2,14,3],"Ешь сразу, пока блюдо тёплое."],
[12,"03","Замороженный йогурт с бананом",{"y":200,"b":1},"Банан в роли десерта. На кастинг сахар можно не звать.",["Очисти банан. Нарежь поперёк кружочками толщиной примерно с карандаш.","Разложи банан на пергаменте в один слой и отправь в морозильную камеру на 2,5 часа. Кружочки должны стать твёрдыми.","Дай банану чуть оттаять 2 минуты. В чаше блендера, рассчитанного на замороженные фрукты, соедини его с йогуртом. Измельчай импульсами до мягкого мороженого."],[1,150,3],"Дай десерту постоять несколько минут при комнатной температуре и сразу подавай."],
[12,"03","Банановые медальоны в йогурте",{"y":200,"b":1},"Банан в роли десерта. На кастинг сахар можно не звать.",["Очисти банан. Нарежь поперёк кружочками толщиной примерно с карандаш.","Обмакни каждый кружок в густой йогурт, выложи на пергамент. Остатки йогурта распределяй чайной ложкой по верху кружков.","Замораживай 2 часа. Перед подачей дай постоять 3 минуты, чтобы серединка слегка размягчилась."],[1,4,120],"Дай десерту постоять несколько минут при комнатной температуре и сразу подавай."],
[12,"03","Взбитый банановый мусс",{"y":200,"b":1},"Банан в роли десерта. На кастинг сахар можно не звать.",["Очисти спелый банан. В широкой миске разомни вилкой в пюре, чтобы не осталось крупных кусочков.","В высокой ёмкости взбивай холодный густой йогурт миксером 2 минуты. Вмешай банан и взбивай ещё минуту. Подай в бокале, пока масса воздушная."],[2,4],"Можно подавать сразу после последнего шага."],
[13,"12","Томатный суп с рисом",{"r":80,"t":2,"c":40},"Если поначалу кажется, что сыра много, подожди, пока он расплавится.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Влей к рису 400 мл воды на порцию. После закипания вари 15 минут на малом огне. Вмешай томаты, туши ещё 8 минут до мягкости риса. Сними с огня и понемногу вмешай сыр."],[2,2,2,28],"Ешь сразу, пока блюдо тёплое."],
[13,"12","Рисовые шарики с сыром",{"r":80,"t":2,"c":40},"Если поначалу кажется, что сыра много, подожди, пока он расплавится.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Сними кастрюлю с огня и оставь под крышкой на 5 минут. Ещё тёплый рис слегка разомни ложкой, чтобы крупинки лучше слипались.","Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Выложи помидоры с соком в сотейник, добавь две ложки воды на порцию. Туши под крышкой 6 минут на среднем огне. Раздави размякшие кусочки ложкой и прогрей без крышки ещё 2 минуты.","Нарежь сыр на кубики по 1 см. Мокрыми руками расплющи по ложке риса, спрячь в середину сыр и скатай шарики без щелей.","Положи на пергамент и запекай 15 минут до тонкой корочки. Ложкой выложи томатный соус на тарелку и положи сверху горячие шарики."],[2,19,5,10,2,8,5,15],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[13,"12","Рисовая запеканка с томатами",{"r":80,"t":2,"c":40},"Если поначалу кажется, что сыра много, подожди, пока он расплавится.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой помидоры, вырежи плодоножку. Острым ножом нарежь поперёк тонкими кружками. Собери сок с доски.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Распредели половину риса по форме. Сделай слой томатов и сыра, повтори слои. Полей томатным соком, запекай 15–18 минут до горячего центра и золотистого сыра."],[2,19,10,2,2,16],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[14,"0123","Огуречные роллы с яичным паштетом",{"e":2,"f":80,"u":1},"Тунец и яйца встретились у холодильника. Огурец вызвался хрустеть.",["Уложи яйца в кастрюлю одним слоем. Налей холодную воду на 2 см выше скорлупы. На среднем огне дождись первых устойчивых пузырьков.","Убавь огонь, чтобы яйца не бились о стенки. С момента закипания отсчитай 10 минут для плотного желтка.","Ложкой переложи яйца в миску с холодной водой на 3 минуты. Если вода стала тёплой, смени её.","Постучи скорлупой о стол, слегка прокатай яйцо под ладонью. Сними скорлупу и плёнку с тупого конца. Ополосни от осколков.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Вымой огурец, срежь кончики. Овощечисткой сними длинные тонкие ленты вдоль всего огурца. Мягкую сердцевину мелко нарежь.","Поруби яйца ножом, разомни вместе с тунцом и мягкой огуречной серединкой. Прижимай вилкой к стенке миски, пока начинка не перестанет рассыпаться.","Промокни ленты огурца. На один край каждой положи чайную ложку начинки и сверни в плотный рулетик. Поставь на срез и добавь остатки начинки сверху."],[5,10,3,2,1,3,2,3],"Можно подавать сразу после последнего шага."],
[14,"0123","Омлет с тунцом и свежим огурцом",{"e":2,"f":80,"u":1},"Тунец и яйца встретились у холодильника. Огурец вызвался хрустеть.",["Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Вымой огурец, отрежь оба кончика. Нарежь кружочками толщиной 2–3 мм.","Вылей яйца на небольшую прогретую антипригарную сковороду. Через 3 минуты, когда края побелеют, положи тунца на одну половину. Накрой второй, готовь под крышкой ещё 4 минуты до плотного центра. Подай с кружками огурца."],[1,1,1,2,7],"Ешь сразу, пока блюдо тёплое."],
[14,"0123","Яичные блинчики с начинкой из тунца",{"e":2,"f":80,"u":1},"Тунец и яйца встретились у холодильника. Огурец вызвался хрустеть.",["Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Прогрей антипригарную сковороду на умеренном огне. Налей тонкий слой яичной смеси и наклони сковороду по кругу. Обжарь 1–2 минуты до матовой поверхности, переверни и подержи ещё полминуты. Повтори с остатком смеси.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Вымой огурец, срежь кончики. Нарежь вдоль пластинками толщиной 3 мм, а их вдоль узкими брусочками. Длина одного брусочка около 6 см.","По краю каждого яичного блина разложи полосой тунец, сверху огуречные брусочки. Сверни от начинки к пустому краю и разрежь по диагонали."],[1,1,5,1,3,3],"Можно подавать сразу после последнего шага."],
[15,"023","Сырные корзиночки из лаваша",{"l":1,"c":55},"Крошки на столе выдадут тебя раньше, чем закончится лаваш.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Разрежь лаваш на квадраты со стороной 10 см. Чуть смочи водой, вдави в формы для маффинов, оставив края снаружи. Запекай 6–8 минут до ломких краёв. Вынь и остуди минуту.","Верни чашечки в формы. Разложи сыр по донышкам и запекай ещё 3–4 минуты. При первых пузырьках достань и дай постоять минуту."],[10,2,9,4],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[15,"023","Лаваш с сыром гармошкой",{"l":1,"c":55},"Крошки на столе выдадут тебя раньше, чем закончится лаваш.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Расстели лаваш. Рассыпь сыр, оставив свободным один край. Сложи лаваш гармошкой со складками по 3 см, каждый раз загибая лист в другую сторону.","Уложи в тесную форму складками вверх. Запекай 8–10 минут, пока сыр не растает между слоями. Разбери на тёплые полоски."],[10,2,3,10],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[15,"023","Ленивые сырные сухарики",{"l":1,"c":55},"Крошки на столе выдадут тебя раньше, чем закончится лаваш.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Нарежь лаваш небольшими квадратами. Разложи на сухой сковороде, посыпь сыром. Грей под крышкой 3 минуты на слабом огне, сними крышку и подержи ещё минуту. Остуди на решётке."],[2,6],"Можно подавать сразу после последнего шага."],
[16,"12","Паста со свежей томатной сальсой",{"m":90,"t":2},"Паста сама соберёт весь томатный сок. Хлебом можно не спасать.",["Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Половину помидоров слегка раздави вилкой до сока. Вымешай горячие макароны в этом соке и выложи свежие кубики сверху."],[5,10,1,2,2],"Ешь сразу, пока блюдо тёплое."],
[16,"12","Макароны с томатами из духовки",{"m":90,"t":2},"Паста сама соберёт весь томатный сок. Хлебом можно не спасать.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Разрежь вымытые помидоры пополам и убери плодоножки. Разложи срезом вверх в форме. Запекай 18–22 минуты, пока края не сморщатся и не пойдёт сок.","Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Из формы переложи помидоры вместе с соком в кастрюлю с макаронами. Примни половинки деревянной ложкой и перемешай. Добавь ложку отвара, если паста сухая."],[10,20,5,10,1,2],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[16,"12","Макароны по методу ризотто",{"m":90,"t":2},"Паста сама соберёт весь томатный сок. Хлебом можно не спасать.",["Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Пересыпь сухие макароны и томаты в сотейник. На порцию добавь 200 мл воды и доведи до кипения. На среднем огне помешивай каждую минуту. Как только вода впиталась, подливай по две ложки до мягкости макарон. Сними, когда соус начнёт обволакивать их."],[2,18],"Ешь сразу, пока блюдо тёплое."],
[17,"012","Рисовая каша с яйцом",{"r":70,"e":2},"Рис с яйцом умеет больше, чем просто лежать рядом.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Залей рис пятью объёмами воды, доведи до кипения. Убавь огонь и вари с чуть приоткрытой крышкой 22–25 минут. В конце помешивай, пока зёрна не станут очень мягкими.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Помешивая горячий рис, влей яйца тонкой струйкой. Прогревай на слабом огне ещё 3–4 минуты до равномерного загустения и полной готовности яйца."],[2,28,1,1,4],"Можно подавать сразу после последнего шага."],
[17,"012","Горячие рисовые оладьи",{"r":70,"e":2},"Рис с яйцом умеет больше, чем просто лежать рядом.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Сними кастрюлю с огня и оставь под крышкой на 5 минут. Ещё тёплый рис слегка разомни ложкой, чтобы крупинки лучше слипались.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Смешай тёплый рис с яйцами. На прогретой антипригарной сковороде выкладывай по большой ложке смеси, прижимай. На среднем огне жарь по 4 минуты с обеих сторон. В середине не должно быть жидкого яйца."],[2,19,5,1,1,10],"Ешь сразу, пока блюдо тёплое."],
[17,"012","Рисовая корочка с глазуньей",{"r":70,"e":2},"Рис с яйцом умеет больше, чем просто лежать рядом.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Утрамбуй рис тонким слоем на антипригарной сковороде. Подержи 5 минут на среднем огне, не мешая, до румяного дна.","Разбей яйца поверх риса. Накрой сковороду и готовь на слабом огне до плотного белка и желтка, примерно 8 минут. Переложи лопаткой вместе с корочкой."],[2,19,5,8],"Можно подавать сразу после последнего шага."],
[18,"023","Густой томатный крем с сыром",{"t":2,"c":60},"Сыр с помидорами договорились. Нам осталось красиво подать.",["Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Выложи помидоры с соком в сотейник, добавь две ложки воды на порцию. Туши под крышкой 6 минут на среднем огне. Раздави размякшие кусочки ложкой и прогрей без крышки ещё 2 минуты.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Сними сотейник с огня и влей 80 мл воды на порцию. Погрузи насадку блендера и измельчи без брызг. Выключи блендер. Верни на слабый огонь и вмешай сыр до расплавления."],[2,8,2,3],"Можно подавать сразу после последнего шага."],
[18,"023","Помидоры с сырной начинкой",{"t":2,"c":60},"Сыр с помидорами договорились. Нам осталось красиво подать.",["Вымой помидоры. Срежь верхушки и ложкой вынь мякоть вместе с семенами. Оставь стенки толщиной 5 мм. Мякоть мелко поруби и сохрани отдельно.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Отожми лишний сок из томатной мякоти, смешай её с сыром. Наполни помидоры, накрой срезанными верхушками и подавай."],[3,2,2],"Можно подавать сразу после последнего шага."],
[18,"023","Сырные чипсы с томатной сальсой",{"t":2,"c":60},"Сыр с помидорами договорились. Нам осталось красиво подать.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","На сухой антипригарной сковороде разложи сыр тонкими кругами. Грей на среднем огне 2–3 минуты до золотистого края. Переложи лопаткой на пергамент и остуди до хруста.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Ложкой без сока выложи томатные кубики на сырные чипсы. Ешь сразу, пока сыр хрустит."],[2,5,2,1],"Можно подавать сразу после последнего шага."],
[19,"03","Йогуртовая овсянка на ночь",{"o":50,"y":180},"Овсянка нашла способ обойтись без кастрюли с молоком.",["Возьми овсяные хлопья для холодного замачивания. В банке соедини их с йогуртом, размешивая до самого дна. Если густо, добавь две ложки воды.","Закрой и поставь в холодильник на ночь, на 8 часов. Утром перемешай, проверь, что хлопья мягкие."],[2,480],"Достань утром из холодильника и подавай сразу."],
[19,"03","Овсяные лепёшки на йогурте",{"o":50,"y":180},"Овсянка нашла способ обойтись без кастрюли с молоком.",["Перемешай мелкие хлопья с третью йогурта. Оставь на 10 минут. Если смесь рассыпается, добавь йогурт по чайной ложке до пластичной консистенции.","На сухой антипригарной сковороде сформируй ложкой лепёшки толщиной 5 мм. На среднем огне подрумянь по 4 минуты с каждой стороны. Подай с оставшимся йогуртом."],[10,9],"Можно подавать сразу после последнего шага."],
[19,"03","Холодные овсяные батончики",{"o":50,"y":180},"Овсянка нашла способ обойтись без кастрюли с молоком.",["Подсуши хлопья быстрого приготовления на сухой сковороде 3 минуты, остуди и перемешай с густым йогуртом.","Разровняй на пергаменте слоем в 1 см. Замораживай 2,5 часа. Дай постоять 5 минут при комнатной температуре и нарежь прямоугольниками."],[4,150],"Дай десерту постоять несколько минут при комнатной температуре и сразу подавай."],
[20,"0123","Яйца пашот",{"e":2},"Два яйца. Вопрос, кто тут главный на кухне, пока открыт.",["Вскипяти в небольшой кастрюле воду слоем 7–8 см. Убавь огонь, чтобы со дна поднимались редкие мелкие пузырьки, без бурления.","Разбей каждое яйцо в отдельную чашку. Поднеси край чашки к самой поверхности воды и плавно выпусти яйцо. Для второго оставь расстояние.","Вари при слабом кипении 6–8 минут, до плотного белка и желтка. Достань шумовкой, дай воде стечь и подай на тёплой тарелке."],[5,2,7],"Можно подавать сразу после последнего шага."],
[20,"0123","Облачные яйца",{"e":2},"Два яйца. Вопрос, кто тут главный на кухне, пока открыт.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Разбей яйца по одному. Чистым разделителем над сухой миской отдели белки. Желтки оставь целыми в отдельных маленьких чашках. Капля желтка в белках помешает взбиванию.","На средней скорости взбей белки миксером 3–4 минуты. При поднятии выключенного венчика должна оставаться острая верхушка, которая не падает.","На пергамент выложи по горке пены на каждый желток. Ложкой сделай по ямке. Подсуши белки в духовке 5–6 минут.","Аккуратно вылей желтки в ямки и запекай ещё 7–10 минут, до плотного желтка. Подцепи белок снизу широкой лопаткой."],[10,3,4,6,9],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[20,"0123","Слоёный японский омлет",{"e":2},"Два яйца. Вопрос, кто тут главный на кухне, пока открыт.",["Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Прогрей небольшую антипригарную сковороду на слабом огне. Налей треть яиц, разгони тонким слоем, дождись матового края.","Сверни блин лопаткой в рулон и сдвинь к краю. Влей ещё треть яиц под край рулона. Как только схватится, накрути новый слой и повтори с остатком. Прогрей до плотного центра и нарежь поперёк."],[1,1,2,5],"Ешь сразу, пока блюдо тёплое."],
[20,"0123","Яичные кексы в духовке",{"e":2},"Два яйца. Вопрос, кто тут главный на кухне, пока открыт.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Добавь к яйцам по столовой ложке воды на порцию, взбей до мелкой пены. Наполни силиконовые формы на две трети.","Поставь формы на противень. Запекай около 15 минут, пока середина не схватится. Дай постоять 2 минуты и вынь из форм."],[10,1,1,2,15],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[20,"0123","Нежный яичный крем на пару",{"e":2},"Два яйца. Вопрос, кто тут главный на кухне, пока открыт.",["Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Влей к яйцам тёплую питьевую воду, по 100 мл на порцию. Перемешай, пропусти через сито в жаропрочные пиалы. Накрой каждую маленьким блюдцем.","Налей на дно кастрюли 3 см воды. Сверху установи вставку для варки на пару так, чтобы вода её не касалась. Доведи до кипения.","Поставь пиалы на вставку, накрой кастрюлю. Готовь на слабом пару около 15 минут до равномерно плотной середины без жидкости. Доставай прихваткой."],[1,1,3,5,16],"Можно подавать сразу после последнего шага."],
[93,"03","Банановые лодочки с творогом",{"curd":170,"b":1,"y":50},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Разомни творог вилкой, добавь весь йогурт. Перемешай до мягкого крема без крупных комков.","Разрежь очищенный банан вдоль пополам, уложи срезом вверх. Чайной ложкой выложи полоски творожного крема на обе половинки."],[2,3],"Можно подавать сразу после последнего шага."],
[93,"03","Мороженое из творога и банана",{"curd":170,"b":1,"y":50},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Очисти банан. Нарежь поперёк кружочками толщиной примерно с карандаш.","Разложи банан на пергаменте в один слой и отправь в морозильную камеру на 2,5 часа. Кружочки должны стать твёрдыми.","Соедини в чаше блендера творог, йогурт и чуть оттаявшие кружочки банана. Используй блендер для замороженных продуктов. Измельчай импульсами до мягкого однородного крема, собери ложкой в шарики."],[1,150,3],"Дай десерту постоять несколько минут при комнатной температуре и сразу подавай."],
[93,"03","Запечённый творог под бананом",{"curd":170,"b":1,"y":50},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Разомни творог вилкой, добавь весь йогурт. Перемешай до мягкого крема без крупных комков.","Очисти банан. Нарежь поперёк кружочками толщиной примерно с карандаш.","Выложи творожный крем слоем 2 см в небольшую жаропрочную форму. Накрой кружками банана внахлёст. Запекай 15 минут до лёгкого золотистого оттенка."],[10,2,1,15],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[94,"0123","Томатные чашечки с авокадо",{"bread":2,"avo":1,"t":1},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Вымой помидоры. Срежь верхушки и ложкой вынь мякоть вместе с семенами. Оставь стенки толщиной 5 мм. Мякоть мелко поруби и сохрани отдельно.","Вымой авокадо, разрежь на доске вдоль вокруг косточки. Разведи половинки, ложкой вынь косточку и мякоть. Нарежь мякоть кубиками.","Нарежь хлеб кубиками по 1 см. Подсуши на сухой сковороде на среднем огне 4–5 минут, помешивая до золотистых граней.","Соедини авокадо с рубленой мякотью помидоров. Выложи смесь в томатные чашки. Добавь сухарики сверху перед самой подачей."],[3,3,5,2],"Можно подавать сразу после последнего шага."],
[94,"0123","Крем из авокадо и томата",{"bread":2,"avo":1,"t":1},"Наблюдать за исчезновением с тарелки можно без таймера.",["Вымой авокадо, разрежь на доске вдоль вокруг косточки. Разведи половинки, ложкой вынь косточку и мякоть. Нарежь мякоть кубиками.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Нарежь хлеб полосками шириной в палец. Подсуши на сухой сковороде по 2 минуты с двух сторон.","Пробей помидоры с авокадо погружным блендером до густого крема. Выложи в пиалу. Хлебными палочками удобно зачерпывать крем."],[3,2,4,2],"Можно подавать сразу после последнего шага."],
[94,"0123","Сэндвич с тёплыми томатами",{"bread":2,"avo":1,"t":1},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Вымой авокадо, разрежь на доске вдоль вокруг косточки. Разведи половинки, ложкой вынь косточку и мякоть. Нарежь мякоть кубиками.","Вымой помидоры, вырежи плодоножку. Острым ножом нарежь поперёк тонкими кружками. Собери сок с доски.","Прогрей помидоры в сухой сковороде по 2 минуты с каждой стороны, до мягкого края. Аккуратно переложи лопаткой на тарелку.","Разомни авокадо вилкой. Подсуши хлеб на той же сковороде до золотистых полос. На нижний ломтик намажь авокадо, накрой томатами, сверху положи второй ломтик и разрежь пополам."],[3,2,4,4],"Можно подавать сразу после последнего шага."],
[95,"03","Яблочная овсянка из духовки",{"o":50,"milk":180,"apple":1},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой яблоко, разрежь на четверти и убери сердцевину. Нарежь дольками толщиной около 3 мм.","Смешай хлопья с молоком в жаропрочной форме. Разложи по верху яблочные дольки веером. Запекай 25 минут. Середина должна загустеть, а яблоко стать мягким."],[10,2,25],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[95,"03","Ленивая каша с яблоком",{"o":50,"milk":180,"apple":1},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Вымой яблоко, разрежь на четвертинки и удали семечки. Натри мякоть на крупной тёрке, сохрани сок.","Смешай мелкие хлопья для холодного замачивания с пастеризованным молоком и тёртым яблоком в чистой банке. Закрой и убери в холодильник на 8 часов. Утром перемешай."],[3,480],"Достань утром из холодильника и подавай сразу."],
[95,"03","Овсяный коктейль с яблоком",{"o":50,"milk":180,"apple":1},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Вымой яблоко, разрежь на четвертинки и удали семечки. Натри мякоть на крупной тёрке, сохрани сок.","Залей хлопья молоком в сотейнике. Грей на слабом огне до первых пузырьков, помешивай со дна. Вари до мягкости по времени на упаковке.","Перелей кашу в высокий стакан. Остуди 8 минут, добавь тёртое яблоко. Измельчи погружным блендером до напитка, при необходимости подливая воду по ложке."],[3,8,10],"Можно подавать сразу после последнего шага."],
[96,"03","Творожная запеканка",{"curd":150,"e":1,"flour":25},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Разотри творог вилкой. Смешай с яйцом, затем всыпь муку и перемешивай до исчезновения сухих комков.","Разровняй в силиконовой форме слоем 3 см. Пеки 25–30 минут до золотистой корочки и плотной середины. В центре должно быть 74 °C. Дай окрепнуть 5 минут перед нарезкой."],[10,1,1,3,30],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[96,"03","Паровые творожные клёцки",{"curd":150,"e":1,"flour":25},"Наблюдать за исчезновением с тарелки можно без таймера.",["Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Разотри творог вилкой. Смешай с яйцом, затем всыпь муку и перемешивай до исчезновения сухих комков.","Вскипяти в кастрюле воду слоем 3 см. Поставь сверху вставку для пара, не касаясь воды. Сверху положи кружок пергамента с отверстиями.","Двумя ложками сформируй круглые клёцки по 3 см. Разложи с зазорами на пергаменте, накрой и готовь 15–18 минут на пару. Внутри тесто должно полностью схватиться."],[1,1,3,5,16],"Можно подавать сразу после последнего шага."],
[96,"03","Творожные маффины",{"curd":150,"e":1,"flour":25},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Разотри творог вилкой. Смешай с яйцом, затем всыпь муку и перемешивай до исчезновения сухих комков.","Заполни силиконовые формочки на две трети. Выпекай около 20 минут. Когда верх зарумянится, а в центре не останется жидкого теста, вынь и дай постоять 5 минут."],[10,1,1,3,20],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[97,"0123","Лаваш с ветчиной на шпажках",{"l":1,"ham":60,"c":40},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Разложи на мягком лаваше тонкие ломтики готовой ветчины. Рассыпь мелко натёртый сыр. Туго сверни рулетом, разрежь на кусочки толщиной два пальца и закрепи каждый деревянной шпажкой."],[2,5],"Можно подавать сразу после последнего шага."],
[97,"0123","Слоёный пирог из лаваша с ветчиной",{"l":1,"ham":60,"c":40},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Вырежи из лаваша одинаковые пласты по форме для выпечки. Чередуй лист, ломтики ветчины, сыр. Остатки лаваша спрячь внутри, верхний слой закончи сыром.","Накрой форму фольгой и пеки 8 минут. Сними фольгу и подрумянь ещё 5 минут. Перед нарезкой дай сыру схватиться."],[10,2,4,13],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[97,"0123","Хрустящие лодочки с ветчиной",{"l":1,"ham":60,"c":40},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Сними оболочку с готовой ветчины. Нарежь сначала пластинами, затем маленькими кубиками.","Подверни длинные края лаваша внутрь, соедини концы и уложи в узкую форму. В углубление засыпь ветчину и сыр. Запекай 10–12 минут до расплавления сыра."],[10,2,2,12],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[98,"12","Куриные ёжики с брокколи",{"chicken":150,"r":70,"broccoli":120},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Сними кастрюлю с огня и оставь под крышкой на 5 минут. Ещё тёплый рис слегка разомни ложкой, чтобы крупинки лучше слипались.","Отдельным чистым ножом на доске для мяса мелко поруби филе кусочками по 3–4 мм. Убери доску, вымой нож и руки.","Смешай тёплый рис и курицу, вымеси до липкости. Смоченными руками скатай шарики по 4 см. Вымой руки. Залей шарики в сотейнике водой до половины. После закипания туши под крышкой 18–20 минут. Проверь центр шарика термометром, нужно 74 °C.","Разбери мытую брокколи на небольшие соцветия. Опусти их в кипящую воду, вари 4 минуты после повторного закипания. Слей воду. Стебель должен легко прокалываться вилкой."],[2,19,5,5,22,6],"Можно подавать сразу после последнего шага."],
[98,"12","Курица на зелёном рисе",{"chicken":150,"r":70,"broccoli":120},"Наблюдать за исчезновением с тарелки можно без таймера.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Разбери мытую брокколи на небольшие соцветия. Опусти их в кипящую воду, вари 4 минуты после повторного закипания. Слей воду. Стебель должен легко прокалываться вилкой.","Мелко поруби готовую брокколи, разотри вилкой и перемешай с горячим рисом. Выложи на тарелку, сверху разложи полоски курицы."],[2,19,3,9,1,6,3],"Можно подавать сразу после последнего шага."],
[98,"12","Запеканка из курицы и риса",{"chicken":150,"r":70,"broccoli":120},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Разбери мытую брокколи на небольшие соцветия. Опусти их в кипящую воду, вари 4 минуты после повторного закипания. Слей воду. Стебель должен легко прокалываться вилкой.","Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Слегка разомни треть риса с двумя ложками воды на порцию. Смешай с оставшимся рисом, курицей и брокколи. Плотно уложи в форму, запекай до горячего центра 74 °C, около 18 минут."],[2,19,3,9,1,6,10,18],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[99,"12","Рыбные котлеты с огуречной сальсой",{"fish":150,"p":220,"u":1},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Вымой и очисти картофель. Нарежь его ровными кубиками со стороной примерно 2 см, чтобы все сварились одновременно.","Залей картофель водой на палец выше кусочков. Доведи до кипения и вари 15 минут при слабом бурлении. Вилка должна входить без усилия. Сохрани кружку отвара, остальное слей.","Удали пинцетом косточки. Положи филе лосося в сковороду с водой слоем 1 см. На слабом огне под крышкой готовь 10–13 минут, до 63 °C в центре. Сними кожу, раздели рыбу на хлопья.","Разомни картофель без жидкости. Перемешай с рыбой, прижимая массу вилкой к стенкам, пока она не начнёт держать форму.","Смочи ладони и сформируй плоские котлеты толщиной около 1,5 см. Подрумянь в антипригарной сковороде на среднем огне по 4 минуты с каждой стороны.","Вымой огурец, убери кончики. Разрежь вдоль на пластины, затем на полоски. Собери по несколько полосок вместе и поперёк нарежь кубиками по 5 мм.","Часть кубиков огурца слегка придави ложкой до появления сока. Перемешай с остальными и выложи рядом с котлетами."],[4,20,13,3,9,2,2],"Можно подавать сразу после последнего шага."],
[99,"12","Картофельные лодочки с лососем",{"fish":150,"p":220,"u":1},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой картофель щёткой и наколи кожицу вилкой. Запекай на противне 40–50 минут, до мягкости. Готовый клубень легко протыкается до центра.","Удали пинцетом косточки. Положи филе лосося в сковороду с водой слоем 1 см. На слабом огне под крышкой готовь 10–13 минут, до 63 °C в центре. Сними кожу, раздели рыбу на хлопья.","Вымой огурец, убери кончики. Разрежь вдоль на пластины, затем на полоски. Собери по несколько полосок вместе и поперёк нарежь кубиками по 5 мм.","Разрежь горячую картошку пополам. Прихваткой удерживай кожуру, ложкой достань часть мякоти и смешай с лососем. Верни начинку в кожуру, сверху выложи огурец."],[10,45,13,2,4],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[99,"12","Суп с лососем и огурцом",{"fish":150,"p":220,"u":1},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Вымой и очисти картофель. Нарежь его ровными кубиками со стороной примерно 2 см, чтобы все сварились одновременно.","На отдельной доске сними с рыбы кожу, удали косточки, нарежь мякоть кубиками по 2 см. Вымой нож, руки и доску.","На порцию залей картошку 350 мл воды. Доведи до кипения и вари 12 минут. Добавь рыбу, вари на слабом огне ещё 6–8 минут до непрозрачной мякоти и 63 °C в центре.","Вымой огурец, срежь кончики. Нарежь вдоль пластинками толщиной 3 мм, а их вдоль узкими брусочками. Длина одного брусочка около 6 см.","Сними с огня, разлей по тарелкам. Огуречные брусочки выложи в каждую порцию перед подачей, чтобы они сохранили хруст."],[4,3,24,3,1],"Ешь сразу, пока блюдо тёплое."],
[100,"12","Гречневые котлеты с грибами",{"buck":70,"mushroom":150,"onion":1},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Промой гречку, залей двумя объёмами воды. Доведи до кипения, убавь нагрев. Вари под крышкой 15–18 минут до впитывания воды, выключи и оставь на 5 минут.","Быстро ополосни шампиньоны, обсуши. Обнови срез ножек и нарежь грибы пластинками толщиной 4 мм.","Очисти лук, разрежь пополам. Положи срезом вниз, нарежь вдоль тонкими полосками, затем поперёк мелкими кубиками.","Прогрей лук на среднем огне с парой ложек воды 3 минуты. Всыпь шампиньоны и жарь ещё 7 минут, помешивая до испарения грибного сока.","Разомни тёплую гречку толкушкой до липкости. Мелко поруби половину грибов с луком, вмешай в гречку. Слепи небольшие плоские котлетки. Подсуши по 4 минуты с двух сторон на антипригарной сковороде. Подай с остальными грибами."],[24,3,3,10,12],"Можно подавать сразу после последнего шага."],
[100,"12","Грибные шляпки с гречкой",{"buck":70,"mushroom":150,"onion":1},"Наблюдать за исчезновением с тарелки можно без таймера.",["Промой гречку, залей двумя объёмами воды. Доведи до кипения, убавь нагрев. Вари под крышкой 15–18 минут до впитывания воды, выключи и оставь на 5 минут.","Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Ополосни и обсуши крупные шампиньоны. Осторожно выкрути ножки, не ломая шляпок. Поруби ножки маленькими кубиками.","Очисти лук, разрежь пополам. Положи срезом вниз, нарежь вдоль тонкими полосками, затем поперёк мелкими кубиками.","Туши лук с ножками грибов и двумя ложками воды на среднем огне 6 минут. Вмешай готовую гречку.","Разложи шляпки углублением вверх, наполни гречкой с луком и грибами. Остальную крупу положи рядом. Запекай 20 минут, пока шляпки не станут мягкими."],[24,10,4,3,6,20],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[100,"12","Гречка с грибами в горшочке",{"buck":70,"mushroom":150,"onion":1},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Быстро ополосни шампиньоны, обсуши. Обнови срез ножек и нарежь грибы пластинками толщиной 4 мм.","Очисти лук, разрежь пополам. Положи срезом вниз, нарежь вдоль тонкими полосками, затем поперёк мелкими кубиками.","Промой гречку, положи в жаропрочную форму вместе с луком и грибами. Добавь два объёма воды на один объём крупы, закрой крышкой и томи 35–40 минут. Если крупа ещё твёрдая, добавь немного горячей воды и подержи ещё 5 минут."],[10,3,3,38],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[101,"12","Мясные фрикадельки на пасте",{"beef":130,"m":80,"t":1},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Выложи помидоры с соком в сотейник, добавь две ложки воды на порцию. Туши под крышкой 6 минут на среднем огне. Раздави размякшие кусочки ложкой и прогрей без крышки ещё 2 минуты.","Смочи руки. Вымеси говяжий фарш и скатай шарики диаметром 3 см. Вымой руки. Долей к томатам 100 мл воды на порцию. В кипящий соус опусти фрикадельки, туши под крышкой 15 минут. В центре нужно 71 °C.","Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Переложи макароны в горячий томатный соус. Перемешай и подержи на слабом огне ещё 2 минуты. Сверху разложи фрикадельки."],[2,8,18,5,10,1,2],"Можно подавать сразу после последнего шага."],
[101,"12","Макароны по-флотски со свежим томатом",{"beef":130,"m":80,"t":1},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Разогрей антипригарную сковороду. Положи фарш, сразу разбей лопаткой на мелкие комочки. Жарь на среднем огне 8–10 минут, часто мешая. Проверь температуру в самом крупном комочке, нужно 71 °C.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Перемешай макароны с горячим фаршем и ложкой отвара. Подержи 2 минуты на слабом огне. Выложи на тарелку и добавь свежие томаты с соком."],[5,10,1,10,2,3],"Ешь сразу, пока блюдо тёплое."],
[101,"12","Говяжья запеканка с макаронами",{"beef":130,"m":80,"t":1},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Доведи до активного кипения примерно литр воды на каждые 100 г макарон. Оставь в кастрюле место для пены.","Всыпь макароны, перемешай. Вари по времени на упаковке, обычно 8–10 минут. Попробуй одну штуку. Внутри не должно быть белой мучной сердцевины.","Отлей немного воды от варки в кружку, остальное слей через дуршлаг. Макароны не промывай.","Разогрей антипригарную сковороду. Положи фарш, сразу разбей лопаткой на мелкие комочки. Жарь на среднем огне 8–10 минут, часто мешая. Проверь температуру в самом крупном комочке, нужно 71 °C.","Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой помидоры, вырежи плодоножку. Острым ножом нарежь поперёк тонкими кружками. Собери сок с доски.","Уложи в форму половину макарон, готовый фарш, остальные макароны. Полей томатным соком, накрой ломтиками помидоров. Запекай 20 минут до 74 °C в центре."],[5,10,1,10,10,2,20],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[102,"12","Чечевичные котлеты с морковью",{"lentil":75,"carrot":1,"onion":1},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Промой красную чечевицу, залей двумя с половиной объёмами воды. Доведи до кипения и вари на слабом огне около 15 минут до мягкости. Слей остаток воды через сито.","Очисти лук, разрежь пополам. Положи срезом вниз, нарежь вдоль тонкими полосками, затем поперёк мелкими кубиками.","Вымой и очисти морковь. Натри на крупной тёрке, придерживая за широкий конец. Оставшийся кончик мелко поруби.","В сковороду выложи лук и морковь. На порцию добавь 3 ложки воды. Туши под крышкой 6 минут, открой и помешивай ещё 2 минуты, пока не уйдёт лишняя влага.","Разомни чечевицу и смешай с овощами. Влажными руками слепи котлетки толщиной 1 см. Подрумянь на антипригарной сковороде по 4–5 минут с каждой стороны. Переверни, когда низ схватится."],[20,3,3,8,11],"Можно подавать сразу после последнего шага."],
[102,"12","Тёплый чечевичный паштет",{"lentil":75,"carrot":1,"onion":1},"Наблюдать за исчезновением с тарелки можно без таймера.",["Промой красную чечевицу, залей двумя с половиной объёмами воды. Доведи до кипения и вари на слабом огне около 15 минут до мягкости. Слей остаток воды через сито.","Очисти лук, разрежь пополам. Положи срезом вниз, нарежь вдоль тонкими полосками, затем поперёк мелкими кубиками.","Вымой и очисти морковь. Натри на крупной тёрке, придерживая за широкий конец. Оставшийся кончик мелко поруби.","В сковороду выложи лук и морковь. На порцию добавь 3 ложки воды. Туши под крышкой 6 минут, открой и помешивай ещё 2 минуты, пока не уйдёт лишняя влага.","Оставь ложку овощей на каждую порцию. Остальные вместе с чечевицей пробей погружным блендером до плотной пасты. Если насадка буксует, добавь ложку воды. Выложи в пиалу и укрась оставшимися овощами."],[20,3,3,8,3],"Можно подавать сразу после последнего шага."],
[102,"12","Чечевичная запеканка с луком",{"lentil":75,"carrot":1,"onion":1},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Промой красную чечевицу, залей двумя с половиной объёмами воды. Доведи до кипения и вари на слабом огне около 15 минут до мягкости. Слей остаток воды через сито.","Очисти лук, разрежь пополам. Положи срезом вниз, нарежь вдоль тонкими полосками, затем поперёк мелкими кубиками.","Вымой и очисти морковь. Натри на крупной тёрке, придерживая за широкий конец. Оставшийся кончик мелко поруби.","В сковороду выложи лук и морковь. На порцию добавь 3 ложки воды. Туши под крышкой 6 минут, открой и помешивай ещё 2 минуты, пока не уйдёт лишняя влага.","Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Смешай большую часть овощей с размятой чечевицей. Утрамбуй в форму слоем 3 см, сверху выложи остатки овощей. Запекай 18 минут. Дай постоять 5 минут и нарежь."],[20,3,3,8,10,23],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[103,"12","Перец с треской и кускусом",{"cod":160,"cous":70,"pepper":1},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вскипяти воду. Залей кускус в жаропрочной миске равным объёмом кипятка или следуй пропорциям на пачке. Накрой на 5 минут. Разрыхли вилкой.","Проверь, что в филе нет костей. В сотейник влей воду слоем в 1 см и доведи до кипения. Положи треску, накрой и готовь при слабом кипении 10–12 минут, до 63 °C в центре. Раздели вилкой на хлопья.","Ополосни сладкий перец. Разрежь вдоль через плодоножку, убери семена и белые перемычки. Сохрани обе половинки целыми.","Соедини треску с кускусом и ложкой отвара от рыбы на порцию. Наполни половинки перца. Поставь их в форму с тонким слоем воды на дне и запекай 18 минут до мягкости."],[10,8,14,3,18],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[103,"12","Рыбные биточки с кускусом",{"cod":160,"cous":70,"pepper":1},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Вскипяти воду. Залей кускус в жаропрочной миске равным объёмом кипятка или следуй пропорциям на пачке. Накрой на 5 минут. Разрыхли вилкой.","Проверь, что в филе нет костей. В сотейник влей воду слоем в 1 см и доведи до кипения. Положи треску, накрой и готовь при слабом кипении 10–12 минут, до 63 °C в центре. Раздели вилкой на хлопья.","Вымой перец, вынь плодоножку, семена и белые перегородки. Нарежь тонкими полосками, затем кубиками размером с горошину.","Разомни треску с половиной кускуса и ложкой воды в липкую массу. Вмешай перец и остальную крупу. Хорошо прижми в ладонях небольшие лепёшки и обжарь на среднем огне по 4–5 минут с двух сторон."],[8,14,3,12],"Можно подавать сразу после последнего шага."],
[103,"12","Кускус с треской в пергаменте",{"cod":160,"cous":70,"pepper":1},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вскипяти воду. Залей кускус в жаропрочной миске равным объёмом кипятка или следуй пропорциям на пачке. Накрой на 5 минут. Разрыхли вилкой.","Вымой перец и удали семена вместе с белыми перегородками. Нарежь длинной соломкой толщиной около 5 мм.","На середину листа пергамента положи кускус, сверху перец и филе без костей. Сбрызни двумя ложками воды. Подними края пергамента и дважды заверни. Пеки около 20 минут. Приоткрой от себя, проверь 63 °C внутри рыбы."],[10,8,3,23],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[104,"12","Чашечки с курицей и огурцом",{"chicken":150,"l":1,"u":1,"y":50},"В холодильнике те же четверо. Сегодня у них новая программа.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Разрежь лаваш на квадраты со стороной 10 см. Чуть смочи водой, вдави в формы для маффинов, оставив края снаружи. Запекай 6–8 минут до ломких краёв. Вынь и остуди минуту.","На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Вымой огурец, убери кончики. Разрежь вдоль на пластины, затем на полоски. Собери по несколько полосок вместе и поперёк нарежь кубиками по 5 мм.","Нарежь курицу мелкими кубиками. Смешай с огурцом и густым йогуртом. Сложи всё в одну миску, чтобы соус распределился равномерно.","Наполни остывшие хрустящие чашечки смесью курицы, огурца и йогурта. Делай это перед подачей, чтобы дно не успело размокнуть."],[10,9,3,9,1,2,3,2],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[104,"12","Лаваш с курицей по принципу шаурмы",{"chicken":150,"l":1,"u":1,"y":50},"В холодильнике те же четверо. Сегодня у них новая программа.",["На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Вымой огурец, срежь кончики. Нарежь вдоль пластинками толщиной 3 мм, а их вдоль узкими брусочками. Длина одного брусочка около 6 см.","Смажь нижнюю треть лаваша йогуртом, оставляя по 3 см по краям. Положи сверху полоску курицы и соломку огурца.","Подверни бока, закрой начинку нижним краем и плотно сверни. Положи швом вниз на тёплую сухую сковороду. Прогрей по полторы минуты с каждой стороны, разрежь пополам."],[3,9,1,3,3,4],"Можно подавать сразу после последнего шага."],
[104,"12","Куриные шашлычки с огуречным соусом",{"chicken":150,"l":1,"u":1,"y":50},"В холодильнике те же четверо. Сегодня у них новая программа.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Куриное филе нарежь одинаковыми кубиками со стороной 2 см. Нанижи на металлические шпажки, оставляя маленькие промежутки. Вымой руки, нож и доску.","Запекай шпажки на краях формы 18–22 минуты. В середине переверни щипцами. Центр самого толстого куска должен прогреться до 74 °C.","Вымой огурец, отрежь кончики. Натри крупно и слегка отожми ложкой в сите, чтобы соус не получился водянистым.","Вмешай тёртый огурец в йогурт. Пройдись ложкой по дну миски, чтобы не осталось сухих комков.","Сложи лаваш пополам, согрей в выключенной духовке минуту. Расстели на тарелке, сними на него курицу со шпажек, рядом поставь огуречный соус."],[10,4,20,3,1,2],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[104,"12","Тёплая тарелка с курицей и лавашем",{"chicken":150,"l":1,"u":1,"y":50},"В холодильнике те же четверо. Сегодня у них новая программа.",["На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Разорви лаваш руками на квадратики со стороной около 3 см. Не складывай их стопкой, иначе они слипнутся.","Выложи лаваш на сухую сковороду одним слоем. На среднем огне помешивай 2–3 минуты до румяных пятнышек, сними на тарелку.","Вымой огурец, срежь кончики. Овощечисткой сними длинные тонкие ленты вдоль всего огурца. Мягкую сердцевину мелко нарежь.","Насыпь на тарелку хрустящий лаваш. На него положи тёплую курицу и огуречные ленты. Смешай нарезанную сердцевину огурца с йогуртом и полей сверху."],[3,9,1,1,3,3,2],"Можно подавать сразу после последнего шага."],
[104,"12","Конверты с курицей и соусом",{"chicken":150,"l":1,"u":1,"y":50},"В холодильнике те же четверо. Сегодня у них новая программа.",["На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Вымой огурец, отрежь кончики. Натри крупно и слегка отожми ложкой в сите, чтобы соус не получился водянистым.","Вмешай тёртый огурец в йогурт. Пройдись ложкой по дну миски, чтобы не осталось сухих комков.","Разрежь лаваш на широкие полосы. Положи курицу у края каждой. Загибай угол к противоположной стороне, пока не свернёшь треугольник. Подрумянь на сухой сковороде по минуте с каждой стороны. Обмакивай в соус."],[3,9,1,3,1,5],"Можно подавать сразу после последнего шага."],
[104,"12","Холодный суп с курицей и огурцом",{"chicken":150,"l":1,"u":1,"y":50},"В холодильнике те же четверо. Сегодня у них новая программа.",["На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Разложи готовую курицу на чистой тарелке тонким слоем, прикрой и убери в холодильник на 20 минут. В суп пойдёт охлаждённое мясо.","Вымой огурец, убери кончики. Разрежь вдоль на пластины, затем на полоски. Собери по несколько полосок вместе и поперёк нарежь кубиками по 5 мм.","Разорви лаваш руками на квадратики со стороной около 3 см. Не складывай их стопкой, иначе они слипнутся.","Выложи лаваш на сухую сковороду одним слоем. На среднем огне помешивай 2–3 минуты до румяных пятнышек, сними на тарелку.","Разведи йогурт холодной питьевой водой, около 100 мл на порцию. Нарежь курицу кубиками. Добавь в миску вместе с огурцом, перемешай. Хрустящие кусочки лаваша подай отдельно."],[3,9,1,20,2,1,3,3],"Можно подавать сразу после последнего шага."],
[104,"12","Открытый лаваш с курицей",{"chicken":150,"l":1,"u":1,"y":50},"В холодильнике те же четверо. Сегодня у них новая программа.",["На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Вымой огурец, отрежь оба кончика. Нарежь кружочками толщиной 2–3 мм.","Разрежь лаваш на четверти и подсуши их по минуте с каждой стороны на сухой сковороде. На каждую намажь йогурт, выложи полоски курицы и огуречные кружочки. Оставь открытыми."],[3,9,1,2,4],"Можно подавать сразу после последнего шага."],
[104,"12","Рулетики с куриным кремом",{"chicken":150,"l":1,"u":1,"y":50},"В холодильнике те же четверо. Сегодня у них новая программа.",["На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","Вымой огурец, срежь кончики. Нарежь вдоль пластинками толщиной 3 мм, а их вдоль узкими брусочками. Длина одного брусочка около 6 см.","Нарежь готовую курицу помельче и переложи в чашу измельчителя. Добавь йогурт. Измельчи короткими импульсами до мягкой густой намазки.","Размажь куриный крем по лавашу, оставляя дальний край свободным на 1 см. Положи огуречную соломку вдоль ближнего края, туго сверни рулетом. Нарежь поперёк кусочками по 3 см."],[3,9,1,3,2,4],"Можно подавать сразу после последнего шага."],
[105,"12","Фаршированный перец с фасолью",{"bean":150,"t":1,"corn":80,"pepper":1},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Ополосни сладкий перец. Разрежь вдоль через плодоножку, убери семена и белые перемычки. Сохрани обе половинки целыми.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Слей жидкость из банок с готовой фасолью и кукурузой. Промой зёрна через сито питьевой водой и дай хорошо стечь.","Смешай фасоль, томат и кукурузу. Разложи по половинкам перца. Налей немного воды на дно формы, уложи туда перцы. Пеки 25 минут до мягкого края."],[10,3,2,2,25],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[105,"12","Овощной суп с фасолью",{"bean":150,"t":1,"corn":80,"pepper":1},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Вымой перец и удали семена вместе с белыми перегородками. Нарежь длинной соломкой толщиной около 5 мм.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Слей жидкость из банок с готовой фасолью и кукурузой. Промой зёрна через сито питьевой водой и дай хорошо стечь.","Положи в сотейник перец и томат, добавь 250 мл воды на порцию. Доведи до кипения и вари 8 минут. Всыпь кукурузу с фасолью, вари ещё 4 минуты. Раздави несколько фасолин для густоты."],[3,2,2,16],"Ешь сразу, пока блюдо тёплое."],
[105,"12","Фасолевый дип с кукурузной сальсой",{"bean":150,"t":1,"corn":80,"pepper":1},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Вымой перец, вынь плодоножку, семена и белые перегородки. Нарежь тонкими полосками, затем кубиками размером с горошину.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Слей жидкость из банок с готовой фасолью и кукурузой. Промой зёрна через сито питьевой водой и дай хорошо стечь.","Разомни фасоль вилкой с соком из помидоров. Распредели по дну тарелки. Сверху положи смесь сладкого перца, помидоров и кукурузы."],[3,2,2,3],"Можно подавать сразу после последнего шага."],
[106,"03","Клубничное мороженое с орехами",{"y":150,"berry":100,"walnut":20},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Перебери клубнику и вымой в дуршлаге. Дай воде стечь, убери хвостики и нарежь каждую ягоду на четвертинки.","Разложи клубнику на пергаменте свободным слоем и поставь на 2 часа в морозилку. Подмёрзшие ягоды должны держать форму.","Перебери ядра орехов, проверь, нет ли кусочков скорлупы. Поруби ножом на доске до мелкой крошки.","Пробей подмороженную клубнику с холодным йогуртом в блендере для замороженных ягод. Остановись, когда масса станет густой и розовой. Разложи ложкой, посыпь орехами."],[3,120,2,3],"Дай десерту постоять несколько минут при комнатной температуре и сразу подавай."],
[106,"03","Йогуртовая кора с клубникой",{"y":150,"berry":100,"walnut":20},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Перебери клубнику и вымой в дуршлаге. Дай воде стечь, убери хвостики и нарежь каждую ягоду на четвертинки.","Перебери ядра орехов, проверь, нет ли кусочков скорлупы. Поруби ножом на доске до мелкой крошки.","Выстели плоский поднос пергаментом. Размажь йогурт слоем в палец. Вдави кусочки клубники и посыпь сверху орехами.","Поставь в морозильник на 3 часа. Достань и дай постоять 3–5 минут. Разломи на небольшие плитки."],[3,2,3,180],"Дай десерту постоять несколько минут при комнатной температуре и сразу подавай."],
[106,"03","Десерт с тёплым клубничным соусом",{"y":150,"berry":100,"walnut":20},"Наблюдать за исчезновением с тарелки можно без таймера.",["Перебери клубнику и вымой в дуршлаге. Дай воде стечь, убери хвостики и нарежь каждую ягоду на четвертинки.","Перебери ядра орехов, проверь, нет ли кусочков скорлупы. Поруби ножом на доске до мелкой крошки.","В прогретом сотейнике раздави половину клубники, добавь остальную. На слабом огне вари 4 минуты до появления густого сока. Выложи соус на холодный йогурт и посыпь орехами."],[3,2,6],"Можно подавать сразу после последнего шага."],
[107,"03","Огуречные лодочки с творогом",{"bread":2,"curd":90,"u":1},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Вымой огурец и разрежь вдоль пополам. Чайной ложкой выскобли середину с семенами, оставь бортики толщиной около 5 мм. Поруби вынутую серединку.","Разомни творог вилкой до пасты. Если сухой, добавь ложку питьевой воды и разотри ещё раз.","Нарежь хлеб кубиками по 1 см. Подсуши на сухой сковороде на среднем огне 4–5 минут, помешивая до золотистых граней.","Смешай творог с мелко нарезанной серединой огурца, наполни обе половинки. Выложи сверху золотистые кубики хлеба."],[3,2,5,2],"Можно подавать сразу после последнего шага."],
[107,"03","Холодный творожный суп",{"bread":2,"curd":90,"u":1},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Вымой огурец, отрежь кончики. Натри крупно и слегка отожми ложкой в сите, чтобы соус не получился водянистым.","Разомни творог вилкой до пасты. Если сухой, добавь ложку питьевой воды и разотри ещё раз.","Нарежь хлеб кубиками по 1 см. Подсуши на сухой сковороде на среднем огне 4–5 минут, помешивая до золотистых граней.","Размешай творог со 150 мл холодной питьевой воды на порцию и добавь тёртый огурец. Разлей по тарелкам. Сухарики добавляй уже за столом."],[3,2,5,3],"Можно подавать сразу после последнего шага."],
[107,"03","Сэндвич с огуречными лентами",{"bread":2,"curd":90,"u":1},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Вымой огурец, срежь кончики. Овощечисткой сними длинные тонкие ленты вдоль всего огурца. Мягкую сердцевину мелко нарежь.","Разомни творог вилкой до пасты. Если сухой, добавь ложку питьевой воды и разотри ещё раз.","Смешай огуречную серединку с творогом. Намажь оба ломтика хлеба, разложи огуречные ленты внахлёст между ними. Сложи начинкой внутрь и разрежь по диагонали."],[3,2,3],"Можно подавать сразу после последнего шага."],
[108,"12","Салат из лапши с креветками",{"shrimp":130,"noodles":70,"soy":10,"carrot":1},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Вскипяти воду. Рисовую лапшу для запаривания залей кипятком с запасом в пару сантиметров. Выдержи по инструкции, обычно 5–7 минут. Как только лапша станет гибкой, слей через сито и ополосни прохладной водой.","Вскипяти воду. Опусти размороженные очищенные креветки. Сырые вари после повторного закипания 2–3 минуты до плотной непрозрачной мякоти, уже варёные только прогрей по инструкции. Воду слей.","Вымой и очисти морковь. Натри на крупной тёрке, придерживая за широкий конец. Оставшийся кончик мелко поруби.","Остуди креветки. Соедини с морковью и лапшой. Полей соевым соусом и перемешай двумя вилками снизу вверх, чтобы лапша не слиплась."],[9,7,3,3],"Можно подавать сразу после последнего шага."],
[108,"12","Лапша с креветочными котлетками",{"shrimp":130,"noodles":70,"soy":10,"carrot":1},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Вскипяти воду. Рисовую лапшу для запаривания залей кипятком с запасом в пару сантиметров. Выдержи по инструкции, обычно 5–7 минут. Как только лапша станет гибкой, слей через сито и ополосни прохладной водой.","Вымой и очисти морковь. Натри на крупной тёрке, придерживая за широкий конец. Оставшийся кончик мелко поруби.","Мелко поруби сырые размороженные очищенные креветки до липкой массы. Вмешай половину моркови и половину соевого соуса. Сформируй плоские котлетки по 1 см. Вымой руки, нож и доску.","Обжарь на антипригарной сковороде на среднем огне по 4 минуты с каждой стороны до полностью непрозрачного центра. Выложи на лапшу с оставшейся морковью и полей остатком соуса."],[9,3,5,9],"Можно подавать сразу после последнего шага."],
[108,"12","Гнёзда из рисовой лапши",{"shrimp":130,"noodles":70,"soy":10,"carrot":1},"Наблюдать за исчезновением с тарелки можно без таймера.",["Вскипяти воду. Рисовую лапшу для запаривания залей кипятком с запасом в пару сантиметров. Выдержи по инструкции, обычно 5–7 минут. Как только лапша станет гибкой, слей через сито и ополосни прохладной водой.","Вскипяти воду. Опусти размороженные очищенные креветки. Сырые вари после повторного закипания 2–3 минуты до плотной непрозрачной мякоти, уже варёные только прогрей по инструкции. Воду слей.","Вымой и очисти морковь. Натри на крупной тёрке, придерживая за широкий конец. Оставшийся кончик мелко поруби.","Намотай на вилку небольшие порции лапши. Сдвинь на тарелку, сделай ложкой ямки. В каждую положи немного моркови и по креветке. Оставшиеся креветки разложи рядом, сбрызни соевым соусом."],[9,7,3,4],"Можно подавать сразу после последнего шага."],
[109,"12","Печёная картошка с грибным соусом",{"p":240,"mushroom":120,"cream":35},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой картофель щёткой и наколи кожицу вилкой. Запекай на противне 40–50 минут, до мягкости. Готовый клубень легко протыкается до центра.","Быстро ополосни шампиньоны, обсуши. Обнови срез ножек и нарежь грибы пластинками толщиной 4 мм.","На сухой сковороде при среднем нагреве обжаривай грибы 7–8 минут до испарения сока. Убавь огонь, вмешай сметану и ложку воды на порцию. Прогрей 2 минуты без бурного кипения.","Разрежь картошку вдоль, не прорезая кожицу снизу. Раскрой, слегка разомни мякоть вилкой и выложи в углубление грибы вместе со сметанным соусом."],[10,45,3,10,2],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[109,"12","Картофельные зразы с шампиньонами",{"p":240,"mushroom":120,"cream":35},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Вымой и очисти картофель. Нарежь его ровными кубиками со стороной примерно 2 см, чтобы все сварились одновременно.","Залей картофель водой на палец выше кусочков. Доведи до кипения и вари 15 минут при слабом бурлении. Вилка должна входить без усилия. Сохрани кружку отвара, остальное слей.","Быстро ополосни шампиньоны, обсуши. Обнови срез ножек и нарежь грибы пластинками толщиной 4 мм.","Прогрей сковороду на среднем огне, выложи грибы. Помешивай 7–8 минут, пока выделившийся сок не испарится и края не подрумянятся.","Разомни картошку без жидкости. Расплющи горсть пюре на влажной ладони. Положи в центр ложку грибов и залепи края, чтобы грибы остались внутри.","Подрумянь зразы на сухой антипригарной сковороде на среднем огне по 4 минуты с каждой стороны. Выложи оставшиеся грибы рядом и подай со сметаной."],[4,20,3,8,5,9],"Можно подавать сразу после последнего шага."],
[109,"12","Слоёный картофель с грибами",{"p":240,"mushroom":120,"cream":35},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой и очисти картошку. Отрежь маленький ломтик для устойчивости, положи на срез и нарежь пластинами толщиной 3–4 мм.","Быстро ополосни шампиньоны, обсуши. Обнови срез ножек и нарежь грибы пластинками толщиной 4 мм.","Прогрей сковороду на среднем огне, выложи грибы. Помешивай 7–8 минут, пока выделившийся сок не испарится и края не подрумянятся.","Сложи в форму картошку и грибы, чередуя слои. Размешай сметану с таким же объёмом воды, полей сверху. Накрой фольгой и пеки 30 минут. Раскрой и готовь ещё 10–15 минут до мягкости картошки."],[10,3,3,8,43],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[110,"12","Помидоры с кускусом и нутом",{"cous":75,"chick":120,"t":1,"u":1},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Вскипяти воду. Залей кускус в жаропрочной миске равным объёмом кипятка или следуй пропорциям на пачке. Накрой на 5 минут. Разрыхли вилкой.","Слей жидкость из банки с варёным нутом. Промой его в сите питьевой водой и слегка промокни.","Вымой огурец, убери кончики. Разрежь вдоль на пластины, затем на полоски. Собери по несколько полосок вместе и поперёк нарежь кубиками по 5 мм.","Вымой помидоры. Срежь верхушки и ложкой вынь мякоть вместе с семенами. Оставь стенки толщиной 5 мм. Мякоть мелко поруби и сохрани отдельно.","Смешай нут, кускус, огурец и вынутую мякоть помидора. Заполни помидоры, оставшуюся начинку выложи вокруг как салат."],[8,2,2,3,3],"Можно подавать сразу после последнего шага."],
[110,"12","Огуречные лодочки с кускусом",{"cous":75,"chick":120,"t":1,"u":1},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Вскипяти воду. Залей кускус в жаропрочной миске равным объёмом кипятка или следуй пропорциям на пачке. Накрой на 5 минут. Разрыхли вилкой.","Слей жидкость из банки с варёным нутом. Промой его в сите питьевой водой и слегка промокни.","Вымой огурец и разрежь вдоль пополам. Чайной ложкой выскобли середину с семенами, оставь бортики толщиной около 5 мм. Поруби вынутую серединку.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Соедини кускус с нарезанной серединой огурца и помидором. Нут слегка разомни и вмешай в начинку. Наполни огуречные половинки с горкой, остальное подай рядом."],[8,2,3,2,3],"Можно подавать сразу после последнего шага."],
[110,"12","Биточки из нута с овощами",{"cous":75,"chick":120,"t":1,"u":1},"Наблюдать за исчезновением с тарелки можно без таймера.",["Вскипяти воду. Залей кускус в жаропрочной миске равным объёмом кипятка или следуй пропорциям на пачке. Накрой на 5 минут. Разрыхли вилкой.","Слей жидкость из банки с варёным нутом. Промой его в сите питьевой водой и слегка промокни.","Вымой огурец, убери кончики. Разрежь вдоль на пластины, затем на полоски. Собери по несколько полосок вместе и поперёк нарежь кубиками по 5 мм.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Разомни нут вилкой с ложкой воды на порцию. Смешай с кускусом и слепи плоские биточки. Жарь на среднем огне на сухой антипригарной сковороде по 4 минуты с каждой стороны. Рядом подай салат из огурца и томата."],[8,2,2,2,12],"Можно подавать сразу после последнего шага."],
[111,"12","Ленивые голубцы",{"r":65,"pork":130,"cabbage":150},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Сними кастрюлю с огня и оставь под крышкой на 5 минут. Ещё тёплый рис слегка разомни ложкой, чтобы крупинки лучше слипались.","Удали верхний лист, вымой капусту, вырежи кочерыжку. Нарежь узкими полосками, потом поруби поперёк. Разомни руками, чтобы стала мягче.","На отдельной доске мелко поруби свинину до состояния фарша. Переложи в чистую миску. Вымой руки, доску и нож.","Вымеси свинину с остывшим до тёплого рисом и капустой. Сформируй небольшие овальные котлеты, плотно уложи в сотейник. Вымой руки.","Залей водой до середины котлет. Доведи до кипения, туши под крышкой на слабом огне 25–30 минут. В середине самого большого голубца должно быть не меньше 71 °C."],[2,19,5,4,5,6,32],"Можно подавать сразу после последнего шага."],
[111,"12","Свинина на капустных стейках с рисом",{"r":65,"pork":130,"cabbage":150},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","На отдельной доске нарежь свинину поперёк волокон тонкими полосками. Вымой руки, нож и доску.","Вымытую капусту нарежь поперёк плотными дисками по 1,5 см. Подрумянь на сковороде по 3 минуты с обеих сторон. Подлей немного воды и туши под крышкой ещё 8 минут, переложи на тарелку.","На той же сковороде готовь свинину в один слой 7–9 минут, помешивая. Проверь 63 °C в центре толстого куска и дай мясу отдохнуть 3 минуты. Выложи на капусту, рис положи рядом."],[2,19,4,14,10],"Можно подавать сразу после последнего шага."],
[111,"12","Голубцы с рисом и свининой",{"r":65,"pork":130,"cabbage":150},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Пересыпь рис в сито и промывай прохладной водой, пока стекающая вода не станет почти прозрачной.","Положи рис в небольшую кастрюлю. Добавь два объёма воды на один объём крупы. Доведи до кипения, убавь нагрев до минимума и накрой. Вари около 15 минут или по инструкции на пачке. Вода должна впитаться.","Сними кастрюлю с огня и оставь под крышкой на 5 минут. Ещё тёплый рис слегка разомни ложкой, чтобы крупинки лучше слипались.","Отдели и вымой широкие листья капусты, срежь утолщения. Опусти в кипящую воду на 4–5 минут до гибкости. Выложи щипцами на тарелку, остуди.","На отдельной доске мелко поруби свинину до состояния фарша. Переложи в чистую миску. Вымой руки, доску и нож.","Смешай свинину с тёплым рисом. Положи начинку у основания каждого листа. Накрой нижним краем, заверни боковые края и сверни в рулет. После сырого мяса вымой руки.","Уложи голубцы швом вниз, залей водой до половины. Доведи до кипения и туши под крышкой 30–35 минут. Проверь 71 °C в самой толстой части начинки."],[2,19,5,9,5,6,37],"Можно подавать сразу после последнего шага."],
[179,"3","Шампиньоны с сыром и укропом",{"mushroom":90,"c":25,"dill":3},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Ополосни и обсуши крупные шампиньоны. Осторожно выкрути ножки, не ломая шляпок. Поруби ножки маленькими кубиками.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Ополосни укроп и промокни полотенцем. Отдели толстые стебли. Зелень собери пучком и мелко нарежь.","Прогрей рубленые ножки на сухой сковороде 5 минут, пока не уйдёт сок. Смешай с укропом и половиной сыра.","Положи начинку в шляпки, присыпь остальным сыром. Запекай 18 минут. У готовых грибов шляпки легко протыкаются вилкой."],[10,4,2,2,6,18],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[180,"3","Свекольные рулетики с фетой",{"beet":0.5,"feta":25,"walnut":8},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Вымой свёклу, не срезай хвостик. Залей водой, доведи до кипения и вари 40–60 минут до мягкости сердцевины. Если вода выкипает, подливай горячую.","Подержи свёклу в прохладной воде 5 минут, сними кожицу. Отложи столько, сколько указано в ингредиентах.","Перебери ядра орехов, проверь, нет ли кусочков скорлупы. Поруби ножом на доске до мелкой крошки.","Нарежь свёклу тонкими гибкими пластинами. Разотри фету с половиной орехов, намажь на каждую пластину. Сверни и выложи швом вниз, посыпь оставшимися орехами."],[55,8,2,5],"Можно подавать сразу после последнего шага."],
[181,"3","Яйца с грибной начинкой",{"e":1,"mushroom":55,"cream":10},"Наблюдать за исчезновением с тарелки можно без таймера.",["Уложи яйца в кастрюлю одним слоем. Налей холодную воду на 2 см выше скорлупы. На среднем огне дождись первых устойчивых пузырьков.","Убавь огонь, чтобы яйца не бились о стенки. С момента закипания отсчитай 10 минут для плотного желтка.","Ложкой переложи яйца в миску с холодной водой на 3 минуты. Если вода стала тёплой, смени её.","Постучи скорлупой о стол, слегка прокатай яйцо под ладонью. Сними скорлупу и плёнку с тупого конца. Ополосни от осколков.","Быстро ополосни шампиньоны, обсуши. Обнови срез ножек и нарежь грибы пластинками толщиной 4 мм.","Прогрей сковороду на среднем огне, выложи грибы. Помешивай 7–8 минут, пока выделившийся сок не испарится и края не подрумянятся.","Разрежь яйца вдоль. Ложкой вынь желтки. Мелко поруби готовые грибы и смешай с размятыми желтками и сметаной. Наполни белки с горкой."],[5,10,3,2,3,8,4],"Можно подавать сразу после последнего шага."],
[182,"3","Печёный перец с сырным кремом",{"pepper":0.5,"cheesec":35,"dill":3},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Разрежь вымытый перец вдоль, вынь семена. Пеки срезом вниз 20–25 минут, до мягкости и вздутой кожицы.","Переложи перец в миску и накрой на 8 минут. Подцепи кожицу и сними её. Мякоть нарежь широкими полосками.","Ополосни укроп и промокни полотенцем. Отдели толстые стебли. Зелень собери пучком и мелко нарежь.","Перемешай творожный сыр с укропом, намажь на полоски перца. Сверни их рулетиками и положи швом вниз."],[10,24,8,2,3],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[183,"3","Картофельные шайбы с тунцом",{"p":100,"f":45,"cream":15,"dill":3},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Вымой и очисти картошку. Отрежь маленький ломтик для устойчивости, положи на срез и нарежь пластинами толщиной 3–4 мм.","Открой банку тунца. Откинь рыбу на сито, дай жидкости стечь. Раздели крупные куски вилкой на хлопья, убери твёрдые косточки.","Ополосни укроп и промокни полотенцем. Отдели толстые стебли. Зелень собери пучком и мелко нарежь.","Картофельные кружки разложи в один слой на пергаменте. Пеки 18–22 минуты до румяного края и мягкого центра.","Разотри тунец со сметаной и половиной укропа. На чуть остывшие кружки выложи по ложке паштета и укрась оставшимся укропом."],[10,3,1,2,19,3],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[184,"3","Гренки с креветками и укропом",{"bread":1,"cheesec":25,"shrimp":40,"dill":2},"Первый кусочек традиционно принадлежит тому, кто готовит.",["На сухой сковороде подрумянь хлеб на среднем огне по 2 минуты с каждой стороны. Переложи на доску и разрежь по диагонали.","Вскипяти воду. Опусти размороженные очищенные креветки. Сырые вари после повторного закипания 2–3 минуты до плотной непрозрачной мякоти, уже варёные только прогрей по инструкции. Воду слей.","Ополосни укроп и промокни полотенцем. Отдели толстые стебли. Зелень собери пучком и мелко нарежь.","Соедини укроп и творожный сыр. Намажь остывшие гренки, сверху плотно разложи креветки."],[4,7,2,3],"Можно подавать сразу после последнего шага."],
[185,"3","Кабачковые рулеты с творогом",{"zucchini":0.5,"curd":45,"dill":3},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Вымой небольшой кабачок. Срежь кончики и нарежь вдоль пластинами толщиной 3 мм. Подрумянь на антипригарной сковороде по 2–3 минуты с каждой стороны. Остуди.","Разомни творог вилкой до пасты. Если сухой, добавь ложку питьевой воды и разотри ещё раз.","Ополосни укроп и промокни полотенцем. Отдели толстые стебли. Зелень собери пучком и мелко нарежь.","Смешай укроп и творог. На каждый ломтик кабачка разложи тонкий слой начинки и скрути рулетом. Положи швом вниз."],[9,2,2,3],"Можно подавать сразу после последнего шага."],
[186,"3","Сырные шарики в орехах",{"c":30,"cheesec":25,"walnut":15},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Перебери ядра орехов, проверь, нет ли кусочков скорлупы. Поруби ножом на доске до мелкой крошки.","Вилкой соедини натёртый сыр и творожный сыр. Влажными ладонями скатай шарики размером с небольшой грецкий орех.","Обваляй каждый шарик в ореховой крошке. Разложи на тарелке, накрой и охлади 15 минут, чтобы шарики держали форму."],[2,2,4,15],"Можно подавать сразу после последнего шага."],
[187,"3","Огуречные рулеты с треской",{"cod":55,"u":0.5,"cheesec":15},"Наблюдать за исчезновением с тарелки можно без таймера.",["Проверь, что в филе нет костей. В сотейник влей воду слоем в 1 см и доведи до кипения. Положи треску, накрой и готовь при слабом кипении 10–12 минут, до 63 °C в центре. Раздели вилкой на хлопья.","Вымой огурец, срежь кончики. Овощечисткой сними длинные тонкие ленты вдоль всего огурца. Мягкую сердцевину мелко нарежь.","Остуди рыбу и разомни вместе с творожным сыром и огуречной серединой. Положи немного этой смеси на край каждой ленты и сверни в рулет."],[14,3,5],"Можно подавать сразу после последнего шага."],
[188,"3","Куриный паштет на гренках",{"chicken":70,"bread":1,"butter":12,"dill":2},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["На отдельной доске нарежь куриное филе поперёк волокон полосками толщиной 1 см. После сырой курицы вымой с мылом руки, нож и доску.","Прогрей антипригарную сковороду минуту. Разложи курицу в один слой. Жарь на среднем огне по 3–4 минуты с каждой стороны, если сухо, добавь ложку воды.","Измерь температуру в центре самого толстого куска. Нужно не менее 74 °C. Если меньше, доготовь и проверь снова. Переложи на чистую тарелку.","На сухой сковороде подрумянь хлеб на среднем огне по 2 минуты с каждой стороны. Переложи на доску и разрежь по диагонали.","Ополосни укроп и промокни полотенцем. Отдели толстые стебли. Зелень собери пучком и мелко нарежь.","Измельчи тёплое готовое филе с мягким сливочным маслом и ложкой воды на порцию в блендере до паштета. Намажь гренки и посыпь укропом."],[3,9,1,4,2,4],"Можно подавать сразу после последнего шага."],
[189,"3","Баклажаны с томатной начинкой",{"aub":0.5,"feta":30,"t":0.5},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Вымой баклажан, срежь плодоножку и нарежь вдоль пластинами по 4 мм. Разложи на антипригарной сковороде. Готовь на среднем огне с парой ложек воды под крышкой по 5 минут с каждой стороны, до мягкости. Остуди.","Вымой помидоры, вырежи основание плодоножки. Нарежь мякоть кубиками по 1 см, сок сохрани.","Выложи на край каждой пластины ложку томатных кубиков и раскрошенную фету. Заверни от начинки к пустому краю. Подай швом вниз, сбрызни соком помидоров."],[12,2,4],"Можно подавать сразу после последнего шага."],
[190,"3","Грибы на хрустящем хлебе",{"bread":1,"mushroom":75,"cream":25},"Первый кусочек традиционно принадлежит тому, кто готовит.",["На сухой сковороде подрумянь хлеб на среднем огне по 2 минуты с каждой стороны. Переложи на доску и разрежь по диагонали.","Быстро ополосни шампиньоны, обсуши. Обнови срез ножек и нарежь грибы пластинками толщиной 4 мм.","На сухой сковороде при среднем нагреве обжаривай грибы 7–8 минут до испарения сока. Убавь огонь, вмешай сметану и ложку воды на порцию. Прогрей 2 минуты без бурного кипения.","Выложи горячие шампиньоны вместе с густым соусом на гренки. Ешь сразу, пока хлеб хрустит."],[4,3,10,2],"Можно подавать сразу после последнего шага."],
[191,"3","Картофельные крокеты с сыром",{"p":120,"c":25},"Сразу отложи себе порцию. На гостей в этом вопросе надежды мало.",["Вымой и очисти картофель. Нарежь его ровными кубиками со стороной примерно 2 см, чтобы все сварились одновременно.","Залей картофель водой на палец выше кусочков. Доведи до кипения и вари 15 минут при слабом бурлении. Вилка должна входить без усилия. Сохрани кружку отвара, остальное слей.","Поставь решётку на средний уровень. Включи духовку на 190 °C в режиме «верх и низ» и дождись сигнала нагрева.","Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Разомни картофель без жидкости. Чуть остуди. Смочи руки и слепи шарики, спрятав по щепотке сыра внутри.","Разложи шарики на пергаменте на расстоянии друг от друга. Запекай 15–20 минут до золотистой корочки. Подожди 2 минуты, сыр внутри очень горячий."],[4,20,10,2,4,18],"Переложи на тарелку и подавай тёплым. Пользуйся прихватками, форма ещё горячая."],
[192,"3","Свекольный мусс с орехами",{"beet":0.5,"walnut":10,"cheesec":25},"Если просят рецепт ещё до конца ужина, запиши это в маленькие победы.",["Вымой свёклу, не срезай хвостик. Залей водой, доведи до кипения и вари 40–60 минут до мягкости сердцевины. Если вода выкипает, подливай горячую.","Подержи свёклу в прохладной воде 5 минут, сними кожицу. Отложи столько, сколько указано в ингредиентах.","Перебери ядра орехов, проверь, нет ли кусочков скорлупы. Поруби ножом на доске до мелкой крошки.","Нарежь свёклу кубиками и пробей погружным блендером с творожным сыром до розового крема. Выложи в небольшие пиалы и посыпь орехами."],[55,8,2,4],"Можно подавать сразу после последнего шага."],
[193,"3","Рулетики из яичного блинчика",{"e":1,"cheesec":25,"dill":3},"Наблюдать за исчезновением с тарелки можно без таймера.",["Слегка стукни яйцом по столу. Над чашкой раздвинь скорлупу большими пальцами. Проверь, что осколков нет, перелей в миску. Так разбей все яйца.","Вилкой или венчиком смешай желтки с белками до ровного жёлтого цвета. Сильно вспенивать не надо.","Прогрей антипригарную сковороду на умеренном огне. Налей тонкий слой яичной смеси и наклони сковороду по кругу. Обжарь 1–2 минуты до матовой поверхности, переверни и подержи ещё полминуты. Повтори с остатком смеси.","Ополосни укроп и промокни полотенцем. Отдели толстые стебли. Зелень собери пучком и мелко нарежь.","Остуди яичные блинчики. Смешай творожный сыр с укропом и намажь каждый блинчик до краёв. Скрути плотно и нарежь поперёк кусочками толщиной 2 см."],[1,1,5,2,4],"Можно подавать сразу после последнего шага."],
[194,"3","Фасолевый паштет с грибами",{"bean":70,"mushroom":45},"Важно успеть попробовать, пока кто-нибудь не попросил добавки.",["Быстро ополосни шампиньоны, обсуши. Обнови срез ножек и нарежь грибы пластинками толщиной 4 мм.","Прогрей сковороду на среднем огне, выложи грибы. Помешивай 7–8 минут, пока выделившийся сок не испарится и края не подрумянятся.","Откинь консервированную фасоль на сито. Промой питьевой водой и дай стечь.","Разомни фасоль вилкой с ложкой тёплой воды на порцию. Половину готовых грибов измельчи ножом, вмешай в фасоль. Сверху разложи остальные пластинки."],[3,8,1,4],"Можно подавать сразу после последнего шага."],
[195,"3","Тарталетки с яблоком и сыром",{"tart3":2,"apple":0.25,"c":25,"y":10},"Посуда подождёт. Сейчас самое время позвать всех к столу.",["Натри сыр на средней тёрке, чтобы он лёг ровным слоем. Последний маленький кусочек покроши руками.","Вымой яблоко, разрежь на четвертинки и удали семечки. Натри мякоть на крупной тёрке, сохрани сок.","Отожми лишний яблочный сок. Смешай яблоко, сыр и йогурт. Перед самой подачей наполни смесью тарталетки."],[2,3,3],"Можно подавать сразу после последнего шага."],
[196,"3","Помидоры с чесночным творогом",{"t":1,"curd":60,"garlic":0.5,"dill":2},"Первый кусочек традиционно принадлежит тому, кто готовит.",["Вымой помидоры. Срежь верхушки и ложкой вынь мякоть вместе с семенами. Оставь стенки толщиной 5 мм. Мякоть мелко поруби и сохрани отдельно.","Разомни творог вилкой до пасты. Если сухой, добавь ложку питьевой воды и разотри ещё раз.","Ополосни укроп и промокни полотенцем. Отдели толстые стебли. Зелень собери пучком и мелко нарежь.","Очисти чеснок и пропусти через пресс. Смешай с творогом и укропом. Мякоть томатов отожми и добавь к творогу.","Выложи начинку в помидоры с горкой, полей оставшимся томатным соком, сверху положи срезанные крышечки."],[3,2,2,3,2],"Можно подавать сразу после последнего шага."]
].forEach(([g,slots,name,q,aside,steps,durations,serve],id)=>{
 const list=Object.keys(q),time=durations.reduce((sum,m)=>sum+m,0);
 const r={id,g,slots,name,q,list,aside,steps,durations,time,serve};all.push(r);
 (groups[g]||={slots,q,list,variants:[]}).variants.push(r);
});
const book={"e":[10,[98,120,150],["С1 без марки","Окское","Село Зелёное"]],"u":[4,[95,135,185],["Короткоплодные на вес","Луховицкие","Моё лето"]],"t":[5,[130,190,265],["Сливовидные на вес","ЭКО-культура","Моё лето"]],"c":[200,[155,205,280],["Сырная долина","Белебеевский","Стародуб"]],"bread":[12,[49,72,98],["Селяночка","Черёмушки","Коломенское"]],"chicken":[500,[220,275,340],["Троекурово","Петелинка","ВкусВилл"]],"f":[130,[140,185,265],["Знак качества","Вкусные консервы","Доброфлот"]],"mayo":[200,[69,90,125],["Ряба","Махеевъ","Слобода"]],"p":[1000,[54,80,125],["На вес","Мытый в сетке","Для запекания отборный"]],"milk":[950,[82,108,148],["Станция Молочная","ЭкоНива","Домик в деревне"]],"m":[400,[30,65,105],["Красная цена","Макфа","Шебекинские"]],"onion":[1,[5,8,14],["На вес","Репчатый отборный","Белый сладкий"]],"curd":[200,[86,120,169],["Станция Молочная","Простоквашино","ЭкоНива"]],"r":[800,[80,135,199],["Селяночка","Националь","Мистраль"]],"carrot":[1,[6,9,14],["На вес","Мытый корнеплод","Отборная"]],"avo":[1,[90,145,210],["Весовое","Хасс","Спелое отборное"]],"b":[1,[15,23,32],["Весовые","Фасованные","Мини"]],"o":[400,[50,89,139],["Семейные секреты","Русский продукт","Мистраль"]],"l":[2,[54,75,105],["ХК Лавина","Коломенское","Черёмушки"]],"y":[150,[52,69,98],["ЭкоНива","Простоквашино","ВкусВилл"]],"cream":[300,[78,103,146],["Станция Молочная","Домик в деревне","ЭкоНива"]],"butter":[180,[198,279,385],["Станция Молочная","ЭкоНива","Вкуснотеево"]],"feta":[200,[148,210,295],["Экомилк","Сиртаки","Фетакса"]],"mozz":[125,[109,159,210],["Фермерская","Сыробогатов","Умалат"]],"ham":[200,[99,158,235],["Стародворье","Черкизово","Дымов"]],"dogs":[400,[185,262,370],["Черкизово","Мираторг","Дымов"]],"beef":[400,[258,359,479],["Самсон","Мираторг","Праймбиф"]],"pork":[500,[210,299,389],["Останкино","Черкизово","Мираторг"]],"bacon":[150,[110,169,239],["Черкизово","Мираторг","Дымов"]],"fish":[300,[573,850,1230],["Филе на вес","Русское море","Меридиан"]],"cod":[400,[315,469,675],["Филе на вес","Океанрыбфлот","ВкусВилл"]],"shrimp":[400,[450,685,990],["Очищенные на вес","Бухта изобилия","Северная креветка"]],"mushroom":[250,[90,135,189],["Весовые","Моя цена","Грибная радуга"]],"pepper":[1,[33,55,95],["Весовой","Красный","Отборный крупный"]],"cabbage":[1000,[34,55,78],["На вес","Фасованная","Молодая"]],"zucchini":[1,[34,59,95],["На вес","Молодой","Цукини"]],"broccoli":[400,[109,165,255],["Красная цена","4 сезона","Планета витаминов"]],"greens":[100,[60,94,145],["Листовой","В горшочке","Белая Дача"]],"garlic":[8,[20,32,49],["На вес","Сухой фасованный","Молодой"]],"beet":[1,[10,15,24],["На вес","Мытый корнеплод","Отборная"]],"dill":[30,[26,41,65],["Пучок на вес","Зелень в пакете","Белая Дача"]],"spinach":[125,[100,149,217],["Весовой","Белая Дача","ВкусВилл"]],"aub":[1,[43,73,105],["На вес","Фасованный","Мини"]],"pumpkin":[500,[53,87,154],["На вес","Мускатная","Очищенная"]],"radish":[250,[53,85,120],["На вес","Пучок","Фасованный отборный"]],"apple":[1,[15,27,43],["Сезонные","Сады Придонья","Фруктовый сад Кубани"]],"lemon":[1,[23,39,61],["На вес","Средний","Отборный"]],"orange":[1,[27,40,56],["На вес","Средний","Крупный"]],"pear":[1,[30,46,72],["Сезонная","Конференция","Форелл"]],"berry":[250,[180,295,469],["Сезонная","Садовая","Отборная"]],"blue":[125,[164,247,379],["Весовая","В лотке","Крупная"]],"peaches":[1,[32,58,87],["Сезонные","С жёлтой мякотью","Инжирные"]],"buck":[800,[61,102,154],["Селяночка","Увелка","Мистраль"]],"lentil":[450,[92,144,225],["Селяночка","Националь","Мистраль"]],"cous":[350,[95,159,224],["Увелка","Националь","Мистраль"]],"flour":[1000,[49,72,116],["Рязаночка","Макфа","Французская штучка"]],"noodles":[200,[95,147,207],["Рисовая без марки","Сэн Сой","ВкусВилл"]],"peas":[250,[65,105,165],["Красная цена","6 соток","Дядя Ваня"]],"corn":[250,[70,108,159],["Красная цена","6 соток","Дядя Ваня"]],"bean":[240,[70,109,155],["Красная цена","6 соток","Фрау Марта"]],"chick":[240,[86,126,186],["Зёрна в банке","Фрау Марта","ВкусВилл"]],"pickle":[6,[108,173,250],["Красная цена","6 соток","Дядя Ваня"]],"walnut":[150,[135,219,315],["Весовой","Семушка","Ореховая роща"]],"honey":[250,[145,238,349],["Мёд цветочный","Берестов","Медовая долина"]],"sugar":[1000,[68,85,117],["Красная цена","Русский сахар","Чайкофский"]],"ketchup":[300,[68,110,169],["Красная цена","Махеевъ","Слобода"]],"soy":[250,[69,118,189],["Классический","Сэн Сой","ВкусВилл"]],"nut":[250,[156,246,399],["Арахисовая без добавок","Азбука продуктов","ВкусВилл"]],"raisin":[150,[68,103,177],["Весовой","Семушка","ВкусВилл"]],"oil":[900,[105,146,199],["Красная цена","Золотая семечка","Слобода"]],"cherry":[16,[100,147,239],["Весовые","ЭКО-культура","Моё лето"]],"basil":[30,[58,97,158],["Пучок","Зелёный в лотке","В горшочке"]],"thigh":[4,[182,239,327],["Троекурово","Петелинка","ВкусВилл"]],"gel":[10,[28,48,70],["Приправыч","С.Пудовъ","Домашняя кухня"]],"tart3":[12,[77,116,189],["Песочные","КиТ","ВкусВилл"]],"cookies":[200,[49,83,135],["Яшкино","Посиделкино","Хлебный Спас"]],"cheesec":[200,[128,178,259],["Экомилк","Карат","ВкусВилл"]],"olive":[120,[110,177,249],["Без марки","6 соток","Фрау Марта"]],"cake":[90,[90,150,215],["Бабаевский","Красный Октябрь","Победа"]],"cran":[300,[137,199,295],["Весовая","Планета витаминов","4 сезона"]],"sticks":[4,[65,100,149],["Приправыч","Волшебное дерево","С.Пудовъ"]],"rosemary":[20,[66,102,166],["Пучок","В лотке","В горшочке"]],"juice":[1000,[102,163,225],["Добрый","Сады Придонья","Я"]],"creamwhip":[500,[364,390,452],["Село Зелёное","Петмол","Белый Город"]],"cocoa":[100,[101,160,219],["Красная цена","Красный Октябрь","С.Пудовъ"]],"porkfil":[500,[249,330,469],["Останкино","Черкизово","Мираторг"]],"water":[1500,[37,60,97],["Красная цена","Святой Источник","Сенежская"]],"tea":[25,[69,112,186],["Принцесса Нури","Майский","Краснодарский чай"]],"kvass":[1500,[89,125,165],["Очаковский","Русский Дар","Вятский"]],"applejuice":[1000,[86,130,205],["Сады Придонья","Добрый","Я"]],"soda":[1000,[60,99,149],["Старые добрые традиции","Черноголовка","Абрау Дюрсо"]],"coffee":[250,[280,470,770],["Московская кофейня на паяхъ","Жокей","Кофе Блюз"]],"mors":[1000,[92,154,235],["Моя цена","Чудо-Ягода","ВкусВилл"]],"compote":[1000,[100,156,229],["Компот ягодный","Дядя Ваня","ВкусВилл"]],"mineral":[1000,[48,85,140],["Сенежская","Нарзан","Ессентуки"]],"kefir":[900,[74,108,159],["Станция Молочная","Простоквашино","ЭкоНива"]],"tomatoJuice":[1000,[87,135,210],["Мой","Добрый","Я"]],"grapeJuice":[1000,[94,165,245],["Мой","Добрый","Вико"]],"cherryJuice":[1000,[92,149,260],["Мой","Вико","Я"]],"pineJuice":[1000,[110,174,278],["Мой","Добрый","Рич"]],"peachJuice":[1000,[78,127,186],["Мой","Добрый","Я"]],"pearJuice":[1000,[91,145,223],["Мой","Сады Придонья","Баринов"]],"fruitJuice":[1000,[82,145,238],["Мой","Сады Придонья","Я"]],"pomJuice":[1000,[135,219,385],["На выбор","Вико","Гранатовый прямого отжима"]],"carrotJuice":[1000,[88,130,202],["На выбор","Сады Придонья","Прямого отжима"]],"mangoJuice":[1000,[100,155,249],["На выбор","Добрый","Я"]],"birchJuice":[1000,[65,98,195],["На выбор","На выбор","На выбор"]],"berryJuice":[1000,[88,140,238],["На выбор","Сады Придонья","Я"]],"cola":[1000,[65,101,149],["Красная цена","Добрый","Черноголовка"]],"lemonSoda":[1000,[64,109,168],["Красная цена","Черноголовка","Лаймон Фреш"]],"lemonTea":[1000,[88,127,162],["Моя цена","Черноголовка","Сенежская"]],"grapefruitJuice":[1000,[128,184,275],["На выбор","На выбор","На выбор"]]},catalogOffers={"e":[[["Яйцо куриное Лето пищевое С1 10шт.","https://5ka.ru/product/yaytso-kurinoe-leto-pishchevoe-s1-10sht--3001671/"],["Яйцо куриное Окское столовое С1 10шт.","https://5ka.ru/product/yaytso-kurinoe-okskoe-stolovoe-s1-10sht--3062836/"],["Яйцо куриное Село Зеленое Деревенское С1 10шт.","https://5ka.ru/product/yaytso-kurinoe-selo-zelenoe-derevenskoe-s1-10sht--3446505/"]],[["Куриное яйцо C1 10шт в ассортименте","https://magnit.ru/product/3454700001-yaytso_stolovoe_s1_10sht_boks_20"]]],"u":[[["Огурцы короткоплодные 450г","https://5ka.ru/product/ogurtsy-korotkoplodnye-450g--2250692/"]],[["Огурцы Луховицкие короткоплодные 450г","https://magnit.ru/product/1000277838-ogurtsy_korotkoplodnye_lukhovitskie_ovoshchi_450g"]]],"t":[[["Томат сливовидный 600г","https://5ka.ru/product/tomat-slivovidnyy-600g--3648084/"]],[["Томаты М Свежесть 600г","https://magnit.ru/product/1445100286-tomaty_600g"]]],"c":[[["Сыр Стародуб Российский 50%, 180г","https://5ka.ru/product/syr-starodub-rossiyskiy-50-180g--4483393/"]],[["Сыр Российский Сырная долина 50% 200г","https://magnit.ru/product/1000419756-syrnaya_dolina_syr_rossiyskiy_50_200g"]]],"bread":[[["Батон Селяночка Нарезной нарезка 400г","https://5ka.ru/product/baton-selyanochka-nareznoy-narezka-400g--3219528/"]],[["Батон Нарезной нарезанный Аютинский хлеб 380г","https://magnit.ru/product/1391400234-baton_nareznoy_narez_0_38kg_p_up_ayutinskiy_khleb"]]],"chicken":[[["Мясо цыплят Петелинка Филе грудки без кожи охлаждённое, 750г","https://5ka.ru/product/myaso-tsyplyat-petelinka-file-grudki-bez-kozhi-okh--4116904/"]],[["Филе грудки куриное для запекания","https://magnit.ru/product/1999900058-pf_iz_myasa_ptitsy_natur_okhl_file_grudki_kurinoe_sp_gm"]]],"f":[[["Тунец Вкусные Консервы натуральный филе-кусочки, 185г","https://5ka.ru/product/tunets-vkusnye-konservy-naturalnyy-file-kusochki-1--3683354/"]],[["Тунец Знак качества натуральный 250г","https://magnit.ru/product/1000237198-tunets_znak_kachestva_naturalnyy_250g"],["Тунец натуральный Барс 250г","https://magnit.ru/product/1000145693-tunets_naturalnyy_bars_250g"]]],"mayo":[[["Майонез Ряба Провансаль Оливковый 67% 630г","https://5ka.ru/product/mayonez-ryaba-provansal-olivkovyy-67-630g--4233421/"]],[["Майонез Агрокомплекс Провансаль 67% 450мл","https://magnit.ru/product/1000566002-mayonez_provansal_67_450ml_pl_ved"]]],"p":[[["Картофель мытый, 1.5кг","https://5ka.ru/product/kartofel-mytyy-1-5kg--3489399/"]],[["Картофель мытый 2кг","https://magnit.ru/product/8000090135-kartofel_mytyy_2kg"]]],"milk":[[["Молоко Село Зеленое пастеризованное 3.2% 900мл","https://5ka.ru/product/moloko-selo-zelenoe-pasterizovannoe-3-2-bzmzh-900m--3617842/"]],[["Молоко пастеризованное Домик в Деревне 3.2% 930мл","https://magnit.ru/product/8000026014-domik_v_derevne_moloko_past_3_2_930ml_pl_but"]]],"m":[[["Макароны Красная цена Рожки 400г","https://5ka.ru/product/makarony-krasnaya-tsena-rozhki-400g--2089062/"]],[["Макароны Моя цена Рожки 400г","https://magnit.ru/product/1000167072-makarony_moya_tsena_rozhki_400g"]]],"onion":[[["Лук репчатый","https://5ka.ru/product/luk-repchatyy--197/"]],[["Лук репчатый","https://magnit.ru/product/9072651204-luk_repchatyy"]]],"curd":[[["Творог Простоквашино 5% 200г","https://5ka.ru/product/tvorog-prostokvashino-5-bzmzh-200g--4121613/"]],[]],"r":[[["Рис длиннозерный 900г","https://5ka.ru/product/ris-dlinnozernyy-900g--3231230/"]],[["Рис длиннозерный 800г","https://magnit.ru/product/3152910005-ris_dlinnozernyy_2_sort_800g_6"]]],"carrot":[[["Морковь мытая","https://5ka.ru/product/morkov-mytaya--52112/"]],[["Морковь мытая 1кг","https://magnit.ru/product/1445100176-morkov_mytaya_fasovannaya_1upak"]]],"avo":[[],[["Авокадо Хасс в сетке 600г","https://magnit.ru/product/8000091217-avokado_khass_v_setke_600g"]]],"b":[[["Бананы Красная Цена фасованные","https://5ka.ru/product/banany-krasnaya-tsena-fasovannye--3021692/"]],[["Бананы","https://magnit.ru/product/9072651501-banany"]]],"o":[[["Хлопья овсяные Русский Продукт Геркулес Монастырский 500г","https://5ka.ru/product/khlopya-ovsyanye-russkiy-produkt-gerkules-monastyr--3421663/"]],[["Хлопья овсяные Геркулес традиционный Русский продукт 500г","https://magnit.ru/product/1000150435-gerkules_khlopya_ovsyanye_tradits_500g_k_up_russkiy_produkt_6"]]],"l":[[["Лаваш тонкий Коломенское армянский 360г","https://5ka.ru/product/lavash-tonkiy-kolomenskoe-armyanskiy-360g--3497959/"]],[["Лаваш Армянский тонкий ХК Лавина 300г","https://magnit.ru/product/1000048834-lavash_armyanskiy_tonkiy_300g_p_up_lavina"]]],"y":[[["Йогурт Neo Греческий Классический 100% натуральный с высоким содержанием белка 2% 230г","https://5ka.ru/product/yogurt-neo-grecheskiy-klassicheskiy-100-naturalnyy--4324114/"]],[["Йогурт греческий классический с высоким содержанием белка Neo 2% 125г","https://magnit.ru/product/1000543312-neo_yogurt_vyaz_grecheskiy_2_125g_pl_st"]]],"cream":[[["Сметана Станция Молочная 15%, 300г","https://5ka.ru/product/smetana-stantsiya-molochnaya-15-bzmzh-300g--4025408/"]],[["Сметана Агрокомплекс 15% 300г","https://magnit.ru/product/1000345370-agrokompleks_smetana_25139_0_3kg_plastikovyy_stakan_ao_firma_agrokompleks_im_n_i_tkacheva_6"]]],"butter":[[["Масло сливочное Из Вологды Традиционное 82.5%","https://5ka.ru/product/maslo-slivochnoe-iz-vologdy-traditsionnoe-82-5-bzm--3670111/"]],[["Масло сливочное Павловское Традиционное 82.5% 180г","https://magnit.ru/product/1000572470-pavlovskoe_maslo_slivochnoe_traditsionnoe_82_5_180g_pl_kon"]]],"feta":[[["Сыр мягкий Фетакса в рассоле 45% 480г","https://5ka.ru/product/syr-myagkiy-fetaksa-v-rassole-45-bzmzh-480g--4035227/"]],[["Сыр рассольный Фетика 40% Экомилк 180г","https://magnit.ru/product/8000105242-ekomilk_syr_rassol_fetika_40_225g_180g_pl_kon_ozeretsmk_"]]],"mozz":[[["Сыр Galbani Моцарелла мини 45% 195г","https://5ka.ru/product/syr-galbani-motsarella-mini-45-bzmzh-195g--4078445/"]],[["Сыр Моцарелла мини Sveza 45% 250г","https://magnit.ru/product/1000487823-1500290626"]]],"ham":[[["Ветчина Рублевский Для завтрака вареная 400г","https://5ka.ru/product/vetchina-rublevskiy-dlya-zavtraka-varenaya-400g--3469348/"]],[["Ветчина Тавр Для завтрака 500г","https://magnit.ru/product/1000249905-vetchina_dlya_zavtraka_0_5kg_myas_pr_p_o_kolb_iz_tavr_12"]]],"dogs":[[["Колбаски куриные Первая Свежесть для жарки с сыром охлажденные 500г","https://5ka.ru/product/kolbaski-kurinye-pervaya-svezhest-dlya-zharki-s-sy--3631395/"]],[["Колбаски Мираторг из свинины и говядины для гриля 400г","https://magnit.ru/product/1000175223-miratorg_kolbaski_s013650_kolbaski_svinye_dlya_grilya_0_4kg_modifitsirovannaya_gazovaya_sreda_zao_sk"]]],"beef":[[["Фарш Мираторг говяжий охлажденный 400г","https://5ka.ru/product/farsh-miratorg-govyazhiy-okhlazhdennyy-400g--4288090/"]],[["Фарш говяжий натуральный","https://magnit.ru/product/1959990012-pf_farsh_govyazhiy_naturalnyy_okhl_sp_gm"]]],"pork":[[],[["Карбонад без кости крупнокусковой","https://magnit.ru/product/1149990035-k_k_karbonad_b_kosti_okhl_sp_gm"]]],"bacon":[[["Бекон Дымов Венгерский сырокопчёный нарезка, 200г","https://5ka.ru/product/bekon-dymov-vengerskiy-syrokopchyonyy-narezka-200g--3445554/"]],[["Бекон Сочинский МК сырокопченый в нарезке 110г","https://magnit.ru/product/1000332215-sochinskiy_bekon_110g_vakuumnaya_upakovka_ao_sochinskiy_mk_6"]]],"fish":[[],[["Лосось Fish&More Семга филе-кусок на коже 500г","https://magnit.ru/product/1000139546-losos_semga_file_kusok_na_kozhe_morozhenyy_500g_polietilenovyy_paket_ppk_garant_ooo_20"]]],"cod":[[["Треска Borealis филе без кожи замороженное 750г","https://5ka.ru/product/treska-borealis-file-bez-kozhi-zamorozhennoe-750g--3646643/"]],[["Филе трески","https://magnit.ru/product/2299900827-pf_iz_ryby_treska_file_izgot_iz_morozh_syrya_sp_gm"]]],"shrimp":[[["Креветки королевские Бухта Изобилия варено-мороженые очищенные без хвоста, 300г","https://5ka.ru/product/krevetki-korolevskie-bukhta-izobiliya-vareno-moroz--3641931/"]],[["Креветки Бухта изобилия Королевские очищенные варено-мороженые 300г","https://magnit.ru/product/1000164307-krevetki_70064200_ochishchennye_kokteylnye_v_m_300g_vakuumnyy_paket_ooo_agama_royal_grinland_5"]]],"mushroom":[[["Шампиньоны свежие резаные 300г","https://5ka.ru/product/shampinony-svezhie-rezanye-300g--3652049/"]],[["Шампиньоны М Свежесть 400г","https://magnit.ru/product/9019013117-griby_shampinony_400g"]]],"pepper":[[["Перец красный сладкий","https://5ka.ru/product/perets-krasnyy-sladkiy--43347/"]],[["Перец красный","https://magnit.ru/product/1444282020-perets_krasnyy"]]],"cabbage":[[["Капуста белокочанная","https://5ka.ru/product/kapusta-belokochannaya--198/"]],[["Капуста белокочанная","https://magnit.ru/product/9072651205-kapusta_belokochannaya_1kg"]]],"zucchini":[[["Кабачки","https://5ka.ru/product/kabachki--3965/"]],[["Кабачки","https://magnit.ru/product/3412080003-kabachki"]]],"broccoli":[[["Брокколи Морозко Green быстрозамороженное 400г","https://5ka.ru/product/brokkoli-morozko-green-bystrozamorozhennoe-400g--3405386/"]],[["Капуста брокколи быстрозамороженная Premiere of Taste 400г","https://magnit.ru/product/1000348801-premiere_of_taste_kapusta_brokkoli_bystrozamorozhennaya_400g_polietilenovaya_upakovka_ooo_agama_roya"]]],"greens":[[["Салат листовой в горшочке 1шт.","https://5ka.ru/product/salat-listovoy-v-gorshochke-1sht--76432/"]],[["Салат листовой в горшочке","https://magnit.ru/product/3412080021-salat_listovoy_v_gorshochke"]]],"garlic":[[["Чеснок свежий 100г","https://5ka.ru/product/chesnok-svezhiy-100g--3044397/"]],[["Чеснок","https://magnit.ru/product/3412060011-chesnok"]]],"beet":[[["Свекла","https://5ka.ru/product/svekla--88570/"]],[["Свекла мытая 1кг","https://magnit.ru/product/1445100177-svekla_mytaya_fasovannaya_1upak"]]],"dill":[[["Укроп Global Village свежий 50г","https://5ka.ru/product/ukrop-global-village-svezhiy-50g--4399428/"]],[["Укроп М Свежесть 150г","https://magnit.ru/product/8000017744-ukrop_150g"]]],"spinach":[[["Шпинат свежий мытый 50г","https://5ka.ru/product/shpinat-svezhiy-mytyy-50g--78000187/"]],[["Шпинат мини М Свежесть 75г","https://magnit.ru/product/1000272469-shpinat_mini_75g"]]],"aub":[[["Баклажан","https://5ka.ru/product/baklazhan--45656/"]],[["Баклажаны 600г","https://magnit.ru/product/8000096252-baklazhany_fasovannye_600g"]]],"pumpkin":[[["Тыква столовая свежая нарезанная 500г","https://5ka.ru/product/tykva-stolovaya-svezhaya-narezannaya-500g--3625860/"]],[["Тыква Мускатная","https://magnit.ru/product/1000303195-tykva_muskatnaya_1kg"]]],"radish":[[["Редис красный 500г","https://5ka.ru/product/redis-krasnyy-500g--77001549/"]],[["Редис 500г","https://magnit.ru/product/3412080037-redis_500g"]]],"apple":[[["Яблоко сезонное","https://5ka.ru/product/yabloko-sezonnoe--807/"]],[]],"lemon":[[],[["Лимон M Свежесть 2шт","https://magnit.ru/product/8000059289-limon_fasovannyy_2_sht"]]],"orange":[[["Апельсины","https://5ka.ru/product/apelsiny--60526/"]],[["Апельсины фасованные 1кг","https://magnit.ru/product/8000153889-apelsiny_navel_fasovannye_1kg_bf_"]]],"pear":[[["Груша сезонная","https://5ka.ru/product/grusha-sezonnaya--79222/"]],[["Груши Радужные","https://magnit.ru/product/8000173188-grusha_raduzhnaya_1kg"]]],"berry":[[["Клубника 250г","https://5ka.ru/product/klubnika-250g--26113/"]],[["Клубника 250г","https://magnit.ru/product/8000114288-klubnika_250g_bf_"]]],"blue":[[["Голубика 125г","https://5ka.ru/product/golubika-125g--54727/"]],[["Голубика 125г","https://magnit.ru/product/1444282069-golubika_125g"]]],"peaches":[[["Персики","https://5ka.ru/product/persiki--49874/"]],[["Персики Плоские","https://magnit.ru/product/1444500072-persiki_ploskie_1kg"]]],"buck":[[["Гречка ядрица 900г","https://5ka.ru/product/grechka-yadritsa-900g--3231481/"]],[["Крупа Агро-Альянс Гречневая ядрица 400г","https://magnit.ru/product/1000312587-agro_alyans_ekstra_krupa_grecha_400g_kartonnaya_upakovka_tsentralnaya_krupyanaya_kompaniya_ooo_12"]]],"lentil":[[["Чечевица Мистраль красная колотая 450г","https://5ka.ru/product/chechevitsa-mistral-krasnaya-kolotaya-450g--4130483/"]],[["Чечевица Красная колотая Premiere of Taste 450г","https://magnit.ru/product/1000567452-premiere_of_taste_chechevitsa_krasnaya_kolot_0_45kg_p_up"]]],"cous":[[["Кускус Агро-Альянс пшеничный 450г","https://5ka.ru/product/kuskus-agro-alyans-pshenichnyy-450g--3628681/"]],[["Кускус Bravolli 350г","https://magnit.ru/product/1079990118-kus_kus_bravolli_350g"]]],"flour":[[["Мука Makfa Пшеничная высший сорт 1кг","https://5ka.ru/product/muka-makfa-pshenichnaya-vysshiy-sort-1kg--2003107/"]],[["Мука Пшеничная 2кг в ассортименте","https://magnit.ru/product/1042229921-muka_pshenichnaya_khlebopekarnaya_2kg"]]],"noodles":[[],[["Лапша Sen Soy Fo-Kho рисовая 200г","https://magnit.ru/product/1000158616-lapsha_risovaya_sen_soy_200g"]]],"peas":[[["Горошек Globus зеленый 400г","https://5ka.ru/product/goroshek-globus-zelenyy-400g--41891/"]],[["Горошек зеленый консервированный Фрау Марта 450г","https://magnit.ru/product/8000083990-frau_marta_goroshek_zelenyy_gost_450g_st_ban"]]],"corn":[[["Кукуруза Heinz Сахарная 340г","https://5ka.ru/product/kukuruza-heinz-sakharnaya-340g--3479213/"]],[["Кукуруза Green Ribbon 340г","https://magnit.ru/product/1000546300-green_ribbon_kukuruza_340g"]]],"bean":[[["Фасоль Красная Цена красная в собственном соку, 360г","https://5ka.ru/product/fasol-krasnaya-tsena-krasnaya-v-sobstvennom-soku-3--3415786/"]],[["Фасоль красная натуральная Premiere of taste 400г","https://magnit.ru/product/8000105119-premiere_of_taste_fasol_krasnaya_naturalnaya_400g_zh_b_s_kl"]]],"chick":[[],[["Нут Green Ribbon 400г","https://magnit.ru/product/8000013399-green_ribbon_nut_400g_zh_b_s_kl"]]],"pickle":[[["Огурцы Красная Цена маринованные 720мл","https://5ka.ru/product/ogurtsy-krasnaya-tsena-marinovannye-720ml--3248992/"]],[["Огурцы Кубань продукт маринованные 680г","https://magnit.ru/product/1000156401-ogurtsy_kuban_produkt_marinovannye_680g"]]],"walnut":[[["Грецкий орех Семушка 110г","https://5ka.ru/product/gretskiy-orekh-semushka-110g--3428420/"]],[["Орехи грецкие очищенные","https://magnit.ru/product/1000484953-orekh_gretskiy_ochishchennyy_v"]]],"honey":[[["Мед Берестов А.С. Алтайцвет избранное горный натуральный цветочный полифлорный 500г","https://5ka.ru/product/med-berestov-a-s-altaytsvet-izbrannoe-gornyy-natur--2153615/"]],[["Мед Таёжный натуральный цветочный Ульеград 350г","https://magnit.ru/product/8000112729-ulegrad_med_naturalnyy_tsvetochnyy_tayezhnyy_350g_pl_ban"]]],"sugar":[[["Сахар белый песок 1кг","https://5ka.ru/product/sakhar-belyy-pesok-1kg--3230933/"]],[]],"ketchup":[[["Кетчуп Красная Цена Томатный 230г","https://5ka.ru/product/ketchup-krasnaya-tsena-tomatnyy-230g--3673978/"]],[["Кетчуп Mr. Ricco Томатный 300г","https://magnit.ru/product/1000077758-ketchup_mr_ricco_tomatnyy_pomod_350g"]]],"soy":[[["Соус соевый Sen Soy классический 250мл","https://5ka.ru/product/sous-soevyy-sen-soy-klassicheskiy-250ml--2164566/"]],[["Соевый соус Sen Soy Классический 1л","https://magnit.ru/product/1009991111-sous_soevyy_sen_soy_klassicheskiy_1l"]]],"nut":[[["Паста арахисовая Азбука продуктов кремовая 340г","https://5ka.ru/product/pasta-arakhisovaya-azbuka-produktov-kremovaya-340g--3621000/"]],[["Паста арахисовая классическая без сахара Азбука Продуктов 340г","https://magnit.ru/product/1000345566-azbuka_produktov_arakhisovaya_pasta_arakhisovaya_pasta_klassicheskaya_arakhis_bez_sakhara_340g_plast"]]],"raisin":[[["Изюм Красная цена 100г","https://5ka.ru/product/izyum-krasnaya-tsena-100g--3455550/"]],[["Изюм Восточный Гость сушеный голден 130г","https://magnit.ru/product/1000300798-izyum_vostochnyy_gost_sushenyy_golden_150g"]]],"oil":[[["Масло Красная цена подсолнечное рафинированное 900мл","https://5ka.ru/product/maslo-krasnaya-tsena-podsolnechnoe-rafinirovannoe--3387522/"]],[["Масло подсолнечное Злато 1л","https://magnit.ru/product/1719900001-maslo_podsolnechnoe_zlato_1l"]]],"cherry":[[["Томаты черри Global village Selection черные 250г","https://5ka.ru/product/tomaty-cherri-global-village-selection-chernye-250--4374015/"]],[["Томаты черри Flamenco красные 250г","https://magnit.ru/product/8000026401-tomaty_cherri_flamenco_krasnye_250g"]]],"basil":[[],[["Базилик М Свежесть 30г","https://magnit.ru/product/1000388051-bazilik_30g"]]],"thigh":[[["Бедро цыпленка Латифа Классическое охлажденное","https://5ka.ru/product/bedro-tsyplenka-latifa-klassicheskoe-okhlazhdennoe--4354021/"]],[["Бедро цыпленка-бройлера Петелинка охлажденное","https://magnit.ru/product/1000333429-petelinka_bedro_tsb_okhl_1kg_v_podlozhka_altayskiy_broyler_ao_4_5"]]],"gel":[[],[["Желатин Магнит пищевой 30г","https://magnit.ru/product/2170400005-zhelatin_magnit_pishchevoy_30g"]]],"tart3":[[["Тарталетки Кит для салата 15шт.","https://5ka.ru/product/tartaletki-kit-dlya-salata-15sht--2160789/"]],[["Тарталетки для икры Магнит 30шт","https://magnit.ru/product/1000128079-tartaletki_kit_ikornye_30sht"]]],"cookies":[[["Печенье Красная цена Чайное сахарное 300г","https://5ka.ru/product/pechene-krasnaya-tsena-chaynoe-sakharnoe-300g--3651811/"]],[]],"cheesec":[[["Сыр Hochland Сливочный творожный 60% 220г","https://5ka.ru/product/syr-hochland-slivochnyy-tvorozhnyy-60-bzmzh-220g--3467389/"]],[["Сыр творожный сливочный Sveza 60% 150г","https://magnit.ru/product/1000450007-sveza_syr_tvorozh_slivochnyy_60_150g_p_v_savushkin"]]],"olive":[[["Маслины Красная Цена без косточки 300г","https://5ka.ru/product/masliny-krasnaya-tsena-bez-kostochki-300g--3359793/"]],[["Маслины Магнит без косточки 350г","https://magnit.ru/product/1499919652-olivki_spainolli_bez_kostochki_350g"]]],"cake":[[["Шоколад N Nature темный 70г","https://5ka.ru/product/shokolad-n-nature-temnyy-70g--4384598/"]],[["Шоколад темный Российский Россия Щедрая Душа 41% 75г","https://magnit.ru/product/1000090828-shokolad_rossiyskiy_temnyy_90g"]]],"cran":[[],[["Клюква садовая быстрозамороженная Premiere of Taste 300г","https://magnit.ru/product/1000517887-premiere_of_taste_klyukva_sadovaya_zamorozh_300g_fl_p"]]],"sticks":[[],[["Корица Kotanyi целая 17г","https://magnit.ru/product/1000206694-kotanyi_priprava_koritsa_tselaya_17g_kotani_gmbkh_25"]]],"rosemary":[[["Розмарин Маркет Fresh, 30г","https://5ka.ru/product/rozmarin-market-fresh-30g--4294975/"]],[["Розмарин М Свежесть 30г","https://magnit.ru/product/1000388053-rozmarin_30g"]]],"juice":[[["Сок J7 апельсиновый с мякотью 970мл","https://5ka.ru/product/sok-j7-apelsinovyy-s-myakotyu-970ml--3190682/"]],[["Апельсиновый сок Кубаночка 1л","https://magnit.ru/product/8000063161-kubanochka_sok_apelsin_1l_t_pak_grand_star"]]],"creamwhip":[[["Сливки Село Зеленое для взбивания ультрапастеризованные 33% 500г","https://5ka.ru/product/slivki-selo-zelenoe-dlya-vzbivaniya-ultrapasterizo--3671633/"],["Сливки Вкуснотеево для взбивания 33% 250г","https://5ka.ru/product/slivki-vkusnoteevo-dlya-vzbivaniya-33-bzmzh-250g--4063280/"],["Сливки Петмол для взбивания ультрапастеризованные 33% 1000г","https://5ka.ru/product/slivki-petmol-dlya-vzbivaniya-ultrapasterizovannye--3924342/"],["Сливки Белый Город 33% 500г","https://5ka.ru/product/slivki-belyy-gorod-33-bzmzh-500g--2052244/"]],[["Сливки Вкуснотеево для взбивания ультрапастеризованные 33% 250г","https://magnit.ru/product/1000299287-vkusnoteevo_slivki_33_ultrapasterizovannye_normalizovannye_slivki_dlya_vzbivaniya_250g_linpak_moloch"],["Сливки Петмол для взбивания 33% ультрапастеризованные 1л","https://magnit.ru/product/1000112679-petmol_slivki_ultrapasterizovannye_33_1000g_tetra_brik_aseptik_yunimilk_ooo_12"],["Сливки Село Зеленое для взбивания ультрапастеризованные 33% 500мл","https://magnit.ru/product/1000207057-selo_zelenoe_slivki_dlya_vzbivaniya_ultrapasterizovannyy_33_500g_tetra_pak_oao_milkom_proizvodstvenn"],["Сливки ультрапастеризованные Петмол 33% 500г","https://magnit.ru/product/1899910036-krem_petmol_slivochnyy_33_500g"],["Сливки для взбивания Я Люблю Готовить 33% 500г","https://magnit.ru/product/1000403362-ya_lyublyu_gotovit_slivki_d_vzbiv_33_500ml_tba_milkom"]]],"cocoa":[[["Какао-порошок Красная цена 100г","https://5ka.ru/product/kakao-poroshok-krasnaya-tsena-100g--4265927/"]],[["Какао-порошок Золотой ярлык 100г","https://magnit.ru/product/1000125976-kakao_naturalnyy_zolotoy_yarlyk_100g"]]],"porkfil":[[],[["Вырезка свиная крупнокусковая","https://magnit.ru/product/1149990033-k_k_vyrezka_svinaya_okhl_sp_gm"]]],"water":[[["Вода питьевая Святой Источник негазированная, 1.5л","https://5ka.ru/product/voda-pitevaya-svyatoy-istochnik-negazirovannaya-1--1913/"]],[["Вода негазированная Пилигрим 1.5л","https://magnit.ru/product/1522000001-piligrim_pitevaya_voda_negaz_1_5l_pl_but_merkuriy_6"]]],"tea":[[["Чай черный Азерчай Букет 25х2г","https://5ka.ru/product/chay-chernyy-azerchay-buket-25kh2g--3649730/"]],[["Чай черный Моя цена Индийский мелколистовой 20 пакетиков 30г","https://magnit.ru/product/1000216926-chay_chernyy_moya_tsena_indiyskiy_20pak"]]],"kvass":[[["Квас Черноголовка, 1.5л","https://5ka.ru/product/kvas-chernogolovka-1-5l--4452349/"]],[["Квас Русский колос фильтрованный пастеризованный 1.5л","https://magnit.ru/product/1000553707-russkiy_kolos_kvas_filtrovan_pasterizov_1_5l_pl_but"]]],"applejuice":[[["Сок Santal яблочный 1л","https://5ka.ru/product/sok-santal-yablochnyy-1l--3498243/"]],[["Сок Добрый Яблоко 1л","https://magnit.ru/product/2400017290-sok_dobryy_yablochnyy_osvetlennyy_1l"]]],"soda":[[["Напиток Черноголовка Тархун 0.5л","https://5ka.ru/product/napitok-chernogolovka-tarkhun-0-5l--3387152/"]],[["Напиток Тархун Черноголовка 500мл","https://magnit.ru/product/1000021017-napitok_tarkhun_napitki_iz_chernogolovki_gazirovannyy_500ml"]]],"coffee":[[],[["Кофе молотый Mokka Coffesso 250г","https://magnit.ru/product/8000008280-coffesso_mokka_kofe_molotyy_250g_m_up"]]],"mors":[[["Морс Зелёная Линия клюквенный 1л","https://5ka.ru/product/mors-zelyonaya-liniya-klyukvennyy-1l--4297529/"]],[["Морс Vifresh Клюква 1л","https://magnit.ru/product/1000487602-vifresh_mors_klyukva_1l_t_pak"]]],"compote":[[],[["Компот вишня-малина Фрутоняня 500мл","https://magnit.ru/product/1000154618-kompot_frutonyanya_vishnya_malina_500ml"]]],"mineral":[[["Вода Рычал-Су минеральная питьевая газированная, 500мл","https://5ka.ru/product/voda-rychal-su-mineralnaya-pitevaya-gazirovannaya--3340815/"]],[]],"kefir":[[["Кефир Пискаревский 2.5% 900г","https://5ka.ru/product/kefir-piskarevskiy-2-5-bzmzh-900g--2173827/"]],[["Кефир Молочная легенда термостатный 2.5% 900мл","https://magnit.ru/product/1000262979-molochnaya_legenda_kefir_2_5_0_9l_pl_but_kazminskiy_mk_6"]]],"tomatoJuice":[[["Сок Добрый томат 1л","https://5ka.ru/product/sok-dobryy-tomat-1l--58050/"]],[["Сок Fruit Hit томатный 1л","https://magnit.ru/product/1000458305-fruit_hit_sok_tomatnyy_1l_t_pak"],["Сок томатный с мякотью Магнит 950мл","https://magnit.ru/product/8000070724-magnit_sok_tomatnyy_s_myakotyu_0_95l_t_pak_infud"]]],"grapeJuice":[[["Нектар Добрый виноград 1л","https://5ka.ru/product/nektar-dobryy-vinograd-1l--90347/"]],[["Нектар Добрый Виноград 1л","https://magnit.ru/product/1510000048-nektar_dobryy_vinograd_1l"]]],"cherryJuice":[[["Нектар Global Village Вишня осветленный 0.95л","https://5ka.ru/product/nektar-global-village-vishnya-osvetlennyy-0-95l--3634677/"]],[["Сок Fruit Hit 100% Вишня 1л","https://magnit.ru/product/1000418448-fruit_hit_sok_100_vishnya_gost_1l_t_pak"]]],"pineJuice":[[["Нектар Global Village ананасовый 950мл","https://5ka.ru/product/nektar-global-village-ananasovyy-950ml--3634676/"]],[["Сок Rich Ананас 1л","https://magnit.ru/product/3275570003-sok_rich_ananasovyy_s_myakotyu_1l"]]],"peachJuice":[[],[["Нектар Pro Sok персиковый 1л","https://magnit.ru/product/1000516919-pro_sok_nektar_persikovyy_1l_t_pak"],["Персиковый нектар Rich 1л","https://magnit.ru/product/3275860002-nektar_rich_persikovyy_1l"]]],"pearJuice":[[["Сок Barinoff грушевый с мякотью 0.25л","https://5ka.ru/product/sok-barinoff-grushevyy-s-myakotyu-0-25l--3689902/"]],[["Сок Сады Придонья Яблоко-груша с мякотью 1л","https://magnit.ru/product/9899996140-sady_pridonya_sok_yabloko_grusha_1l_sady_pridonya_12"]]],"fruitJuice":[[["Сок Сады Придонья мультифруктовый 1л","https://5ka.ru/product/sok-sady-pridonya-multifruktovyy-1l--26868/"]],[["Нектар Pro Sok мультифруктовый 1л","https://magnit.ru/product/1000418454-pro_sok_nektar_multifruktovyy_1l_t_pak"]]],"pomJuice":[[],[["Сок Магнит гранатовый 1л","https://magnit.ru/product/9842300001-magnit_semeynye_sekrety_sok_granatovyy_1l_rossiya_6"]]],"carrotJuice":[[],[["Нектар Магнит Морковный 1л","https://magnit.ru/product/1000529749-magnit_nektar_morkovnyy_1l_st_but"]]],"mangoJuice":[[],[["Нектар Il Primo Манго с мякотью 1л","https://magnit.ru/product/1000564769-il_primo_nektar_mango_s_myakot_1l_t_pak_sady_pridonya"],["Нектар Я Манго с мякотью 970мл","https://magnit.ru/product/1000048721-ya_nektar_mango_s_myakotyu_0_97l_lebedyanskiy_ekz_6_12"]]],"birchJuice":[[],[]],"berryJuice":[[],[]],"cola":[[["Напиток Кола Добрый с пониженной калорийностью газированный 1л","https://5ka.ru/product/napitok-kola-dobryy-s-ponizhennoy-kaloriynostyu-ga--4429993/"],["Напиток газированный Черноголовка Кола со вкусом шёлковая смородина без сахара, 1л","https://5ka.ru/product/napitok-gazirovannyy-chernogolovka-kola-so-vkusom--4447054/"]],[]],"lemonSoda":[[["Напиток газированный Laimon Fresh лайм-лимон-мята, 1.3л","https://5ka.ru/product/napitok-gazirovannyy-laimon-fresh-laym-limon-myata--4447826/"]],[]],"lemonTea":[[["Чай черный Yes! Tea со вкусом персика 1л","https://5ka.ru/product/chay-chernyy-yes-tea-so-vkusom-persika-1l--4306748/"],["Напиток Ti Чай холодный зеленый 1.25л","https://5ka.ru/product/napitok-ti-chay-kholodnyy-zelenyy-1-25l--3669882/"]],[]],"grapefruitJuice":[[],[]]};
const gearNames={stove:'Плита',oven:'Духовка',blender:'Блендер',mixer:'Миксер',freezer:'Морозилка',kettle:'Чайник'};
const defaultGear=['stove','oven','blender','mixer','freezer','kettle'];
const blocks={
 'Свинина':['pork','porkfil','ham','bacon','dogs','gel'],
 'Говядина':['beef','dogs','gel'],
 'Птица':['chicken','thigh','dogs','ham'],
 'Рыба':['f','cod','fish'],
 'Креветки':['shrimp'],
 'Молочное':['milk','butter','c','curd','cream','mozz','feta','y','cheesec','creamwhip','kefir'],
 'Яйца':['e','mayo'],
 'Орехи и арахис':['nut','walnut'],
 'Мясо':['chicken','thigh','ham','dogs','beef','pork','porkfil','bacon','gel']
};
const equipment={
 oven:[21,28,48,61,62,66,71,77,82,83,93,94,95,96,97,98,99,100,101,102,103,104,105,106,180,190,194,198,203,204,205,207,208,209,217,218],
 blender:[20,25,34,39,88,90,115,118,136,145,151,153,172],
 mixer:[195,211],
 freezer:[88,91,111],
 kettle:[71,74,75,152,153,174,201],
 stove:[0,1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,21,22,23,24,26,27,28,29,30,31,32,33,34,35,36,37,39,40,41,42,43,44,45,46,47,49,50,51,52,53,54,55,56,57,60,64,65,66,67,68,69,70,72,73,76,78,79,80,81,84,85,86,89,92,107,108,109,110,112,114,116,117,120,121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,143,146,147,148,149,150,151,154,155,156,157,158,165,166,167,170,173,175,176,177,178,179,181,182,188,191,192,195,199,200,202,210,212,215,217,219]
};
for(const r of all)r.gear=Object.keys(equipment).filter(k=>equipment[k].includes(r.id));
function fitsKit(r,h){return r.gear.every(k=>h.includes(k)||k==='kettle'&&h.includes('stove'))}
const toolsOf=r=>r.gear.map(k=>gearNames[k]).join(' · ');
const rounds=(value,unit)=>{
 if(value<.125)return 'менее ¼ '+unit;
 if(value<.375)return '¼ '+unit;
 const x=Math.round(value*2)/2;
 return (Number.isInteger(x)?String(x):(x>=1?Math.floor(x)+' ':'')+'½')+' '+unit;
};
const humanCount=(k,q)=>{
 if(weights[k])return '≈ '+Math.max(1,Math.round(weights[k]*q))+' г';
 const x=unitInfo[k];if(!x)return '';
 const words={'пачки':'пач.','банки':'бан.','упаковки':'уп.','куска':'шт.','полоски':'ломт.','шарика':'шт.','плитки':'плитки','пучка':'пуч.','веточки':'вет.','кочана':'кочана','вырезки':'шт.','листьев':'шт.','ягод':'шт.','ломтика':'ломт.'};
 const n=q/x[0];
 const inflect={'плитки':['плитка','плитки','плиток'],'горсти':['горсть','горсти','горстей'],'кочана':['кочан','кочана','кочанов']};
 const v=Math.round(n*2)/2,unit=Number.isInteger(v)&&inflect[x[1]]?plural(v,...inflect[x[1]]):words[x[1]]||x[1];
 if(['ст. л.','ч. л.'].includes(unit)&&n>=14&&['oil','milk','juice','creamwhip','soy'].includes(k))return '≈ '+rounds(q/200,'стак.');
 return '≈ '+rounds(n,unit);
};
function config(){
 const start=!st.onboarded;
 const title=start?'<header class="head"><div class="mark">Есть<span>!</span></div>'+note('Моя кухня')+'</header>':top('Моя кухня');
 const row=Object.entries(gearNames).map(([k,label])=>btn('gear:'+k,'option',check(st.editGear.includes(k))+'<span>'+label+'</span>','aria-pressed="'+st.editGear.includes(k)+'"')).join('');
 const chips=Object.entries(blocks).map(([name,group],i)=>{
  const checked=group.every(k=>st.editBlock.includes(k));
  return btn('forbid:'+i,'option ban-option',check(checked?'mixed':false)+'<span>'+name+'</span>','aria-pressed="'+checked+'"');
 }).join('');
 const sampleNames=st.editBlock.map(nameOf);
 return title+stack((start?'<div><h1>Как ты готовишь?</h1>'+note('Подберём блюда под твою кухню. Это можно изменить в профиле.')+'</div>':'')+
 field('Что есть на кухне?','<div class="mix">'+row+'</div>')+
 field('Что исключить?',note('Нажми на продукты, которые не ешь.')+'<div class="mix">'+chips+'</div>')+
 (sampleNames.length?'<div class="subtle">'+sampleNames.join(', ')+'</div>':'')+
 note('Со свининой исключаем ветчину, бекон, колбаски и желатин неизвестного происхождения. При аллергии проверь состав на упаковке.')+
 field('Бюджет покупок',tabs('initialBudget',tiers,st.editTier))+
 '<div class="fix-action">'+actBtn('applyGear',start?'Начать':'Сохранить','tick')+'</div>');
}
function changeRestrictions(previous,i){
 const groups=Object.values(blocks),group=groups[i];
 if(!group.every(k=>previous.includes(k)))return [...new Set([...previous,...group])];
 const keep=groups.filter((list,j)=>j!==i&&list.some(k=>!group.includes(k))&&group.some(k=>!list.includes(k))&&list.every(k=>previous.includes(k))).flat();
 return previous.filter(k=>!group.includes(k)||keep.includes(k));
}
function setupGear(){
 st.editGear=st.gear.slice();st.editBlock=st.exclude.slice();st.editTier=st.tier;
}
function applyRules(){
 st.stock=st.stock.filter(k=>!st.exclude.includes(k));
 st.plan=filterMenu(st.plan);st.regular=filterMenu(st.regular);st.occasion=filterMenu(st.occasion);
 amend(st.fest);normalizeDrinks(st.plan.draftDrinks);normalizeDrinks(st.regular?.draftDrinks);st.pageNo=0;
}
function optionAct(a,i,v){
 switch(a){
 case 'config':setupGear();go('config');break;
 case 'initialBudget':st.editTier=i;break;
 case 'gear':flip(st.editGear,v);break;
 case 'forbid':st.editBlock=changeRestrictions(st.editBlock,i);break;
 case 'applyGear':{
  const start=!st.onboarded;
  st.onboarded=true;
  st.gear=st.editGear.slice();st.exclude=st.editBlock.slice();
  if(st.tier!==st.editTier)costAct('tier',st.editTier);
  applyRules();
  go(start?'home':'back');
  break;
 }
 default:return false;
 }
 return true;
}
const frames={"223":["opoven","optomato","opcheese","oproll","end"],"224":["optomato","opcheese","l","opcrack","opwhisk","oppan","end"],"225":["b","o","opfridge"],"226":["opbanana","o","oppancake","end"],"227":["b","o","opblendFruit"],"228":["opricewash","oprice","oplid","optuna","opslice","end"],"229":["opricewash","oprice","opfridge","optuna","opdice","end"],"230":["opricewash","oprice","oplid","optuna","opslice","opportion","end"],"231":["opcheese","oppeel","opcrack","opwhisk","oplid","end"],"232":["p","opcheese","opcrack","opwhisk","opportion","end"],"233":["opoven","p","opcheese","opportion","end"],"234":["optomato","t","opcrack","opwhisk","end"],"235":["opoven","t","opcrack","end"],"236":["opeggwater","opeggwater","opcoolEgg","oppeelEgg","optomato","end"],"237":["optomato","optuna","oppasta","end"],"238":["opoven","oppot","oppasta","opdrain","optuna","optomato","end"],"239":["oppot","oppasta","opdrain","optuna","optomato","end"],"240":["opoven","l","opcheese","opdice","end"],"241":["opcheese","step1","end"],"242":["l","opcheese","u","oppan","end"],"243":["opoven","opbanana","o","end"],"244":["opbanana","end"],"245":["b","opoat","opblendFruit","opfridge"],"246":["opoven","opcrack","opmixer","opcheese","c","opoven","end"],"247":["opeggwater","opeggwater","opcoolEgg","oppeelEgg","opcheese","end"],"248":["opcheese","opcheese","end"],"249":["t","opslice","end"],"250":["u","optomato","end"],"251":["opoven","t","u","end"],"252":["p","end"],"253":["opoven","p","end"],"254":["oppotato","oppot","opmash"],"255":["opoven","oppot","oppasta","opdrain","opcheese","opgrate"],"256":["oppot","oppasta","opdrain","opcheese","c","end"],"257":["opcheese","oppasta","end"],"258":["b","opfreeze","opblendFruit"],"259":["b","y","opfreeze"],"260":["opbanana","end"],"261":["opricewash","optomato","opcheese","end"],"262":["opricewash","oprice","oplid","opoven","optomato","t","opportion","end"],"263":["opricewash","oprice","opoven","t","opcheese","end"],"264":["opeggwater","opeggwater","opcoolEgg","oppeelEgg","optuna","u","opcutEgg","end"],"265":["optuna","opcrack","opwhisk","opslice","end"],"266":["opcrack","opwhisk","oppan","optuna","step1","end"],"267":["opoven","opcheese","l","end"],"268":["opoven","opcheese","l","end"],"269":["opcheese","end"],"270":["oppot","oppasta","opdrain","optomato","end"],"271":["opoven","t","oppot","oppasta","opdrain","end"],"272":["optomato","end"],"273":["opricewash","oprice","opcrack","opwhisk","end"],"274":["opricewash","oprice","oplid","opcrack","opwhisk","end"],"275":["opricewash","oprice","oppan","end"],"276":["optomato","t","opcheese","end"],"277":["t","opcheese","end"],"278":["opcheese","c","optomato","end"],"279":["o","opfridge"],"280":["o","end"],"281":["o","opfreeze"],"282":["oppot","opcrack","end"],"283":["opoven","opcrack","opmixer","opoven","end"],"284":["opcrack","opwhisk","oppan","end"],"285":["opoven","opcrack","opwhisk","opwhisk","end"],"286":["opcrack","opwhisk","opwhisk","opsteam","end"],"287":["opcurd","end"],"288":["b","opfreeze","opblendFruit"],"289":["opoven","opcurd","b","end"],"290":["t","avo","opbread","end"],"291":["avo","optomato","optoast","end"],"292":["avo","t","oppan","end"],"293":["opoven","opapple","end"],"294":["opapple","opfridge"],"295":["opapple","opoat","end"],"296":["opoven","opcrack","opwhisk","opcurd","end"],"297":["opcrack","opwhisk","opcurd","opsteam","end"],"298":["opoven","opcrack","opwhisk","opcurd","end"],"299":["opcheese","end"],"300":["opoven","opcheese","l","end"],"301":["opoven","opcheese","ham","end"],"302":["opricewash","oprice","oplid","opcutChicken","oplid","opbroccoli"],"303":["opricewash","oprice","opcutChicken","opchicken","opprobe","opbroccoli","end"],"304":["opricewash","oprice","opcutChicken","opchicken","opprobe","opbroccoli","opoven","end"],"305":["oppotato","oppot","opsalmon","opmash","opportion","opdice","end"],"306":["opoven","p","opsalmon","opdice","end"],"307":["oppotato","opfish","oppot","step1","end"],"308":["opbuck","opmushroom","oponion","opgrillmushroom","end"],"309":["opbuck","opoven","opmushroom","oponion","opgrillmushroom","end"],"310":["opoven","opmushroom","oponion","end"],"311":["optomato","t","oplid","oppot","oppasta","opdrain","end"],"312":["oppot","oppasta","opdrain","opbeef","optomato","end"],"313":["oppot","oppasta","opdrain","opbeef","opoven","t","end"],"314":["lentil","oponion","opcarrot","opfryveg","end"],"315":["lentil","oponion","opcarrot","opfryveg","end"],"316":["lentil","oponion","opcarrot","opfryveg","opoven","end"],"317":["opoven","opwater","opfish","pepper","end"],"318":["opwater","opfish","opcutveg","end"],"319":["opoven","opwater","opcutveg","end"],"320":["opoven","l","opcutChicken","opchicken","opprobe","opdice","y","end"],"321":["opcutChicken","opchicken","opprobe","step1","step7","end"],"322":["opoven","opcutChicken","opoven","u","opcream","end"],"323":["opcutChicken","opchicken","opprobe","l","oppan","u","end"],"324":["opcutChicken","opchicken","opprobe","u","opcream","end"],"325":["opcutChicken","opchicken","opprobe","opfridge","opdice","l","oppan","end"],"326":["opcutChicken","opchicken","opprobe","opslice","end"],"327":["opcutChicken","opchicken","opprobe","step1","opblend","end"],"328":["opoven","pepper","optomato","bean","end"],"329":["opcutveg","optomato","bean","end"],"330":["opcutveg","optomato","bean","end"],"331":["opberrycut","opfreeze","opnuts","end"],"332":["opberrycut","opnuts","y","opfreeze"],"333":["opberrycut","opnuts","end"],"334":["u","opcurd","opbread","end"],"335":["u","opcurd","opbread","end"],"336":["u","opcurd","end"],"337":["noodles","opshrimp","opcarrot","end"],"338":["noodles","opcarrot","opshrimp","end"],"339":["noodles","opshrimp","opcarrot","end"],"340":["opoven","p","opmushroom","opgrillmushroom","end"],"341":["oppotato","oppot","opmushroom","opgrillmushroom","opmash","end"],"342":["opoven","oppeel","opmushroom","opgrillmushroom","end"],"343":["opwater","opjar","opdice","t","end"],"344":["opwater","opjar","u","optomato","end"],"345":["opwater","opjar","opdice","optomato","end"],"346":["opricewash","oprice","oplid","opcabbage","pork","opportion","end"],"347":["opricewash","oprice","pork","opcabbage","end"],"348":["opricewash","oprice","oplid","oppot","pork","opcabbage","end"],"349":["opoven","opmushroom","opcheese","opherbs","opgrillmushroom","end"],"350":["beet","beet","opnuts","end"],"351":["opeggwater","opeggwater","opcoolEgg","oppeelEgg","opmushroom","opgrillmushroom","end"],"352":["opoven","pepper","pepper","opherbs","end"],"353":["opoven","oppeel","optuna","opherbs","opoven","end"],"354":["optoast","opshrimp","opherbs","end"],"355":["zucchini","opcurd","opherbs","end"],"356":["opcheese","opnuts","opcheese","opfridge"],"357":["opfish","u","end"],"358":["opcutChicken","opchicken","opprobe","optoast","opherbs","end"],"359":["aub","optomato","end"],"360":["optoast","opmushroom","opgrillmushroom","end"],"361":["oppotato","oppot","opoven","opcheese","opmash","end"],"362":["beet","beet","opnuts","end"],"363":["opcrack","opwhisk","oppan","opherbs","end"],"364":["opmushroom","opgrillmushroom","bean","end"],"365":["opcheese","opapple","end"],"366":["t","opcurd","opherbs","opgarlic","end"]};
[[223,["oven"]],[224,["stove"]],[225,[]],[226,["stove"]],[227,["blender"]],[228,["stove"]],[229,["stove"]],[230,["stove"]],[231,["stove"]],[232,["stove"]],[233,["oven"]],[234,["stove"]],[235,["oven"]],[236,["stove"]],[237,["stove"]],[238,["oven","stove"]],[239,["stove"]],[240,["oven"]],[241,["stove"]],[242,["stove"]],[243,["oven"]],[244,["stove"]],[245,["stove","blender"]],[246,["oven","mixer"]],[247,["stove"]],[248,["stove"]],[249,[]],[250,[]],[251,["oven"]],[252,["stove"]],[253,["oven"]],[254,["stove"]],[255,["oven","stove"]],[256,["stove"]],[257,["stove"]],[258,["freezer","blender"]],[259,["freezer"]],[260,["mixer"]],[261,["stove"]],[262,["stove","oven"]],[263,["stove","oven"]],[264,["stove"]],[265,["stove"]],[266,["stove"]],[267,["oven"]],[268,["oven"]],[269,["stove"]],[270,["stove"]],[271,["oven","stove"]],[272,["stove"]],[273,["stove"]],[274,["stove"]],[275,["stove"]],[276,["stove","blender"]],[277,[]],[278,["stove"]],[279,[]],[280,["stove"]],[281,["stove","freezer"]],[282,["stove"]],[283,["oven","mixer"]],[284,["stove"]],[285,["oven"]],[286,["stove"]],[287,[]],[288,["freezer","blender"]],[289,["oven"]],[290,["stove"]],[291,["stove","blender"]],[292,["stove"]],[293,["oven"]],[294,[]],[295,["stove","blender"]],[296,["oven"]],[297,["stove"]],[298,["oven"]],[299,[]],[300,["oven"]],[301,["oven"]],[302,["stove"]],[303,["stove"]],[304,["stove","oven"]],[305,["stove"]],[306,["oven","stove"]],[307,["stove"]],[308,["stove"]],[309,["stove","oven"]],[310,["oven"]],[311,["stove"]],[312,["stove"]],[313,["stove","oven"]],[314,["stove"]],[315,["stove","blender"]],[316,["stove","oven"]],[317,["oven","kettle","stove"]],[318,["kettle","stove"]],[319,["oven","kettle"]],[320,["oven","stove"]],[321,["stove"]],[322,["oven"]],[323,["stove"]],[324,["stove"]],[325,["stove"]],[326,["stove"]],[327,["stove","blender"]],[328,["oven"]],[329,["stove"]],[330,[]],[331,["freezer","blender"]],[332,["freezer"]],[333,["stove"]],[334,["stove"]],[335,["stove"]],[336,[]],[337,["kettle","stove"]],[338,["kettle","stove"]],[339,["kettle","stove"]],[340,["oven","stove"]],[341,["stove"]],[342,["oven","stove"]],[343,["kettle"]],[344,["kettle"]],[345,["kettle","stove"]],[346,["stove"]],[347,["stove"]],[348,["stove"]],[349,["oven","stove"]],[350,["stove"]],[351,["stove"]],[352,["oven"]],[353,["oven"]],[354,["stove"]],[355,["stove"]],[356,[]],[357,["stove"]],[358,["stove","blender"]],[359,["stove"]],[360,["stove"]],[361,["stove","oven"]],[362,["stove","blender"]],[363,["stove"]],[364,["stove"]],[365,[]],[366,[]]].forEach(([id,kit])=>{all[id].gear=kit});
menuPools[0].push(...[349,350,351,352,353,354,355,356,357,358,359,360,361,362,363,364,365,366]);
// Для повторяющихся действий указан конкретный кадр и номер шага внутри рецепта.
const actionIndex={};
const shots={
 flatPan:'0.2 141.3',roll:'1.3 13.2 126.2 127.1',omelet:'2.3 18.2 35.4 36.4 45.2 51.2 54.2',
 oatSoak:'3.0 15.0 39.0 70.0 170.1',oatPan:'4.0 40.0 123.1 281.0',oat:'3.1 15.1 39.1 122.2 123.3 173.1',
 oatMix:'225.1 226.1 227.1 243.2 279.0 280.0',bananaSlice:'88.0 89.0 185.0 225.0 227.0 245.0 258.0 259.0 288.0 289.2',
 cavity:'6.4 52.2 334.0 344.2',ribbon:'59.1 242.2 251.2 264.5 323.5 336.0 357.1',ucgrate:'322.3 324.3 335.0',
 step0:'5.4 13.0 14.0 19.0 29.2 58.0 130.4 131.4 141.0 146.1 147.2 159.0 160.0 161.0 164.0 187.1',step1:'160.1',slice:'250.0',
 tgrate:'27.3 33.2 60.0',simmer:'10.2 60.1 143.3 234.1 262.5 276.1 311.1',
 tomato:'34.0 61.1 249.0 251.1 263.3 271.1 292.1 313.5 222.0',stuff:'235.1 277.0 290.0 343.3 366.0',
 flatCut:'64.0 141.2 240.1 267.2 300.2 320.1',pastaTest:'11.1 12.1 23.1 24.1 33.1 67.1 134.1 175.1 176.1',
 pgrate:'232.0 233.1 252.0',pierce:'93.1 306.1 340.1',tossPan:'178.2',bake:'21.1 204.1',
 lid:'17.2 36.5 51.3 80.1 114.1',pan:'50.0 178.1',banana:'16.1 53.0',blend:'20.1 153.4',blendFruit:'25.1 88.3 118.2 145.1 172.1',
 oven:'198.2 203.2',probe:'77.2',ricewash:'69.0',rice:'129.2',lemon:'174.1',pot:'125.2',garlic:'204.2',salmon:'194.2',
 freeze:'88.1',tuna:'63.1 163.1',mash:'22.2',dough:'76.0',rollDough:'76.2',jar:'106.1 110.0',fish:'139.2',
 step5:'128.7 141.7 181.6 182.6',berrycut:'144.1',berries:'112.0 200.0',wash:'216.0 209.1',soup:'151.5',
 milkpour:'92.0 122.1 123.2 173.0',milkwarm:'92.1',yogurt:'171.0 171.1 259.1 332.2',avoCut:'87.0 120.1 121.2 290.1 291.0 292.0',
 drainBeans:'107.0 142.0 143.0 328.3 329.2 330.2 364.2',beetCut:'101.1 166.0 350.3 362.3',
 porkChop:'79.0 154.4 155.1 346.4 347.2 348.4',meat:'79.2',lentils:'73.0 314.0 315.0 316.0',
 hamSlice:'82.1 126.0 127.0 301.2',noodleBoil:'337.0 338.0 339.0',couscous:'74.0 138.3 152.0 153.0 319.1',
 buckwash:'72.0 132.0 182.0',orangePress:'113.1',cheesemix:'115.1 213.0 221.1 222.1',cutveg:'317.3 328.1 352.1'
};
for(const [id,pairs] of Object.entries(shots))for(const pair of pairs.split(' '))actionIndex[pair]=id.startsWith('step')?id:'op'+id;
const customNames={
 '88.3':'Измельчаем замороженный банан','141.3':'Подсушиваем лаваш','171.1':'Поливаем мёдом','259.1':'Окунаем в йогурт','332.2':'Распределяем йогурт','204.2':'Измельчаем чеснок','125.2':'Отвариваем вареники','145.1':'Готовим ягодный крем','213.0':'Готовим сырный крем','222.1':'Крошим фету','151.5':'Снимаем суп с плиты','10.2':'Тушим помидоры с яйцами','88.1':'Замораживаем банан','334.0':'Делаем лодочки из огурца','344.2':'Делаем лодочки из огурца'
};
const newFrames={"cavity":"Делаем лодочки","ribbon":"Снимаем тонкие ленты","ucgrate":"Натираем огурец","stuff":"Вынимаем мякоть","tgrate":"Натираем помидоры","simmer":"Тушим помидоры","flatCut":"Режем лаваш","flatPan":"Готовим на сковороде","oatMix":"Смешиваем хлопья","oatPan":"Подсушиваем хлопья","oatSoak":"Заливаем хлопья","bananaSlice":"Режем банан","pgrate":"Натираем картофель","pierce":"Прокалываем кожуру","omelet":"Готовим омлет","pastaTest":"Проверяем макароны","milkwarm":"Нагреваем молоко","milkpour":"Добавляем молоко","yogurt":"Перемешиваем йогурт","avoCut":"Разрезаем авокадо","drainBeans":"Даём воде стечь","beetCut":"Нарезаем свёклу","porkChop":"Нарезаем свинину","lentils":"Промываем чечевицу","hamSlice":"Подготавливаем ветчину","noodleBoil":"Варим лапшу","couscous":"Запариваем кускус","buckwash":"Промываем гречку","orangePress":"Выжимаем сок","cheesemix":"Перемешиваем сыр","rollDough":"Раскатываем тесто","tossPan":"Обжариваем картофель"};
const tiers=['Эконом','Средний','Премиум'];
const rub=x=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(x)+' ₽';
const clean=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const domain=s=>s?'magnit.ru':'5ka.ru';
const storeLink=(url,title,cl='out')=>`<a href="${clean(url)}" target="_blank" rel="noopener noreferrer" class="${cl}">${title}${icon('external')}</a>`;
function brandAt(k,i){
 let str=book[k][2][i];
 if(/^(Красная цена|Моя цена)$/i.test(str))str=st.store?'Моя цена':'Красная цена';
 return str;
}
const sizeKey=k=>k+'.'+st.plan.week;
function productOf(k,qty,index,defaultOnly=false){
 const [weight,prices]=book[k],tier=index??st.chosen[k]??st.tier;
 const own=defaultOnly?null:st.manual[k];
 const soft=softKeys.indexOf(k),size=soft>=0&&drinkBucket(st.plan)?.soft?.[soft]?drinkSize(drinkBucket(st.plan),soft):st.plan.drinkSizes?.[k];
 const unit=own?.unit||size||weight,unitPrice=own?.rate||Math.max(1,Math.round(prices[tier]*unit/weight)),brand=own?.brand||brandAt(k,tier);
 const auto=Math.ceil(qty/unit),packs=defaultOnly?auto:(st.plan.packs[sizeKey(k)]??auto);
 const precise=!!own||!moreBeverages[k]&&!['u','t','p','onion','carrot','avo','b','pepper','cabbage','zucchini','greens','garlic','beet','dill','aub','pumpkin','radish','apple','lemon','orange','pear','berry','blue','peaches','cherry','basil','rosemary'].includes(k)&&!/на вес|весов|без марки|отборн|песочн|в банке|очищенные|классический|без добавок|филе на вес/i.test(brand);
 const search=items[k][4]+(precise?' '+brand:''),count=quantities(k,qty),pack=quantities(k,unit),label=nameOf(k);
 return {k,qty,tier,unit,unitPrice,brand,packs,search,precise,count,pack,label,total:Math.round(unitPrice*packs*100)/100,auto,custom:!!own};
}
function basket(){return Object.entries(remain(st.plan)).map(([k,qty])=>productOf(k,qty))}
const totalOf=list=>list.reduce((sum,item)=>sum+item.total,0);
function basketText(){
 const order=basket().filter(x=>x.packs);
 return [moneyNames[st.store]+' · '+tiers[st.tier],...order.map(x=>`${x.label} · ${x.brand} — ${x.packs} × ${x.pack} · ≈ ${rub(x.total)}`),'Итого без доставки ≈ '+rub(totalOf(order)),shops[st.store]].join('\n');
}
function priceHeader(delivery=false){
 const p=st.plan,adult=delivery?0:adultCost(p),list=basket(),order=totalOf(list);
 const label=delivery?'К заказу':p.week>=0?'Неделя '+(p.week+1):'Осталось купить';
 const amount=order+adult;
 if(!list.length&&!adult&&p.sample)return '';
 return '<div class="pricebox">'+
 line('<span>'+label+'</span>','<strong data-cost="'+Math.round(amount*100)+'">≈ '+rub(amount)+'</strong>')+
 (adult?note('Продукты '+rub(order)+' · Отдельно 18+ '+rub(adult)):'')+
 tabs('tier',tiers,st.tier)+
 note('Оценка за упаковки без доставки.'+(Object.keys(st.manual).length||Object.keys(st.chosen).length?' При смене бюджета замены сбросятся.':''))+'</div>';
}
const tipByKey={
 creamwhip:'Для взбивания подойдут и сливки 35% того же объёма. Питьевые сливки 10–20% не взобьются в такую пену. Охлади упаковку заранее.',
 e:'Подойдут яйца С1 другого производителя. Если купишь С2, проверь размер. В расчёте одно яйцо весит около 50 г без скорлупы.',
 f:'Бери тунец в собственном соку. Сравни массу рыбы без жидкости с нужным количеством в рецепте.',
 y:'Ищи белый йогурт без сахара и добавок. Подойдёт и греческий.',
 butter:'Для этого рецепта ищи именно сливочное масло. Если нет 82,5%, можно взять 72,5%.',
 c:'Подойдёт другой полутвёрдый сыр без добавок, например пошехонский или голландский.',
 u:'Тепличные огурцы тоже подойдут. Один длинный обычно заменяет два коротких.',
 t:'Подойдут розовые или сливовидные помидоры. Сравни вес в рецепте.',
 chicken:'Если нет готового филе, можно взять куриную грудку, снять кожу и отделить мясо от кости. Считай вес чистого мяса.',
 cream:'Для холодного соуса подойдёт сметана 15% или 20% без добавок.',
 chick:'Сверяй вес нута без заливки. Если выберешь сухой, его придётся заранее замочить и сварить.',
 beef:'Нужен говяжий фарш. У домашнего или смешанного фарша проверь состав, он может содержать свинину.',
 peas:'Для салата ориентируйся на вес горошка без заливки. Выбирай консервированный зелёный горошек.',
 berry:'Для крема или соуса можно взять замороженные ягоды. Разморозь их в холодильнике и слей лишний сок.',
 l:'Для сворачивания ищи тонкий мягкий лаваш без начинки. Если он ломается, несколько секунд прогрей на сухой сковороде.',
 milk:'Для обычной каши подойдёт молоко 2,5% или 3,2%. Объём тот же.',
 oil:'Для жарки подойдёт другое рафинированное подсолнечное масло без запаха.',
 mayo:'Сравни состав, особенно если исключаешь яйца. Бери майонез без дополнительных вкусов.'
};
function itemLink(x,s=st.store){
 const url='https://yandex.ru/search/?text='+encodeURIComponent('site:'+domain(s)+'/product/ '+items[x.k][4]+' '+(x.brand==='На выбор'?'':x.brand)+' '+x.pack);
 return storeLink(url,'Искать на '+domain(s)+' через Яндекс');
}
function catalogCards(k,s){
 const links=catalogOffers[k]?.[s]||[];
 return links.map(([title,url])=>storeLink(url,'<span class="fill">'+clean(title)+note(domain(s)+'/product/…')+'</span>','card-link')).join('');
}
function replacementPlan(k){
 const current=st.plan;
 const p=clone(current),changes=[];
 const blocked=[...new Set([...st.exclude,...p.unavailable||[],k])];
 let base=null,extra=false;
 for(const [index,row] of p.matrix.entries()){
  if(p.sample)break;
  for(const [d,before] of row.entries()){
   if(!all[before].list.includes(k))continue;
   let after;
   if(p.party){
    const category=p.slots[index];
    after=menuPools[category].find(id=>matches(all[id],blocked));
    if(after!=null)p.feast.ids[category]=after;
   }else{
    if(!base)base=planFrom(p,blocked,p);
    after=base?.matrix[index]?.[d];
   }
   if(after==null)return null;
   row[d]=after;
   const label=p.party?courses[p.slots[index]]:'День '+(d+1)+' · '+meal[p.slots[index]];
   changes.push({before,after,label});
  }
 }
 for(const a of Object.keys(p.extras))if(a.split('.')[0]===k){delete p.extras[a];extra=true}
 const soft=softKeys.indexOf(k);
 if(soft>=0&&drinkBucket(p)?.soft?.[soft]){drinkBucket(p).soft[soft]=0;extra=true}
 if(!changes.length&&!extra)return null;
 if(changes.length){
  p.unavailable=[...new Set([...p.unavailable||[],k])];
  if(p.party)p.feast.unavailable=p.unavailable.slice();
 }
 const counts={};
 p.done=p.done.filter(a=>{
  const [key,w]=a.split('.');
  const [before,after]=counts[w]||=[grocery(current,+w),grocery(p,+w)];
  return after[key]&&after[key]<=before[key];
 });
 for(const a of Object.keys(p.packs)){
  const [key,w]=a.split('.');
  const [before,after]=counts[w]||=[grocery(current,+w),grocery(p,+w)];
  if(before[key]!==after[key])delete p.packs[a];
 }
 const missing=remain(p),old=remain(current);
 const plus=Object.keys(missing).filter(key=>!old[key]).map(nameOf);
 return {p,changes,extra,plus};
}
function planChanges(k){
 const result=replacementPlan(k);
 if(!result)return '<div class="tip">'+note('Для этого состава меню нет полной замены. Можно проверить другой магазин или изменить набор блюд.')+'</div>';
 const {changes,extra,plus}=result;
 const substitutions=changes.map(({before,after,label})=>'<div class="sub-plan">'+photo(all[after])+'<div class="fill">'+note(label)+'<del>'+all[before].name+'</del><b>'+all[after].name+'</b></div></div>').join('');
 return '<details id="no-product"><summary>Вообще нет продукта?</summary>'+stack(
  note('Изменится только этот список и связанное с ним меню. Исключения в профиле останутся прежними.')+
  (extra?note('Уберём из дополнительных покупок · '+nameOf(k)):'')+substitutions+
  (plus.length?note('Понадобятся ещё · '+plus.join(', ')):'')+
  actBtn('revisePlan',changes.length?'Принять замены · '+changes.length:'Убрать из покупок','tick'),'tight')+'</details>';
}
function itemView(){
 const k=st.edit,qty=remain(st.plan)[k]||grocery(st.plan)[k]||book[k][0];
 const x=productOf(k,qty);
 const choices=tiers.map((label,i)=>{
  const y=productOf(k,qty,i,true);
  return btn('chooseAlt:'+i,'variant',check(!x.custom&&x.tier===i)+'<div class="fill">'+clean(y.brand)+note(label+' · '+y.packs+' × '+y.pack+' по '+rub(y.unitPrice))+'</div><b>'+rub(y.total)+'</b>','aria-pressed="'+(!x.custom&&x.tier===i)+'"');
 }).join('');
 const shopPages=catalogCards(k,st.store);
 const altPages=catalogCards(k,1-st.store);
 const replace=tipByKey[k]||'Выбирай другую марку того же продукта. Сравни состав и размер упаковки. Если они отличаются, укажи свои данные ниже.';
 return top('Чем заменить?')+stack(
 '<div class="item-title">'+smallImg(k)+'<div class="fill"><h1>'+x.label+'</h1>'+note('Для меню нужно '+x.count)+'</div></div>'+
 '<div class="tip">'+replace+'</div>'+
 field('Выбери вариант',stack(choices+note('Цена за все упаковки ориентировочная. Бренд или сорт указан для поиска.'),'tight'))+planChanges(k)+
 field('Карточки товаров',tabs('store',moneyNames,st.store)+note('Примеры в каталоге. Бренд, фасовка и цена могут отличаться. Наличие проверяй по своему адресу.')+
 (shopPages||note('Прямой карточки в этом магазине нет. Можно открыть другой магазин или поиск.'))+
 itemLink(x)+
 (altPages?'<details id="other-store"><summary>Ещё в магазине «'+moneyNames[1-st.store]+'»</summary>'+altPages+'</details>':''))+
 field('Нашёлся другой вариант?',note('Укажи свою цену, в том числе со скидкой. Пересчитаем упаковки и сумму.')+
 '<label class="authfield">Марка или сорт<input id="own-brand" maxlength="60" value="'+clean(x.brand)+'"></label>'+
 '<div class="mix"><label class="authfield">В упаковке, '+items[k][2]+'<input id="own-size" inputmode="decimal" value="'+x.unit+'"></label><label class="authfield">Цена, ₽<input id="own-price" inputmode="decimal" value="'+x.unitPrice+'"></label></div>'+
 '<span id="own-error" role="alert"></span>'+actBtn('ownPrice','Сохранить замену','tick')));
}
function shopRow(k,n,b){
 const x=productOf(k,n);
 return '<div class="buy-row">'+btn('bought:'+k,'measure',check(b)+smallImg(k)+'<span class="fill">'+x.label+note((b==='mixed'?'Осталось · ':'')+x.count)+'</span><span class="count">'+(b===true?'Есть':'≈ '+rub(x.total))+'</span>','aria-pressed="'+b+'"')+
 btn('item:'+k,'details-row','<span class="fill">'+clean(x.brand)+' · '+x.packs+' × '+x.pack+'</span>'+(b===true?'Товар':'Заменить')+icon('next'))+'</div>';
}
function cartRow(x){
 const k=x.k;
 const low=x.packs<x.auto;
 return '<div class="buy-row">'+line(smallImg(k),'<div class="fill"><b>'+x.label+'</b>'+note(clean(x.brand))+'</div>','<strong>≈ '+rub(x.total)+'</strong>')+
 line('<div class="fill">'+note('Нужно '+x.count)+'<b>'+x.pack+'</b> · '+rub(x.unitPrice)+'</div>',stepper('pack:'+k,x.packs,0,999))+
 (low?note(x.packs?'Для меню нужно ещё '+(x.auto-x.packs)+' уп.':'Не попадёт в заказ.'):'')+
 line(link('item:'+k,'Заменить или изменить цену','next'))+
 cardFor(x)+
 '</div>';
}
function cardFor(x){
 const rows=catalogOffers[x.k]?.[st.store]||[];
 const selected=rows.find(([title])=>normalize(title).includes(normalize(x.brand)))||rows[0];
 if(!selected)return itemLink(x);
 const [title,url]=selected;
 return storeLink(url,'<span class="fill">'+note('Пример на '+domain(st.store)) + clean(title)+'</span>','card-link');
}
function cart(){
 const list=basket(),active=list.filter(x=>x.packs);
 const helper=window.estTransfer;
 const s=st.store;
 return top('Доставка',iconButton('shop','bag','Список покупок'))+stack(tabs('store',moneyNames,s)+
 priceHeader(true)+
 (!list.length?empty('В корзине пока пусто. Добавь продукты или составь меню.')+actBtn('add','Добавить продукт','plus'):
 (helper?actBtn('transfer','Перенести в «'+moneyNames[s]+'»','truck',!active.length)+note('Помощник Chrome попробует найти совпадения. Проверь каждую позицию перед оплатой.'):
 actBtn('copy','Скопировать список','copy',!active.length))+
 notice()+(copyMode?'<textarea id="est-copy" aria-label="Список покупок" readonly rows="8">'+clean(basketText())+'</textarea>':'')+
 storeLink(shops[s],'Открыть '+domain(s),'alt')+
 note('Откроется сайт магазина. Цены, адрес, наличие и заказ подтверждаешь там. Чтобы искать продукты по очереди, скопируй список.')+
 (helper?link('copy','Скопировать список','copy'):'')+
 categories(list,cartRow))+
 line(link('add','Добавить','plus'),link('shop','Мои покупки','bag')),'tight');
}
function costAct(a,i,v,w){
 const p=st.plan;
 switch(a){
 case 'revisePlan':{
  const result=replacementPlan(st.edit);if(!result)break;
  st.plan=result.p;
  if(st.plan.party)st.fest=clone(st.plan.feast);
  st.openGroup=null;go('back');message=result.changes.length?'Блюда заменены. Покупки пересчитаны.':'Продукт убран из списка.';break;
 }
 case 'tier':
  if(st.tier!==i){
   st.tier=i;st.chosen={};st.manual={};
   for(const z of [p,st.regular,st.occasion])if(z)z.packs={};
  }break;
 case 'store':st.store=i;break;
 case 'pack':{
  const x=basket().find(a=>a.k===v);if(x)p.packs[sizeKey(v)]=Math.max(0,Math.min(999,x.packs+Number(w)));break;
 }
 case 'item':st.edit=v;go('itemView');break;

 case 'chooseAlt':case 'ownPrice':{
  const k=st.edit;
  if(a==='chooseAlt'){st.chosen[k]=i;delete st.manual[k]}
  else{
   const val=id=>app.querySelector('#own-'+id).value.trim();
   const unit=Number(val('size').replace(',','.')),rate=Number(val('price').replace(',','.')),brand=val('brand').trim();
   const discrete=!['г','мл'].includes(items[k][2]);
   if(!brand||brand.length>60||/[<>]/.test(brand)||!(unit>=1&&unit<=100000)||discrete&&!Number.isInteger(unit)||!(rate>=.01&&rate<=1000000)){
    app.querySelector('#own-error').textContent='Проверь название, размер упаковки и цену. Штуки указывай целым числом.';return false;
   }
   st.manual[k]={unit,rate:Math.round(rate*100)/100,brand};
  }
  for(const z of [p,st.regular,st.occasion])if(z)for(const id in z.packs)if(id.split('.')[0]===k)delete z.packs[id];
  go('back');break;
 }
 default:return false;
 }
 return true;
}
const app=document.getElementById('eat'),host=document.getElementById('est-app'),live=document.getElementById('eat-live');
Object.assign(paths,{search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',copy:'M8 8h13v13H8ZM16 5V3H3v13h2',truck:'M3 17V5h11v12H9m5-9h4l4 4v5h-2M7 17H3M9 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 17h2',plate:'M12 5a8 8 0 1 1 0 16 8 8 0 1 1 0-16M12 9a4 4 0 1 1 0 8 4 4 0 1 1 0-8M18 2l-1 2M21 5l-2 1',external:'M13 3h8v8M21 3 10 14M10 5H4v15h15v-6'});
const moneyNames=['Пятёрочка','Магнит'];
const shops=['https://5ka.ru/','https://magnit.ru/'];
function quantities(k,n){
 const unit=items[k][2];
 if(unit==='г'&&n>=1000)return format(n/1000)+' кг';
 if(unit==='мл'&&n>=1000)return format(n/1000)+' л';
 const parts={125:'⅛',200:'⅕',250:'¼',300:'³⁄₁₀',375:'⅜',400:'⅖',500:'½',600:'⅗',625:'⅝',750:'¾',800:'⅘',875:'⅞'};
 const fraction=['шт','зубч.'].includes(unit)&&parts[Math.round(1000*(n%1))];
 const amount=fraction?(n>=1?Math.floor(n)+' ':'')+fraction:format(n);
 return amount+' '+(k==='l'?plural(n,'лист','листа','листов'):unit==='шт'?'шт.':unit);
}
function format(n){return n.toLocaleString('ru-RU',{maximumFractionDigits:3})}
function plural(n,a,b,c){return n%100>=11&&n%100<=14?c:n%10===1?a:n%10>=2&&n%10<=4?b:c}
const portions=n=>n+' '+plural(n,'порция','порции','порций');
const dayLabel=n=>n+' '+plural(n,'день','дня','дней');
const productsN=n=>n+' '+plural(n,'продукт','продукта','продуктов');
const mealsN=n=>n+' '+plural(n,'рецепт','рецепта','рецептов');
const flip=(list,k)=>{if(list.includes(k))list.splice(list.indexOf(k),1);else list.push(k)};
const defaults=()=>({days:7,n:2,slots:[0,1,2],focus:0});
const focusLabels=['Любые блюда','До 15 минут','Без мяса и рыбы','Спорт'];
const animal=[...blocks['Мясо'],'f','fish','cod','shrimp'];
const allergySets=blocks;
const matches=(rec,excluded)=>!rec.list.some(k=>excluded.includes(k))&&(!rec.steps||fitsKit(rec,st?.gear||defaultGear));
const optionsFor=(g,focus=0)=>g.variants.filter(x=>fitsKit(x,st?.gear||defaultGear)&&(focus!==1||x.time<=15));
const siblings=(r,focus=0)=>optionsFor(groups[r.g],focus);
// Списки стартовых рецептов для каждого приёма пищи и фильтра.
const lanes=[
 [[124,0,3,118,17,120,122,126,9,47,146,7],[134,5,132,11,128,136,35,142,148,150,29,152],[140,130,138,27,154,150,128,0,23,148,132,152],[144,13,146,25,120,126,39,19,3,31]],
 [[17,3,9,126,146,144,31,15,13,39,120],[142,126,152,120,0,9,13,19,17,31,146],[152,0,142,31,17,19,37,126,120,9],[13,39,25,144,146,19,118,126,31,3]],
 [[122,15,118,3,144,124,39,146,17,7,9,120],[136,132,142,152,7,35,33,27,150,23,19],[27,150,152,33,132,136,142,23,35,7],[25,19,39,118,144,13,146,3,37,120]],
 [[118,124,146,17,29,9,144,41,3,0],[128,138,148,134,5,152,140,130,136,142,29],[130,140,148,128,138,154,152,142,136,134],[146,118,144,29,3,25,39,186,171]]
];
const focusNotes=['Чередуем крупы, овощи, мясо и рыбу.','Каждое блюдо занимает до 15 минут вместе с подготовкой.','Без мяса, рыбы, морепродуктов и желатина. Яйца и молочное допустимы.','В каждом блюде есть источник белка. Норму белка и калорий не рассчитываем.'];
function pool(slot,focus,excluded){
 const protein=['curd','e','f','y','beef','chicken','bean','fish','cod','shrimp','pork','lentil','chick','thigh'];
 const ids=lanes[focus][slot];
 const favors=[...new Set(ids.map(id=>all[id].g))];
 const main=groups.filter(g=>g.variants[0].id<188&&g.slots.includes(slot)&&g.list.length>=2);
 const order=[...new Set([...favors.map(i=>groups[i]),...main.filter(g=>g.variants.length>1),...main])];
 const buckets=order.map((g,index)=>{
  if(!matches(g,excluded)||focus===2&&g.list.some(k=>animal.includes(k))||focus===3&&!g.list.some(k=>protein.includes(k)))return null;
  let choices=optionsFor(g,focus);
  if(!choices.length)return null;
  if(focus===1)choices=choices.sort((a,b)=>a.time-b.time);
  return {g:g.variants[0].g,list:g.list,choices,id:g.variants[0].id,priority:Math.min(16,index)};
 }).filter(Boolean);
 const primary=buckets.filter(q=>favors.includes(q.g));
 return primary.length>=6?primary:buckets.slice(0,Math.max(9,primary.length));
}
function planFrom(opts,excluded,previous){
 if(!opts.slots.length)return null;
 const possible=opts.slots.map(slot=>pool(slot,opts.focus,excluded));
 if(possible.some(a=>!a.length))return null;
 const matrix=opts.slots.map(()=>[]),used={},visited={},recent=opts.recent||[],round=opts.cycle||0;
 for(let d=0;d<opts.days;d++){
  const busy=new Set(),chosen=[];
  for(const [i,choices] of possible.entries()){
   const slot=opts.slots[i];
   const ranked=choices.map((q,j)=>{
    const history=used[q.g]||[],dist=(j+choices.length-(round%choices.length))%choices.length;
    const was=recent.some(id=>all[id]?.g===q.g);
    const cost=(chosen.includes(q.g)?2000:0)+history.length*42+(history.length&&d-history.at(-1)<3?45:0)+q.list.filter(k=>busy.has(k)).length*3+dist+(d===0&&was?140:0)+(j>=lanes[opts.focus][slot].length?18:0);
    return {q,cost};
   }).sort((a,b)=>a.cost-b.cost);
   const old=previous?.matrix[i]?.[d];
   let pick=choices.find(q=>q.choices.some(r=>r.id===old))||ranked[0].q;
   const history=(used[pick.g]||=[]);
   const n=pick.choices.length;
   const off=(round+history.length+(opts.focus===2?1:opts.focus===3?2:0))%n;
   const sorted=pick.choices.slice(off).concat(pick.choices.slice(0,off));
   const choice=sorted.find(r=>r.id===old)||sorted.sort((a,b)=>((visited[a.id]||0)-(visited[b.id]||0))*10+((d===0&&recent.includes(a.id)?1:0)-(d===0&&recent.includes(b.id)?1:0)))[0];
   history.push(d);chosen.push(pick.g);pick.list.forEach(k=>busy.add(k));
   visited[choice.id]=(visited[choice.id]||0)+1;matrix[i].push(choice.id);
  }
 }
 return {days:opts.days,n:opts.n,slots:opts.slots.slice(),focus:opts.focus,cycle:round,matrix,day:0,week:opts.days===30?0:-1,done:[],extras:{},packs:{},size:{}};
}
function upcoming(d,more=0,preview=false){
 const recent=st.plan?.party?st.regular:st.plan;
 const cycle=(st.rounds?.[d.focus]||0)+(st.offsetRoll||0)+more;
 const rejected=recent&&!recent.sample?recent.matrix.map(row=>row[0]):[];
 return planFrom({...d,days:preview?1:d.days,cycle,recent:rejected},st.exclude);
}
function liveMenu(p){
 if(!p.slots.length)return '';
 const draft=upcoming(p,0,true);
 if(!draft)return empty('Для одного из приёмов пищи вариантов нет. Проверь технику и исключения.');
 return '<div class="forecast">'+line(beg('Первый день'),link('rollMore','Ещё вариант','change'))+
 draft.matrix.map(([id],i)=>'<div class="preview-row">'+photo(all[id])+'<span class="fill">'+note(meal[p.slots[i]]+' · '+clockText(all[id].time))+'<b>'+all[id].name+'</b></span></div>').join('')+'</div>';
}
function variants(){
 const r=all[st.fromDish],which=st.changeAt,focus=which>=0?st.plan.focus:0;
 const options=siblings(r,focus);
 return top('Из тех же продуктов')+stack(
 note(r.list.map(nameOf).join(' · '))+
 line(beg(mealsN(options.length)),link('back','Отмена'))+
 (focus===1?note('С учётом ограничения в 15 минут.'):'')+
 options.map(row=>recipeTile(row,'chooseDish:'+row.id,row.id===r.id?check(true):icon('next'),row.id===r.id?'Сейчас':toolsOf(row)||'Без техники')).join('')+
 note('Количества продуктов останутся прежними. Подборка учитывает технику на твоей кухне.')+(which>=0&&!st.plan.sample?actBtn('moreDish','Другие продукты и блюда','next',false,'alt'):''));
}
function recipeOptions(r,inPlan){
 if(inPlan&&st.plan.party)return rowSetting('alternatives:'+st.source,'Выбрать другое блюдо','Пересчитаем список на всех гостей',icon('change'));
 const variants=siblings(r,inPlan?st.plan.focus:0);
 if(variants.length>1)return rowSetting(inPlan?'swap:'+st.source:'other','Из тех же продуктов',mealsN(variants.length)+' · Количество не изменится',icon('change'));
 if(inPlan&&!st.plan.sample)return rowSetting('replaceMeal:'+st.source,'Другие блюда','Пересчитаем список покупок',icon('change'));
 return '';
}
function swapBtn(i,short=false){
 const p=st.plan,r=all[p.matrix[i][p.day]];
 const count=siblings(r,p.focus).length,action=count>1?'swap:'+i:'replaceMeal:'+i;
 if(count<2&&p.sample)return '';
 return short?iconButton(action,'change',count>1?mealsN(count)+' из тех же продуктов':'Выбрать другое блюдо','soft'):btn(action,'swap',icon('change')+(count>1?mealsN(count):'Заменить'));
}
function sameSlot(){
 const p=st.plan,i=st.changeAt;
 const here=all[p.matrix[i][p.day]],today=p.matrix.map(row=>row[p.day]);
 const sets=pool(p.slots[i],p.focus,[...st.exclude,...p.unavailable||[]]).filter(q=>q.g!==here.g);
 const options=sets.map(q=>q.choices.filter(r=>!today.includes(r.id)));
 const choices=[];
 for(let index=0;index<10&&choices.length<10;index++)for(const set of options)if(set[index])choices.push(set[index]);
 return choices.slice(0,10);
}
function otherMeals(){
 const choices=sameSlot();
 return top(meal[st.plan.slots[st.changeAt]])+stack(note('Набор продуктов изменится. Пересчитаем покупки на всех.')+(choices.length?choices.map(r=>recipeTile(r,'pickMeal:'+r.id,icon('next'),toolsOf(r))).join(''):empty('С такими условиями нет других блюд.'))+link('back','Отмена'));
}
function newSelection(a,i){
 const p=st.plan;
 switch(a){
 case 'moreDish':go('back');go('otherMeals');break;
 case 'replaceMeal':st.changeAt=i;go('otherMeals');break;
 case 'pickMeal':{
  if(!sameSlot().some(r=>r.id===i))break;
  const old=clone(p),before=all[p.matrix[st.changeAt][p.day]];
  p.matrix[st.changeAt][p.day]=i;
  const w=p.days===30?Math.floor(p.day/7):-1;
  const prev=grocery(old,w),next=grocery(p,w);
  p.done=p.done.filter(id=>{const [key,week]=id.split('.');return +week!==w||next[key]&&next[key]<=prev[key]});
  p.packs={};go('back');
  if(st.page==='recipe')st.recipe=i;
  message='Список покупок пересчитан.';break;
 }
 case 'rollMore':{
  const first=upcoming(st.prefs,0,true);
  if(!first)break;
  let best=0,changed=0;
  for(let offset=1;offset<=12&&changed<first.matrix.length;offset++){
   const next=upcoming(st.prefs,offset,true);
   const n=next.matrix.filter((r,j)=>r[0]!==first.matrix[j][0]).length;
   if(n>changed){best=offset;changed=n}
  }
  if(best)st.offsetRoll=(st.offsetRoll||0)+best;
  else err='Это единственный вариант с твоими настройками. Попробуй изменить предпочтения или исключения.';
  break;
 }
 case 'again':{
  st.prefs={days:p.days,n:p.n,focus:p.focus,slots:p.slots.slice()};st.offsetRoll=0;go('setup');break;
 }
 case 'swap':case 'other':{
  st.fromDish=a==='other'?st.recipe:p.matrix[i][p.day];
  st.changeAt=a==='other'?-1:i;go('variants');break;
 }
 case 'chooseDish':{
  const inPlan=st.changeAt>=0;
  if(!siblings(all[st.fromDish],inPlan?p.focus:0).some(r=>r.id===i))break;
  if(inPlan)p.matrix[st.changeAt][p.day]=i;
  go('back');if(st.page==='recipe')st.recipe=i;
  if(i!==st.fromDish){message='Набор продуктов тот же.';ping()}break;
 }
 default:return false;
 }
 return true;
}

const initial=()=>({ver:8,rounds:[0,0,0,0],offsetRoll:0,partyRound:[0,0,0],onboarded:false,gear:defaultGear.slice(),editGear:defaultGear.slice(),editBlock:[],tier:1,editTier:1,chosen:{},manual:{},fest:feastOptions(),regular:null,occasion:null,stage:0,timer:null,page:'home',trail:[],prefs:defaults(),plan:{...planFrom({days:1,n:2,slots:[2],focus:0},[]),matrix:[[140]],sample:true},stock:[],slot:0,n:1,exclude:[],temp:[],tab:0,offset:0,pageNo:0,showAlt:false,recipe:0,serves:1,source:-1,favs:[],mode:0,humor:true,tone:true,store:0});
function restore(x){
 const s=x;
 if(!s||s.ver!==8||!s.plan?.matrix?.every(row=>row.every(id=>all[id]))||!s.stock?.every(k=>items[k]))return initial();
 return {...initial(),...JSON.parse(JSON.stringify(s))};
}
let st=null;st=restore(window.estState);for(const f of [st.fest,st.plan?.feast,st.occasion?.feast,st.plan?.draftDrinks,st.regular?.draftDrinks])normalizeDrinks(f);let query='',message='',err='',copyMode=false,swipe=null,hold=0;
function save(){window.saveEst?.(st)}
function go(next){
 if(next==='shop'||next==='cart')st.openGroup=null;
 if(next==='back')st.page=st.trail.pop()||'home';
 else if(next==='home'){st.page='home';st.trail=[]}
 else if(st.page!==next){
  const at=st.trail.indexOf(next);
  if(at>=0)st.trail.length=at;else st.trail.push(st.page);
  st.page=next;
 }
 query='';st.offset=0;st.tab=0;copyMode=false;
}
const canUse=(r,stock)=>r.list.filter(k=>!stock.includes(k));
function suggestions(){
 const valid=all.filter(r=>matches(r,st.exclude));
 const strict=[],other=[],near=[];
 for(const r of valid){
  const missing=canUse(r,st.stock),fits=r.slots.includes(st.slot);
  if(!missing.length)(fits?strict:other).push(r);
  else if(missing.length===1&&r.list.length>1&&fits)near.push(r);
 }
 const score=(a,b)=>b.list.length-a.list.length||a.id-b.id;
 return {strict:strict.sort(score),other:other.sort(score),near:near.sort(score)};
}
function grocery(p,w=p.week){
 const sum={};
 const df=drinkBucket(p);if(df?.soft&&(p.party||w<0||df.week===w))df.soft.forEach((v,i)=>{const k=softKeys[i];if(v&&k&&!st.exclude.includes(k))sum[k]=(sum[k]||0)+v*drinkSize(df,i)});
 if(!p.sample)p.matrix.flatMap(row=>w<0?row:row.slice(w*7,w*7+7)).forEach(id=>Object.entries(all[id].q).forEach(([k,x])=>sum[k]=(sum[k]||0)+needed(k,x*p.n)));
 for(const [a,count] of Object.entries(p.extras)){
  const [k,part]=a.split('.');
  if(w<0||Number(part)===w)sum[k]=(sum[k]||0)+count;
 }
 for(const k of Object.keys(sum))sum[k]=['шт','зубч.','ломт.','лист'].includes(items[k][2])?Math.ceil(sum[k]):Math.round(sum[k]*1000)/1000;
 return sum;
}
const weeks=(p,w=p.week)=>p.days===30?(w===-1?[0,1,2,3,4]:[w]):[-1];
function segmentsOf(p,k){
 return weeks(p).filter(w=>grocery(p,w)[k]).map(w=>k+'.'+w);
}
function bought(p,k){
 const ids=segmentsOf(p,k),n=ids.filter(id=>p.done.includes(id)).length;
 return !n?false:n===ids.length?true:'mixed';
}
function remain(p){
 const res={};
 for(const w of weeks(p)){
  for(const [k,q] of Object.entries(grocery(p,w))){
   if(!p.done.includes(k+'.'+w))res[k]=(res[k]||0)+q;
  }
 }
 return res;
}
const iconButton=(key,ico,title,css='',disabled=false)=>btn(key,'circle '+css,icon(ico),'aria-label="'+title+'"'+(disabled?' disabled':''));
const btn=(a,cls,t,attrs='')=>`<button type="button" class="${cls}" data-a="${a}" ${attrs}>${t}</button>`;
const actBtn=(key,t,ico='',disabled=false,cls='action')=>btn(key,cls,t+(ico?icon(ico):''),disabled?'disabled':'');
const link=(a,label,ico='')=>btn(a,'textlink',label+(ico?icon(ico):''));
const note=t=>`<span class="sm">${t}</span>`;
const line=(...children)=>'<div class="between">'+children.join('')+'</div>';
const stack=(html,cls='')=>`<div class="stack ${cls}">${html}</div>`;
const panel=(html,cls='')=>`<div class="panel ${cls}">${html}</div>`;
const chip=(key,t,on,check=false)=>btn(key,'chip',(on&&check?icon('tick'):'')+t,'aria-pressed="'+on+'"');
const tabs=(key,labels,picked)=>'<div class="segment">'+labels.map((t,i)=>btn(key+':'+i,'',t,'aria-pressed="'+(picked===i)+'"')).join('')+'</div>';
const top=(title,right=iconButton('profile','user','Профиль'))=>`<header class="head">${iconButton('back','back','Назад')}<h1>${title}</h1>${right}</header>`;
const meta=(r,n)=>`<span class="sub space">${icon('clock')}${clockText(r.time)}${n?' · '+portions(n):''}</span>`;
const stepper=(key,n,min=1,max=12)=>`<div class="stepper">${iconButton(key+':-1','minus','Уменьшить','',n<=min)}<strong>${n}</strong>${iconButton(key+':1','plus','Увеличить','',n>=max)}</div>`;
const heart=id=>btn('fav:'+id,'circle fav',icon('heart'),'aria-label="'+(st.favs.includes(id)?'Убрать из избранного':'В избранное')+'" aria-pressed="'+st.favs.includes(id)+'"');
const check=status=>`<span class="check ${status?'on':''}">${status?icon(status==='mixed'?'minus':'tick'):''}</span>`;
const notice=()=>message?`<div class="feedback" role="status">${icon('tick')}<span>${message}</span></div>`:err?`<div class="disclaimer" role="alert">${err}</div>`:'';
const smallImg=k=>`<img loading="lazy" decoding="async" class="mini" src="${pics[k]}" alt="">`;
function photo(r){return '<span class="photo"><img loading="lazy" decoding="async" alt="" src="'+imgDish(r.id)+'"></span>'}
const joke=r=>({1:'Начинку запираем внутри. Если сыр всё равно сбежит, это твоя хрустящая премия.',2:'Лаваш держит всё вместе. В отличие от нас по утрам.',26:'Банан тёплый, йогурт холодный. Контрастный душ для завтрака.'})[r.id]||r.aside;
function recipeTile(r,route,right='',above='',n=0,fun=false){
 return `<div class="mealrow">${btn(route,'mealpick',photo(r)+'<span class="info">'+(above?'<span class="eyebrow">'+above+'</span>':'')+'<b>'+r.name+'</b>'+meta(r,n)+(fun&&st.humor?'<span class="tagline">'+joke(r)+'</span>':'')+'</span>')}${right}</div>`;
}
const rowSetting=(a,title,sub='',right=icon('next'),attrs='')=>btn(a,'settings-row','<span class="fill">'+title+(sub?note(sub):'')+'</span>'+right,attrs);
const field=(label,content)=>stack('<h2 class="section">'+label+'</h2>'+content,'tight');
const exceptBtn=()=>rowSetting('exclude','Исключить продукты',st.exclude.length?st.exclude.map(nameOf).slice(0,4).join(', ')+(st.exclude.length>4?' и ещё '+(st.exclude.length-4):''):'Аллергии и то, что не ешь',icon('ban'));
const beg=(t)=>'<h2 class="section">'+t+'</h2>';
const empty=txt=>'<div class="empty">'+txt+'</div>';
const periodLabel=p=>p.days===1?'на день':p.days===7?'на неделю':'на 30 дней';
const titlesByMeal=['Сегодня на завтрак','Сегодня на обед','Сегодня на ужин','Сегодня на перекус'];
function navbar(){
 const route=st.page==='recipe'?st.trail.at(-1):st.page;
 const active=['setup','plan','repeat','party','alternatives'].includes(route)?'plan':['shop','cart','add','itemView'].includes(route)?'shop':route==='saved'?'saved':'home';
 return '<nav class="nav" aria-label="Разделы">'+[['home','home','Главная'],['plan','menu','Меню'],['shop','bag','Покупки'],['saved','heart','Избранное']].map(([key,ico,label])=>btn(key,active===key?'on':'',icon(ico)+label,active===key?'aria-current="page"':'')).join('')+'</nav>';
}
const normalize=s=>s.toLowerCase().replaceAll('ё','е').trim();
function stockGrid(){
 const exclusion=st.page==='exclude',addition=st.page==='add';
 const chosen=exclusion?st.temp:st.stock;
 const q=normalize(query);
 const filtered=keys.filter(k=>(addition||exclusion||!softExtras[k])&&(!st.tab||q||items[k][1]===st.tab)&&(!q||normalize([items[k][0],nameOf(k),items[k][4],items[k][5]||'',...book[k][2]].join(' ')).includes(q)));
 const start=st.offset*8,part=filtered.slice(start,start+8);
 const grid=part.map(k=>{
  const on=!addition&&chosen.includes(k);
  const dis=!exclusion&&st.exclude.includes(k);
  return btn((exclusion?'block:':addition?'extra:':'pick:')+k,'product'+(on?' chosen':''),`<span class="thumb"><img loading="lazy" decoding="async" class="${k==='e'?'wide':''}" src="${pics[k]}" alt=""></span><span class="label">${items[k][0]}</span><span class="badge">${icon(dis?'ban':on?exclusion?'x':'tick':'plus')}</span>`,'aria-label="'+nameOf(k)+(dis?', исключено':'')+'"'+(addition?'':' aria-pressed="'+on+'"')+(dis?' disabled':''));
 }).join('');
 const pager=filtered.length>8?line(iconButton('offset:-1','prev','Предыдущие продукты','',!start),note((start+1)+'–'+(start+part.length)+' из '+filtered.length),iconButton('offset:1','next','Следующие продукты','',start+8>=filtered.length)):'';
 return '<div class="product-grid">'+grid+'</div>'+(part.length?'':empty('Не нашлось такого продукта. Попробуй другое название.'))+pager;
}
function picker(){
 return `<div class="tools"><label class="search">${icon('search')}<input type="search" aria-label="Найти продукт" id="est-find" placeholder="Поиск продуктов" autocomplete="off"></label><select aria-label="Категория продуктов" id="est-cat">${cats.map((name,i)=>'<option value="'+i+'" '+(st.tab===i?'selected':'')+'>'+name+'</option>').join('')}</select></div><div id="est-grid" class="stack tight">${stockGrid()}</div>`;
}
const tags=(list,action)=>list.length?'<div class="flex">'+list.map(k=>btn(action+':'+k,'chip chosen-tag',nameOf(k)+icon('x'),'aria-label="Убрать '+nameOf(k)+'"')).join('')+'</div>':'';
function pantry(){
 const {strict,other}=suggestions();
 const count=(strict.length||other.length);
 const cta=!st.stock.length?'Выбери продукты':count?'Показать '+mealsN(count):'Посмотреть идеи';
 return top('Готовить сейчас',iconButton('exclude','ban','Исключить продукты'))+stack(tabs('slot',meal,st.slot)+
 line(beg('Сколько человек?'),stepper('persons',st.n))+
 '<div class="chosenStrip">'+line(link('review','Выбрано · '+st.stock.length,st.review?'minus':'plus'),link('clear','Снять всё'))+(st.review?tags(st.stock,'pick'):'')+'</div>'+
 picker()+exceptBtn()+'<div class="fix-action">'+actBtn('results',cta,st.stock.length?'arrow':'',!st.stock.length)+'</div>','tight');
}
function exclusion(){
 const quick=Object.entries(allergySets).map(([label,arr],i)=>chip('blockset:'+i,label,arr.every(k=>st.temp.includes(k)),true)).join('');
 return top('Исключения',link('apply','Готово'))+stack('<p class="sm">Исключённые продукты не попадут в подборку и меню. При аллергии отдельно проверь состав готовых продуктов на упаковке.</p><div class="flex">'+quick+'</div>'+notice()+
 actBtn('apply','Сохранить исключения','tick')+picker(),'tight');
}
function results(){
 const {strict,other,near}=suggestions(),alt=st.showAlt&&near.length;
 const list=alt?near:strict.length?strict:other;
 const shown=list.slice(st.pageNo*5,st.pageNo*5+5);
 const tabsView=near.length?tabs('which',['Всё есть · '+(strict.length||other.length),'Нужен ещё 1 · '+near.length],alt?1:0):'';
 return top(meal[st.slot]+' · '+portions(st.n),iconButton('pantry','search','Изменить продукты'))+stack(
 tags(st.stock,'pick')+tabsView+
 (!alt&&!strict.length&&other.length?note('Для этого приёма пищи точных совпадений нет. Из твоих продуктов можно приготовить и другие блюда.'):'')+
 (!list.length?stack('<h2>Здесь нужна пара</h2>'+note('Из этого набора пока нет самостоятельного блюда. '+(near.length?'Покажу, что можно приготовить, если добавить один продукт.':'Добавь ещё один продукт.'))+(near.length?actBtn('which:1','Что добавить?','plus'):'')+actBtn('pantry','Ещё продукты','search',false,'alt')):panel('<div class="stack" id="est-swipes">'+shown.map(r=>recipeTile(r,'recipe:'+r.id,heart(r.id),alt?'Нужно ещё · '+canUse(r,st.stock).map(nameOf).join(', '):'',0,true)).join('')+'</div>'))+
 (list.length>5?line(iconButton('page:-1','prev','Предыдущие рецепты','',!st.pageNo),note((st.pageNo*5+1)+'–'+(shown.length+st.pageNo*5)+' из '+list.length),iconButton('page:1','next','Следующие рецепты','',(st.pageNo+1)*5>=list.length)):'')+
 (list.length?actBtn('pantry','Изменить продукты','',false,'alt'):''),'tight');
}
function setup(){
 const p=st.prefs;
 return top('Меню и покупки')+stack(
 (st.plan.party?rowSetting('regular','Моё обычное меню','Вернуться к плану на каждый день'):st.occasion?rowSetting('resume','Праздничный стол',events[st.occasion.event]):'')+
 field('На какой срок?',tabs('period',['День','Неделя','30 дней'],[1,7,30].indexOf(p.days)))+
 line(beg('Сколько человек?'),stepper('np',p.n))+
 field('Что планируем?','<div class="mix">'+meal.map((t,i)=>chip('slots:'+i,t,p.slots.includes(i),true)).join('')+'</div>')+
 field('Предпочтения','<div class="mix">'+focusLabels.map((t,i)=>chip('focus:'+i,t,p.focus===i)).join('')+'</div>'+'<div class="filter-hint">'+note(focusNotes[p.focus])+'</div>')
 +liveMenu(p)+exceptBtn()+notice()+
 '<div class="fix-action">'+actBtn('build','Собрать меню '+periodLabel(p),'arrow',!p.slots.length)+'</div>');
}
function weekPicker(p,shop=false){
 const active=shop?p.week:Math.floor(p.day/7);
 if(p.days!==30||active<0)return '';
 const a=shop?'week:':'pweek:';
 return line(iconButton(a+'-1','prev','Предыдущая неделя','',active===0),beg('Дни '+(active*7+1)+'–'+Math.min(active*7+7,30)),iconButton(a+'1','next','Следующая неделя','',active===4));
}
function plan(){
 if(st.plan.party)return holidayPlan();
 const p=st.plan;
 if(!p.slots.length)return top('Меню')+stack(note('С учётом исключений нужно подобрать новое меню.')+actBtn('setup','Выбрать параметры','arrow'));
 const days=p.days>1?'<div class="dategrid">'+Array.from({length:Math.min(7,p.days-Math.floor(p.day/7)*7)},(_,i)=>{const d=Math.floor(p.day/7)*7+i;return btn('day:'+d,'',d+1,'aria-label="День '+(d+1)+'" aria-pressed="'+(p.day===d)+'"')}).join('')+'</div>':'';
 return top('Меню '+periodLabel(p),iconButton('setup','settings','Изменить параметры меню'))+stack(
 line('<b>'+focusLabels[p.focus]+'</b>',link('again','Другое меню','change'))+line(beg('День '+(p.day+1)+' · '+portions(p.n)),link('setup','Изменить'))+weekPicker(p)+days+
 panel(stack(p.slots.map((slot,i)=>recipeTile(all[p.matrix[i][p.day]],'open:'+i,swapBtn(i,true),meal[slot])).join('')))+
 (st.occasion?link('resume','Мой стол · '+events[st.occasion.event],'next'):'')+ (notice()||note('Стрелки у блюда открывают все варианты замены.'))+priceHeader(false)+
 actBtn('shop','Список покупок','bag')+line(link('repeat','Повторить меню'),link('cart','К доставке','truck')),'tight');
}
function repeat(){
 return top('Повторить меню')+stack('<h2>Начать с первого дня?</h2>'+note('Оставим твои блюда и снимем отметки о покупках. Дополнительные продукты останутся в списке.')+actBtn('restart','Да, повторить','change')+actBtn('back','Отмена','',false,'alt'));
}
function categories(entries,renderRow){
 if(entries.length<=10)return panel('<div class="table">'+entries.map(renderRow).join('')+'</div>');
 const groups=cats.map((t,i)=>entries.filter(x=>items[x.k||x][1]===i));
 const first=groups.findIndex(list=>list.length);
 const selected=st.openGroup==null?first:st.openGroup;
 return groups.map((group,i)=>{
  if(!group.length)return '';
  const isOpen=selected===i;
  const counter=group.filter(x=>bought(st.plan,x.k||x)!==true).length;
  const label='<span class="fill">'+cats[i]+'</span><span class="sm">'+(counter||'Готово')+'</span>';
  return '<section class="fold">'+btn('group:'+i,'settings-row',label+icon(isOpen?'minus':'plus'),'aria-expanded="'+isOpen+'"')+(isOpen?'<div class="table">'+group.map(renderRow).join('')+'</div>':'')+'</section>';
 }).join('');
}
function shopping(){
 const p=st.plan,q=grocery(p),left=remain(p);
 const arr=Object.keys(q).sort((a,b)=>items[a][1]-items[b][1]);
 const done=arr.filter(k=>bought(p,k)===true).length;
 const scope=p.days===30?tabs('scope',['По неделям','За месяц'],p.week<0?1:0)+weekPicker(p,true):'';
 const portionsText=p.party?events[p.event]+' · '+guests(p.n):p.sample?'Мой список':portions(p.n)+' · '+(p.week>=0?dayLabel(Math.min(7,p.days-p.week*7)):dayLabel(p.days));
 const canBuy=Object.keys(left).length;
 const homemade=st.stock.filter(k=>left[k]);
 const table=categories(arr,k=>{
  const b=bought(p,k);
  return shopRow(k,b==='mixed'?left[k]:q[k],b);
 });
 return top('Покупки',iconButton('add','plus','Добавить продукт'))+stack(scope+
 line(beg(portionsText),link('plan','К меню','next'))+
 priceHeader(false)+wineBox(p,true)+(canBuy?actBtn('cart','Доставка · '+productsN(canBuy),'truck'):arr.length?panel('Всё уже есть дома. Можно готовить!'):actBtn('setup','Составить меню','menu'))+
 rowSetting('shopDrinks','Добавить напитки','Соки, вода, лимонады и другие напитки',icon('plus'))+note(arr.length?'Поставь галочку, если продукт уже есть или куплен. В доставку попадут только оставшиеся позиции.':'Выбери рецепт или добавь нужные продукты вручную. Мы соберём список для магазина.')+
 (homemade.length?link('pantryMark','Отметить из холодильника · '+homemade.length,'tick'):'')+notice()+table+
 line(link('add','Добавить продукт','plus'),done?link('untick','Снять отметки'):'')+
 (canBuy>7?actBtn('cart','Выбрать магазин','truck'):'')+
 (Object.keys(p.extras).length?link('noextras','Убрать добавленные вручную'):'') ,'tight');
}
function add(){
 return top('Добавить в покупки')+stack(rowSetting('shopDrinks','Выбрать напитки и объём','Соки, лимонады, вода и другое',icon('next'))+note('Нажми на продукт, чтобы добавить упаковку. Напитки можно выбрать в списке категорий.')+picker()+'<div class="fix-action">'+notice()+actBtn('shop','К покупкам','bag')+'</div>','tight');
}
function saved(){
 return top('Избранное')+stack((st.favs.some(id=>!matches(all[id],st.exclude))?note('Блюда, которые не подходят под настройки кухни, скрыты.'): '')+(st.favs.some(id=>matches(all[id],st.exclude))?st.favs.filter(id=>matches(all[id],st.exclude)).map(id=>recipeTile(all[id],'recipe:'+id,heart(id),'',0,true)).join(''):empty('Здесь будут рецепты, которым ты поставишь сердечко.')+actBtn('pantry','Выбрать блюдо','search')));
}
const starters=[[349,357,355,360,363,351,358,189],[354,352,362,193,350,364,366,356],[356,353,359,197,365,361,354,355]];
const guests=n=>n+' '+plural(n,'гость','гостя','гостей');
const clockText=m=>m<60?m+' мин':Math.floor(m/60)+' ч'+(m%60?' '+m%60+' мин':'');
const imgDish=id=>pics['dish'+id];
const eventShort=['Новый год','8 Марта','День рождения'];
const canServe=(i,absent=[])=>menuPools[i].filter(id=>matches(all[id],[...st.exclude,...absent]));
function amend(f){
 normalizeDrinks(f);
 for(let i=0;i<courses.length;i++){
  const choices=canServe(i,f.unavailable);
  if(f.ids[i]==null&&choices.length)f.include[i]=true;
  if(!choices.includes(f.ids[i]))f.ids[i]=(i===0?starters[f.event].find(id=>choices.includes(id)):null)??choices[0]??null;
  if(f.ids[i]==null)f.include[i]=false;
 }
 return f;
}
const clone=obj=>JSON.parse(JSON.stringify(obj));
function festivePlan(f,old){
 const slots=f.include.map((ok,i)=>ok&&f.ids[i]!=null?i:-1).filter(i=>i>=0);
 const next={days:1,n:f.n,slots,focus:0,week:-1,day:0,party:true,event:f.event,matrix:slots.map(i=>[f.ids[i]]),done:[],packs:{},size:{},extras:{},feast:clone(f)};
 if(old?.party&&old.event===f.event){
  next.unavailable=old.unavailable||[];next.feast.unavailable=next.unavailable;
  carry(old,next);
  const a=grocery(old),b=grocery(next);
  next.done=old.done.filter(k=>{const key=k.split('.')[0];return b[key]&&b[key]<=a[key]});
  next.wineDone=old.wineDone?.filter(i=>f.wine[i]===old.feast.wine[i]&&JSON.stringify(f.wineData?.[i])===JSON.stringify(old.feast.wineData?.[i]))||[];
 }
 return next;
}
function filterMenu(p){
 if(!p)return null;
 if(p.party)return festivePlan(amend(clone(p.feast)),p);
 const filtered=clone(p);
 for(const id of Object.keys(filtered.extras))if(st.exclude.includes(id.split('.')[0]))delete filtered.extras[id];
 if(p.sample){
  if(!p.matrix.length||!p.matrix.flat().every(id=>matches(all[id],st.exclude))){
   const chosen=[140,188,30,19,142,8,183,12,184,...all.map(r=>r.id)].find(id=>all[id].slots.includes(2)&&matches(all[id],st.exclude));
   filtered.matrix=chosen==null?[]:[[chosen]];filtered.slots=chosen==null?[]:[2];
  }
  return filtered;
 }
 if(p.matrix.flat().every(id=>matches(all[id],st.exclude)))return filtered;
 const newP=planFrom({...p,extras:{},packs:{},done:[]},[...st.exclude,...p.unavailable||[]],p)||{...p,days:1,day:0,week:-1,slots:[],matrix:[],extras:{},done:[],packs:{}};
 carry(filtered,newP);return newP;
}
function starterChoices(f){
 const pool=canServe(0,f.unavailable);
 return [...new Set([...starters[f.event].filter(x=>pool.includes(x)),...pool])];
}
function rotateAppetizer(f,next=false){
 const ids=starterChoices(f);
 if(!ids.length)return;
 const recent=[st.plan,st.occasion].find(p=>p?.party&&p.event===f.event)?.feast?.ids?.[0];
 let index=next?ids.indexOf(f.ids[0])+1:st.partyRound[f.event]||0;
 if(ids.length>1&&!next&&ids[index%ids.length]===recent)index++;
 f.ids[0]=ids[index%ids.length];f.started5=true;
}
function starterTile(f){
 const row=all[f.ids[0]],length=starterChoices(f).length;
 return '<div class="starter5">'+line(beg('Закуска'),link('starters','Все варианты · '+length,'next'))+
 recipeTile(row,'starters',iconButton('moreStarters','change','Следующая закуска','soft',length<2))+'</div>';
}
function partyDishes(){
 const f=st.fest,ids=starterChoices(f);
 return top('Закуски')+stack(note(events[f.event]+' · '+guests(f.n)+' · '+mealsN(ids.length))+ids.map(id=>recipeTile(all[id],'pickCourse:'+id,id===f.ids[0]?check(true):icon('next'),id===f.ids[0]?'Сейчас в меню':toolsOf(all[id])||'Без техники')).join(''));
}

function selectEvent(i){
 const current=st.fest;
 st.fest=amend({...feastOptions(),event:i,n:[5,10,2][i],ids:festiveOrder[i].slice()});
 if(current?.event===i&&current?.n)st.fest=amend(current);
 else rotateAppetizer(st.fest);
}
function party(){
 const f=st.fest;
 const opts=eventShort.map((t,i)=>btn('event:'+i,'event',`<img src="${imgDish([188,195,199][i])}" alt=""><b>${t}</b>${f.event===i?check(true):''}`,'aria-pressed="'+(f.event===i)+'"')).join('');
 const rows=courses.map((course,i)=>chip('course:'+i,course,f.include[i],true)).join('');
 const have=st.plan.party?st.plan:st.occasion;
 return top('Праздники')+stack(
 (have?.slots?.length?rowSetting('resume','Мой стол · '+events[have.event],guests(have.n),icon('next')):'')+
 '<div class="events">'+opts+'</div>'+
 line(beg('Сколько гостей?'),stepper('guests',f.n,1,30))+
 field('Что подать?','<div class="mix">'+rows+'</div>')+
 (f.include[0]&&f.ids[0]!=null?starterTile(f):'')+
 (f.ids.includes(null)?note('Для некоторых категорий нет блюд с учётом техники и исключений.'):'')+
 exceptBtn()+
 drinkOptions(f)+
 notice()+note('Обычное меню и его покупки сохранятся отдельно.')+
 '<div class="fix-action">'+actBtn('feast','Собрать стол · '+guests(f.n),'arrow',!f.include.some(Boolean))+'</div>','tight');
}
function holidayPlan(){
 const p=st.plan;
 const title=events[p.event];
 const rows=p.slots.map((c,i)=>recipeTile(all[p.matrix[i][0]],'open:'+i,iconButton('alternatives:'+i,'change','Заменить · '+courses[c],'soft',canServe(c,p.unavailable).length<2),courses[c])).join('');
 const desserts=p.matrix.flat().map(id=>all[id]).filter(r=>r.time>=120);
 const noteIf=desserts.map(r=>'<div class="tip"><b>Приготовь заранее</b><br>'+r.name+' · '+clockText(r.time)+'. '+r.serve+'</div>').join('');
 return top(title,iconButton('party','settings','Изменить праздник'))+stack(
 line(beg('За столом · '+guests(p.n)),link('party','Изменить'))+
 (p.slots.length?priceHeader(false)+actBtn('shop','Список покупок','bag')+notice()+noteIf+panel(stack(rows))+wineBox(p)+
 line(link('party','Состав стола'),link('cart','Доставка','truck')):empty('Под эти исключения блюд пока нет.')+actBtn('party','Настроить стол'))+
 actBtn('regular','Вернуться к обычному меню','',false,'alt'),'tight');
}
function alternatives(){
 const p=st.plan,c=p.slots[st.courseIndex],id=p.matrix[st.courseIndex][0];
 return top(courses[c])+stack(note('Выбери замену. Количество продуктов в покупках пересчитается для всех гостей.')+
 canServe(c,p.unavailable).map(n=>recipeTile(all[n],'replace:'+n,n===id?check(true):icon('next'),n===id?'Сейчас в меню':'',p.n)).join(''));
}
function switchPlan(toParty){
 if(toParty&&!st.plan.party&&st.occasion){st.regular=st.plan;st.plan=st.occasion;st.occasion=null}
 else if(!toParty&&st.plan.party){st.occasion=st.plan;st.plan=st.regular||filterMenu(initial().plan);st.regular=null}
 st.openGroup=null;
}
function partyAct(a,i,w){
 const f=st.fest,p=st.plan;
 switch(a){
 case 'editParty':case 'party':{
  if((st.page==='plan'||a==='editParty')&&p.party)st.fest=amend(clone(p.feast));
  else if(!f.started5||p.party&&p.event===f.event&&!f.locked)rotateAppetizer(f);
  st.fest.started5=true;st.fest.locked=false;go('party');break
 }
 case 'starters':go('partyDishes');break;
 case 'moreStarters':rotateAppetizer(f,true);break;
 case 'pickCourse':if(canServe(0,f.unavailable).includes(i)){f.ids[0]=i;f.locked=true;go('back')}break;
 case 'event':selectEvent(i);break;
 case 'guests':f.n=Math.max(1,Math.min(30,f.n+i));break;
 case 'course':if(f.ids[i]==null){err='Для этой категории нет блюд. Проверь исключения.';break}f.include[i]=!f.include[i];break;
 
 case 'wineDone':flip(p.wineDone||=[],i);break;
 case 'feast':{
  amend(f);
  if(!f.include.some(Boolean)){err='Выбери хотя бы одну категорию.';break}
  if(!p.party)st.regular=p;
  st.plan=festivePlan(f,p.party?p:st.occasion);st.partyRound[f.event]=(st.partyRound[f.event]||0)+1;f.locked=false;
  st.occasion=null;st.openGroup=null;go('plan');break;
 }
 case 'alternatives':st.courseIndex=i;go('alternatives');break;
 case 'replace':{
  const c=p.slots[st.courseIndex],changed=clone(p.feast);
  if(!canServe(c,p.unavailable).includes(i))break;
  changed.ids[c]=i;st.fest=changed;st.plan=festivePlan(changed,p);
  message='Меню и список покупок обновлены.';go('plan');ping();break;
 }
 case 'resume':switchPlan(true);st.fest=clone(st.plan.feast);go('plan');break;
 case 'regular':switchPlan(false);go(st.plan.sample?'setup':'plan');break;
 case 'account':window.estAccount?.();return true;
 default:return false;
 }
 return true;
}
// Снимки техники для повторяющихся действий. Для отдельных рецептов кадры назначены вручную.
const manualFrames={
 0:'optomato opcrack l oplid end',41:'oppan opcrack opfryegg end',42:'opeggwater opeggwater opcoolEgg oppeelEgg opcutEgg',
 43:'opcrack opwhisk oppan opscramble end',44:'opcrack oppot opsteam end',45:'opcrack oppan oppan end',
 188:'oppotato oppot opeggwater opdice opfridge end',
 195:'cookies opbase opmixer opgel oplayer opfridge',199:'opchocolate opchocolate cookies oplayer opfridge opberrycut',
 140:'step0 step1 step2 step3 step4 step5 step6 step7 step8 end'
};
const operations=[
 [/холодильник|охлаждай|в холод на/, 'fridge'],[/морозил|замораживай|подмороз/, 'freeze'],
 [/разогрей духовку|духовку на|прогрей духовку|включи духовку/,'oven'],
 [/^разбей|стукни яйц/,'crack'],[/взбей белки|миксер|взбей.*сливк/,'mixer'],
 [/сковород.*(?:прогрей|прогревай)|^разогрей .*сковород/,'pan'],
 [/яйца.*(?:в кастрюлю|в холодную воду|в воду.*вари|после закипания)|отвари яйц/,'eggwater'],
 [/остуди.*холодной воде|холодную воду на [34] минут/,'coolEgg'],[/скорлуп|очисти яйца/,'peelEgg'],
 [/разрежь яйца|нарежь яйц|яйца вдоль/,'cutEgg'],[/взбей яйц|венчик|размешай белки|разболтай яйц|яичную смесь размешай/,'whisk'],
 [/сдвигай|мягкие складки/,'scramble'],[/белок.*желт|глазунь|целый желток/,'fryegg'],
 [/растопи шоколад|шоколад.*бане/,'chocolate'],[/желатин/,'gel'],[/крошк.*дн|дно.*крошк/,'base'],
 [/крем поверх|крем.*разровняй/,'layer'],[/доске.*филе|нарежь куриное|филе.*полоск|нарежь куриц/,'cutChicken'],
 [/внутри.*74|термометр|температур.*74/,'probe'],[/обжаривай полос|полоски.*сковород|куриц.*сковород/,'chicken'],
 [/раскроши.*фарш|фарш.*(?:сковород|лопат)|обжарь фарш/,'beef'],
 [/креветк.*(?:минут|кип)|(?:вари|добавь).*креветк/,'shrimp'],[/лосос.*(?:пар|пергамент|духовк|готовь)/,'salmon'],
 [/треск.*(?:пар|воду|огн|готовь)/,'fish'],[/сви[н].*сковород|мясо.*сковород/,'meat'],
 [/тунец.*(?:вилк|сит|жидк)|слей.*тунц/,'tuna'],[/промой рис|рис.*(?:промой|сито)/,'ricewash'],
 [/карто.*(?:толкуш|разомни)|разомни.*карто/,'mash'],[/почисти карто|очисти карто/,'peel'],
 [/карто.*(?:нареж|кубик)|нарежь.*карто/,'potato'],[/вар[ию].*рис|рис.*под крышк|готовый рис/,'rice'],
 [/греч.*(?:минут|огне)|гречку.*воду/,'buck'],[/хлопья.*молок|кашу.*огне|хлопья.*кип/,'oat'],
 [/макар.*(?:дуршлаг|слей)|слей.*макар/,'drain'],[/макар.*(?:вари|кип)|всыпь макар/,'pasta'],
 [/замеси|вымеси тесто|муку.*тест/,'dough'],[/оладьи|оладуш|лепёшк.*перевер/,'pancake'],
 [/смешай.*помидор.*огур|соедини.*огур.*томат/,'mix'],
 [/огур.*(?:круж|слайс)/,'slice'],[/огур.*(?:кубик|кусоч)|нарежь огур/,'dice'],
 [/нарежь.*помидор|помидор.*(?:куб|порежь|нареж)|томаты.*нареж/,'tomato'],
 [/натри сыр|сыр.*тёрк/,'cheese'],[/грибы.*(?:обжар|сок|жарь)|обжарь грибы/,'grillmushroom'],
 [/грибы.*нареж|шампиньоны.*(?:нареж|пластин)|нарежь.*гриб/,'mushroom'],
 [/лук.*нареж|(?:поруби|нарежь|очисти) лук/,'onion'],[/морков.*натри|натри.*морков/,'carrot'],
 [/жарь.*лук.*морков/,'fryveg'],[/нашинкуй|капуст.*солом/,'cabbage'],[/соцвет|брокколи.*разбери/,'broccoli'],
 [/поруби укроп|укроп.*нареж/,'herbs'],[/пресс|раздави чеснок/,'garlic'],[/перец.*(?:семен|нареж)/,'cutveg'],
 [/выложи.*противень|разложи.*противне|запекай.*против/,'bake'],[/на пару|вставк.*пар/,'steam'],
 [/сыр.*расплав|сыр.*корочк/,'grate'],[/прямоугольник.*лаваш|подверни|заверни.*лаваш|сверни.*рулет/,'roll'],
 [/намажь|смажь.*лаваш/,'brush'],[/подсуши хлеб|подрумянь хлеб/,'toast'],[/хлеб.*кубик|нарежь хлеб/,'bread'],
 [/разомни банан|банан.*разомни/,'banana'],[/орех.*поруби|(?:нарежь|поруби).*орех/,'nuts'],
 [/клубник.*(?:разрежь|нарежь)|нарежь клубник/,'berrycut'],[/промой.*ягод|вымой клубник/,'berries'],
 [/яблок.*(?:нареж|дольк|семеч)|нарежь яблок/,'apple'],[/разомни.*творог|творог.*вилк|разотри творог/,'curd'],
 [/выжми.*лимон/,'lemon'],[/отрежь.*кружок|ополо.*огурец.*помидор/,'wash'],
 [/процеди.*сито|протри.*сито/,'strain'],[/залей.*кипятком/,'water'],[/формир.*котлет|слепи.*лепёшк/,'portion'],
 [/пробей.*блендер|блендером.*крем|блендер.*измельч/,'blend'],[/прогрей.*сковород/,'pan'],
 [/накрой крышкой|под крышкой|закрой крышку/,'lid'],[/вскипяти|доведи.*кипен|закипания/,'pot']
];
const guideWords={
 ...newFrames,
 crack:'Разбиваем яйца',whisk:'Смешиваем яйца',scramble:'Собираем мягкие складки',fryegg:'Готовим на слабом огне',eggwater:'Варим яйца',coolEgg:'Охлаждаем яйца',peelEgg:'Снимаем скорлупу',cutEgg:'Разрезаем яйца',
 pan:'Разогреваем сковороду',pot:'Доводим воду до кипения',lid:'Готовим под крышкой',fridge:'Убираем в холодильник',freeze:'Замораживаем',oven:'Готовим в духовке',steam:'Готовим на пару',
 wash:'Моем овощи',dice:'Нарезаем кубиками',slice:'Режем кружочками',tomato:'Нарезаем помидоры',onion:'Измельчаем лук',carrot:'Натираем морковь',cheese:'Натираем сыр',herbs:'Рубим зелень',garlic:'Измельчаем чеснок',
 peel:'Очищаем картофель',potato:'Нарезаем картофель',bread:'Нарезаем хлеб',mushroom:'Подготавливаем грибы',apple:'Подготавливаем яблоко',banana:'Разминаем банан',lemon:'Выжимаем сок',
 ricewash:'Промываем рис',rice:'Варим рис',buck:'Варим гречку',oat:'Варим кашу',pasta:'Варим макароны',drain:'Сливаем воду',mash:'Разминаем картофель',soup:'Готовим суп',
 mix:'Смешиваем овощи',cream:'Готовим соус',blend:'Измельчаем до однородности',mixer:'Взбиваем',dough:'Замешиваем тесто',curd:'Разминаем творог',pancake:'Подрумяниваем с двух сторон',blendFruit:'Взбиваем в блендере',
 cutChicken:'Подготавливаем филе',chicken:'Обжариваем курицу',beef:'Готовим фарш',meat:'Обжариваем мясо',salmon:'Готовим лосося',fish:'Готовим рыбу',shrimp:'Готовим креветки',tuna:'Подготавливаем тунец',fryveg:'Тушим овощи',grillmushroom:'Готовим грибы',bake:'Отправляем в духовку',probe:'Проверяем готовность',
 roll:'Заворачиваем начинку',toast:'Подрумяниваем хлеб',brush:'Распределяем начинку',grate:'Запекаем под сыром',
 berries:'Моем ягоды',berrycut:'Подготавливаем клубнику',nuts:'Рубим орехи',chocolate:'Растапливаем шоколад',gel:'Растворяем желатин',base:'Делаем основу',layer:'Распределяем крем',chill:'Охлаждаем десерт',cutveg:'Нарезаем перец',cabbage:'Подготавливаем капусту',broccoli:'Разбираем соцветия',portion:'Формируем порции',water:'Заливаем кипятком',pour:'Разливаем напиток',strain:'Процеживаем',jar:'Промываем нут'
};
function guideKey(r,i){
 if(actionIndex[r.id+'.'+i])return actionIndex[r.id+'.'+i];
 const t=r.steps[i].split('~')[0],mapped=frames[r.id]?.[i]||manualFrames[r.id]?.split(' ')[i];
 if(mapped)return mapped;
 const op=operations.find(([re])=>re.test(t.toLowerCase()))?.[1];
 if(op==='blend'&&r.list.some(k=>['curd','berry','b','y','milk'].includes(k)))return 'opblendFruit';
 if(op==='probe'&&!r.list.some(k=>k==='chicken'||k==='thigh'))return 'end';
 if(op==='tomato'&&!r.list.includes('t'))return 'end';
 if(op&&i===r.steps.length-1&&!['fridge','freeze','mixer','probe'].includes(op))return 'end';
 if(op)return 'op'+op;
 if(i===r.steps.length-1)return 'end';
 const primary=r.list.find(k=>normalize(t).includes(normalize(items[k][0]).slice(0,4)));
 return primary||r.list[0];
}
function guidePic(r,i){const key=guideKey(r,i);return key==='end'?imgDish(r.id):pics[key]||imgDish(r.id)}
function guideLabel(r,i){
 if(customNames[r.id+'.'+i])return customNames[r.id+'.'+i];
 const key=guideKey(r,i),t=r.steps[i].toLowerCase();
 if(key.startsWith('step'))return ['Разрезаем огурец','Нарезаем соломкой','Нарезаем курицу','Разогреваем сковороду','Обжариваем филе','Даём мясу отдохнуть','Распределяем йогурт','Выкладываем начинку','Подворачиваем края'][+key.slice(4)];
 if(key.startsWith('op')){
  if(key==='opoven'&&i===0)return 'Разогреваем духовку';
  if(key==='opcrack'&&t.includes('отдели'))return 'Отделяем белки';
  if(key==='opcheese'&&!t.includes('натри')&&!t.includes('тёрк'))return 'Готовим сыр';
  if(key==='oppot'&&t.includes('вари'))return 'Варим до готовности';
  if(key==='oppan'&&t.includes('подсуши'))return 'Подсушиваем на сковороде';
  return guideWords[key.slice(2)]||'Приготовление';
 }
 if(key==='end'){
  if(/взбей|взбивай|блендер|измельчай импульсами/.test(t))return 'Взбиваем до однородности';
  if(/сверни|заверни|подверни/.test(t))return 'Сворачиваем';
  if(/выпекай|запекай|пеки |запеки/.test(t))return 'Запекаем в духовке';
  if(/сними с огня|выключи (плиту|огонь)|дай постоять|дай настояться/.test(t))return 'Даём блюду постоять';
  if(/сковород|подрумянь|жарь|обжарь|на слабом огне/.test(t))return 'Доводим до готовности';
  if(/разомни|разотри/.test(t))return 'Разминаем и подаём';
  if(/начини|наполни|заполни/.test(t))return 'Выкладываем начинку';
  if(/перемешай|соедини|смешай|добавь/.test(t))return 'Соединяем ингредиенты';
  if(/поперёк|разрежь|нарежь/.test(t))return 'Нарезаем и подаём';
  if(/подавай|переложи|на тарелк|по тарелк/.test(t))return 'Подаём к столу';
  return i===r.steps.length-1?'Последний шаг':'Собираем блюдо';
 }
 if(/открой банку|в сито|дай стечь/.test(t))return 'Сливаем жидкость';
 if(/переложи в сотейник|налей сок в кастрюлю/.test(t))return 'Прогреваем в сотейнике';
 if(/просей/.test(t))return 'Просеиваем через сито';
 if(/отложи|накрой тарелкой/.test(t))return 'Даём настояться';
 if(/влей молоко|добавь остальное молоко/.test(t))return 'Добавляем молоко';
 if(/разорви лаваш/.test(t))return 'Рвём лаваш на кусочки';
 if(/добавь по столовой ложке/.test(t))return 'Вмешиваем понемногу';
 if(/сформируй/.test(t))return 'Формируем порции';
 if(/подсуши/.test(t))return 'Подсушиваем на сковороде';
 if(/слей рассол/.test(t))return 'Сливаем рассол';
 if(/мелко поруби/.test(t))return 'Мелко рубим ножом';
 if(/промой|перебери/.test(t))return 'Промываем и обсушиваем';
 if(/сними кожицу|в прохладной воде/.test(t))return 'Остужаем и очищаем';
 if(/разотри|разомни/.test(t))return 'Разминаем';
 if(/рафинированное масло|растопи масло/.test(t))return 'Разогреваем масло';
 if(/натри|тёрк/.test(t))return 'Натираем';
 if(/нарежь|разрежь|поруби/.test(t))return 'Нарезаем';
 if(/подготовь|вымой|очисти/.test(t))return 'Подготавливаем продукты';
 if(/смешай|перемешай|соедини/.test(t))return 'Соединяем ингредиенты';
 if(/выложи|разложи/.test(t))return 'Выкладываем';
 if(/обжарь|обжарив/.test(t))return 'Обжариваем';
 return nameOf(key)||'Подготовка';
}
function art(r,i){
 const alt=guideLabel(r,i),key=guideKey(r,i);
 return '<button type="button" class="step-image zoom5" aria-label="Увеличить изображение · '+alt+'" aria-expanded="false" data-zoom><img src="'+guidePic(r,i)+'" alt="'+alt+'"><span>'+icon('plus')+'</span></button>';
}
function stepCopy(r,i){
 const text=friendlyStep(r.steps[i]).split(/(?<=[.!?])\s+/);
 const last=text.at(-1),hint=text.length>1&&/готов|долж|пока|белок|середин|пузыр|проверь|если|°C|легко|схват|получ|стек|цвет|мягк|плотн|следи/i.test(last);
 if(hint)text.pop();
 return '<p>'+text.join(' ')+'</p>'+(hint?'<div class="cue">'+last+'</div>':'');
}
let talking=false,currentVoice=null;
function voiceButton(){
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return '';
 return '<div class="speakbox">'+link('speak',talking?'Остановить чтение':'Прослушать шаг')+'<div role="status" id="speech-hint" class="sm"></div></div>';
}
function stopVoice(){
 if(currentVoice){currentVoice.onend=null;currentVoice.onerror=null;window.speechSynthesis?.cancel()}
 currentVoice=null;talking=false;
 const b=app.querySelector('[data-a="speak"]');if(b)b.textContent='Прослушать шаг';
}
function readStep(){
 if(talking){stopVoice();return}
 const r=all[st.recipe],i=st.stage,b=app.querySelector('[data-a="speak"]'),n=app.querySelector('#speech-hint');
 const speech=window.speechSynthesis;if(!b||!speech)return;
 const sentence=friendlyStep(r.steps[i]).replaceAll('°C',' градусов').replace(/(\d)–(\d)/g,'$1 — $2');
 const u=new SpeechSynthesisUtterance('Шаг '+(i+1)+'. '+sentence);
 const v=speech.getVoices().find(v=>/^ru[-_]/i.test(v.lang)&&v.localService);
 u.lang='ru-RU';if(v)u.voice=v;u.rate=.96;
 b.textContent='Остановить чтение';n.textContent='';currentVoice=u;talking=true;
 u.onend=()=>{if(currentVoice===u)stopVoice()};
 u.onerror=()=>{if(currentVoice===u){stopVoice();n.textContent='Голос недоступен. Проверь синтез речи на русском языке в настройках устройства.'}};
 try{speech.speak(u)}catch{u.onerror()}
}
const friendlyStep=t=>st.humor?t.replaceAll('~',''):t.split('~')[0].trim();
function amounts(r,n){
 return r.list.map(k=>{
  const q=needed(k,r.q[k]*n),other=humanCount(k,q);
  return `<div class="measure"><span class="mini-box">${smallImg(k)}</span><span class="fill">${nameOf(k)}</span><span class="count">${quantities(k,q)}${other?note(other):''}</span></div>`;
 }).join('');
}
function recipe(){
 const r=all[st.recipe],inPlan=st.source>=0,origin=st.trail.at(-1),missing=origin==='results'?canUse(r,st.stock):[];
 const count=inPlan?note(portions(st.serves)):stepper('serves',st.serves,1,30);
 const steps=r.steps.map((t,i)=>`<li><span class="num">${i+1}</span><div class="fill"><button type="button" class="step-preview" data-a="step:${i}"><img loading="lazy" src="${guidePic(r,i)}" alt=""><b>${guideLabel(r,i)}</b></button>${friendlyStep(t)}<div>${link('step:'+i,clockText(r.durations[i])+' · Таймер','clock')}</div></div></li>`).join('');
 const wait=Math.max(...r.durations);
 const cost=totalOf(r.list.filter(k=>!missing.length||missing.includes(k)).map(k=>productOf(k,needed(k,r.q[k]*st.serves),undefined,true)));
 return top('Рецепт',heart(r.id))+stack(
 `<img class="hero-img" src="${imgDish(r.id)}" alt="${r.name}"><div><h1>${r.name}</h1>${meta(r,st.serves)}${note(toolsOf(r)||"Можно без техники")}</div>`+
 (wait>=120?'<div class="tip"><b>Запланируй заранее</b><br>На охлаждение нужно '+clockText(wait)+'. Время включено в рецепт.</div>':'')+
 (st.humor?'<p class="wink">'+joke(r)+'</p>':'')+notice()+
 actBtn('step:0','Готовить по шагам','arrow')+recipeOptions(r,inPlan)+
 (missing.length?actBtn('need','В покупки · '+missing.map(nameOf).join(', '),'bag',false,'btn-invert'):'')+
 panel(stack(line(beg('Ингредиенты'),count)+amounts(r,st.serves)+note((missing.length?'Докупить':'Все упаковки')+' ≈ '+rub(cost)+' · '+tiers[st.tier]),'tight'))+
 (r.list.includes('creamwhip')?'<div class="tip"><b>Если нет сливок 33%</b><br>Возьми сливки для взбивания 35% в том же объёме. Питьевые 10–20% не подойдут. Охлади сливки перед взбиванием.</div>':'')+note('Вес указан до приготовления, штуки и ложки даны для ориентира. Стакан — 200 мл. Время рассчитано на одну партию.')+
 field('Как приготовить','<ol class="steps">'+steps+'</ol>')+
 '<div class="tip"><b>Когда подавать</b><br>'+r.serve+'</div>'+
 ''+
 (inPlan?(st.plan.sample?actBtn('dinner','Доставка к ужину','truck'):actBtn('shop','Покупки по меню','bag')):actBtn('cookshop','Добавить продукты в покупки','bag')));
}
const padNum=n=>String(n).padStart(2,'0');
const elapsed=()=>Math.max(0,st.timer.until?st.timer.until-Date.now():st.timer.remainder);
function counter(){
 const s=Math.ceil(elapsed()/1000);
 return (s>=3600?padNum(Math.floor(s/3600))+':':'')+padNum(Math.floor(s/60)%60)+':'+padNum(s%60);
}
function tick(){
 if(st.page!=='cooking'||!st.timer?.until)return;
 const node=app.querySelector('#timeleft');if(!node)return;
 node.textContent=counter();
 if(!elapsed()){st.timer.until=null;st.timer.remainder=0;live.textContent='Время вышло';ping();render();save()}
}
function cooking(){
 const r=all[st.recipe],i=st.stage,total=r.steps.length,done=i>=total;
 if(done)return top('Готово',heart(r.id))+stack(`<img class="hero-img" src="${imgDish(r.id)}" alt=""><h1>${r.name}</h1><p>${r.serve}</p>`+actBtn('back','К рецепту','tick')+actBtn('home','На главную','',false,'alt'));
 const label=elapsed()?st.timer.until?'Пауза':st.timer.remainder===r.durations[i]*60000?'Запустить таймер':'Продолжить':'Ещё раз';
 return top('Шаг '+(i+1)+' из '+total,heart(r.id))+stack(
 `<progress value="${i+1}" max="${total}" aria-label="Шаги приготовления"></progress><div class="step-name">${note(r.name)}<h2>${guideLabel(r,i)}</h2></div>${art(r,i)}<div class="instruction">${stepCopy(r,i)}</div>${voiceButton()}`+
 '<details><summary>Ингредиенты · '+portions(st.serves)+'</summary>'+amounts(r,st.serves)+'</details>'+
 '<div class="fix-action cookdock">'+(!elapsed()?'<b role="status">Время вышло. Проверь готовность.</b>':'')+
 line('<strong id="timeleft" role="timer">'+counter()+'</strong>',link('clock',label==='Запустить таймер'?'Старт':label,'clock'),iconButton('reset','change','Сбросить таймер','soft'))+
 line(iconButton('prevStep','prev','Предыдущий шаг','',i===0),actBtn('nextStep',i+1===total?'Готово':'Следующий шаг',i+1===total?'tick':'arrow'))+'</div>');
}
function setTimer(){st.timer={until:null,remainder:(all[st.recipe].durations[st.stage]||0)*60000}}
function cookAct(a,i){
 switch(a){
 case 'step':st.stage=i;setTimer();go('cooking');break;
 case 'prevStep':case 'nextStep':st.stage+=a==='prevStep'?-1:1;setTimer();break;
 case 'clock':
  if(st.timer.until){st.timer.remainder=elapsed();st.timer.until=null}
  else {if(!elapsed())setTimer();st.timer.until=Date.now()+st.timer.remainder}
  break;
 case 'reset':setTimer();break;
 default:return false;
 }
 return true;
}
setInterval(tick,400);
function home(){
 const p=st.plan,i=p.slots.includes(2)?p.slots.indexOf(2):0;
 const r=p.slots.length?all[p.matrix[i][p.day]]:null;
 const brand='<div class="mark">Есть<span>!</span></div>';
 const second=(a,title,sub,src)=>btn(a,'feature',`<img src="${src}" alt=""><span><strong>${title}</strong><small>${sub}</small></span>`);
 const label=p.sample?'Идея на ужин':p.party?events[p.event]:p.day?meal[p.slots[i]]+' · день '+(p.day+1):titlesByMeal[p.slots[i]];
 return `<header class="head">${brand}<div class="row">${iconButton('profile','user','Профиль')+iconButton('settings','settings','Настройки')}</div></header>`+
 btn('pantry','home-hero',`<img src="${imgDish(194)}" alt=""><span class="info"><strong>Готовить сейчас</strong><span>Из того, что есть дома</span></span><span class="circle big-icon">${icon('arrow')}</span>`)+
 '<div class="twins">'+second('setup','Меню и покупки','На день или дольше',imgDish(188))+second('party','Праздники','Стол для гостей',imgDish(195))+'</div>'+
 (r?`<div class="daybox">${line('<h2>'+label+'</h2>',link(p.sample?'open:'+i:'plan',p.sample?'Рецепт':'Всё меню','next'))}</div>`+
 stack(recipeTile(r,'open:'+i,heart(r.id),p.party?courses[p.slots[i]]:'',p.n)+
 line(p.party?link('editParty','Изменить стол'):swapBtn(i),link(p.sample?'dinner':'cart',p.sample?'Доставка к ужину':'Доставка','truck'))+notice(),'tight'):empty('Собери новое меню с учётом исключений.'));
}
function profile(){
 const m=window.estMember,p=st.plan;
 const due=m?new Date(m.ends).toLocaleDateString('ru-RU',{day:'numeric',month:'long'}):'';
 const label=m?.paid>m?.now?'Подписка':'Бесплатный доступ';
 const email=(m?.email||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 return top('Профиль',iconButton('settings','settings','Настройки'))+stack(
 panel(rowSetting('account',email,label+' до '+due+' · Управление и выход'))+rowSetting('config','Моя кухня',st.gear.map(k=>gearNames[k]).join(', ')||'Без техники',icon('settings'))+
 '<div class="table">'+rowSetting('saved','Избранное',mealsN(st.favs.length),icon('heart'))+
 rowSetting('plan',p.sample?'Составить меню':p.party?events[p.event]:'Моё меню',p.sample?'На день, неделю или месяц':p.party?guests(p.n):dayLabel(p.days)+' · '+portions(p.n),icon('menu'))+
 rowSetting('party','Праздники','Меню для гостей',icon('rays'))+
 rowSetting('shop','Покупки',productsN(Object.keys(remain(p)).length),icon('bag'))+
 rowSetting('cart','Доставка',moneyNames[st.store],icon('truck'))+
 (p.sample?'':rowSetting('repeat','Повторить меню','Сохранить блюда и начать заново',icon('change')))+exceptBtn()+
 rowSetting('settings','Оформление и звук','',icon('settings'))+'</div>'+
 actBtn('account','Подписка и выход','',false,'alt'));
}
function settings(){
 const toggle=(k,title,sub)=>rowSetting('toggle:'+k,title,sub,'<span class="switch"></span>','role="switch" aria-checked="'+st[k]+'"');
 return top('Настройки')+stack(
 field('Оформление',tabs('mode',['Светлое','Тёмное','Синее'],st.mode))+
 '<div class="table">'+rowSetting('config','Техника, продукты и бюджет')+toggle('humor','Готовить с юмором','Шутки в подборке и в рецептах')+toggle('tone','Звук','Таймер и замена блюда')+exceptBtn()+rowSetting('account','Подписка и выход')+'</div>'+
 actBtn('home','На главную','home')+
 '<details><summary>О приложении</summary>'+note('Изображения продуктов и блюд созданы в ImageGen. Бренд и упаковку смотри в покупках. Стоимость ориентировочная и зависит от магазина и адреса.')+'</details>');
}
const positions={};
const screens={variants,otherMeals,drinksPage,partyDishes,config,itemView,home,pantry,results,exclude:exclusion,recipe,setup,plan,repeat,shop:shopping,cart,add,profile,saved,settings,party,alternatives,cooking};
function render(){
 host.dataset.mode=st.mode;
 document.documentElement.dataset.mode=st.mode;
 host.style.colorScheme=st.mode===1?'dark':'light';
 const y=window.scrollY;const details=[...app.querySelectorAll('details[open][id]')].map(e=>e.id);
 app.innerHTML='<div class="wrap">'+(screens[st.page]||home)()+'</div>'+(st.onboarded&&st.page!=='cooking'?navbar():'');
 for(const id of details){const d=app.querySelector('#'+id);if(d)d.open=true}if(y)window.scrollTo(0,y);
 if(st.page==='drinksPage'&&drinkQuery&&app.querySelector('#drink-search')){app.querySelector('#drink-search').value=drinkQuery;drinkSearch(drinkQuery)}
 const field=app.querySelector('#est-find');
 if(field)field.value=query;
}
function ping(){
 if(!st.tone||!window.AudioContext)return;
 try{const c=new AudioContext(),o=c.createOscillator(),v=c.createGain();v.gain.value=.025;o.frequency.value=620;o.connect(v);v.connect(c.destination);o.start();v.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.2);o.stop(c.currentTime+.2);o.onended=()=>c.close()}catch{}
}
function addFood(p,k,x){
 const id=k+'.'+(p.days===30?(p.week<0?Math.floor(p.day/7):p.week):-1);
 p.extras[id]=(p.extras[id]||0)+x;p.done=p.done.filter(a=>a!==id);p.packs={};
}
function carry(old,newPlan){
 Object.entries(old.extras).forEach(([a,x])=>{const [k]=a.split('.');if(!st.exclude.includes(k))addFood(newPlan,k,x)});
 newPlan.size={...old.size};if(!newPlan.party&&old.draftDrinks)newPlan.draftDrinks={...clone(old.draftDrinks),week:newPlan.days===30?0:-1};
}
function act(key,focus=false){
 const [a,v,w]=key.split(':'),i=Number(v),p=st.plan,d=st.prefs;
 if(st.page==='cooking'&&a==='speak'){readStep();return}if(st.page==='cooking'&&!['clock','reset','fav'].includes(a))stopVoice();
 const was=st.page;const current=[...app.querySelectorAll('[data-a]')].find(x=>x.dataset.a===key);const anchor=current?.getBoundingClientRect().top;const lastY=window.scrollY;
 message='';err='';copyMode=false;
 if((a==='plan'||a==='repeat')&&p.sample){go('setup');render();scrollTo(0,0);save();return}
 switch(a){
 case 'home':case 'back':case 'profile':case 'setup':case 'pantry':case 'plan':case 'saved':case 'repeat':case 'settings':case 'add':go(a);break;
 case 'shop':case 'cart':
  if(['home','plan','recipe'].includes(was)&&p.days===30)p.week=Math.floor(p.day/7);
  go(a);break;
 case 'exclude':st.temp=st.exclude.slice();go(a);break;
 case 'blockset':{
  st.temp=changeRestrictions(st.temp,i);break;
 }
 case 'block':flip(st.temp,v);break;
 case 'apply':{
  st.exclude=st.temp.slice();applyRules();
  st.pageNo=0;go('back');message='Исключения сохранены.';break;
 }
 case 'offset':st.offset=Math.max(0,st.offset+i);break;
 case 'slot':st.slot=i;break;
 case 'pick':flip(st.stock,v);st.pageNo=0;st.showAlt=false;if(was==='results'&&!st.stock.length)go('pantry');break;
 case 'review':st.review=!st.review;break;
 case 'softDrink':st.draft.soft[i]=Math.max(0,Math.min(99,st.draft.soft[i]+Number(w)));break;
 case 'bottle':st.draft.wine[i]=Math.max(0,Math.min(99,st.draft.wine[i]+Number(w)));break;
 case 'clear':st.stock=[];st.review=false;st.tab=0;query='';st.offset=0;break;
 case 'persons':st.n=Math.min(12,Math.max(1,st.n+i));break;
 case 'np':d.n=Math.min(12,Math.max(1,d.n+i));break;
 case 'results':{
  st.pageNo=0;
  const found=suggestions();
  st.showAlt=!found.strict.length&&!found.other.length&&found.near.length>0;
  go('results');break;
 }
 case 'dinner':p.sample=false;go('cart');break;
 case 'page':st.pageNo=Math.max(0,st.pageNo+i);break;
 case 'which':st.showAlt=!!i;st.pageNo=0;break;
 case 'fav':flip(st.favs,i);break;
 case 'recipe':st.recipe=i;st.source=-1;st.serves=st.n;go('recipe');break;
 case 'open':st.recipe=p.matrix[i][p.day];st.source=i;st.serves=p.n;go('recipe');break;
 case 'serves':st.serves=Math.min(30,Math.max(1,st.serves+i));break;
 case 'slots':flip(d.slots,i);d.slots.sort();break;
 case 'focus':d.focus=i;st.offsetRoll=0;break;
 case 'group':st.openGroup=(app.querySelector('[data-a="group:'+v+'"]')?.getAttribute('aria-expanded')==='true'?-1:i);break;
 case 'period':d.days=[1,7,30][i];break;
 case 'build':{
  const next=upcoming(d);
  if(!next){err='Не для каждого приёма пищи нашлось блюдо. Измени предпочтения или выбери меньше приёмов пищи.';break}
  st.rounds[d.focus]=next.cycle+1;st.offsetRoll=0;if(p.party)switchPlan(false);carry(st.plan,next);st.plan=next;go('plan');break;
 }
 case 'day':p.day=i;if(p.days===30)p.week=Math.floor(i/7);break;
 case 'pweek':p.day=Math.max(0,Math.min(28,(Math.floor(p.day/7)+i)*7));p.week=Math.floor(p.day/7);break;
 case 'week':p.week=Math.max(0,Math.min(4,p.week+i));break;
 case 'scope':p.week=i?-1:Math.floor(p.day/7);break;
 case 'restart':p.day=0;p.week=p.days===30?0:-1;p.done=[];p.packs={};go('plan');break;
 case 'bought':{
  const ids=segmentsOf(p,v),remove=bought(p,v)===true;
  p.done=p.done.filter(k=>!ids.includes(k));
  if(!remove)p.done.push(...ids);p.packs={};break;
 }
 case 'untick':p.done=p.done.filter(x=>!weeks(p).includes(+x.split('.')[1]));p.packs={};break;
 case 'pantryMark':for(const k of st.stock){for(const id of segmentsOf(p,k))if(!p.done.includes(id))p.done.push(id)}p.packs={};break;
 case 'extra':{if(softKeys.includes(v)){drinkAct('shopDrinks',0);st.drinkTab=juiceNames.includes(v)?0:['water','mineral','soda','kvass','cola','lemonSoda'].includes(v)?1:2;drinkQuery=items[v][0];break}const q=st.manual[v]?.unit||book[v][0];addFood(p,v,q);message='Добавлено · '+nameOf(v)+' '+quantities(v,q)}break;
 case 'cookshop':case 'need':{
  const r=all[st.recipe],list=a==='need'?canUse(r,st.stock):r.list;
  if(!matches(r,st.exclude)){err='Некоторые продукты из рецепта исключены. Список остался без изменений.';break}
  list.forEach(k=>addFood(p,k,needed(k,r.q[k]*st.serves)));go('shop');message='Добавлено · '+productsN(list.length);break;
 }
 case 'noextras':p.extras={};p.packs={};break;
 case 'copy':{
  copyMode=true;message='Список выделен. Скопируй его для магазина.';
  if(navigator.clipboard?.writeText)navigator.clipboard.writeText(basketText()).then(()=>{if(st.page==='cart'&&copyMode){message='Список скопирован.';copyMode=false;render()}}).catch(()=>{});
  break;
 }
 case 'transfer':if(window.estTransfer)window.estTransfer(st.store,basket().filter(x=>x.packs>0));break;
 case 'mode':st.mode=i;break;

 case 'toggle':st[v]=!st[v];if(v==='tone')ping();break;
 default:if(!newSelection(a,i)&&!drinkAct(a,i,v,w)&&!optionAct(a,i,v)&&!costAct(a,i,v,w)&&!cookAct(a,i)&&!partyAct(a,i,w))return;
 }
 render();
 if(was!==st.page||['prevStep','nextStep','page','restart','build','feast','regular','resume'].includes(a)){
  positions[was]=lastY;window.scrollTo(0,a==='back'||(a==='chooseDish'||a==='pickMeal'||a==='pickCourse'||a==='finishDrinks')&&st.page!=='recipe'||a==='chooseAlt'||a==='ownPrice'||a==='apply'||a==='applyGear'&&was==='config'?(positions[st.page]||0):0);
 }else if(a==='offset'){app.querySelector('#est-grid')?.scrollIntoView({block:'start'})}
 else if(anchor!=null&&lastY>0){const after=[...app.querySelectorAll('[data-a]')].find(x=>x.dataset.a===key);if(after){const delta=after.getBoundingClientRect().top-anchor;if(Math.abs(delta)>1)window.scrollBy(0,delta)}}
 if(a==='duplicate')app.querySelector('[data-pour=wine][data-index="'+st.newLine+'"]')?.closest('article')?.scrollIntoView({block:'center'});
 if(copyMode)app.querySelector('#est-copy')?.select();
 else if(focus){
  const next=was===st.page?[...app.querySelectorAll('button[data-a]')].find(x=>x.dataset.a===key&&!x.disabled):null;
  (next||app.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
 }
 live.textContent=message||err||(a==='pick'?productsN(st.stock.length):app.querySelector('h1')?.textContent||'Есть!');
 save();
}
listen(app,'click',e=>{
 const zoom=e.target.closest('[data-zoom]');
 if(zoom){
  const on=zoom.getAttribute('aria-expanded')!=='true';
  zoom.setAttribute('aria-expanded',String(on));
  zoom.setAttribute('aria-label',(on?'Уменьшить':'Увеличить')+' изображение · '+zoom.querySelector('img').alt);
  zoom.querySelector('span').innerHTML=icon(on?'minus':'plus');
  return;
 }
 const b=e.target.closest('button[data-a]');
 if(b&&!b.disabled&&performance.now()>=hold)act(b.dataset.a,e.detail===0);
});
listen(app,'input',e=>{
 if(e.target.id==='drink-search'){drinkSearch(e.target.value);return}
 if(e.target.dataset.liquid==='rate'){drinkChange(e.target);return}
 if(e.target.id!=='est-find')return;
 query=e.target.value;st.offset=0;
 app.querySelector('#est-grid').innerHTML=stockGrid();
});
listen(app,'change',e=>{
 if(drinkChange(e.target))return;
 if(e.target.id!=='est-cat')return;
 st.tab=Number(e.target.value);st.offset=0;query='';render();save();
});
listen(app,'pointerdown',e=>{
 const tile=e.target.closest('#est-swipes .mealpick');
 if(tile)swipe=[e.clientX,e.clientY,tile.dataset.a];
});
listen(app,'pointercancel',()=>{swipe=null});
listen(app,'pointerup',e=>{
 if(!swipe)return;
 const [x,y,a]=swipe;swipe=null;
 const delta=e.clientX-x;
 if(Math.abs(delta)<48||Math.abs(delta)<Math.abs(e.clientY-y)*1.5)return;
 hold=performance.now()+240;
 if(delta<0)act(a);else{
  const next=app.querySelector('[data-a="page:1"]');
  if(next&&!next.disabled)act('page:1');
  else {const tile=e.target.closest('.mealrow')||app.querySelector('#est-swipes .mealrow');if(tile)tile.parentNode.append(tile)}
 }
});
if(!st.onboarded){st.page='config';st.trail=[];setupGear()}else if(st.page==='config')setupGear();
render();
})();
 }else{
  'use strict';
const app=document.getElementById('eat');
let me={},mode='register',choice='month',busy=false;
const call=offline;
const date=t=>new Date(t).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'});
const ask=(a,label,c='action',extra='')=>`<button type="button" class="${c}" data-cmd="${a}" ${extra}>${label}</button>`;
const errorText='<div id="issue" role="alert" hidden class="disclaimer"></div>';
let method='mail',showLogin=false,ticket=null,phone='',resend=0;
function startScreen(){
 const first=mode==='register',demo=me.sms==='demo',off=me.sms==='off';
 if(!showLogin)return '<img class="welcome-cover" fetchpriority="high" src="./intro.webp" alt="Домашний ужин"><h1>Что будем готовить?</h1><p class="sm welcome-text">Подбери рецепт из того, что есть дома. Или собери меню на неделю вместе со списком покупок.</p>'+ask('guest','Войти для теста')+ask('moreLogin','Регистрация и вход','alt')+'<p class="sm">7 дней бесплатно. Меню и избранное сохраняются в этом браузере. Для повторного входа открой ту же ссылку здесь же.</p>'+errorText;
 const intro=`<div class="between"><h1>Профиль</h1>${ask('guestMenu','Назад','textlink')}</div><p class="sm">Для проверки используй вымышленную почту и отдельный пароль. Данные останутся в этом браузере. Письма и СМС не отправляются.</p>
 <div class="segment">${ask('mail','Почта','','aria-pressed="'+(method==='mail')+'"')}${ask('phone','Телефон','','aria-pressed="'+(method==='phone')+'"')}</div>`;
 const terms='<p class="sm">Первые 7 дней бесплатно. Оплата отключена.</p>';
 if(method==='mail')return intro+`<form id="auth" class="stack">
  <label class="authfield">Электронная почта<input type="email" name="email" required autocomplete="off" maxlength="254" placeholder="test@example.com"></label>
  <label class="authfield">Пароль<input type="password" name="password" autocomplete="off" placeholder="От 10 символов" minlength="10" maxlength="128" required></label>
  <label class="reveal"><input id="show" type="checkbox"> Показать пароль</label>${errorText}
  <button class="action" type="submit">${first?'Создать аккаунт':'Войти'}</button>
  </form>${ask(first?'login':'register',first?'Уже есть аккаунт? Войти':'Впервые здесь? Регистрация','textlink')}${terms}`;
 if(off)return intro+'<div class="disclaimer">Сервис СМС ещё не подключён. Войти можно по почте.</div>'+ask('mail','Перейти к почте')+terms;
 const test=demo?'<div class="disclaimer">Демонстрация входа. Код появится на экране для учебного номера. СМС не отправляется.</div>':'';
 if(!ticket)return intro+test+`<form id="send" class="stack"><label class="authfield">Телефон<input type="tel" inputmode="tel" required placeholder="+7 900 000-00-00" name="phone" maxlength="22" autocomplete="tel" ${demo?'value="+7 000 000-00-00" readonly':''}></label>
 ${errorText}<button type="submit" class="action" id="request">${demo?'Получить учебный код':'Получить код по СМС'}</button></form>
 <p class="sm">При первом входе создадим профиль по номеру. Если регистрировались по почте, используйте её для доступа к прежнему меню.</p>${terms}`;
 return intro+test+`<form id="verify" class="stack"><div class="between"><strong id="sentTo"></strong>${ask('change','Изменить','textlink')}</div>
 ${ticket.demoCode?'<div class="tip">Учебный код <b class="digits">'+ticket.demoCode+'</b></div>':''}
 <label class="authfield">Код из шести цифр<input name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required placeholder="000000"></label>
 <span class="sm">Код действует 3 минуты.</span>${errorText}
 <button class="action" type="submit">Войти</button></form>${ask('resend','Запросить новый код','textlink','id="again"')}${terms}`;
}
function countdown(){
 const seconds=Math.max(0,Math.ceil((resend-Date.now())/1000));
 const b=document.getElementById('again')||document.getElementById('request');
 if(b&&!busy){b.disabled=seconds>0;b.textContent=seconds?'Повторить через '+seconds+' с':b.id==='again'?'Запросить новый код':me.sms==='demo'?'Получить учебный код':'Получить код по СМС'}
}
setInterval(countdown,500);

function display(){
 const mark='<header class="head"><div class="mark">Есть<span>!</span></div>'+(me.email?ask('out','Выйти','textlink'):'<span class="sm">Тестовая версия</span>')+'</header>';
 let main='';
 if(!me.email){
  main=startScreen();
 }else{
  const paid=me.paid>me.now;
  const disabled=me.mode==='off';
  main=`<div><div class="sm" id="user"></div><h1 class="spaced">${me.access?paid?'Подписка активна':'Пробный период':me.paid?'Подписка закончилась':'7 бесплатных дней закончились'}</h1><p class="sm space">${me.access?'Доступ до '+date(me.ends)+', '+new Date(me.ends).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})+'.':'Твои меню, избранное и покупки сохранены. Выбери срок, чтобы вернуться к ним.'}</p></div>
  ${me.access?ask('continue','Вернуться к рецептам'):''}
  ${paid?'':`<div class="stack tight">
  ${ask('month','<span>Месяц</span><strong>249 ₽</strong>','price','aria-pressed="'+(choice==='month')+'"')}
  ${ask('year','<span>Год<small>Экономия 998 ₽</small></span><strong>1 990 ₽</strong>','price','aria-pressed="'+(choice==='year')+'"')}
  </div>
  <p class="sm">Все рецепты, праздничные столы и покупки. Один платёж за выбранный срок, без автопродления. Оставшиеся дни сохранятся.</p>
  ${disabled?'<div class="disclaimer">Тестовая версия. Оплата отключена. Данные хранятся в этом браузере.</div>':ask('pay',(me.mode==='test'?'Тестовый платёж · ':'Оплатить · ')+(choice==='month'?'249 ₽':'1 990 ₽'))}
  ${me.pending?ask('check','Проверить оплату','alt'):''}`}
  ${errorText}`;
 }
 app.innerHTML='<div class="wrap">'+mark+'<div class="stack">'+main+'</div></div>';
 if(document.getElementById('sentTo'))document.getElementById('sentTo').textContent=phone;
 if(me.email)document.getElementById('user').textContent=me.email;
}
function problem(msg){const p=document.getElementById('issue');if(p){p.textContent=msg;p.hidden=false}else app.textContent=msg}
async function run(cmd,data){
 if(busy)return;busy=true;
 const buttons=app.querySelectorAll('button');buttons.forEach(b=>b.disabled=true);
 try{
  if(cmd==='guest'){me=await call('guest');if(me.access){screen('kitchen');return}}
  else if(cmd==='moreLogin'||cmd==='guestMenu'){showLogin=cmd==='moreLogin';ticket=null}
  else if(cmd==='mail'||cmd==='phone'){method=cmd}
  else if(cmd==='change'){ticket=null;resend=0}
  else if(cmd==='send'||cmd==='resend'){
   if(data?.phone)phone=data.phone;
   ticket=await call('code',{phone});resend=Date.now()+60000;
  }else if(cmd==='verify'){me=await call('verify',{challenge:ticket.challenge,code:data.code});if(me.access){screen('kitchen');return}}
  else if(cmd==='auth'){
   me=await call(mode,data);
   if(me.access){screen('kitchen');return}
  }else if(cmd==='out'){await call('logout',{});screen('welcome');return}
  else if(cmd==='check')me=await call('recheck',{});
  else if(cmd==='continue'){screen('kitchen');return}
  else if(cmd==='pay'){
   const p=await call('payment',{sku:choice});
   if(p.url){location.assign(p.url);return}
   me=await call('me');
  }else if(['year','month'].includes(cmd))choice=cmd;
  else if(['login','register'].includes(cmd))mode=cmd;
  display();
 }catch(e){problem(e.message)}finally{busy=false;buttons.forEach(b=>b.disabled=false);countdown()}
}
listen(app,'change',e=>{if(e.target.id==='show')app.querySelector('[name=password]').type=e.target.checked?'text':'password'});
listen(app,'click',e=>{const b=e.target.closest('[data-cmd]');if(b)run(b.dataset.cmd)});
listen(app,'submit',e=>{e.preventDefault();run(e.target.id,Object.fromEntries(new FormData(e.target)))});
listen(window,'pageshow',ev=>{if(ev.persisted)location.reload()});
(async()=>{
 me=await call('me');if(location.pathname==='/return'&&me.email)me=await call('recheck',{});
 display();
})().catch(err=>{display();problem(err.message)});
 }
 window.scrollTo(0,0);
}
screen(tab);
})();
