// =================== EDU LAB ===================
const ECRIT={'1.1':{n:'F7 1.1',t:'Identify required information',d:'Selects the information needed, for example the time of a train or the cost of goods.'},
 '1.2':{n:'F7 1.2',t:'Identify a suitable ICT-based source',d:'Chooses the right device or ICT resource to find the information.'},
 '2.1':{n:'F7 2.1',t:'Use interface features to find information',d:'Follows on-screen menus, icons and a search page to find information.'},
 'M':{n:'Money',t:'Recognise and use money',d:'Recognises UK coins and notes, compares prices and pays the right amount.'}};
const ESL={cause:{n:'Cause & effect',ic:'👆',cap:3},timing:{n:'Timing',ic:'⏱',cap:3},two:{n:'Choose from 2',ic:'✌',cap:2},scan:{n:'Scanning 3–4 choices',ic:'🔀',cap:4},scan6:{n:'Scanning up to 6 / menus',ic:'🔀',cap:6},step:{n:'Two-switch step scanning',ic:'⏭',cap:6}};
const ESLK=['cause','timing','two','scan','scan6','step'];
const EPROMPT={ind:'Independent',verbal:'Verbal prompt',gesture:'Gesture / model',physical:'Physical help'};
const EPLAN=[
 {w:1,sl:'cause',cl:1,f:'Screens respond: My phone',m:'Coin names (piggy bank)',acts:['t_fire','e_piggy','e_phone']},
 {w:2,sl:'cause',cl:1,f:'Shop screen opens with a press',m:'Find the coin (errorless)',acts:['m_song','e_coin','e_kiosk']},
 {w:3,sl:'timing',cl:1,f:'1.1 What do I need to know?',m:'Find the coin when it glows',acts:['t_light','e_coin','e_need']},
 {w:4,sl:'timing',cl:1,f:'2.1 My phone: the glowing app',m:'Cheapest wins',acts:['t_drum','e_cheap','e_phone']},
 {w:5,sl:'two',cl:1,f:'1.1 Time or price?',m:'Which coin? (2 choices)',acts:['t_two','e_coin','e_tp']},
 {w:6,sl:'two',cl:2,f:'1.2 Where would I look?',m:'Enough money?',acts:['t_two','e_enough','e_where']},
 {w:7,sl:'scan',cl:2,f:'1.1 Mission cards',m:'Cheapest wins (more items)',acts:['t_scan','e_cheap','e_need']},
 {w:8,sl:'scan',cl:2,f:'1.2 Where would I look?',m:'All the coins',acts:['t_scan','e_coin','e_where']},
 {w:9,sl:'scan6',cl:2,f:'2.1 My phone: apps and menus',m:'Pay for it',acts:['c_pizza','e_phone','e_pay']},
 {w:10,sl:'scan6',cl:2,f:'2.1 Picture search and departure board',m:'Prices on screens',acts:['t_scan','e_search','e_board']},
 {w:11,sl:'step',cl:3,f:'2.1 Shop screen, step scanning',m:'Pay for it (bigger amounts)',acts:['t_two','e_kiosk','e_pay']},
 {w:12,sl:'step',cl:3,f:'All targets: real-life missions',m:'Pay in the mission',acts:['t_scan','e_mission','e_search']}];
const EGRP={money:{title:'Money',ids:['e_piggy','e_coin','e_cheap','e_enough','e_pay']},info:{title:'Find information',ids:['e_need','e_tp','e_where','e_phone','e_search','e_kiosk','e_board','e_mission']}};
let pgrp2='money';
const PLDEF={week:1,start:'',auto:true,sl:'plan',cl:'plan',money:'coins',sayOpts:false,words:true,prompt:'',today:null,msg:'',maxSec:120,asm:null,asmRes:null,asmHead:false,asmApply:true,reps:[],repDir:''};
let PL=Object.assign({},PLDEF);try{Object.assign(PL,JSON.parse(localStorage.getItem('sgl_plan')||'{}'))}catch(e){}
const savePL=()=>{try{localStorage.setItem('sgl_plan',JSON.stringify(PL))}catch(e){}};
const eWeek=()=>EPLAN[Math.max(0,Math.min(11,(PL.week|0)-1))];
function eSL(){if(G&&G.asm&&G.asm.sl) return G.asm.sl;let s=PL.sl==='plan'?eWeek().sl:PL.sl;if(s==='step'&&P.nsw<2) s='scan6';return s;}
function eCL(){if(G&&G.asm&&G.asm.cl) return G.asm.cl;return PL.cl==='plan'?eWeek().cl:+PL.cl;}
const eDay=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
function eToday(){if(!PL.today||PL.today.d!==eDay()||PL.today.w!==PL.week){PL.today={d:eDay(),w:PL.week,i:0};savePL();}return PL.today;}
function eActs(w){return (w||eWeek()).acts.map(id=>{let m=MODES.find(x=>x.id===id);if(m&&m.sw>P.nsw) m=MODES.find(x=>x.id==='t_scan');return m;}).filter(Boolean);}
function eReady(w){const rs=LOG.filter(r=>r.edu&&!r.edu.asm&&r.edu.w===w);const good=rs.filter(r=>r.mx&&r.mx.acc>=80&&(r.edu.k||0)>=2).length;return {n:rs.length,good,ready:good>=3};}
function ePlanStep(){if(!G||G.planI==null||G.from!=='player') return;const t=eToday();let fin=false;if(t.i===G.planI){t.i++;fin=t.i>=eActs().length;}
  if(fin) eAutoRep('day');
  if(t.i>=eActs().length&&PL.auto&&PL.week<12&&eReady(PL.week).ready){PL.week++;PL.today=null;PL.msg='🎉 Moving up to week '+PL.week+'!';}
  savePL();if(fin) eAutoRep('progress');}
const ePick=a=>a[Math.floor(Math.random()*a.length)];
const eShuf=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const lc=s=>s.toLowerCase();
const plu=n=>/s$/i.test(n)&&!/ss$/i.test(n);const cst=n=>plu(n)?'cost':'costs';const isA=n=>plu(n)?'are':'is';
// ---------- money ----------
const COIN=[{v:1,mm:20.3,k:'cu'},{v:2,mm:25.9,k:'cu'},{v:5,mm:18,k:'ag'},{v:10,mm:24.5,k:'ag'},{v:20,mm:21.4,k:'ag7'},{v:50,mm:27.3,k:'ag7'},{v:100,mm:23.4,k:'p1'},{v:200,mm:28.4,k:'p2'}];
const NOTE=[{v:500,c:'#1f9e93',c2:'#8fdad2'},{v:1000,c:'#d8702c',c2:'#ffc890'},{v:2000,c:'#7f4fc0',c2:'#d3b8f2'}];
const fmtP=p=>p<100?p+'p':'£'+(p%100?(p/100).toFixed(2):p/100);
const mName=v=>({1:'one penny',2:'two pence',5:'five pence',10:'ten pence',20:'twenty pence',50:'fifty pence',100:'one pound',200:'two pounds',500:'five pound note',1000:'ten pound note',2000:'twenty pound note'})[v]||fmtP(v);
const mLabel=v=>v>=500?'£'+v/100+' note':fmtP(v)+' coin';
const mSay=p=>{const L=Math.floor(p/100),c=p%100;return L?(L+(L===1?' pound':' pounds')+(c?' '+c:'')):c+' pence';};
function eMoneySet(cl){const notes=PL.money==='notes';if(cl<=1) return [10,50,100,200].concat(notes?[500]:[]);const c=[1,2,5,10,20,50,100,200];if(cl===2) return c.concat(notes?[500,1000]:[]);return c.concat(notes?[500,1000,2000]:[]);}
function ePriceList(cl){if(cl<=1) return [10,20,50,60,100,150,200];if(cl===2) return [5,15,20,30,45,50,60,75,80,100,120,150,200,250,300];return PL.money==='notes'?[150,250,350,500,600,750,1000,1200,1500,2000]:[35,65,95,120,175,230,280,350,420,490];}
const GOLD=[[0,'#fff3b0'],[0.55,'#e2b33e'],[1,'#94690f']],SILV=[[0,'#ffffff'],[0.55,'#c9ced6'],[1,'#808894']],COPP=[[0,'#f8bd8b'],[0.55,'#c46a2e'],[1,'#7f3c14']];
function drawMoney(v,x,y,s){s=s||1;ctx.save();ctx.translate(x,y);
  if(v>=500){const n=NOTE.find(o=>o.v===v)||NOTE[0],w=200*s,h=106*s;ctx.fillStyle='rgba(0,0,0,.3)';rr(-w/2+4*s,-h/2+6*s,w,h,9*s);ctx.fill();
    ctx.fillStyle=lin(-w/2,0,w/2,0,[[0,n.c],[0.55,n.c2],[1,n.c]]);rr(-w/2,-h/2,w,h,9*s);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=3*s;rr(-w/2+7*s,-h/2+7*s,w-14*s,h-14*s,6*s);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.ellipse(w*0.26,2*s,h*0.26,h*0.32,0,0,7);ctx.fill();
    glow('rgba(0,0,0,.4)',6,()=>txt('£'+v/100,-w*0.16,2*s,46*s,'#fff','center',900));txt(String(v/100),w*0.37,-h*0.3,17*s,'#fff','center',900);ctx.restore();return;}
  const c=COIN.find(o=>o.v===v)||COIN[0],r=c.mm*2.25*s;
  const poly=(n,R)=>{ctx.beginPath();for(let k=0;k<n;k++){const a=-Math.PI/2+k*2*Math.PI/n;ctx.lineTo(Math.cos(a)*R,Math.sin(a)*R);}ctx.closePath();};
  const G2=g=>rad(-r*0.35,-r*0.35,r*0.05,r*1.2,g);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.arc(3*s,5*s,r,0,7);ctx.fill();
  if(c.k==='cu'){ctx.fillStyle=G2(COPP);ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();}
  else if(c.k==='ag'){ctx.fillStyle=G2(SILV);ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();}
  else if(c.k==='ag7'){ctx.fillStyle=G2(SILV);poly(7,r);ctx.fill();}
  else if(c.k==='p1'){ctx.fillStyle=G2(GOLD);poly(12,r);ctx.fill();ctx.fillStyle=G2(SILV);ctx.beginPath();ctx.arc(0,0,r*0.62,0,7);ctx.fill();}
  else{ctx.fillStyle=G2(SILV);ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.fillStyle=G2(GOLD);ctx.beginPath();ctx.arc(0,0,r*0.72,0,7);ctx.fill();}
  ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2*s;ctx.beginPath();ctx.arc(0,0,r*0.86,0,7);ctx.stroke();
  txt(v>=100?'£'+v/100:String(v),0,2*s,Math.max(13,r*(v>=100?0.52:0.66)),c.k==='cu'?'#4a2008':'#30353d','center',900);ctx.restore();}
function canMake(amt,vals){const ok=new Array(amt+1).fill(false);ok[0]=true;for(let a=1;a<=amt;a++) for(const v of vals) if(v<=a&&ok[a-v]){ok[a]=true;break;}return ok[amt];}
function ePayPrice(cl,cap){const set=eMoneySet(cl).filter(v=>v<=(cl>=3?2000:200)),nC=cap<=2?ePick([1,2]):cl<=1?ePick([1,2]):ePick([2,3]);
  let cs=[];for(let i=0;i<nC;i++) cs.push(ePick(set));const d=[...new Set(cs)];if(d.length>cap) cs=cs.filter(v=>d.slice(0,cap).includes(v));return {cs,price:cs.reduce((a,b)=>a+b,0)};}
// ---------- content ----------
const ESHOP=[['🍎','Apple'],['🍌','Banana'],['🥤','Drink'],['🍫','Chocolate'],['🧁','Cupcake'],['🥪','Sandwich'],['🍕','Pizza'],['⚽','Football'],['🧸','Teddy'],['📕','Book'],['🧢','Cap'],['🎧','Headphones'],['🍪','Biscuits'],['🧃','Juice']];
const EAPPS=[['🚆','Trains','#1e88e5'],['🛒','Shop','#43a047'],['☀️','Weather','#fb8c00'],['🎵','Music','#8e24aa'],['📷','Camera','#546e7a'],['💬','Messages','#00897b']];
const EDEST=[['🏖️','Beach'],['🦁','Zoo'],['🏙️','City'],['🌳','Park'],['🏰','Castle'],['✈️','Airport']];
const ETIMES=['9:15','9:45','10:30','11:20','12:05','1:40','2:15','3:30','4:50','5:25'];
const EDAYS=[['🌅','Today'],['🌄','Tomorrow'],['🎉','Saturday']];
const EWX=[['☀️','Sunny'],['🌧️','Rainy'],['☁️','Cloudy'],['❄️','Snowy']];
const ECATS=[{ic:'🍰',n:'Cakes',it:[['🧁','Cupcake'],['🍩','Doughnut'],['🍰','Cake slice'],['🍪','Cookie']]},{ic:'🥤',n:'Drinks',it:[['🥤','Cola'],['🧃','Juice'],['💧','Water'],['🥛','Milk']]},
 {ic:'🍎',n:'Fruit',it:[['🍎','Apples'],['🍌','Bananas'],['🍇','Grapes'],['🍓','Strawberries']]},{ic:'🧸',n:'Toys',it:[['⚽','Football'],['🧸','Teddy'],['🪁','Kite'],['🚗','Toy car']]}];
