/* dot portrait candidate · home.js — reversible lifecycle edition (staging).
   Every DOM move / class / attribute / innerHTML / text / dataset change made
   while the candidate is in scope is journaled against the node instance and
   replayed in reverse on deactivate. No storage clearing, no forced reload:
   nodes keep identity, so drafts / input values / recording UI state survive
   scope exits (rotation, skin switch). Listeners and observers registered by
   this file exist only while active; the only permanent watchers are one
   matchMedia listener and one attribute observer on <html> (the scope switch
   itself). Design deliberated 2026-12-30 (GLM + DeepSeek seats, archived). */
(()=>{
'use strict';
const d=document, $=(q,r=d)=>r.querySelector(q), all=(q,r=d)=>[...r.querySelectorAll(q)];
const mq=matchMedia('(max-width: 600px) and (orientation:portrait)');
const icons={
main:'M3 10L12 3L21 10V20H15V14H9V20H3Z',
prac:'M4 16L16 4Q18 2 20 4T20 8L8 20L3 21Z M14 6L18 10 M4 16L8 20',
learn:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
exam:'M8 5H5Q3 5 3 7V20H20V7Q20 5 18 5H16 M8 3H16V7H8Z M8 13L11 16L16 11',
me:'M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8 M4 21C4 13 20 13 20 21',
flash:'M6 6L4 6Q2 6 2 8V19H16V17 M7 3H22V15H7Z M11 12L14.5 6L18 12 M12 10H17',
quiz:'M4 4H20V20H4Z M8 9L9 10L11 8 M14 9H17 M8 15L9 16L11 14 M14 15H17',
grammar:'M3 5Q7 3 12 6Q17 3 21 5V19Q17 17 12 20Q7 17 3 19Z M12 6V20 M6 9L9 10 M6 12L9 13',
shadow:'M9 6A3 3 0 0 1 15 6V12A3 3 0 0 1 9 12Z M5 11A7 7 0 0 0 19 11 M12 18V21 M9 21H15',
timer:'M20 14A8 8 0 1 1 4 14A8 8 0 1 1 20 14 M10 2H14 M12 10V14L15 16 M18 7L20 5',
arrow:'M9 6L15 12L9 18',play:'M7 4L19 12L7 20Z',
settings:'M3 7H8 M12 7H21 M3 17H13 M17 17H21 M12 7A2 2 0 1 1 8 7A2 2 0 1 1 12 7 M17 17A2 2 0 1 1 13 17A2 2 0 1 1 17 17'
};
function svg(k){return '<svg class="dot-i" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(icons[k]||icons.learn)+'"/></svg>'}

/* ---------------- journal ---------------- */
let journal=[];                 // undo closures, replayed in reverse
let marks=new WeakMap();        // node -> Set of recorded change kinds
function marked(node,kind){ let s=marks.get(node); return !!(s&&s.has(kind)); }
function mark(node,kind){ let s=marks.get(node); if(!s){ s=new Set(); marks.set(node,s); } s.add(kind); }
function rec(node,kind,undo){ if(marked(node,kind)) return false; mark(node,kind); journal.push(undo); return true; }
function jMove(node){ if(!node||marked(node,'move')) return; const p=node.parentNode, n=node.nextSibling; rec(node,'move',()=>{ if(p&&p.isConnected){ if(n&&n.parentNode===p) p.insertBefore(node,n); else p.appendChild(node); } }); }
function jClass(node,cls){ if(!node) return; if(node.classList.contains(cls)){ mark(node,'class:'+cls); return; } rec(node,'class:'+cls,()=>{ node.classList.remove(cls); }); node.classList.add(cls); }
function jAttr(node,name,val){ if(!node||marked(node,'attr:'+name)) return; const old=node.getAttribute(name); rec(node,'attr:'+name,()=>{ if(!node.isConnected) return; if(old==null) node.removeAttribute(name); else node.setAttribute(name,old); }); node.setAttribute(name,val); }
function jHTML(node,html){ if(!node||marked(node,'html')) return; const old=node.innerHTML; rec(node,'html',()=>{ if(node.isConnected) node.innerHTML=old; }); node.innerHTML=html; }
function jText(node,txt){ if(!node||marked(node,'text')) return; const old=node.textContent; rec(node,'text',()=>{ if(node.isConnected) node.textContent=old; }); node.textContent=txt; }
function jTextNode(node,txt){ if(!node||marked(node,'textnode')) return; const old=node.nodeValue; rec(node,'textnode',()=>{ node.nodeValue=old; }); node.nodeValue=txt; }
function jData(el,key,val){ if(marked(el,'data:'+key)) return; const had=key in el.dataset, old=el.dataset[key]; rec(el,'data:'+key,()=>{ if(had) el.dataset[key]=old; else delete el.dataset[key]; }); if(val==null) delete el.dataset[key]; else el.dataset[key]=val; }
function jCreate(node){ rec(node,'create',()=>{ node.remove(); }); }
function jListen(target,type,fn,opts){ target.addEventListener(type,fn,opts); journal.push(()=>target.removeEventListener(type,fn,opts)); }

/* ---------------- state ---------------- */
let state='inactive';           // inactive | active
let epoch=0;                    // generation guard for late callbacks
let pendingRaf=0, reconcileQueued=false, reconcileRounds=0;
let mainObs=null, focusSnap=null, scrollSnap=null, exitTimer=0, composing=false;

function inScope(){
  /* v106.6: lifecycle follows the SKIN scope only (portrait + focus view).
     It no longer requires .home-grid: page switches away from the dashboard
     must not deactivate/re-activate the skin (that replayed the whole journal
     against renderMain on every return — dot directive 2026-12-31). apply()/
     mount() still no-op while the grid is absent, and the #main observer
     reconciles as soon as the grid renders again. */
  return mq.matches && d.documentElement.dataset.animoView==='focus' && d.documentElement.dataset.animoStudio!=='1';
}

function snapFocus(){
  const a=d.activeElement;
  if(a && (a.tagName==='INPUT'||a.tagName==='TEXTAREA') && a.closest && a.closest('#main')){
    try{ focusSnap={el:a, s:a.selectionStart, e:a.selectionEnd}; }catch(_){ focusSnap=null; }
  } else focusSnap=null;
  const m=$('#main');
  scrollSnap={y:window.scrollY||0, main:m?m.scrollTop:0};
}
function restoreFocusScroll(){
  if(focusSnap && focusSnap.el.isConnected){
    try{ focusSnap.el.focus({preventScroll:true}); if(focusSnap.s!=null) focusSnap.el.setSelectionRange(focusSnap.s,focusSnap.e); }catch(_){}
  }
  focusSnap=null;
  if(scrollSnap){
    const m=$('#main');
    if(m && Math.abs(m.scrollTop-scrollSnap.main)>4) m.scrollTop=scrollSnap.main;
    if(Math.abs((window.scrollY||0)-scrollSnap.y)>4) window.scrollTo(0,scrollSnap.y);
  }
  scrollSnap=null;
}

/* ---------------- apply (in-scope presentation, journaled) ---------------- */
function apply(){
  const grid=$('#main .home-grid'); if(!grid) return;
  jData(d.body,'dot','app');
  /* v106.4：底栏全站唯一常驻组件——home 不再换底栏图标（原细线 dot-i 仅在仪表盘生命周期内替换，与其他页面原生 emoji 分裂，站长 01:10/01:18 裁定统一） */
  for(const b of all('.quick-grid [data-wq]')) if(!$('.dot-symbol',b)){ const s=d.createElement('span'); s.className='dot-symbol'; s.innerHTML=svg(b.dataset.wq); b.insertAdjacentElement('afterbegin',s); jCreate(s); }
  const todo=$('.home-b-todo',grid), g=$('.home-b-greet',grid);
  if(!todo||!g) return;
  if(!$('.dot-count',todo)){
    const tasks=all('li input[type=checkbox]',todo), done=tasks.filter(t=>t.checked).length;
    const title=$('h3',todo);
    if(title){
      jHTML(title,'今日进度<span class="dot-meta">已完成 '+done+' / '+tasks.length+' 项</span>');
      const cnt=d.createElement('div'); cnt.className='dot-count'; cnt.innerHTML=(tasks.length?Math.round(100*done/tasks.length):0)+'<small>%</small>';
      title.after(cnt); jCreate(cnt);
    }
  }
  /* v106.6: today-card summary （下一项 + 查看计划， R10/R11 定稿口径，无开始按钮）
     is created/refreshed here — the focus today card has ONE rendering entry
     (this lifecycle). Replaces the deleted R10 350ms poller chunk. */
  const sumRows=all('li',todo);
  const sumNext=sumRows.find(x=>{ const c=x.querySelector('input[type=checkbox]'); return !c||!c.checked; });
  const sumLabel=sumNext?((sumNext.querySelector('span')?.textContent||'').trim()||'下一项'):(sumRows.length?'今日任务已完成':'今日暂无任务');
  const sumEl=$('.r10-home-summary',todo);
  if(!sumEl){
    const el=d.createElement('div'); el.className='r10-home-summary';
    el.innerHTML='<div><small>下一项</small><b class="r10-next-text"></b></div><button type="button">查看计划 <span aria-hidden="true">›</span></button>';
    el.querySelector('.r10-next-text').textContent=sumLabel;
    jListen(el.querySelector('button'),'click',()=>{ if(typeof window.go==='function') window.go('planner'); });
    todo.appendChild(el); jCreate(el);
  } else { const b=$('.r10-next-text',sumEl); if(b&&b.textContent!==sumLabel) b.textContent=sumLabel; }
  const date=$('.d',g); if(date) jText(date, new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric',weekday:'long'}).replace('星期','　星期'));
  const set=$('.home-setbtn',g);
  if(set){ jAttr(set,'aria-label','学习设置'); jHTML(set, svg('settings')); }
  const link=$('.wb-login-tip a',grid);
  if(link && window.__guestActive){
    const tip=link.parentElement;
    if(tip.firstChild && tip.firstChild.nodeType===3) jTextNode(tip.firstChild,'游客模式 · 进度仅存本机');
    jText(link,'去登录 ›');
    jMove(tip); g.after(tip);
  }
  const quick=$('.home-b-quick h3',grid);
  if(quick && quick.firstChild && quick.firstChild.nodeType===3) jTextNode(quick.firstChild,'快捷学习');
  refine(grid,g);
}

function refine(grid,g){
  grid=grid||$('#main .home-grid'); if(!grid) return;
  g=g||$('.home-b-greet',grid);
  const quick=$('.home-b-quick',grid), search=g?$('#dashSearch',g):null, tip=$('.wb-login-tip',grid), guest=$('#guestBar');
  if(search && quick && !search.classList.contains('dot-app-search')){ jMove(search); quick.after(search); jClass(search,'dot-app-search'); }
  if(tip && guest && !$('.dot-guest-details',grid)){
    jMove(guest);
    const rest=d.createElement('details'); rest.className='dot-guest-details'; rest.innerHTML='<summary>今日体验额度 <span aria-hidden="true">⌄</span></summary>';
    tip.after(rest); rest.appendChild(guest); jCreate(rest);
  }
  const mascot=g?$('#dashMascotDrag',g):null;
  if(mascot && !$('.dot-portrait',mascot)){
    const img=d.createElement('img'); img.className='dot-portrait'; img.src='assets/mascot-call/toro.jpg'; img.alt='Ánimo 自有吉祥物肖像';
    mascot.prepend(img); jCreate(img);
    const tools=d.createElement('details'); tools.className='dot-mascot-tools'; tools.innerHTML='<summary aria-label="吉祥物更多设置">···</summary>';
    for(const id of ['dashMascotPick','glbMove','glbSize']){ const el=$('#'+id,mascot); if(el){ jMove(el); tools.append(el); } }
    mascot.append(tools); jCreate(tools);
    const call=$('#dashCallBtn',mascot), chat=$('#glbChatBtn',mascot);
    if(call) jHTML(call,'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.7-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7L9.7 7a2 2 0 0 1-.6 2.1L7.8 10.4a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.6L20.3 15a2 2 0 0 1 1.7 1.9z"/></svg>');
    if(chat) jHTML(chat,'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.9-.9L3 21l1.9-5.6A8.5 8.5 0 1 1 21 11.5Z"/><path d="M8 11.5h8"/></svg>');
  }
  const todo=$('.home-b-todo',grid);
  if(todo && !$('.dot-kicker',todo)){ const k=d.createElement('div'); k.className='dot-kicker'; k.textContent='TODAY · 今日学习'; todo.prepend(k); jCreate(k); }
}

/* mount-time extras (journaled). NOTE: the offline-fixture rewrite of
   .wb-login-tip from the preview build is stripped — production must show
   the real login/sync state. Sync & font controls are NOT relocated here:
   they live in the fan launcher (wheel) per owner spec. */
function mount(){
  const grid=$('#main .home-grid'); if(!grid) return;
  const live=$('.dot-count',grid);
  if(live && live.firstChild){
    const checks=all('.home-b-todo li input[type=checkbox]',grid), n=checks.filter(b=>b.checked).length, total=checks.length;
    const pct=String(total?Math.round(n*100/total):0);
    if(live.firstChild.nodeValue!==pct){ live.firstChild.nodeValue=pct; const meta=$('.dot-meta',grid); if(meta) meta.textContent='已完成 '+n+' / '+total+' 项'; }
  }
  if(!$('.r3-archive',grid)){
    const link=d.createElement('button'); link.className='r3-archive'; link.type='button';
    link.innerHTML='<span>学习档案</span><small>学习统计 · 路径 · 成就</small><b>›</b>';
    link.addEventListener('click',()=>{ if(window.r3Archive) return window.r3Archive(); jClass(grid,'show-records'); link.setAttribute('aria-expanded',String(grid.classList.contains('show-records'))); });
    const hero=$('.home-b-hero',grid); if(hero){ hero.after(link); jCreate(link); }
  }
  for(const el of [...grid.children]){ if(el.classList && el.classList.contains('card') && el.innerText && el.innerText.includes('文化地图')) jClass(el,'r3-scene'); }
}

function reconcile(){
  if(state!=='active') return;
  if(!inScope()){ scheduleExit(); return; }
  apply(); mount();
}

/* Serialized, epoch-guarded reconcile entry (all observers/listeners funnel here). */
function queueReconcile(){
  if(reconcileQueued) return; reconcileQueued=true;
  const ep=epoch;
  queueMicrotask(()=>{ reconcileQueued=false; if(ep!==epoch||state!=='active') return;
    if(++reconcileRounds>3){ reconcileRounds=0; return; }  /* circuit breaker */
    reconcile();
  });
}
function onMainMutations(muts){
  if(state!=='active') return;
  for(const m of muts){ if(m.target!==d.body){ queueReconcile(); return; } }
}

/* ---------------- activate / deactivate ---------------- */
function activate(){
  if(state==='active'){ queueReconcile(); return; }
  if(!inScope()) return;
  state='active'; epoch++; reconcileRounds=0;
  snapFocus();
  apply(); mount();
  const main=$('#main');
  if(main){ mainObs=new MutationObserver(onMainMutations); mainObs.observe(main,{childList:true,subtree:true}); }
  jListen(d,'change',queueReconcile);
  jListen(d,'compositionstart',e=>{ if(e.target && e.target.closest && e.target.closest('#main')) composing=true; },true);
  jListen(d,'compositionend',()=>{ if(composing){ composing=false; queueReconcile(); } },true);
  restoreFocusScroll();
}
function deactivate(){
  if(state!=='active') return;
  if(composing){ /* never move nodes mid-IME-composition; retry on compositionend */
    d.addEventListener('compositionend',()=>deactivate(),{once:true}); return;
  }
  state='inactive'; epoch++;
  snapFocus();
  if(mainObs){ mainObs.takeRecords(); mainObs.disconnect(); mainObs=null; }
  /* settings-fold also restores the shared settings button; run its restore
     FIRST (one-line hook exposed by settings-fold-r16b.js) so this file's
     journal replay is the final word on the button's native state. */
  try{ if(typeof window.__dotSettingsFoldRestore==='function') window.__dotSettingsFoldRestore(); }catch(_){}
  const undos=journal.reverse(); journal=[]; marks=new WeakMap();
  for(const u of undos){ try{ u(); }catch(_){} }
  restoreFocusScroll();
}
function scheduleExit(){
  if(state!=='active'||exitTimer) return;
  const ep=epoch;
  exitTimer=setTimeout(()=>{ exitTimer=0; if(ep===epoch && state==='active' && !inScope()) deactivate(); },150);
}
function evaluate(){
  if(inScope()){ if(exitTimer){ clearTimeout(exitTimer); exitTimer=0; } activate(); }
  else if(state==='active') scheduleExit();
}

/* permanent minimal scope watchers (the switch itself) */
mq.addEventListener('change',evaluate);
new MutationObserver(evaluate).observe(d.documentElement,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});
if(d.readyState==='loading') d.addEventListener('DOMContentLoaded',evaluate,{once:true}); else evaluate();

window.dotApply=()=>{ if(state==='active') queueReconcile(); };
window.dotRefine=window.dotApply;
window.__dotHomeLifecycle={ activate, deactivate, get state(){ return state; }, get journalSize(){ return journal.length; } };
})();
