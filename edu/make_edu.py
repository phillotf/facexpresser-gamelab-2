import re
src='/home/claude/switch-games-lab.html';dst='/home/claude/edu-lab.html'
s=open(src).read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n==cnt,(n,a[:100]);s=s.replace(a,b)
MODES_JS=open('/home/claude/edu/edu_modes.js').read()
BLOCK=open('/home/claude/edu/edu_block.js').read()
# --- modes after the MODES array
i=s.index('const MODES=[');j=s.index('\n];',i)+3
s=s[:j]+'\n'+MODES_JS+s[j:]
# --- per-game tables
rep("music:'Music'};\nconst GKEYS=['race','shoot','plat','fps','train','cook','head','music'];","music:'Music',edu:'Learning'};\nconst GKEYS=['race','shoot','plat','fps','train','cook','head','music','edu'];")
rep("head:'#4dd0e1',music:'#f06292'};\nconst ICON={","head:'#4dd0e1',music:'#f06292',edu:'#ffd54f'};\nconst ICON={\n edu:'<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"10\" height=\"17\" rx=\"2.5\" fill=\"#4fc3f7\"/><rect x=\"5\" y=\"6\" width=\"6\" height=\"9\" rx=\"1\" fill=\"#0d1b3a\"/><circle cx=\"16.5\" cy=\"15\" r=\"5.5\" fill=\"#ffd54f\" stroke=\"#b8860b\" stroke-width=\"1.2\"/><text x=\"16.5\" y=\"17.6\" font-size=\"7\" text-anchor=\"middle\" font-weight=\"900\" fill=\"#6b4e00\">£</text></svg>',")
rep("const PRESETS={","const PRESETS={\n edu:{veryeasy:{eduScan:3,eduWin:4,eduN:3},easy:{eduScan:2.5,eduWin:3,eduN:5},normal:{eduScan:2,eduWin:2.5,eduN:5},hard:{eduScan:1.5,eduWin:2,eduN:6}},")
rep("const EXTRA={race:{scanMs:1300},","const EXTRA={edu:{},race:{scanMs:1300},")
rep("const SCHEMA={","const SCHEMA={\n edu:[R('eduScan','Scanning: time on each choice',0.8,5,0.1,' s',1),R('eduWin','Timing: how long the answer glows',1,6,0.25,' s',1),R('eduN','Tasks in each lesson',2,10,1,'',1)],")
rep("const QUICK={","const QUICK={\n edu:[['eduScan',0.5,'step'],['eduWin',0.5,'step'],['eduN',1,'step']],")
rep("const ACTL={race:","const ACTL={edu:['eduScan','eduWin','eduN'],race:")
rep("head:'t_pics',music:'m_song'}","head:'t_pics',music:'m_song',edu:'e_coin'}")
rep("music:'a-music'};","music:'a-music',edu:'a-edu'};")
rep('<symbol id="a-music"','<symbol id="a-edu" viewBox="0 0 400 260"><rect width="400" height="260" fill="#16306e"/><circle cx="330" cy="40" r="80" fill="#2a4a9a" opacity=".6"/><rect x="60" y="36" width="124" height="206" rx="22" fill="#111827"/><rect x="70" y="52" width="104" height="174" rx="14" fill="#e8f1ff"/><rect x="82" y="70" width="36" height="36" rx="9" fill="#1e88e5"/><rect x="126" y="70" width="36" height="36" rx="9" fill="#43a047"/><rect x="82" y="116" width="36" height="36" rx="9" fill="#fb8c00"/><rect x="126" y="116" width="36" height="36" rx="9" fill="#8e24aa"/><rect x="82" y="168" width="80" height="14" rx="7" fill="#c5cae9"/><circle cx="272" cy="172" r="54" fill="#e2b33e" stroke="#94690f" stroke-width="4"/><circle cx="272" cy="172" r="36" fill="#d7dbe2"/><text x="272" y="185" font-family="Figtree,Arial" font-size="34" font-weight="900" text-anchor="middle" fill="#30353d">£2</text><circle cx="336" cy="96" r="32" fill="#c9ced6" stroke="#808894" stroke-width="3"/><text x="336" y="107" font-family="Figtree,Arial" font-size="27" font-weight="900" text-anchor="middle" fill="#30353d">50</text></symbol>\n<symbol id="a-music"')
rep("const GAMES={race:Race,shoot:Shoot,plat:Plat,fps:Fps,train:Train,cook:Train,head:Train,music:Train};",
    BLOCK+"\n{const pb=$('planBox');if(pb){pb.addEventListener('click',planEv);pb.addEventListener('change',planEv);pb.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.pl==='name') planEv(e);});}}\nwindow.EDUT={eAutoRep,dayBody,progBody,baseBody,repDoc,asmNext,asmStart,asmFinish,asmActive,eLim,EDUX,EDUMODES,renderPlan,showEduReport,eduRepData,get PL(){return PL},get G(){return G},get LOG(){return LOG},get P(){return P}};\nfunction eLim(){return G&&G.mode&&G.mode.game==='edu'?0:S.limit;}\nconst GAMES={race:Race,shoot:Shoot,plat:Plat,fps:Fps,train:Train,cook:Train,head:Train,music:Train,edu:Train};")