const ENEED=[
 {s:'You want to catch the train to the beach.',ic:'🚆',ok:['⏰','The time of the train'],no:[['🎨','The colour of the train'],['🔊','How loud the train is'],['🐦','What birds live there']]},
 {s:'You want to buy some apples.',ic:'🍎',ok:['💷','How much they cost'],no:[['🎨','The colour of the shop'],['🎵','The music in the shop'],['🌙','When the moon comes out']]},
 {s:'You want to see a film at the cinema.',ic:'🎬',ok:['⏰','What time the film starts'],no:[['🍿','The colour of the popcorn'],['🪑','How many chairs there are'],['🐶','The name of a dog']]},
 {s:'You need new trainers.',ic:'👟',ok:['💷','How much the trainers cost'],no:[['🌦️','The weather in Spain'],['🚌','The colour of the bus'],['🎂','A friend\'s birthday']]},
 {s:'You are going to the park. Will it rain?',ic:'🌳',ok:['☔','The weather today'],no:[['💷','The price of a TV'],['🚆','The train to the zoo'],['🍕','A pizza recipe']]},
 {s:'Your topic at college is elephants.',ic:'🐘',ok:['🐘','Facts about elephants'],no:[['🚗','Facts about cars'],['🍫','A chocolate advert'],['⚽','Football scores']]},
 {s:'You want to take the bus to college.',ic:'🚌',ok:['⏰','What time the bus comes'],no:[['🎨','The colour of the seats'],['🎵','Songs on the radio'],['🐱','The driver\'s cat']]},
 {s:'You want to order a pizza.',ic:'🍕',ok:['💷','How much the pizza costs'],no:[['🌙','How far away the moon is'],['🚆','The train times'],['🧦','Your sock size']]},
 {s:'The football match is on Saturday.',ic:'⚽',ok:['⏰','What time the match starts'],no:[['🍎','The price of apples'],['🐘','What elephants eat'],['🌧️','Last year\'s weather']]}];
const ETP=[['When does the train leave?','🚆','t'],['How much is the cake?','🎂','p'],['What time does the shop open?','🏪','t'],['How much are the trainers?','👟','p'],['When does the film start?','🎬','t'],
 ['How much is a bus ticket?','🎫','p'],['What time is lunch?','🍽️','t'],['How much is the football?','⚽','p'],['When does the swimming pool close?','🏊','t'],['How much is a pizza?','🍕','p']];
const EWHERE=[
 {s:'What time is the next train?',ic:'🚆',ok:[['📱','Train app on a phone'],['🖥️','Screen at the station']]},
 {s:'How much is the TV in the shop?',ic:'📺',ok:[['🖥️','Touch screen in the shop'],['💻','Shop website on a laptop']]},
 {s:'Facts about elephants for your topic.',ic:'🐘',ok:[['💻','Search on a laptop'],['📱','Search on a phone']]},
 {s:'Will it rain today?',ic:'🌧️',ok:[['📱','Weather app on a phone'],['💻','Weather website on a laptop']]},
 {s:'What time does the swimming pool open?',ic:'🏊',ok:[['💻','Pool website on a laptop'],['📱','Pool website on a phone']]},
 {s:'How much is a bus ticket?',ic:'🚌',ok:[['📱','Bus app on a phone'],['🖥️','Ticket machine screen']]}];
const ENOT=[['🍞','A loaf of bread'],['🧸','A teddy bear'],['🪴','A plant'],['🥄','A spoon'],['🧦','A sock'],['🎈','A balloon']];
const ESRCH=[
 {w:'elephants',ic:'🐘',goal:'Find out what elephants eat.',res:[['🐘','What do elephants eat?',1],['🧸','Elephant toys – shop',0],['🗺️','Where is Africa?',0]],fact:'Elephants eat grass, leaves, fruit and tree bark.',fi:'🌿',qq:'What do elephants eat?',ans:[['🌿','Grass and leaves',1],['🍔','Burgers',0],['🍫','Chocolate',0]]},
 {w:'sharks',ic:'🦈',goal:'Find out where sharks live.',res:[['🦈','Where do sharks live?',1],['🎬','Shark film times',0],['🎮','Shark game',0]],fact:'Sharks live in the sea, all over the world.',fi:'🌊',qq:'Where do sharks live?',ans:[['🌊','In the sea',1],['🌳','In trees',0],['🏜️','In the desert',0]]},
 {w:'football',ic:'⚽',goal:'Find out how many players are in a football team.',res:[['⚽','How many players in a team?',1],['👟','Football boots – shop',0],['📺','Football on TV tonight',0]],fact:'A football team has 11 players on the pitch.',fi:'👥',qq:'How many players are in a team?',ans:[['👥','11 players',1],['✌️','2 players',0],['🏟️','100 players',0]]},
 {w:'the Moon',ic:'🌙',goal:'Find out what the Moon is made of.',res:[['🌙','What is the Moon made of?',1],['💡','Moon night light – shop',0],['🧀','Cheese recipes',0]],fact:'The Moon is made of rock and dust.',fi:'🪨',qq:'What is the Moon made of?',ans:[['🪨','Rock and dust',1],['🧀','Cheese',0],['🍦','Ice cream',0]]}];
const O=(ic,lab,ok,x)=>Object.assign({ic,lab,ok:!!ok},x||{});
function eKiosk(pay){const cap=ESL[this.sl].cap,cat=ePick(ECATS),it=ePick(cat.it),pp=pay?ePayPrice(this.cl,cap):null,price=pp?pp.price:ePick(ePriceList(this.cl));
  const st=[{crit:'2.1',frame:'kiosk',head:'Shop screen',q:'Touch '+cat.n,opts:ECATS.map(c=>O(c.ic,c.n,c===cat)),keep:true},
   {crit:'2.1',frame:'kiosk',head:cat.ic+'  '+cat.n,q:'Touch the '+lc(it[1]),opts:cat.it.map(x=>O(x[0],x[1],x===it)),keep:true},
   {kind:'info',frame:'kiosk',head:it[0]+'  '+it[1],big:fmtP(price),bic:it[0],sub:it[1]+' '+cst(it[1]),sayI:'The '+lc(it[1])+' '+cst(it[1])+' '+mSay(price)}];
  if(this.cl>=2&&!pay) st.push({crit:'1.1',frame:'cards',q:'How much '+isA(it[1])+' the '+lc(it[1])+'?',opts:[price].concat(eShuf(ePriceList(this.cl).filter(p=>p!==price)).slice(0,3)).map(p=>O('🏷️',fmtP(p),p===price))});
  return {ic:'🖥️',mission:'Find the price of the '+lc(it[1])+'.',steps:st,price,cs:pp&&pp.cs,it};}
const EGEN={
 e_piggy(){return {ic:'🐷',mission:'Fill the piggy bank!',steps:[{kind:'piggy',crit:'M',q:'Press to drop a coin',n:this.cl<=1?3:5,set:eMoneySet(this.cl),drop:[]}]};},
 e_coin(){const set=eMoneySet(this.cl),t=ePick(set);return {ic:'🔎',mission:'Find the '+mLabel(t)+'.',steps:[{crit:'M',frame:'cards',q:'Which one is the '+mLabel(t)+'?',say:'Find the '+mName(t),opts:set.map(v=>({v,lab:fmtP(v),ok:v===t})),keep:true}]};},
 e_cheap(){const items=eShuf(ESHOP).slice(0,6),pr=eShuf(ePriceList(this.cl)).slice(0,6),most=this.cl>=3&&Math.random()<0.4;
   const opts=items.map((it,i)=>({ic:it[0],lab:it[1],sub:fmtP(pr[i]),p:pr[i]}));
   return {ic:'🏷️',mission:most?'Which one costs the most?':'Which one is the cheapest?',steps:[{crit:'M',frame:'cards',q:most?'Find the dearest one':'Find the one that costs the least',opts,rel:most?'max':'min'}]};},
 e_enough(){const set=eMoneySet(this.cl).filter(v=>v<=(this.cl>=3?1000:200)),coins=[ePick(set),ePick(set)].concat(this.cl>=2?[ePick(set)]:[]).sort((a,b)=>b-a),tot=coins.reduce((a,b)=>a+b,0),it=ePick(ESHOP),yes=Math.random()<0.5;
   const r5=p=>p>20?Math.round(p/5)*5:p;let price=r5(yes?Math.max(1,Math.round(tot*(0.45+Math.random()*0.55))):Math.round(tot*(1.3+Math.random()*0.8)));if(yes&&price>tot) price=tot;if(!yes&&price<=tot) price=tot+(tot<100?10:50);
   return {ic:'👛',mission:'Is there enough money for the '+lc(it[1])+'?',steps:[{crit:'M',frame:'cards',show:{t:'wallet',coins,it,price},q:(this.cl<=1?'You have '+fmtP(tot)+'. ':'Count the money. ')+'The '+lc(it[1])+' '+cst(it[1])+' '+fmtP(price)+'.',opts:[O('✅','Yes, enough',yes),O('❌','No, not enough',!yes)],keep:true}]};},
 e_pay(){const cap=ESL[this.sl].cap,pp=ePayPrice(this.cl,cap),it=ePick(ESHOP);return {ic:'🛒',mission:'Pay '+fmtP(pp.price)+' for the '+lc(it[1])+'.',steps:[ePayStep.call(this,it,pp.price,pp.cs)]};},
 e_need(){const n=ePick(ENEED);return {ic:n.ic,mission:n.s,steps:[{crit:'1.1',frame:'cards',q:'What do you need to find out?',opts:[O(n.ok[0],n.ok[1],1)].concat(n.no.map(x=>O(x[0],x[1],0)))}]};},
 e_tp(){const q=ePick(ETP);return {ic:q[1],mission:q[0],steps:[{crit:'1.1',frame:'cards',q:'Do you need a time or a price?',opts:[O('⏰','A time',q[2]==='t'),O('💷','A price',q[2]==='p')],keep:true}]};},
 e_where(){const w=ePick(EWHERE);return {ic:w.ic,mission:w.s,steps:[{crit:'1.2',frame:'cards',q:'Where would you look to find out?',opts:w.ok.map(x=>O(x[0],x[1],1)).concat(eShuf(ENOT).slice(0,4).map(x=>O(x[0],x[1],0)))}]};},
 e_phone(){const apps=EAPPS.slice(0,this.cl<=1?4:6),ty=ePick(['train','weather','shop']),appBtn=n=>apps.map(a=>O(a[0],a[1],a[1]===n,{col:a[2]}));
   if(ty==='train'){const ds=EDEST.slice(0,4),d=ePick(ds),tm=ePick(ETIMES);
     const st=[{crit:'2.1',frame:'phone',head:'Home',q:'Open the Trains app',opts:appBtn('Trains'),keep:true,app:true},
       {crit:'2.1',frame:'phone',head:'🚆 Trains',q:'Choose '+d[1],opts:ds.map(x=>O(x[0],x[1],x===d)),keep:true},
       {kind:'info',frame:'phone',head:'🚆 '+d[1],big:tm,bic:'🚆',sub:'Next train to the '+d[1],sayI:'The next train to the '+d[1]+' is at '+tm}];
     if(this.cl>=2) st.push({crit:'1.1',frame:'cards',q:'What time is the train to the '+d[1]+'?',opts:[tm].concat(eShuf(ETIMES.filter(x=>x!==tm)).slice(0,3)).map(x=>O('⏰',x,x===tm))});
     return {ic:'📱',mission:'Find the time of the train to the '+d[1]+'.',steps:st};}
   if(ty==='weather'){const day=ePick(EDAYS),wx=ePick(EWX);
     const st=[{crit:'2.1',frame:'phone',head:'Home',q:'Open the Weather app',opts:appBtn('Weather'),keep:true,app:true},
       {crit:'2.1',frame:'phone',head:'☀️ Weather',q:'Choose '+day[1],opts:EDAYS.map(x=>O(x[0],x[1],x===day)),keep:true},
       {kind:'info',frame:'phone',head:'☀️ '+day[1],big:wx[1],bic:wx[0],sub:day[1]+' it will be',sayI:day[1]+' it will be '+lc(wx[1])}];
     if(this.cl>=2) st.push({crit:'1.1',frame:'cards',q:'What will the weather be '+(day[1]==='Saturday'?'on Saturday':lc(day[1]))+'?',opts:EWX.map(x=>O(x[0],x[1],x===wx))});
     return {ic:'📱',mission:'Find the weather for '+(day[1]==='Saturday'?'Saturday':lc(day[1]))+'.',steps:st};}
   const cats=ECATS.slice(0,3),cat=ePick(cats),it=ePick(cat.it),price=ePick(ePriceList(this.cl));
   const st=[{crit:'2.1',frame:'phone',head:'Home',q:'Open the Shop app',opts:appBtn('Shop'),keep:true,app:true},
     {crit:'2.1',frame:'phone',head:'🛒 Shop',q:'Choose '+cat.n,opts:cats.map(c=>O(c.ic,c.n,c===cat)),keep:true},
     {crit:'2.1',frame:'phone',head:cat.ic+' '+cat.n,q:'Choose the '+lc(it[1]),opts:cat.it.map(x=>O(x[0],x[1],x===it)),keep:true},
     {kind:'info',frame:'phone',head:it[0]+' '+it[1],big:fmtP(price),bic:it[0],sub:it[1]+' '+cst(it[1]),sayI:'The '+lc(it[1])+' '+cst(it[1])+' '+mSay(price)}];
   if(this.cl>=2) st.push({crit:'1.1',frame:'cards',q:'How much '+isA(it[1])+' the '+lc(it[1])+'?',opts:[price].concat(eShuf(ePriceList(this.cl).filter(p=>p!==price)).slice(0,3)).map(p=>O('🏷️',fmtP(p),p===price))});
   return {ic:'📱',mission:'Find the price of the '+lc(it[1])+' in the Shop app.',steps:st};},
 e_kiosk(){return eKiosk.call(this,false);},
 e_search(){const T=ePick(ESRCH);
   const st=[{crit:'2.1',frame:'browser',q:'Choose the search word: '+T.w,opts:ESRCH.map(x=>O(x.ic,x.w,x===T)),keep:true,setTerm:T.w},
     {crit:'2.1',frame:'browser',q:'Press Search',opts:[O('🔍','Search',1),O('🗑️','Clear',0),O('🏠','Home',0)],keep:true},
     {crit:'2.1',frame:'browser',layout:'rows',q:'Choose the best result',opts:T.res.map(r=>O(r[0],r[1],r[2]))},
     {kind:'info',frame:'browser',big:T.fact,bic:T.fi,sayI:T.fact,fact:true,dur:5}];
   if(this.cl>=2) st.push({crit:'1.1',frame:'cards',q:T.qq,opts:T.ans.map(a=>O(a[0],a[1],a[2]))});
   return {ic:'🔍',mission:T.goal,steps:st,term:''};},
 e_board(){const n=Math.max(3,Math.min(ESL[this.sl].cap+1,this.cl<=1?3:6)),ds=eShuf(EDEST).slice(0,n),tms=eShuf(ETIMES).slice(0,n).sort((a,b)=>{const f=t=>{let[h,m]=t.split(':').map(Number);if(h<8) h+=12;return h*60+m;};return f(a)-f(b);}),d=ePick(ds);
   const rows=ds.map((x,i)=>O(x[0],x[1],x===d,{sub:tms[i],plat:1+((i*3+2)%6)})),tm=rows.find(r=>r.ok).sub;
   const st=[{crit:'2.1',frame:'board',layout:'rows',q:'Find the train to the '+d[1],opts:rows,keep:true}];
   if(this.cl>=2) st.push({crit:'1.1',frame:'cards',q:'What time does the train to the '+d[1]+' leave?',opts:[tm].concat(eShuf(tms.filter(x=>x!==tm)).slice(0,3)).map(x=>O('⏰',x,x===tm))});
   return {ic:'🚉',mission:'Find the train to the '+d[1]+'.',steps:st,board:rows};},
 e_mission(){const k=eKiosk.call(this,true),it=k.it;
   const need={crit:'1.1',frame:'cards',q:'What do you need to know?',opts:[O('💷','How much it costs',1),O('🎨','The colour of the shop',0),O('🎵','The music in the shop',0),O('🐦','The name of a bird',0)]};
   const where={crit:'1.2',frame:'cards',q:'Where can you find the price?',opts:[O('🖥️','The touch screen in the shop',1)].concat(eShuf(ENOT).slice(0,4).map(x=>O(x[0],x[1],0)))};
   return {ic:'🎯',mission:'You want to buy the '+lc(it[1])+'.',steps:[need,where].concat(k.steps,[ePayStep.call(this,it,k.price,k.cs)])};}};
function ePayStep(it,price,cs){const cap=ESL[this.sl].cap,set=eMoneySet(this.cl).filter(v=>v<=price),need=[...new Set(cs||[price])];
  const extra=eShuf(set.filter(v=>!need.includes(v))).slice(0,Math.max(0,cap-need.length));
  return {kind:'pay',crit:'M',frame:'till',it,price,paid:[],q:'Choose coins to pay '+fmtP(price),say:'Pay '+mSay(price),opts:need.concat(extra).sort((a,b)=>a-b).map(v=>({v,lab:fmtP(v)})),keep:true};}
// ---------- the lesson engine (runs inside the skill-trainer framework) ----------
const optName=o=>o.v?mName(o.v):o.lab;
const EDUX={
 init(){this.sl=eSL();this.cl=eCL();this.N=G.asm&&G.asm.n?G.asm.n:Math.max(1,Math.round(this.c.eduN||5));this.k=0;this.ex=[];this.cr={};this.fb=null;this.endT=0;this.coins=[];
   G.edu={w:PL.week,sl:this.sl,cl:this.cl,cr:this.cr,k:0,ex:this.ex,N:this.N};EDUX.newTask.call(this);},
 newTask(){if(this.k>=this.N||(this.k>0&&eLim()>0&&G.t>=eLim())){this.endT=1.4;this.st=null;say('Well done! Lesson finished.');return;}
   this.task=EGEN[G.mode.id].call(this);this.si=0;EDUX.startStep.call(this);},
 startStep(){const st=this.task.steps[this.si],cap=ESL[this.sl].cap;this.st=st;this.wrong=0;this.hint=false;this.lock=0;this.ht=0;this.phase='wait';this.pt=1+Math.random()*1.5;this.ft=0;
   if(st.kind==='choose'||!st.kind){st.kind='choose';
     if(st.rel){const pool=eShuf(st.opts).slice(0,Math.max(2,cap));const tg=pool.reduce((a,b)=>(st.rel==='max'?b.p>a.p:b.p<a.p)?b:a);pool.forEach(o=>o.ok=o===tg);st.opts=pool;}
     else if(st.opts.length>cap){const ok=eShuf(st.opts.filter(o=>o.ok)),no=eShuf(st.opts.filter(o=>!o.ok));let keep=[ok[0]].concat(ok.slice(1),no).slice(0,cap);
       st.opts=st.keep?st.opts.filter(o=>keep.includes(o)):eShuf(keep);}
     else if(!st.keep) st.opts=eShuf(st.opts);}
   if(st.kind==='piggy'){st.drop=[];}
   this.hl=(this.sl==='cause')?Math.max(0,EDUX.okIdx.call(this)):0;
   this.toSay=(this.si===0?this.task.mission+' ':'')+(st.kind==='info'?(st.sayI||''):(st.say||st.q||''));
   if(st.kind==='info') this.infoT=st.dur||4;},
 okIdx(){const st=this.st;if(!st||!st.opts) return 0;if(st.kind==='pay'){const rem=st.price-st.paid.reduce((a,b)=>a+b,0),vals=st.opts.map(o=>o.v);let bi=-1;st.opts.forEach((o,i)=>{if(o.v<=rem&&canMake(rem-o.v,vals)&&(bi<0||o.v>st.opts[bi].v)) bi=i;});return bi;}
   return st.opts.findIndex(o=>o.ok);},
 tally(c,ok){(this.cr[c]=this.cr[c]||[0,0])[ok?0:1]++;},
 auto(){return this.sl==='scan'||this.sl==='scan6'||(this.sl==='two'&&P.nsw<2)||(this.sl==='step'&&P.nsw<2);},
 advance(){this.fb=null;const st=this.st;if(st&&st.setTerm) this.task.term=st.setTerm;this.si++;
   if(this.si>=this.task.steps.length){this.k++;G.edu.k=this.k;if(this.ex.length<6) this.ex.push(this.task.mission+' ✓');EDUX.newTask.call(this);}else EDUX.startStep.call(this);},
 update(dt){if(this.toSay){say(this.toSay);this.toSay='';}
   if(this.fb) this.fb.t-=dt;
   if(this.endT>0){this.endT-=dt;if(this.endT<=0) endGame();return;}
   if(this.lock>0){this.lock-=dt;if(this.lock<=0) EDUX.advance.call(this);return;}
   const st=this.st;if(!st) return;this.ft+=dt;
   if(st.kind==='info'){this.infoT-=dt;if(this.infoT<=0) EDUX.advance.call(this);return;}
   if(st.kind==='piggy') return;
   if(this.sl==='timing'){this.pt-=dt;if(this.phase==='wait'&&this.pt<=0){this.phase='glow';this.pt=this.c.eduWin;sTick();}else if(this.phase==='glow'&&this.pt<=0){this.phase='wait';this.pt=1.2+Math.random()*1.5;}}
   if(EDUX.auto.call(this)&&this.sl!=='cause'&&this.sl!=='timing'){this.ht+=dt;if(this.ht>=this.c.eduScan){this.ht=0;this.hl=(this.hl+1)%st.opts.length;sTick();if(PL.sayOpts) say(optName(st.opts[this.hl]));}}},
 down(L){if(this.lock>0||this.endT>0) return;const st=this.st;if(!st||st.kind==='info') return;
   if(st.kind==='piggy'){const v=st.set[st.drop.length%st.set.length];st.drop.push({v,t:0,x:560+Math.random()*160});this.coins.push(v);say(mName(v));sCoin();good(640,240,5,fmtP(v));EDUX.tally.call(this,'M',true);
     if(st.drop.length>=st.n){const tot=st.drop.reduce((a,b)=>a+b.v,0);this.lock=1.8;setTimeout(()=>say('You saved '+mSay(tot)+'!'),700);burst(640,420,'#ffd600');}return;}
   let idx;const ok=EDUX.okIdx.call(this);
   if(this.sl==='cause') idx=ok;
   else if(this.sl==='timing'){if(this.phase!=='glow'){bad(640,250,'Wait for the glow ✨');EDUX.tally.call(this,st.crit,false);return;}idx=ok;}
   else if(this.sl==='two'&&P.nsw>=2) idx=Math.min(L,st.opts.length-1);
   else if(this.sl==='step'&&P.nsw>=2){if(L===0){this.hl=(this.hl+1)%st.opts.length;sTick();if(PL.sayOpts) say(optName(st.opts[this.hl]));return;}idx=this.hl;}
   else idx=this.hl;
   if(idx<0) idx=0;EDUX.pick.call(this,idx);},
 pick(idx){const st=this.st,o=st.opts[idx],R=this.R&&this.R[idx],cx=R?R.x+R.w/2:640,cy=R?R.y+R.h/2:400;
   if(st.kind==='pay'){const rem=st.price-st.paid.reduce((a,b)=>a+b,0),vals=st.opts.map(x=>x.v);
     if(o.v<=rem&&canMake(rem-o.v,vals)){st.paid.push(o.v);sCoin();good(cx,cy-60,5,fmtP(o.v));EDUX.tally.call(this,'M',true);this.fb={ok:true,i:idx,t:0.5};this.wrong=0;this.hint=false;
       if(o.v===rem){this.lock=2;this.fb.t=2;say('Paid! Well done.');sGood();burst(860,300,'#69f0ae');}else say(mName(o.v));}
     else{bad(cx,cy-60,o.v>rem?'Too much':'Try another coin');EDUX.tally.call(this,'M',false);this.fb={ok:false,i:idx,t:0.8};if(++this.wrong>=2) this.hint=true;}
     return;}
   if(o.ok){good(cx,cy-40,10,'✓');sGood();burst(cx,cy,'#69f0ae');EDUX.tally.call(this,st.crit,true);this.fb={ok:true,i:idx,t:1.5};this.lock=1.5;say('Yes! '+optName(o));}
   else{bad(cx,cy-40,'Try again');EDUX.tally.call(this,st.crit,false);this.fb={ok:false,i:idx,t:0.8};if(++this.wrong>=2) this.hint=true;}},
 up(){},
 labels(){return [ESL[this.sl].n];},
 hud(){return 'Task '+Math.min(this.k+1,this.N)+' of '+this.N+'  ·  '+ESL[this.sl].n+'  ·  Content level '+this.cl;},
 results(){const s=G.stats,t=s.good+s.bad,out=[['Tasks done',this.k+' of '+this.N],['Success',t?Math.round(100*s.good/t)+'%':'–'],['Switch method',ESL[this.sl].n]];
   for(const c in this.cr){const v=this.cr[c];out.push([ECRIT[c].n,Math.round(100*v[0]/Math.max(1,v[0]+v[1]))+'% ('+v[0]+' of '+(v[0]+v[1])+')']);}
   out.push(['Support given',EPROMPT[G.prompt]||'Not recorded']);return out;},
 draw(){eDraw.call(this);}};