rep("if(!m||m.game==='music') return null;","if(!m||m.game==='music'||m.game==='edu') return null;")
rep("const L=HOWTO[m.id];","const L=m.game==='edu'?eduHow(m):HOWTO[m.id];")
rep("function skillsOf(m){","function skillsOf(m){if(m.game==='edu'){const sl=(G&&G.edu&&G.edu.sl)||eSL(),id={cause:'cause',timing:'timing',two:P.nsw>=2?'two':'scan',scan:'scan',scan6:'scan',step:P.nsw>=2?'two':'scan'}[sl];return SKILLS.filter(x=>x.id===id);}")
rep("game=GAMES[m.game];game.init(m);lg=[0,0];","G.planI=(opts&&opts.plan!=null)?opts.plan:null;G.prompt=PL.prompt||'';PL.msg='';game=GAMES[m.game];game.init(m);lg=[0,0];")
rep("settings:gsum(G.mode.game),ts:d.getTime(),sk:G.skIds,ok:G.skOk,mx:G.skMx});","settings:gsum(G.mode.game),ts:d.getTime(),sk:G.skIds,ok:G.skOk,mx:G.skMx,edu:G.edu?{w:G.edu.w,sl:G.edu.sl,cl:G.edu.cl,cr:G.edu.cr,k:G.edu.k,N:G.edu.N,ex:G.edu.ex,prompt:G.prompt||''}:null});ePlanStep();")
# time limit off for lessons
rep("ctx.fillRect(0,56,VW*(S.limit>0?clamp(G.t/S.limit,0,1):1),4);","ctx.fillRect(0,56,VW*(eLim()>0?clamp(G.t/eLim(),0,1):1),4);")
rep("const rem=S.limit>0?Math.max(0,S.limit-G.t):G.t,","const rem=eLim()>0?Math.max(0,eLim()-G.t):G.t,")
rep("'   '+(S.limit>0?'⏱ ':'')+mm","'   '+(eLim()>0?'⏱ ':'')+mm")
rep("if(S.limit>0&&G.t>=S.limit) endGame();","if(eLim()>0&&G.t>=eLim()) endGame();")
rep("al+=(S.limit>0?chip('min'","al+=(eLim()>0?chip('min'")
# assistant window: support given
rep("'<div class=\"secT\">ALWAYS HERE</div>","(gk==='edu'?'<div class=\"secT\">SUPPORT GIVEN (FOR THE REPORT)</div><div class=\"chips\">'+Object.entries(EPROMPT).map(([k,l])=>chip('pr:'+k,l,G.prompt===k)).join('')+'</div>':'')+'<div class=\"secT\">ALWAYS HERE</div>")
rep("  if(a.startsWith('p:')){","  if(a.startsWith('pr:')){G.prompt=a.slice(3);return asRender();}\n  if(a.startsWith('p:')){")
rep("if(a==='change'){if(from==='player'){quitGame();pgrp=grpOf(m.game);showPlayer('grp');}","if(a==='change'){if(from==='player'){quitGame();if(m.game==='edu'){pgrp2=EGRP.money.ids.includes(m.id)?'money':'info';showPlayer('elist');}else{pgrp=grpOf(m.game);showPlayer('grp');}}")
# player home
a=s.index("  } else {\n    const m=curMode();if(P.last) title=");b=s.index("\n  let h='<div class=\"pgrid std\">'",a)
HOME=r"""  } else if(pscr==='elist'){const L=EGRP[pgrp2]||EGRP.money,ms=L.ids.map(id=>MODES.find(x=>x.id===id)).filter(Boolean),per=4,pages=Math.max(1,Math.ceil(ms.length/per));ppage%=pages;title=L.title+(pages>1?'  '+(ppage+1)+'/'+pages:'');
    ms.slice(ppage*per,ppage*per+per).forEach(m=>card('<div class="pa"><div class="pemo">'+m.emo+'</div></div><div class="pl">'+esc(m.name)+'</div><div class="ptag t1">'+esc(m.crit==='M'?'💷 Money':m.crit.split(' ').map(c=>ECRIT[c]?ECRIT[c].n:c).join(' · '))+'</div>','Play '+m.name,()=>{P.last=null;startMode(m,{from:'player'});},'how g-edu'));
    if(pages>1) nav.more=()=>{ppage++;pShow('elist');};nav.back=()=>pShow('home');
  } else if(pscr==='emore'){title='More to play';
    for(const k in GROUPS){const G0=GROUPS[k];card('<div class="pa"><div class="coll c'+(G0.keys.length>3?4:G0.keys.length)+'">'+G0.keys.map(g=>artSvg(g)).join('')+'</div></div><div class="pl">'+(k==='games'?'Fun games':'Skill practice')+'</div>',k==='games'?'Fun games':'Skill practice',()=>pShow('grp',k),'grp-'+k);}
    nav.back=()=>pShow('home');
  } else {
    const t=eToday(),acts=eActs(),w=eWeek(),done=t.i>=acts.length,nx=acts[Math.min(t.i,acts.length-1)];
    if(PL.msg) title=PL.msg;else if(P.last) title=(P.last.best?'🏆 New best!  ':'Well played!  ')+'Score '+P.last.score;
    card('<div class="pa"><div class="etoday"><div class="ewk">📅 Week '+w.w+' · Today’s lesson</div><div class="esteps">'+acts.map((m,i)=>'<span class="'+(i<t.i?'d':i===t.i?'c':'')+'">'+(i<t.i?'✓':(m.emo||'🎮'))+' '+esc(m.name)+'</span>').join('')+'</div></div></div><div class="pl big">'+(done?'🎉 AGAIN':'▶ '+(t.i?'NEXT':'START'))+'</div><div class="ps">'+esc(done?'Lesson finished – well done!':nx.name)+'</div>',done?'Lesson finished. Start again':'Today’s lesson: '+nx.name,()=>{P.last=null;let i=t.i;if(done){t.i=0;i=0;savePL();}startMode(acts[i],{from:'player',plan:i});},'play',2);
    card('<div class="pa"><div class="pemo">💷</div></div><div class="pl">Money</div>','Money',()=>{pgrp2='money';pShow('elist');},'grp-money');
    card('<div class="pa"><div class="pemo">🔎</div></div><div class="pl">Find information</div>','Find information',()=>{pgrp2='info';pShow('elist');},'grp-info');
    nav.more=()=>pShow('emore');
  }"""