for(const m of EDUMODES) XT[m.id]=EDUX;
// ---------- drawing ----------
function emo(e,x,y,size){ctx.font=Math.round(size)+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText(e,x,y);}
function fitT(t,x,y,maxW,size,col,align,weight){weight=weight||800;let s=size;ctx.font=weight+' '+s+'px Figtree,Segoe UI,sans-serif';while(s>12&&ctx.measureText(t).width>maxW){s-=1;ctx.font=weight+' '+s+'px Figtree,Segoe UI,sans-serif';}txt(t,x,y,s,col,align||'center',weight);}
function wrap2(t,x,y,maxW,size,col,lh,weight){ctx.font=(weight||700)+' '+size+'px Figtree,Segoe UI,sans-serif';const words=String(t).split(' ');let line='',lines=[];for(const w of words){const tt=line?line+' '+w:w;if(ctx.measureText(tt).width>maxW&&line){lines.push(line);line=w;}else line=tt;}if(line) lines.push(line);
  const y0=y-(lines.length-1)*lh/2;lines.forEach((l,i)=>txt(l,x,y0+i*lh,size,col,'center',weight||700));return lines.length;}
function eRects(st,n){const R=[],F=st.frame||'cards';
  const grid=(x,y,w,h,cols,gap,mw,mh)=>{const rows=Math.ceil(n/cols),cw=Math.min(mw||250,(w-(cols-1)*gap)/cols),ch=Math.min(mh||230,(h-(rows-1)*gap)/rows),th=rows*ch+(rows-1)*gap,y0=y+(h-th)/2;
    for(let i=0;i<n;i++){const r=Math.floor(i/cols),c=i%cols,inRow=Math.min(cols,n-r*cols),xr=x+(w-(inRow*cw+(inRow-1)*gap))/2;R.push({x:xr+c*(cw+gap),y:y0+r*(ch+gap),w:cw,h:ch});}};
  const rows=(x,y,w,h,gap,mh)=>{const rh=Math.min(mh||86,(h-(n-1)*gap)/n),th=n*rh+(n-1)*gap,y0=y+(h-th)/2;for(let i=0;i<n;i++) R.push({x,y:y0+i*(rh+gap),w,h:rh});};
  if(F==='phone') grid(470,258,340,350,n<=4?2:3,14,160,165);
  else if(F==='kiosk') grid(300,252,680,312,n<=4?n:3,18,200,220);
  else if(F==='browser'){if(st.layout==='rows') rows(250,300,780,290,12,82);else grid(250,300,780,290,n<=4?n:3,16,190,200);}
  else if(F==='board') rows(240,262,800,350,8,62);
  else if(F==='till') grid(170,476,940,150,n,14,150,150);
  else if(st.show) grid(140,452,1000,176,n<=4?n:3,24,300,176);
  else grid(140,200,1000,420,n<=4?n:3,24,250,n<=4?260:200);
  return R;}
function eOpt(o,r,sty,s){const P2=0.5+0.5*Math.sin(G.t*6);
  const base={dark:'#18225e',light:'#ffffff',kiosk:'#ffffff',result:'#ffffff',board:'#101010',app:null}[sty];
  let bg=base;if(s.ok) bg=sty==='dark'?'#1b5e3c':sty==='board'?'#0d3b1d':'#c9f5d6';if(s.bad) bg=sty==='dark'?'#5e1b1b':sty==='board'?'#3b0d0d':'#ffd4d4';
  const rad0=sty==='board'?8:18;
  if(bg){ctx.fillStyle=bg;rr(r.x,r.y,r.w,r.h,rad0);ctx.fill();}
  const dark=sty==='dark'||sty==='board',ink=dark?'#fff':'#1f2937',cx=r.x+r.w/2;
  if(sty==='board'){txt(o.sub||'',r.x+28,r.y+r.h/2,30,'#ffcc33','left',800);emo(o.ic,r.x+180,r.y+r.h/2,30);fitT(o.lab,r.x+215,r.y+r.h/2,r.w-380,30,'#ffcc33','left',800);txt('Platform '+(o.plat||1),r.x+r.w-24,r.y+r.h/2,24,'#ffe08a','right',700);}
  else if(sty==='result'){emo(o.ic,r.x+44,r.y+r.h/2,40);fitT(o.lab,r.x+84,r.y+r.h/2-10,r.w-110,27,'#1a3fb3','left',800);txt('facts-for-you  ›  '+lc(o.lab).replace(/[^a-z0-9 ]/g,'').trim().split(/\s+/).slice(0,3).join('-'),r.x+84,r.y+r.h/2+20,15,'#2e7d32','left',600);}
  else if(o.v){const big=o.v>=500,sc=Math.min(1.1,(Math.min(r.w,r.h)-(PL.words?52:24))/(big?200:130));drawMoney(o.v,cx,r.y+r.h/2-(PL.words?14:0),Math.max(0.4,sc));if(PL.words) txt(fmtP(o.v),cx,r.y+r.h-20,24,ink,'center',800);}
  else if(sty==='app'){const sz=Math.min(r.w-30,r.h-44);ctx.fillStyle=o.col||'#546e7a';rr(cx-sz/2,r.y+8,sz,sz,sz*0.24);ctx.fill();emo(o.ic,cx,r.y+8+sz/2,sz*0.56);fitT(o.lab,cx,r.y+r.h-16,r.w-8,20,'#1f2937','center',800);}
  else{const isz=Math.min(r.w*0.42,r.h*0.42);emo(o.ic,cx,r.y+r.h*0.40,isz);const lines=o.lab.length>16&&r.h>150;if(lines) wrap2(o.lab,cx,r.y+r.h-34,r.w-20,21,ink,24,800);else fitT(o.lab,cx,r.y+r.h-26,r.w-16,26,ink,'center',800);
    if(o.sub){ctx.fillStyle='#ffd600';rr(r.x+r.w-96,r.y+10,86,40,20);ctx.fill();fitT(o.sub,r.x+r.w-53,r.y+30,78,24,'#1a1a1a','center',900);}}
  if(s.glow){glow('#69f0ae',30,()=>{ctx.strokeStyle='rgba(105,240,174,'+(0.6+0.4*P2)+')';ctx.lineWidth=12;rr(r.x-4,r.y-4,r.w+8,r.h+8,rad0+4);ctx.stroke();});}
  else if(s.hl){glow('#ffd600',22,()=>{ctx.strokeStyle='#ffd600';ctx.lineWidth=9;rr(r.x-3,r.y-3,r.w+6,r.h+6,rad0+3);ctx.stroke();});}
  else if(s.ok){ctx.strokeStyle='#00c853';ctx.lineWidth=7;rr(r.x,r.y,r.w,r.h,rad0);ctx.stroke();}
  else if(s.bad){ctx.strokeStyle='#ff5252';ctx.lineWidth=7;rr(r.x,r.y,r.w,r.h,rad0);ctx.stroke();}
  else if(sty==='dark'){ctx.strokeStyle='#3b4aa8';ctx.lineWidth=3;rr(r.x,r.y,r.w,r.h,rad0);ctx.stroke();}
  else if(sty!=='app'&&sty!=='board'){ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=2;rr(r.x,r.y,r.w,r.h,rad0);ctx.stroke();}
  if(s.hint&&!s.hl&&!s.glow){ctx.save();ctx.setLineDash([14,10]);ctx.lineDashOffset=-G.t*40;ctx.strokeStyle='#00e676';ctx.lineWidth=6;rr(r.x-8,r.y-8,r.w+16,r.h+16,rad0+6);ctx.stroke();ctx.restore();}
  if(s.bar!=null){ctx.fillStyle='rgba(0,0,0,.25)';rr(r.x+12,r.y+r.h-10,r.w-24,7,4);ctx.fill();ctx.fillStyle='#ffd600';rr(r.x+12,r.y+r.h-10,(r.w-24)*s.bar,7,4);ctx.fill();}
  if(s.badge){const c=s.badge===1?'#ffd600':'#00b0ff';circ(r.x+6,r.y+6,22,c);txt(String(s.badge),r.x+6,r.y+7,24,'#111','center',900);}
  if(s.press){glow('#ffd600',16,()=>txt('👆 press',cx,r.y-18,24,'#ffd600','center',900));}}
function eFrame(st,task){const F=st.frame||'cards';
  if(F==='phone'){ctx.fillStyle='rgba(0,0,0,.35)';rr(448,175,400,470,48);ctx.fill();ctx.fillStyle='#111827';rr(440,165,400,470,48);ctx.fill();ctx.strokeStyle='#6b7280';ctx.lineWidth=3;rr(440,165,400,470,48);ctx.stroke();
    ctx.fillStyle=lin(0,181,0,619,[[0,'#e8f1ff'],[1,'#fdeef6']]);rr(456,181,368,438,34);ctx.fill();ctx.fillStyle='#111827';rr(590,187,100,18,9);ctx.fill();
    txt('9:41',482,197,15,'#374151','left',800);txt('▮▮▮ 🔋',800,197,13,'#374151','right',700);ctx.fillStyle='rgba(30,64,175,.08)';ctx.fillRect(456,214,368,40);fitT(st.head||'Home',640,234,320,24,'#1f2937','center',800);return 'light';}
  if(F==='kiosk'){ctx.fillStyle='#37474f';ctx.fillRect(600,600,80,40);ctx.fillStyle='#263238';rr(520,628,240,16,8);ctx.fill();
    ctx.fillStyle='#1c262b';rr(270,165,740,445,26);ctx.fill();ctx.fillStyle=lin(0,185,0,590,[[0,'#fffdf5'],[1,'#f3f6ff']]);rr(288,183,704,409,14);ctx.fill();
    ctx.fillStyle='#e53935';rr(288,183,704,52,14);ctx.fill();ctx.fillRect(288,215,704,20);fitT('🛍️ '+(st.head||'Shop screen')+'   ·   touch to choose',640,209,660,24,'#fff','center',800);return 'kiosk';}
  if(F==='browser'){ctx.fillStyle='rgba(0,0,0,.3)';rr(208,174,880,456,18);ctx.fill();ctx.fillStyle='#f1f3f4';rr(200,166,880,456,18);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(200,214,880,408);
    circ(226,190,7,'#ff5f57');circ(248,190,7,'#febc2e');circ(270,190,7,'#28c840');ctx.fillStyle='#fff';rr(300,178,300,26,13);ctx.fill();txt('🔎 Picture Search',314,191,15,'#3c4043','left',700);
    txt('Picture Search',640,244,30,'#1a73e8','center',900);
    const term=task.term||'';ctx.fillStyle='#fff';rr(330,264,620,44,22);ctx.fill();ctx.strokeStyle=term?'#1a73e8':'#dadce0';ctx.lineWidth=2;rr(330,264,620,44,22);ctx.stroke();
    emo('🔍',356,286,20);txt(term||'Search…',380,286,22,term?'#202124':'#9aa0a6','left',term?800:500);if(term&&Math.floor(G.t*2)%2===0&&!st.results) ctx.fillRect(386+ctx.measureText(term).width,274,2,24);return st.layout==='rows'?'result':'light';}
  if(F==='board'){ctx.fillStyle='#0b0b0b';rr(220,165,840,460,16);ctx.fill();ctx.strokeStyle='#424242';ctx.lineWidth=6;rr(220,165,840,460,16);ctx.stroke();
    txt('🚆  DEPARTURES',250,200,30,'#ffcc33','left',900);txt('Time',268,240,18,'#bfa04a','left',700);txt('To',455,240,18,'#bfa04a','left',700);txt('Platform',1036,240,18,'#bfa04a','right',700);return 'board';}
  if(F==='till'){const it=st.it||['🛒','Item'];ctx.fillStyle='rgba(255,255,255,.08)';rr(150,165,380,290,24);ctx.fill();emo(it[0],340,265,120);fitT(it[1],340,365,340,32,'#fff','center',800);
    ctx.fillStyle='#ffd600';rr(255,392,170,50,25);ctx.fill();txt(fmtP(st.price),340,418,32,'#111','center',900);
    const paid=st.paid.reduce((a,b)=>a+b,0);ctx.fillStyle='#0d143f';rr(560,165,570,290,24);ctx.fill();ctx.strokeStyle='#3b4aa8';ctx.lineWidth=3;rr(560,165,570,290,24);ctx.stroke();
    txt('Paid so far',600,200,22,'#aab4ff','left',700);txt(fmtP(paid)+' of '+fmtP(st.price),1100,200,28,paid>=st.price?'#69f0ae':'#ffd600','right',900);
    ctx.fillStyle='#10154a';rr(600,226,490,18,9);ctx.fill();ctx.fillStyle=paid>=st.price?'#69f0ae':'#ffd600';rr(600,226,490*Math.min(1,paid/st.price),18,9);ctx.fill();
    st.paid.forEach((v,i)=>{const big=v>=500;drawMoney(v,640+(i%6)*82,310+Math.floor(i/6)*90,big?0.36:0.55);});
    if(!st.paid.length) txt('Choose a coin below',845,330,24,'#6f78b8','center',700);return 'dark';}
  if(st.show&&st.show.t==='wallet'){const w=st.show;ctx.fillStyle='rgba(255,255,255,.08)';rr(150,170,560,260,24);ctx.fill();txt('👛  Your money',180,200,24,'#aab4ff','left',800);
    w.coins.forEach((v,i)=>drawMoney(v,240+i*165,320,v>=500?0.62:0.95));if(this&&this.cl<=1) txt('= '+fmtP(w.coins.reduce((a,b)=>a+b,0)),690,410,26,'#fff','right',900);
    ctx.fillStyle='rgba(255,255,255,.08)';rr(740,170,390,260,24);ctx.fill();emo(w.it[0],935,270,100);fitT(w.it[1],935,355,330,28,'#fff','center',800);ctx.fillStyle='#ffd600';rr(855,382,160,40,20);ctx.fill();txt(fmtP(w.price),935,402,26,'#111','center',900);}
  return 'dark';}
function eDraw(){const st=this.st,task=this.task;
  ctx.fillStyle=lin(0,60,0,720,[[0,'#102060'],[1,'#2a1a5c']]);ctx.fillRect(0,60,VW,660);
  for(let i=0;i<26;i++){const x=(i*211)%1280,y=70+(i*131)%560;circ(x,y,1.4,'rgba(255,255,255,0.18)');}
  if(!task||!st){if(this.endT>0){glow('#ffd600',30,()=>txt('🎉 Lesson finished!',640,360,64,'#ffd600','center',900));}return;}
  ctx.fillStyle='rgba(255,255,255,0.09)';rr(150,70,980,84,22);ctx.fill();ctx.strokeStyle='rgba(255,214,0,.5)';ctx.lineWidth=2;rr(150,70,980,84,22);ctx.stroke();
  emo(task.ic,196,112,46);fitT(task.mission,230,96,880,30,'#fff','left',900);
  if(st.kind!=='info') fitT(st.q||'',230,134,880,21,'#ffd600','left',700);
  // progress dots
  for(let i=0;i<this.N;i++){const x=640+(i-(this.N-1)/2)*30;circ(x,662,i<this.k?9:7,i<this.k?'#69f0ae':i===this.k?'#ffd600':'#3b4aa8');}
  if(st.kind==='piggy'){ePiggy.call(this,st);return;}
  const sty=eFrame.call(this,st,task);
  if(st.kind==='info'){eInfo(st);return;}
  const R=eRects(st,st.opts.length);this.R=R;const ok=EDUX.okIdx.call(this),auto=EDUX.auto.call(this);
  const optSty=st.frame==='phone'&&st.app?'app':sty;
  st.opts.forEach((o,i)=>{const fb=this.fb&&this.fb.t>0&&this.fb.i===i?this.fb:null,s={};
    if(fb){if(fb.ok) s.ok=1;else s.bad=1;}
    else if(this.lock<=0){
      if(this.sl==='cause'){if(i===ok){s.hl=1;s.press=1;}}
      else if(this.sl==='timing'){if(i===ok&&this.phase==='glow') s.glow=1;}
      else if(this.sl==='two'&&P.nsw>=2) s.badge=i+1;
      else if(i===this.hl){s.hl=1;if(auto) s.bar=this.ht/this.c.eduScan;}
      if(this.hint&&i===ok) s.hint=1;}
    let r=R[i];if(fb&&!fb.ok){const sh=Math.sin(fb.t*40)*8*fb.t;r={x:r.x+sh,y:r.y,w:r.w,h:r.h};}
    eOpt(o,r,optSty,s);});
  if(this.sl==='step'&&P.nsw>=2) txt('Switch 1 = next   ·   Switch 2 = choose',640,700,18,'#aab4ff','center',700);
  if(this.sl==='timing'&&this.phase!=='glow'&&this.lock<=0) txt('Wait for the glow…',640,700,20,'#aab4ff','center',700);
  if(this.sl==='cause'&&this.lock<=0) txt('Cause & effect: any press chooses the answer',640,700,18,'#aab4ff','center',700);}
function eInfo(st){const F=st.frame,k=Math.max(0,this&&this.infoT);
  let cx=640,cy=420,w=600;if(F==='phone'){cy=420;w=330;}else if(F==='kiosk'){cy=410;w=640;}else if(F==='browser'){cy=455;w=760;}
  if(st.fact){ctx.fillStyle='#e8f0fe';rr(cx-w/2,330,w,250,20);ctx.fill();emo(st.bic,cx-w/2+80,455,90);wrap2(st.big,cx+60,455,w-200,32,'#1f2937',42,800);return;}
  const dark=F==='cards'||!F,col=dark?'#fff':'#1f2937';
  emo(st.bic||'ℹ️',cx,cy-90,90);if(st.sub) fitT(st.sub,cx,cy+5,w-20,26,dark?'#aab4ff':'#4b5563','center',700);
  glow(dark?'#ffd600':'rgba(0,0,0,0)',dark?20:0,()=>fitT(st.big,cx,cy+68,w-20,72,dark?'#ffd600':'#e53935','center',900));}
function ePiggy(st){const tot=st.drop.reduce((a,b)=>a+b.v,0),cx=640,cy=430;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(cx,cy+150,200,24,0,0,7);ctx.fill();
  ctx.fillStyle='#f48fb1';[[-110,120],[-40,130],[60,130],[130,120]].forEach(([x,y])=>{rr(cx+x-22,cy+y-40,44,64,14);ctx.fill();});
  ctx.fillStyle=rad(cx-60,cy-60,20,260,[[0,'#ffd1e3'],[0.6,'#f48fb1'],[1,'#d81b60']]);ctx.beginPath();ctx.ellipse(cx,cy,220,150,0,0,7);ctx.fill();
  ctx.fillStyle='#f06292';ctx.beginPath();ctx.moveTo(cx+100,cy-110);ctx.lineTo(cx+160,cy-170);ctx.lineTo(cx+170,cy-90);ctx.fill();
  ctx.fillStyle='#f8bbd0';ctx.beginPath();ctx.ellipse(cx+215,cy+10,40,50,0,0,7);ctx.fill();circ(cx+205,cy,8,'#ad1457');circ(cx+228,cy+20,8,'#ad1457');circ(cx+140,cy-50,11,'#1a1a1a');
  ctx.fillStyle='#880e4f';rr(cx-70,cy-148,140,16,8);ctx.fill();
  st.drop.forEach(d=>{d.t+=1/60;if(d.t<0.6){const y=200+d.t/0.6*(cy-150-200);drawMoney(d.v,d.x+(cx-d.x)*d.t/0.6,y,0.7);}});
  txt('Saved '+fmtP(tot)+'   ·   coin '+st.drop.length+' of '+st.n,640,616,32,'#ffd600','center',900);
  if(st.drop.length<st.n&&this.lock<=0){const p=1+Math.sin(G.t*6)*0.08;ctx.save();ctx.translate(640,186);ctx.scale(p,p);txt('👆 Press to drop a coin',0,0,28,'#ffd600','center',900);ctx.restore();}}
function eduHow(m){const s=eSL(),A={cause:['👆','Press your switch – every press works'],timing:['✨','Press when the right answer glows'],two:P.nsw>=2?['✌️','Switch 1 = left · Switch 2 = right']:['💡','The two choices light up in turn – press on the right one'],
  scan:['💡','The choices light up one by one – press on the right one'],scan6:['💡','The choices light up one by one – press on the right one'],step:P.nsw>=2?['⏭️','Switch 1 = next · Switch 2 = choose']:['💡','The choices light up one by one – press on the right one']}[s];
  if(m.id==='e_piggy') return [['🐷',m.short],['👆','Every press drops a coin']];
  return [[m.emo,m.short],A,['🔊','Listen to the question first']];}