s=s[:a]+HOME+s[b:]
rep("'</span>'+(P.last?'<span class=\"plast\">'+esc(title)+'</span>':'')","'</span>'+(P.last||PL.msg?'<span class=\"plast\">'+esc(title)+'</span>':'')")

# ---- EDU: player mode runs only the plan
rep("function pShow(scr,g){","function pShow(scr,g){if(!['home','pause',''].includes(scr)) scr='home';")
s=s.replace("""    card('<div class="pa"><div class="pemo">💷</div></div><div class="pl">Money</div>','Money',()=>{pgrp2='money';pShow('elist');},'grp-money');
    card('<div class="pa"><div class="pemo">🔎</div></div><div class="pl">Find information</div>','Find information',()=>{pgrp2='info';pShow('elist');},'grp-info');
    nav.more=()=>pShow('emore');""","")
s=s.replace("startMode(acts[i],{from:'player',plan:i});},'play',2);","startMode(acts[i],{from:'player',plan:i});},'play',4);")
rep("if(m.game==='edu'){pgrp2=EGRP.money.ids.includes(m.id)?'money':'info';showPlayer('elist');}else{pgrp=grpOf(m.game);showPlayer('grp');}","showPlayer('home');")
rep("card(ico('🎮','Change game'),'Change game',()=>{const g=m.game;quitGame();pgrp=grpOf(g);showPlayer('grp');},'pz');","card(ico('🏠','Today’s lesson'),'Today’s lesson',()=>{quitGame();showPlayer('home');},'pz');")
rep('<button class="btn" data-as="change">🎮 Change game</button>','<button class="btn" data-as="change">🏠 Today’s lesson</button>')
rep("(gk==='edu'?'<div class=\"secT\">SUPPORT GIVEN (FOR THE REPORT)</div>","(gk==='edu'?'<div class=\"secT\">SWITCH LEVEL</div><div class=\"chips\">'+ESLK.filter(k=>k!=='step'||P.nsw>=2).map(k=>chip('sl:'+k,{cause:'👆 Cause & effect',timing:'⏱ Timing',two:'✌ Choose from 2',scan:'🔀 Scan 4',scan6:'🔀 Scan 6',step:'⏭ Step scan'}[k],game&&game.sl===k)).join('')+chip('sl:plan','↺ Plan',PL.sl==='plan')+'</div><div class=\"secT\">SUPPORT GIVEN (FOR THE REPORT)</div>")
rep("  if(a.startsWith('pr:')){","  if(a.startsWith('sl:')){eSetSL(a.slice(3));return asRender();}\n  if(a.startsWith('pr:')){")
rep("if(sh) $('rbHome').textContent=G.from==='player'?'🏠 Home':'◀ Back to Setup';}}","if(sh){$('rbHome').textContent=G.from==='player'?'🏠 Home':'◀ Back to Setup';const t=eToday(),ac=eActs(),nx=G.from==='player'&&G.planI!=null&&t.i<ac.length?ac[t.i]:null;$('rbAgain').textContent=nx?'▶ Next: '+nx.name:(G.from==='player'&&G.planI!=null?'🎉 Lesson done':'↺ Play again');}}}")
rep("$('rbAgain').onclick=e=>{e.stopPropagation();ensureAudio();if(!G) return;const m=G.mode,from=G.from;","$('rbAgain').onclick=e=>{e.stopPropagation();ensureAudio();if(!G) return;const m=G.mode,from=G.from;if(from==='player'&&G.planI!=null){const t=eToday(),ac=eActs();if(t.i<ac.length){$('resb').style.display='none';P.last=null;startMode(ac[t.i],{from:'player',plan:t.i});return;}$('resb').style.display='none';toMenu();return;}")
s=s.replace(".btn.sm{min-height:36px",".pgrid.std .s4{grid-column:1/-1;grid-row:1/-1}\n.btn.sm{min-height:36px")

rep("let al=['veryeasy','easy','normal','hard'].map(p=>chip('p:'+p,PNAMES[p],pr===p)).join('');","let al=gk==='edu'?'':['veryeasy','easy','normal','hard'].map(p=>chip('p:'+p,PNAMES[p],pr===p)).join('');")
# setup: plan tab
rep('<button data-tab="start">🏁 Main</button>','<button data-tab="start">🏁 Main</button><button data-tab="plan">📅 Plan</button>')
rep('  <section class="tab" data-tab="more" id="secSw" hidden>','  <section class="tab" data-tab="plan" hidden><div id="planBox"></div></section>\n  <section class="tab" data-tab="more" id="secSw" hidden>')
rep("if(t==='try') setHl();}","if(t==='try') setHl();if(t==='plan') renderPlan();}")
rep("$('stFirst').textContent='PLAY starts: '+GAMENAMES[P.game]+' · '+(curMode()?curMode().name:'')+(starTxt(P.game)?' · '+starTxt(P.game):'');",
    "$('stFirst').textContent='PLAY starts: Today’s lesson · Week '+PL.week+' · '+((eActs()[eToday().i]||{}).name||'lesson finished');")
CSS=""".g-edu{--ac:#ffd54f}.pi.how.g-edu{border-color:#8a7420}.pi.g-edu .pl{color:#ffd54f}
.pemo{font-size:clamp(56px,11vh,130px);line-height:1;display:flex;align-items:center;justify-content:center;height:100%;width:100%}
.etoday{display:flex;flex-direction:column;justify-content:center;gap:1.4vh;width:100%;height:100%;padding:1vh 2vw;box-sizing:border-box}
.ewk{font:800 clamp(18px,2.1vw,32px) Figtree,sans-serif;color:#ffd54f;text-align:center}
.esteps{display:flex;gap:1vw;flex-wrap:wrap;justify-content:center}.esteps span{background:rgba(255,255,255,.08);border:3px solid rgba(255,255,255,.18);border-radius:999px;padding:.8vh 1.4vw;font:800 clamp(16px,1.8vw,28px) Figtree,sans-serif;color:#fff}
.esteps span.d{background:#1b5e3c;border-color:#69f0ae}.esteps span.c{border-color:#ffd600;box-shadow:0 0 14px rgba(255,214,0,.55)}
#planBox h2{margin-top:20px}.plwk{background:var(--panel);border:2px solid var(--line);border-radius:16px;padding:14px 18px;margin:10px 0}
.plhead{display:flex;align-items:center;gap:16px}.plhead .btn{margin:0;min-width:52px}.plw{font:900 28px Figtree,sans-serif;color:#ffd54f}
.plgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:12px;font-size:16px}.secT2{font-size:12px;font-weight:800;letter-spacing:.08em;color:#aab4ff;margin-bottom:4px}
.plact{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.04);margin-top:6px;border:2px solid transparent}.plact.c{border-color:#ffd600}.plact.d{opacity:.65}.plemo{font-size:30px}
.plset input{font:600 16px Figtree,sans-serif;padding:10px 12px;border-radius:10px;border:2px solid var(--line);background:var(--panel);color:var(--ink);min-height:44px;box-sizing:border-box;width:100%}
.btn.sm{min-height:36px;padding:6px 14px;margin:0;font-size:14px}.plset .gf{min-width:230px;flex:1}
.pltab{border-collapse:collapse;width:100%}.pltab td,.pltab th{padding:7px 9px;text-align:left;vertical-align:top;font-size:14px;border-bottom:1px solid var(--line)}.pltab tr.cur{background:rgba(255,214,0,.12)}
"""
rep("</style>",CSS+"</style>")
# branding + separate storage
rep('<title>FaceXPresser Game Lab</title>','<title>FaceXPresser EDU Lab</title>')
s=s.replace('aria-label="FaceXPresser Game Lab"','aria-label="FaceXPresser EDU Lab"')
rep('letter-spacing="9">GAME LAB</text>','letter-spacing="9">EDU LAB</text>')