// ---------- plan tab ----------
const eSel=(id,opts,val)=>'<select data-pl="'+id+'">'+opts.map(o=>'<option value="'+o[0]+'"'+(String(o[0])===String(val)?' selected':'')+'>'+esc(o[1])+'</option>').join('')+'</select>';
function renderPlan(){const box=$('planBox');if(!box) return;const w=eWeek(),acts=eActs(),rd=eReady(PL.week),t=eToday(),E=SET.edu;
  const actsH=acts.map((m,i)=>'<div class="plact'+(i<t.i?' d':i===t.i?' c':'')+'"><span class="plemo">'+(m.emo||'🎮')+'</span><div><b>'+(i+1)+'. '+esc(m.name)+'</b><div class="note">'+(i===0&&m.game!=='edu'?'Switch warm-up':esc(m.game==='edu'?(m.crit==='M'?'Money':m.crit.split(' ').map(c=>ECRIT[c]?ECRIT[c].n:c).join(' · ')):GAMENAMES[m.game]))+(i<t.i?' · done today ✓':'')+'</div></div><button class="btn sm" data-pltry="'+m.id+'">▶ Try</button></div>').join('');
  box.innerHTML=asmHtml()+repHtml()+'<h2>📅 12-week learning plan</h2><p class="note">Switch skills follow the stages of the Switch Progression Road Map (cause and effect → timing → choosing → scanning → step scanning). Every week also works on the F7 ICT targets (1.1, 1.2, 2.1) and money. In player mode, <b>Today’s lesson</b> runs the activities below in order.</p>'+
  '<div class="plwk"><div class="plhead"><button class="btn" data-pl="prev">◀</button><div><div class="plw">Week '+w.w+' of 12</div><div class="note">'+esc(ESL[w.sl].ic+' '+ESL[w.sl].n)+' · content level '+w.cl+'</div></div><button class="btn" data-pl="next">▶</button></div>'+
  '<div class="plgrid"><div><div class="secT2">F7 FOCUS</div>'+esc(w.f)+'</div><div><div class="secT2">MONEY</div>'+esc(w.m)+'</div><div><div class="secT2">READY TO MOVE ON?</div>'+(rd.ready?'<b style="color:#69f0ae">✓ Yes</b> – '+rd.good+' lessons at 80% or more':rd.good+' of 3 lessons at 80% or more ('+rd.n+' this week)')+'</div></div>'+
  '<div class="secT2" style="margin-top:12px">TODAY’S LESSON</div>'+actsH+'<button class="btn" data-pl="restart">↺ Start today’s lesson again</button></div>'+
  '<h2>Settings for the plan</h2><div class="row plset">'+
  '<label class="gf"><span>Learner name</span><input data-pl="name" value="'+esc(REP.name||'')+'" placeholder="name"></label>'+
  '<label class="gf"><span>Switch level</span>'+eSel('sl',[['plan','Follow the plan ('+ESL[w.sl].n+')']].concat(ESLK.map(k=>[k,ESL[k].n])),PL.sl)+'</label>'+
  '<label class="gf"><span>Content level</span>'+eSel('cl',[['plan','Follow the plan (level '+w.cl+')'],[1,'1 – simple'],[2,'2 – more choices'],[3,'3 – harder, more steps']],PL.cl)+'</label>'+
  '<label class="gf"><span>Money</span>'+eSel('money',[['coins','Coins (1p to £2)'],['notes','Coins and notes (to £20)']],PL.money)+'</label>'+
  '<label class="gf"><span>Longest time for each activity</span>'+eSel('maxSec',[[60,'1 minute'],[90,'1½ minutes'],[120,'2 minutes'],[180,'3 minutes'],[0,'No limit']],PL.maxSec)+'</label>'+
  '<label class="gf"><span>Tasks in each lesson</span>'+eSel('eduN',[[3,'3'],[4,'4'],[5,'5'],[6,'6'],[8,'8'],[10,'10']],E.eduN)+'</label>'+
  '<label class="gf"><span>Scanning: time on each choice</span>'+eSel('eduScan',[[1,'1 s'],[1.5,'1.5 s'],[2,'2 s'],[2.5,'2.5 s'],[3,'3 s'],[4,'4 s'],[5,'5 s']],E.eduScan)+'</label>'+
  '<label class="gf"><span>Timing: how long the answer glows</span>'+eSel('eduWin',[[1.5,'1.5 s'],[2,'2 s'],[2.5,'2.5 s'],[3,'3 s'],[4,'4 s'],[5,'5 s'],[6,'6 s']],E.eduWin)+'</label>'+
  '<label class="gf"><span>Usual support level (for the report)</span>'+eSel('prompt',[['','Not recorded']].concat(Object.entries(EPROMPT)),PL.prompt)+'</label>'+
  '</div><div class="row" style="gap:18px;margin-top:10px"><label class="chk"><input type="checkbox" data-pl="auto"'+(PL.auto?' checked':'')+'> Move to the next week automatically (3 lessons at 80% or more)</label>'+
  '<label class="chk"><input type="checkbox" data-pl="sayOpts"'+(PL.sayOpts?' checked':'')+'> Say each choice while scanning</label><label class="chk"><input type="checkbox" data-pl="words"'+(PL.words?' checked':'')+'> Show the value under coins</label></div>'+
  '<p class="note">The supporter can also record the support given during any lesson in the ⚙ Menu.</p>'+
  '<h2>📄 Evidence</h2><button class="btn" data-pl="report">📄 F7 and money evidence report (print or save as PDF)</button>'+
  '<h2>The 12 weeks</h2><div class="scroll"><table class="pltab"><thead><tr><th>Week</th><th>Switch focus</th><th>F7 focus</th><th>Money</th><th>Activities</th><th></th></tr></thead><tbody>'+
  EPLAN.map(x=>{const r=eReady(x.w);return '<tr class="'+(x.w===PL.week?'cur':'')+'"><td><b>'+x.w+'</b></td><td>'+esc(ESL[x.sl].ic+' '+ESL[x.sl].n)+'</td><td>'+esc(x.f)+'</td><td>'+esc(x.m)+'</td><td>'+x.acts.map(id=>{const m=MODES.find(y=>y.id===id);return m?esc(m.name):'';}).join(' · ')+'</td><td>'+(x.w===PL.week?'▶ now':r.ready?'✓':x.w<PL.week?'done':'<button class="btn sm" data-plgo="'+x.w+'">Go</button>')+'</td></tr>';}).join('')+
  '</tbody></table></div><button class="btn" data-pl="reset">Reset the plan to week 1</button>';}
function planEv(e){const el=e.target,a=el.dataset&&el.dataset.pl,box=$('planBox');
  if(e.type==='click'){if(el.dataset.pltry){ensureAudio();startMode(MODES.find(m=>m.id===el.dataset.pltry),{from:'setup'});return;}
    if(el.dataset.plgo){PL.week=+el.dataset.plgo;PL.today=null;savePL();renderPlan();return;}
    if(a==='prev'||a==='next'){PL.week=Math.max(1,Math.min(12,PL.week+(a==='next'?1:-1)));PL.today=null;savePL();renderPlan();return;}
    if(a==='restart'){PL.today=null;savePL();renderPlan();return;}
    if(a==='report'){showEduReport();return;}
    if(a==='asmstart'){PL.asm={on:true,res:[]};savePL();ensureAudio();showPlayer('home');return;}
    if(a==='asmstop'){PL.asm=null;savePL();renderPlan();return;}
    if(a==='asmapply'&&PL.asmRes){PL.week=PL.asmRes.week;PL.today=null;PL.sl='plan';PL.cl='plan';savePL();renderPlan();return;}
    if(a==='repdir'){rsPick();return;}
    if(el.dataset.repnew){eAutoRep(el.dataset.repnew,true);return;}
    if(el.dataset.repopen){const r=PL.reps[+el.dataset.repopen];if(r) window.open(URL.createObjectURL(new Blob([r.html],{type:'text/html'})));return;}
    if(el.dataset.repsave){const r=PL.reps[+el.dataset.repsave];if(r) rsWrite(r.n,r.html).then(w=>eToast('📄 '+r.n+(w==='folder'?' saved to your reports folder':' downloaded')));return;}
    if(a==='asmclear'){PL.asmRes=null;PL.asm=null;savePL();renderPlan();return;}
    if(a==='reset'){if(confirm('Go back to week 1? The evidence log is kept.')){PL.week=1;PL.today=null;savePL();renderPlan();}return;}
    return;}
  if(!a) return;
  if(a==='name'){REP.name=el.value;saveRep();return;}
  if(a==='auto'||a==='sayOpts'||a==='words'||a==='asmHead'||a==='asmApply'){PL[a]=el.checked;savePL();return;}
  if(a==='eduN'||a==='eduScan'||a==='eduWin'){SET.edu[a]=+el.value;SET.edu.preset='custom';saveGame();syncSet('edu');return;}
  PL[a]=(a==='maxSec')?+el.value:el.value;savePL();if(e.type==='change') renderPlan();}
// ---------- evidence report ----------
function eduRepData(){const L=LOG.filter(r=>r.edu&&!r.edu.asm);const by={};for(const c in ECRIT) by[c]={s:[],ach:0};
  for(const r of L){for(const c in (r.edu.cr||{})){const v=r.edu.cr[c],n=v[0]+v[1];if(!by[c]||!n) continue;const acc=Math.round(100*v[0]/n);by[c].s.push({r,acc,n});if(acc>=80&&n>=3&&(r.edu.prompt==='ind'||r.edu.prompt==='verbal')) by[c].ach++;}}
  return {L,by};}
function eduRepHtml(){const d=eduRepData(),today=new Date().toLocaleDateString('en-GB');
  const st=c=>{const b=d.by[c];if(b.ach>=3) return ['Achieved','#1b8a4b'];if(b.s.length) return ['Working towards','#b7791f'];return ['Not started','#777'];};
  const rows=Object.keys(ECRIT).map(c=>{const b=d.by[c],s=st(c),rec=b.s.slice(-3),avg2=rec.length?Math.round(rec.reduce((a,x)=>a+x.acc,0)/rec.length):null,last=b.s.length?b.s[b.s.length-1].r:null;
    const sls=[...new Set(b.s.map(x=>ESL[x.r.edu.sl]?ESL[x.r.edu.sl].n:''))].filter(Boolean);
    return '<tr><td><b>'+esc(ECRIT[c].n)+'</b> '+esc(ECRIT[c].t)+'<br><small>'+esc(ECRIT[c].d)+'</small></td><td style="color:'+s[1]+';font-weight:800">'+s[0]+'</td><td>'+b.s.length+'</td><td>'+(avg2!=null?avg2+'%':'–')+'</td><td>'+b.ach+' of 3</td><td>'+esc(sls.join(', ')||'–')+'</td><td>'+(last?esc(last.when):'–')+'</td></tr>';}).join('');
  const ev=d.L.slice(-25).reverse().map(r=>'<tr><td>'+esc(r.when)+'</td><td>'+esc(r.mode.replace(/ \(1sw\)$/,''))+'<br><small>Week '+(r.edu.w||'–')+'</small></td><td>'+esc(ESL[r.edu.sl]?ESL[r.edu.sl].n:'')+'</td><td>'+esc(EPROMPT[r.edu.prompt]||'Not recorded')+'</td><td>'+Object.entries(r.edu.cr||{}).map(([c,v])=>esc(ECRIT[c].n)+': '+Math.round(100*v[0]/Math.max(1,v[0]+v[1]))+'%').join('<br>')+'</td><td><small>'+esc((r.edu.ex||[]).slice(0,3).join(' · '))+'</small></td></tr>').join('');
  return '<div class="noprint rbar"><button id="repPrint">🖨 Print / save as PDF</button><button id="repClose">✕ Close</button></div>'+
  '<div class="rp"><div style="margin-bottom:6px">'+logoSVG(46,{light:1})+'</div><h1>F7 ICT and money – evidence report</h1><table class="rmeta"><tr><td>Learner</td><td>'+esc(REP.name||'–')+'</td><td>Date</td><td>'+today+'</td></tr><tr><td>Plan</td><td>Week '+PL.week+' of 12 · '+esc(ESL[eWeek().sl].n)+'</td><td>Made with</td><td>FaceXPresser EDU Lab</td></tr></table>'+
  asmRep()+'<h2>Targets</h2><table class="rt"><tr><th>Target</th><th>Status</th><th>Lessons</th><th>Recent success</th><th>Strong lessons</th><th>Switch methods used</th><th>Last</th></tr>'+rows+'</table>'+
  '<p class="rfoot">A strong lesson has at least 3 tasks for the target, 80% or more success and support recorded as Independent or Verbal prompt. A target is shown as Achieved after 3 strong lessons.</p>'+
  '<h2>Evidence log</h2>'+(ev?'<table class="rt small"><tr><th>Date</th><th>Activity</th><th>Switch method</th><th>Support</th><th>Success</th><th>Examples</th></tr>'+ev+'</table>':'<p>No lessons recorded yet.</p>')+
  '<h2>Notes</h2><div class="pnotes" style="display:block;min-height:80px;border:1px solid #ccc;border-radius:8px;padding:8px"></div></div>';}
function showEduReport(){const el=$('rep');el.innerHTML=eduRepHtml();el.style.display='block';$('repClose').onclick=()=>{el.style.display='none';};$('repPrint').onclick=()=>window.print();}

// ---------- starting point assessment ----------
const ASMSW={cause:{k:'cause',id:'t_fire',nm:'Cause & effect',ic:'🎆',cap:30},timing:{k:'timing',id:'t_light',nm:'Timing',ic:'🚦',cap:40},two:{k:'two',id:'t_two',nm:'Two switches',ic:'✌️',cap:40},scan:{k:'scan',id:'t_scan',nm:'Scanning',ic:'🔍',cap:45},head:{k:'head',id:'t_head',nm:'Head movement',ic:'🙂',cap:45}};
function asmSw(){const r=PL.asm?PL.asm.res:(PL.asmRes?PL.asmRes.rows:[]),ok=k=>r.some(x=>x.k===k&&x.ok);let sl='cause';if(ok('timing')) sl='timing';if(ok('two')) sl='two';if(ok('scan')) sl='scan';return sl;}
function asmProbe(id,cl,sl){const m=MODES.find(x=>x.id===id);return {k:cl+'_'+id,id,nm:m.name,ic:m.emo||'🎮',sl,cl,n:3,cap:50,pr:1};}
function asmNext(){const a=PL.asm;if(!a) return null;const r=a.res,has=k=>r.some(x=>x.k===k),ok=k=>r.some(x=>x.k===k&&x.ok);
  if(!has('cause')) return ASMSW.cause;
  if(ok('cause')){
    if(!has('timing')) return ASMSW.timing;
    if(P.nsw>=2&&!has('two')) return ASMSW.two;
    if(ok('timing')&&!has('scan')) return ASMSW.scan;
    const sl=asmSw();
    if(sl==='two'||sl==='scan'){
      for(const id of ['e_coin','e_need','e_phone']) if(!has('1_'+id)) return asmProbe(id,1,sl);
      const l1=r.filter(x=>x.pr&&x.cl===1);if(l1.reduce((s,x)=>s+(x.acc||0),0)/Math.max(1,l1.length)>=75) for(const id of ['e_enough','e_where']) if(!has('2_'+id)) return asmProbe(id,2,sl);}}
  if(PL.asmHead&&!has('head')) return ASMSW.head;
  return null;}
function asmActive(){if(!PL.asm||!PL.asm.on) return false;if(asmNext()) return true;asmFinish();return false;}
function asmStart(n){startMode(MODES.find(m=>m.id===n.id),{from:'player',asm:n});}
function eAsmRec(){if(!G||!G.asm||!PL.asm||!PL.asm.on) return;const n=G.asm,st=G.stats,tot=st.good+st.bad,mx=G.skMx||{},acc=tot?Math.round(100*st.good/tot):null;let ok=false,info='',hd=null;
  if(n.k==='cause'){ok=st.presses>=4;info=st.presses+' presses';}
  else if(n.k==='head'){const hL=mx.hL||0,hR=mx.hR||0;ok=Math.min(hL,hR)>=25&&Math.max(hL,hR)>=40;hd={hL,hR};info='Head range left '+hL+'% · right '+hR+'%';}
  else if(n.pr){const k=G.edu?G.edu.k:0;ok=k>=2&&acc!=null&&acc>=75;info=k+' tasks done · '+(acc==null?'–':acc+'%');}
  else{ok=st.good>=3&&acc!=null&&acc>=60;info=st.good+' of '+tot+' right · '+(acc==null?'–':acc+'%');}
  PL.asm.res.push({k:n.k,id:n.id,nm:n.nm,ic:n.ic,sl:n.sl||'',cl:n.cl||0,ok,acc,info,pr:!!n.pr,hd});savePL();}
function asmFinish(){const a=PL.asm;if(!a) return;const r=a.res,sl=asmSw(),av=l=>l.length?l.reduce((s,x)=>s+(x.acc||0),0)/l.length:0,l1=r.filter(x=>x.pr&&x.cl===1),l2=r.filter(x=>x.pr&&x.cl===2);
  let cl=1;if((sl==='two'||sl==='scan')&&l1.length&&av(l1)>=75){cl=2;if(l2.length&&av(l2)>=75) cl=3;}
  let wk={cause:1,timing:3,two:5,scan:7}[sl];if((sl==='two'||sl==='scan')&&cl>=2) wk++;if(sl==='scan'&&cl>=3) wk=9;
  const hd=r.find(x=>x.k==='head');
  PL.asmRes={d:new Date().toLocaleDateString('en-GB'),sl,cl,week:wk,rows:r,causeOk:r.some(x=>x.k==='cause'&&x.ok),probed:l1.length>0,head:hd?{ok:hd.ok,info:hd.info}:null,nsw:P.nsw,name:REP.name||''};
  PL.asm=null;if(PL.asmApply){PL.week=wk;PL.today=null;PL.sl='plan';PL.cl='plan';}
  eAutoRep('base');PL.msg='📋 Assessment done – '+(PL.asmApply?'the plan starts at week '+wk:'see the Plan tab');savePL();}
function asmRows(R){return R.rows.map(x=>'<tr><td>'+esc(x.ic+' '+x.nm)+(x.pr?'<br><small>content level '+x.cl+' · '+esc((ESL[x.sl]||{}).n||'')+'</small>':'')+'</td><td style="font-weight:800;color:'+(x.ok?'#1b8a4b':'#b7791f')+'">'+(x.ok?'✓ Secure':'Not yet')+'</td><td>'+esc(x.info)+'</td></tr>').join('');}
function asmSummary(R){return '<b>Switch level: '+esc(ESL[R.sl].ic+' '+ESL[R.sl].n)+'</b> · <b>Content level: '+R.cl+'</b> · <b>Start the plan at week '+R.week+'</b>'+(R.causeOk?'':'<br><small>The cause-and-effect activity was not completed securely – check the switch position and try again.</small>')+((R.sl==='cause'||R.sl==='timing')?'<br><small>At this switch level the answer is shown or lit, so content knowledge is not tested separately.</small>':'')+(R.head?'<br><small>Head movement: '+(R.head.ok?'good range both ways – head games are an option.':'limited range so far.')+' '+esc(R.head.info)+'</small>':'');}
function asmHtml(){const R=PL.asmRes,A=PL.asm;
  let h='<h2>📋 Starting point assessment</h2><p class="note">Do this before the plan. A few short activities (about 3–8 minutes) check cause and effect, timing, choosing and scanning, then a little money and ICT. It stops going up as soon as something is too hard, and sets the switch level, content level and week to start from. The learner does it in player mode, like a lesson.</p>';
  if(A&&A.on) return h+'<div class="plwk"><b>Assessment in progress</b> – '+A.res.length+' steps done. Player mode now shows the next step. <button class="btn" data-pl="asmstop">Stop the assessment</button></div>';
  h+='<div class="row" style="gap:18px;margin:6px 0"><label class="chk"><input type="checkbox" data-pl="asmHead"'+(PL.asmHead?' checked':'')+'> Include a head-movement check (needs the camera)</label><label class="chk"><input type="checkbox" data-pl="asmApply"'+(PL.asmApply?' checked':'')+'> Set the plan automatically from the result</label></div><button class="btn y" data-pl="asmstart">▶ '+(R?'Run the assessment again':'Start the assessment')+'</button>';
  if(R) h+='<div class="plwk"><div class="secT2">RESULT · '+esc(R.d)+'</div><div style="font-size:17px;margin:6px 0">'+asmSummary(R)+'</div><table class="pltab"><thead><tr><th>Activity</th><th>Result</th><th>Details</th></tr></thead><tbody>'+asmRows(R)+'</tbody></table><div class="row" style="gap:10px;margin-top:8px"><button class="btn" data-pl="asmapply">Use this: start the plan at week '+R.week+'</button><button class="btn" data-pl="asmclear">Clear the result</button></div></div>';
  return h;}
function asmRep(){const R=PL.asmRes;if(!R) return '';return '<h2>Starting point assessment ('+esc(R.d)+')</h2><p>'+asmSummary(R)+'</p><table class="rt"><tr><th>Activity</th><th>Result</th><th>Details</th></tr>'+asmRows(R)+'</table>';}
// ---------- reports: baseline, day, progress (saved to a folder you choose, or downloaded) ----------
const RS={dir:null};
function rsDb(){return new Promise((res,rej)=>{const q=indexedDB.open('sgle_rep',1);q.onupgradeneeded=()=>q.result.createObjectStore('h');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error);});}
async function rsLoad(){try{const db=await rsDb();return await new Promise(r=>{const g=db.transaction('h').objectStore('h').get('dir');g.onsuccess=()=>r(g.result||null);g.onerror=()=>r(null);});}catch(e){return null;}}
async function rsPick(){if(!window.showDirectoryPicker){alert('This browser cannot save into a folder. Use Chrome or Edge. Reports will be downloaded instead.');return;}
  try{const h=await showDirectoryPicker({mode:'readwrite',startIn:'documents',id:'fxrep'});const db=await rsDb();db.transaction('h','readwrite').objectStore('h').put(h,'dir');RS.dir=h;PL.repDir=h.name;savePL();renderPlan();}catch(e){}}
async function rsWrite(name,html){
  try{const h=RS.dir||await rsLoad();if(h){let p=await h.queryPermission({mode:'readwrite'});if(p!=='granted'){try{p=await h.requestPermission({mode:'readwrite'});}catch(e){}}
    if(p==='granted'){RS.dir=h;const f=await h.getFileHandle(name,{create:true}),w=await f.createWritable();await w.write(html);await w.close();return 'folder';}}}catch(e){}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},3000);}catch(e){}
  return 'download';}