# ---- v3: setup access in lesson, time cap, assessment
rep("G.planI=(opts&&opts.plan!=null)?opts.plan:null;","G.asm=(opts&&opts.asm)||null;G.planI=(opts&&opts.plan!=null)?opts.plan:null;")
rep("prompt:G.prompt||''}:null});ePlanStep();","prompt:G.prompt||'',asm:G.asm?1:0}:null,pl:G.planI!=null?1:0,asm:G.asm?1:0});ePlanStep();eAsmRec();")
rep("function eLim(){return G&&G.mode&&G.mode.game==='edu'?0:S.limit;}","function eLim(){if(!G||!G.mode) return S.limit;let b;if(G.asm) b=G.asm.cap||45;else if(G.from==='player') b=PL.maxSec|0;else b=G.mode.game==='edu'?0:S.limit;return b>0?b+(G.xt||0):0;}")
rep("if(eLim()>0&&G.t>=eLim()) endGame();","if(eLim()>0&&G.t>=eLim()+(G.mode.game==='edu'&&!G.asm?25:0)) endGame();")
rep("chip('min','+1 min ('+Math.ceil(Math.max(0,S.limit-G.t)/60)+' left)')","chip('min','+1 min ('+Math.ceil(Math.max(0,eLim()-G.t)/60)+' left)')")
rep("if(a==='min'){S.limit+=60;saveS();return asRender();}","if(a==='min'){if(G&&(G.from==='player'||G.asm)) G.xt=(G.xt||0)+60;else{S.limit+=60;saveS();}return asRender();}\n  if(a==='setup'){asOpen=false;asPaused=false;$('asst').style.display='none';quitGame();showSetup();setTab('plan');return;}")
rep('<button class="btn r" data-as="finish">🏁 Finish</button>','<button class="btn" data-as="setup">⚙ Setup & Plan</button><button class="btn r" data-as="finish">🏁 Finish</button>')
rep("""(gk==='edu'?'<div class="secT">SWITCH LEVEL</div><div class="chips">'+ESLK""","""(gk==='edu'?(G.asm?'':'<div class="secT">SWITCH LEVEL</div><div class="chips">'+ESLK""")
rep("""chip('sl:plan','↺ Plan',PL.sl==='plan')+'</div><div class="secT">SUPPORT GIVEN""","""chip('sl:plan','↺ Plan',PL.sl==='plan')+'</div>')+'<div class="secT">SUPPORT GIVEN""")
rep("""$('rbAgain').textContent=nx?'▶ Next: '+nx.name:(G.from==='player'&&G.planI!=null?'🎉 Lesson done':'↺ Play again');""","""$('rbAgain').textContent=G.asm&&G.from==='player'?(asmNext()?'▶ Next: '+asmNext().nm:'✔ Finish assessment'):nx?'▶ Next: '+nx.name:(G.from==='player'&&G.planI!=null?'🎉 Lesson done':'↺ Play again');""")
rep("if(from==='player'&&G.planI!=null){const t=eToday()","if(from==='player'&&G.asm){$('resb').style.display='none';const an=asmNext();if(an){P.last=null;asmStart(an);return;}asmFinish();toMenu();return;}if(from==='player'&&G.planI!=null){const t=eToday()")
rep("  } else {\n    const t=eToday(),acts=eActs(),w=eWeek()","""  } else if(asmActive()){const nx=asmNext(),A=PL.asm,nd=A.res.length;title='📋 Starting point check';
    card('<div class="pa"><div class="etoday"><div class="ewk">📋 Starting point check</div><div class="esteps">'+A.res.map(r=>'<span class="d">✓ '+esc(r.nm)+'</span>').join('')+'<span class="c">'+nx.ic+' '+esc(nx.nm)+'</span></div></div></div><div class="pl big">▶ '+(nd?'NEXT':'START')+'</div><div class="ps">'+esc(nx.nm)+'</div>','Starting point check: '+nx.nm,()=>{P.last=null;asmStart(nx);},'play',4);
  } else {\n    const t=eToday(),acts=eActs(),w=eWeek()""")
rep("$('stFirst').textContent='PLAY starts: Today’s lesson","$('stFirst').textContent=(PL.asm&&PL.asm.on)?'PLAY starts: 📋 Starting point check':'PLAY starts: Today’s lesson")

s=s.replace('Made with</td><td>FaceXPresser Game Lab','Made with</td><td>FaceXPresser EDU Lab')
s=s.replace('>FaceXPresser Game Lab</h1>','>FaceXPresser EDU Lab</h1>')
s=s.replace("'sgl_","'sgle_").replace('"sgl_','"sgle_')
s=re.sub(r"const APPVER='([^']*)'",lambda m:"const APPVER='EDU 4 · 5 Dec 2026 (engine "+m.group(1).split(' ')[0]+")'",s)
open(dst,'w').write(s);print('written',len(s))