function eToast(msg){let n=$('rtoast');if(!n){n=document.createElement('div');n.id='rtoast';n.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:90px;z-index:99;background:#12183f;border:2px solid #ffd600;border-radius:14px;padding:12px 20px;font:700 18px Figtree,sans-serif;color:#fff;max-width:80vw';document.body.appendChild(n);}n.textContent=msg;n.style.display='block';clearTimeout(n._t);n._t=setTimeout(()=>{n.style.display='none';},9000);}
const eSan=s=>((s||'Learner').replace(/[^A-Za-z0-9 _-]/g,'').trim())||'Learner';
const eIso=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const fmtT=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const rAvg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):null;
const mlab=r=>r.mode.replace(/\s\((head|\dsw)\)$/,'');
function repDoc(title,body){return '<!doctype html><html><head><meta charset="utf-8"><title>'+esc(title)+'</title><style>body{font:15px/1.45 Arial,sans-serif;color:#111;max-width:860px;margin:24px auto;padding:0 16px}h1{font-size:25px;margin:8px 0}h2{font-size:17px;border-bottom:2px solid #ffd600;padding-bottom:3px;margin-top:24px}table{border-collapse:collapse;width:100%;margin:8px 0}td,th{border:1px solid #ccc;padding:5px 8px;text-align:left;vertical-align:top;font-size:13.5px}th{background:#f1f1f6}.meta td{border:0;padding:2px 14px 2px 0}.ok{color:#1b8a4b;font-weight:700}.wip{color:#b7791f;font-weight:700}.no{color:#777}.big{font-size:16px;background:#fff8d6;border:1px solid #e6c200;border-radius:8px;padding:10px 14px;margin:10px 0}.notes{min-height:80px;border:1px solid #ccc;border-radius:8px;padding:8px}.bar{height:10px;background:#e4e4ee;border-radius:5px;overflow:hidden;min-width:80px}.bar i{display:block;height:100%;background:#2e9e5b}@media print{.np{display:none}}</'+'style></head><body><div class="np" style="text-align:right"><button onclick="print()" style="font-size:15px;padding:6px 14px">🖨 Print / save as PDF</button></div>'+logoSVG(44,{light:1})+'<h1>'+esc(title)+'</h1>'+repMeta()+body+'<h2>Notes</h2><div class="notes"></div><p style="color:#777;font-size:12px;margin-top:20px">Made with FaceXPresser EDU Lab · '+new Date().toLocaleString('en-GB')+'</p></body></html>';}
function repMeta(){return '<table class="meta"><tr><td><b>Learner</b></td><td>'+esc(REP.name||'–')+'</td><td><b>Date</b></td><td>'+new Date().toLocaleDateString('en-GB')+'</td></tr><tr><td><b>Plan</b></td><td>Week '+PL.week+' of 12 · '+esc(ESL[eWeek().sl].n)+'</td><td><b>Switches</b></td><td>'+P.nsw+'</td></tr></table>';}
const ASMADV={cause:'Start with cause and effect: every press makes something happen. Keep the switch position and the reward (sound, picture) as clear as possible.',timing:'Start with timing: the answer glows and the learner presses at the right moment. Build waiting and pressing on cue.',two:'Start with choosing between two: the learner picks from two choices, using two switches or a slow scan.',scan:'Start with scanning: the highlight moves along the choices and the learner presses to select.'};
function baseBody(){const R=PL.asmRes;if(!R) return '<p>No assessment has been done yet.</p>';const w=EPLAN[R.week-1];
  return '<h2>Result</h2><div class="big">'+asmSummary(R)+'</div><h2>Activities</h2><table><tr><th>Activity</th><th>Result</th><th>Details</th></tr>'+asmRows(R)+'</table>'+
  '<h2>Where the plan starts</h2><p><b>Week '+R.week+' of 12</b> – '+esc(w.f)+'. Money: '+esc(w.m)+'.<br>Activities: '+w.acts.map(id=>{const m=MODES.find(y=>y.id===id);return m?esc(m.name):'';}).join(' · ')+'</p><p>'+esc(ASMADV[R.sl])+'</p>'+
  (R.head?'<h2>Head movement</h2><p>'+(R.head.ok?'Head movement range is good in both directions, so head games and a head-movement switch are an option.':'Head movement range was limited in this check.')+' '+esc(R.head.info)+'</p>':'')+
  '<h2>F7 ICT targets (starting point)</h2><p>1.1 Identify required information · 1.2 Identify a suitable ICT-based source · 2.1 Use interface features to find information. '+(R.probed?'The money and ICT tasks above give the starting content level ('+R.cl+').':'These are not tested separately at this switch level; they start in the plan.')+'</p>';}
function dayRecs(){const t0=new Date();t0.setHours(0,0,0,0);return LOG.filter(r=>r.ts>=t0.getTime()&&r.pl&&!r.asm&&!(r.edu&&r.edu.asm));}
function dayBody(){const R=dayRecs(),tot=R.reduce((s,r)=>s+(r.secs||0),0),ed=R.filter(r=>r.edu),cr={};
  ed.forEach(r=>{for(const c in (r.edu.cr||{})){const v=r.edu.cr[c];(cr[c]=cr[c]||[0,0]);cr[c][0]+=v[0];cr[c][1]+=v[1];}});
  const all=Object.values(cr).reduce((a,v)=>[a[0]+v[0],a[1]+v[1]],[0,0]),ov=all[1]+all[0]?Math.round(100*all[0]/(all[0]+all[1])):null;
  const cs=Object.keys(cr).filter(c=>cr[c][0]+cr[c][1]>=2).map(c=>[c,Math.round(100*cr[c][0]/(cr[c][0]+cr[c][1]))]).sort((a,b)=>b[1]-a[1]);
  const sw=R.filter(r=>!r.edu&&r.sk&&r.sk.length);
  const rows=R.map(r=>{const e=r.edu,acc=r.mx&&r.mx.acc!=null?r.mx.acc:null,meth=e?ESL[e.sl].n:((SKILLS.find(x=>x.id===(r.sk||[])[0])||{}).name||'–');
    return '<tr><td>'+esc(mlab(r))+'</td><td>'+esc(meth)+'</td><td>'+fmtT(r.secs||0)+'</td><td>'+(e?e.k+' of '+e.N:'–')+'</td><td>'+(acc!=null?acc+'%':'–')+'</td><td>'+esc(e?(EPROMPT[e.prompt]||'Not recorded'):'–')+'</td></tr>';}).join('');
  const t=eToday(),done=t.i>=eActs().length;
  return '<h2>Summary</h2><div class="big">'+(done?'✓ Today’s lesson completed':'Lesson in progress')+': '+R.length+' activit'+(R.length===1?'y':'ies')+' in '+fmtT(tot)+'. Switch level used: <b>'+esc(ESL[eSL()].n)+'</b>.'+(ov!=null?' Success in the learning tasks: <b>'+ov+'%</b>.':'')+
  (cs.length>1&&cs[0][1]>cs[cs.length-1][1]?'<br>Strongest today: '+esc(ECRIT[cs[0][0]].n)+' ('+cs[0][1]+'%). Needs more practice: '+esc(ECRIT[cs[cs.length-1][0]].n)+' ('+cs[cs.length-1][1]+'%).':'')+'</div>'+
  '<h2>Activities</h2>'+(rows?'<table><tr><th>Activity</th><th>Switch method</th><th>Time</th><th>Tasks</th><th>Success</th><th>Support</th></tr>'+rows+'</table>':'<p>No activities recorded today.</p>')+
  '<h2>Switch skills today</h2>'+(sw.length?'<table><tr><th>Warm-up</th><th>Skill</th><th>Success</th><th>Reaction</th><th>Presses</th></tr>'+sw.map(r=>'<tr><td>'+esc(mlab(r))+'</td><td>'+esc(r.sk.map(i=>(SKILLS.find(x=>x.id===i)||{}).name).join(', '))+'</td><td>'+(r.mx&&r.mx.acc!=null?r.mx.acc+'%':'–')+'</td><td>'+(r.mx&&r.mx.rt?r.mx.rt+' s':'–')+'</td><td>'+r.presses+'</td></tr>').join('')+'</table>':'<p>Switch skills are also shown in the activities above (switch method and success).</p>')+
  '<h2>F7 ICT targets and money today</h2><table><tr><th>Target</th><th>Correct</th><th>Success</th></tr>'+Object.keys(ECRIT).filter(c=>cr[c]).map(c=>'<tr><td><b>'+esc(ECRIT[c].n)+'</b> '+esc(ECRIT[c].t)+'</td><td>'+cr[c][0]+' of '+(cr[c][0]+cr[c][1])+'</td><td>'+Math.round(100*cr[c][0]/(cr[c][0]+cr[c][1]))+'%</td></tr>').join('')+'</table>'+
  '<h2>Examples from today</h2><p>'+(esc(ed.reduce((a,r)=>a.concat(r.edu.ex||[]),[]).slice(0,6).join(' · '))||'–')+'</p>'+
  '<h2>Next</h2><p>'+(eReady(PL.week).ready?'Ready to move on from this week (3 lessons at 80% or more).':eReady(PL.week).good+' of 3 lessons at 80% or more this week.')+'</p>';}
function progBody(){const R=PL.asmRes,L=LOG.filter(r=>r.edu&&!r.edu.asm),pl=LOG.filter(r=>r.pl&&!r.asm&&!(r.edu&&r.edu.asm)),days=[...new Set(pl.map(r=>r.when.slice(0,10)))],mins=Math.round(pl.reduce((s,r)=>s+(r.secs||0),0)/60),d=eduRepData();
  const st=c=>{const b=d.by[c];return b.ach>=3?['Achieved','ok']:b.s.length?['Working towards','wip']:['Not started','no'];};
  const skRows=['cause','timing','two','scan','head'].map(id=>{const s=SKILLS.find(x=>x.id===id),v=skLevel(id),rec=LOG.filter(r=>r.sk&&r.sk.includes(id)&&r.mx&&r.mx.acc!=null&&!r.asm).slice(-3),b=R&&R.rows.find(x=>x.k===id);
    return '<tr><td><b>'+s.ic+' '+esc(s.name)+'</b></td><td>'+(b?(b.ok?'✓ Secure':'Not yet'):'–')+'</td><td>'+SKLV[v.l]+'</td><td>'+v.n+'</td><td>'+(rec.length?rAvg(rec.map(r=>r.mx.acc))+'%':'–')+'</td></tr>';}).join('');
  const slRows=ESLK.map(k=>{const rs=L.filter(r=>r.edu.sl===k&&(r.edu.k||0)>=2&&r.mx&&r.mx.acc!=null),a=rAvg(rs.map(r=>r.mx.acc));return '<tr><td>'+esc(ESL[k].ic+' '+ESL[k].n)+'</td><td>'+rs.length+'</td><td>'+(a!=null?a+'%':'–')+'</td><td class="'+(rs.length>=2&&a>=80?'ok':rs.length?'wip':'no')+'">'+(rs.length>=2&&a>=80?'Secure':rs.length?'Practising':'Not used yet')+'</td></tr>';}).join('');
  const f7=Object.keys(ECRIT).map(c=>{const b=d.by[c],s=st(c),rec=b.s.slice(-3);return '<tr><td><b>'+esc(ECRIT[c].n)+'</b> '+esc(ECRIT[c].t)+'</td><td class="'+s[1]+'">'+s[0]+'</td><td>'+b.s.length+'</td><td>'+(rec.length?rAvg(rec.map(x=>x.acc))+'%':'–')+'</td><td>'+b.ach+' of 3</td></tr>';}).join('');
  const sw=R?R.week:1,wk=EPLAN.filter(x=>x.w<=PL.week).map(x=>{const rs=L.filter(r=>r.edu.w===x.w&&r.mx&&r.mx.acc!=null),rd=eReady(x.w);return '<tr><td><b>'+x.w+'</b></td><td>'+esc(ESL[x.sl].n)+'</td><td>'+esc(x.f)+'</td><td>'+rs.length+'</td><td>'+(rs.length?rAvg(rs.map(r=>r.mx.acc))+'%':'–')+'</td><td>'+(!rs.length&&x.w<sw?'Skipped (assessment)':x.w===PL.week?'▶ Now':rd.ready?'✓ Completed':'Moved on')+'</td></tr>';}).join('');
  const byDay=days.slice(-10).map(dy=>{const rs=pl.filter(r=>r.when.slice(0,10)===dy),e=rs.filter(r=>r.edu&&r.mx&&r.mx.acc!=null),a=rAvg(e.map(r=>r.mx.acc));return '<tr><td>'+esc(dy)+'</td><td>'+rs.length+'</td><td>'+Math.round(rs.reduce((s,r)=>s+(r.secs||0),0)/60)+' min</td><td>'+(a!=null?'<div class="bar"><i style="width:'+a+'%"></i></div>'+a+'%':'–')+'</td></tr>';}).join('');
  const w=eWeek();
  return '<h2>Summary</h2><div class="big">Now on <b>week '+PL.week+' of 12</b> ('+esc(ESL[w.sl].ic+' '+ESL[w.sl].n)+'). '+days.length+' lesson day'+(days.length===1?'':'s')+', '+mins+' minutes of practice.'+(R?'<br>Baseline ('+esc(R.d)+'): '+esc(ESL[R.sl].n)+', content level '+R.cl+', started at week '+R.week+'.':'<br>No baseline assessment recorded.')+'</div>'+
  '<h2>Switch skills</h2><table><tr><th>Skill</th><th>Baseline</th><th>Level now</th><th>Good sessions</th><th>Recent success</th></tr>'+skRows+'</table>'+
  '<h2>Switch method in the lessons</h2><table><tr><th>Method</th><th>Lessons</th><th>Average success</th><th>Status</th></tr>'+slRows+'</table><p style="font-size:12px;color:#555">Secure = at least 2 lessons with an average of 80% or more at that switch level.</p>'+
  '<h2>F7 ICT targets and money</h2><table><tr><th>Target</th><th>Status</th><th>Lessons</th><th>Recent success</th><th>Strong lessons</th></tr>'+f7+'</table><p style="font-size:12px;color:#555">Achieved = 3 strong lessons (at least 3 tasks, 80% or more, support Independent or Verbal prompt).</p>'+
  '<h2>Weeks of the plan</h2><table><tr><th>Week</th><th>Switch focus</th><th>F7 focus</th><th>Lessons</th><th>Success</th><th>Status</th></tr>'+wk+'</table>'+
  '<h2>Recent lesson days</h2>'+(byDay?'<table><tr><th>Date</th><th>Activities</th><th>Time</th><th>Success</th></tr>'+byDay+'</table>':'<p>No lesson days yet.</p>')+
  '<h2>Next steps</h2><p>Week '+PL.week+': '+esc(w.f)+'. Money: '+esc(w.m)+'.</p>';}
const REPN={base:['Baseline report','Baseline report',baseBody],day:['Day report','Day report',dayBody],progress:['Progress report','Progress report',progBody]};
async function eAutoRep(kind,manual){const x=REPN[kind];if(!x||(kind==='base'&&!PL.asmRes)) return;
  const title=x[0]+(REP.name?' – '+REP.name:''),html=repDoc(title,x[2]()),name=x[1]+' - '+eSan(REP.name)+' - '+eIso()+'.html';
  PL.reps=(PL.reps||[]).filter(r=>r.n!==name);PL.reps.push({n:name,k:kind,d:new Date().toLocaleString('en-GB'),html});while(PL.reps.length>30) PL.reps.shift();savePL();
  const w=await rsWrite(name,html);eToast('📄 '+x[0]+(w==='folder'?' saved to your reports folder':' downloaded to your Downloads folder'));if(!$('menu').hidden) renderPlan();}
function repHtml(){const R=PL.reps||[];
  return '<h2>📄 Reports</h2><p class="note">A <b>baseline report</b> is made when the assessment finishes. When a day’s lesson is completed, a <b>day report</b> and a <b>progress report</b> are made. They are saved into the folder you choose (Chrome or Edge), otherwise they download to your Downloads folder. Each is a web page you can open, print or save as PDF.</p>'+
  '<div class="row" style="gap:10px"><button class="btn" data-pl="repdir">📁 Choose the reports folder</button><span class="note">'+(PL.repDir?'Saving to: <b>'+esc(PL.repDir)+'</b>':'No folder chosen – reports will download. Tip: make a folder “FaceXPresser Reports” inside Documents and choose it (Chrome does not allow choosing Documents itself).')+'</span></div>'+
  '<div class="row" style="gap:10px;margin-top:8px"><button class="btn sm" data-repnew="base">Make baseline report now</button><button class="btn sm" data-repnew="day">Make day report now</button><button class="btn sm" data-repnew="progress">Make progress report now</button></div>'+
  (R.length?'<table class="pltab"><thead><tr><th>Report</th><th>Made</th><th></th></tr></thead><tbody>'+R.map((r,i)=>[r,i]).reverse().map(([r,i])=>'<tr><td>'+esc(r.n)+'</td><td>'+esc(r.d)+'</td><td><button class="btn sm" data-repopen="'+i+'">Open</button> <button class="btn sm" data-repsave="'+i+'">Save</button></td></tr>').join('')+'</tbody></table>':'');}
function eSetSL(v){if(G&&G.asm) return;PL.sl=v;savePL();if(game&&G&&G.mode.game==='edu'&&game.st){game.sl=eSL();G.edu.sl=game.sl;game.hl=game.sl==='cause'?Math.max(0,EDUX.okIdx.call(game)):0;game.ht=0;game.phase='wait';game.pt=1;}}
