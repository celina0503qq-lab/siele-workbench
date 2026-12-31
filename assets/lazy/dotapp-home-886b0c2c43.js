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
    const img=d.createElement('img'); img.className='dot-portrait'; img.alt=''; img.style.visibility='hidden'; /* v106.8 (dot review): starts EMPTY+hidden — at rest only a READY real model frame may show; never flash the toro species photo then swap. P6 fills src when a frame lands; model failure falls back to the native same-variant mascot element. */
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

/* v106.7 P6: greet-card mascot — live GLB with poster-frame discipline.
   The greet canvas (#glbMascot, index-owned GLB module) used to be CSS-hidden
   in this skin and replaced by a static photo. Now: while the user is not
   interacting, the canvas is display:none (the module's draw loop skips GL
   work when the canvas has no rects) and a captured render frame
   (canvas.toDataURL; the module creates the canvas with
   preserveDrawingBuffer:true) is shown in its place via the .dot-portrait
   img. A tap/drag on the opaque part of the poster wakes the live canvas and
   the gesture is forwarded to it (real pointerId, so the module's own
   pointer capture and rotate/jump handlers take over); after the gesture
   ends and things settle, a fresh frame is captured and the poster returns.
   Mascot switches flow through the same module (picker -> load(id) ->
   canvas.dataset.model), which this controller observes. Any failure here
   bows out and leaves the live canvas as-is. GLB load failure falls back to
   the module's own vector mascot of the same selected variant, never
   another mascot's model or image. */
(function(){
'use strict';
var d=document;
var drag=null,canvas=null,poster=null,mode='live',gesture=false,capT=0,alphaCtx=null,wired=false,capTries=0,posterUrl=null,capId=null,capDirty=true;
var p6Obs=[]; /* v106.8: wire() observers — disconnected on scope exit so nothing accumulates across skin/page switches */
var REDUCED=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* v106.8 scope guard: this controller belongs to the focus (simple) skin
   only. The pack script stays loaded across skin switches, so without a
   guard it kept enforcing poster mode in studio/standard — hiding the
   canvas inline while the greet rebuild removed the poster node, which
   made the mascot vanish there entirely. On scope exit it now restores
   the native presentation synchronously (same mutation task, pre-paint). */
var mq6=window.matchMedia&&matchMedia('(max-width: 600px) and (orientation:portrait)');
function inScopeP6(){return !!(mq6&&mq6.matches&&d.documentElement.dataset.animoView==='focus'&&d.documentElement.dataset.animoStudio!=='1');}
var selWaitSince=0;
function p6Cleanup(){
 clearTimeout(capT);gesture=false;selWaitSince=0;
 p6Obs.forEach(function(o){try{o.disconnect();}catch(e){}});p6Obs=[];
 if(canvas)canvas.__p6o=0; if(drag)drag.__p6w=0;
 if(drag){drag.classList.remove('dot-poster');drag.classList.remove('dot-fallback');}
 if(canvas&&mode==='poster')canvas.style.display='';
 if(poster)poster.style.visibility='hidden';
 mode='live';
}
/* The poster frame and the live canvas share ONE size: the user's saved
   mascot size (animo_mascot_size_v1 — the same value the size module puts
   on the canvas), falling back to the canvas's current rendered size.
   v106.7 CSS hardcoded the poster to 96px while the canvas ran at up to
   220px, so every poster<->live swap jumped ~2x; outside the focus CSS
   the blob frame also rendered at natural size (280px splash). */
function syncPosterSize(){
 /* v106.8 (dot review): ONE size variable — the greet slot itself (the
    drag box): 72x77 in the greet card, 64x64 under the <=380px rule, the
    user's saved size when placed (.fixed). Poster follows the box in
    both dimensions; the old saved-size-first chain let the poster drift
    from the slot the canvas now follows (canvas CSS is 100% of the box). */
 if(!poster||!poster.classList.contains('dot-poster-ready'))return;
 if(drag){var r=drag.getBoundingClientRect();
  if(r.width>0){poster.style.width=Math.round(r.width)+'px';poster.style.height=Math.round(r.height)+'px';drag.style.setProperty('--p6-px',Math.round(r.width)+'px');return;}}
 if(canvas&&canvas.getClientRects().length){var r2=canvas.getBoundingClientRect();
  if(r2.width>0){poster.style.width=Math.round(r2.width)+'px';poster.style.height=Math.round(r2.height)+'px';}}
}
/* Selected-first: the module loads the default mascot first, then the
   server's claimed variant; capturing/postering the default frame made
   the greet flash default-then-selected on every dashboard rebuild.
   While a claimed variant is known locally and the canvas still shows
   another model, defer the capture (bounded, so a stale cache cannot
   stall the poster forever). */
function selectedPending(){
 try{
  var c=JSON.parse(localStorage.getItem('animo_mascot_state_cache_v1')||'null');
  if(c&&c.claimed&&c.variant&&canvas&&canvas.dataset.model&&canvas.dataset.model!==c.variant)return c.variant;
 }catch(e){}
 return null;
}
function pickerOpen(){var p=d.getElementById('glbPicker'),o=d.getElementById('glbOnboard');return !!((p&&p.classList.contains('open'))||(o&&o.classList.contains('open')));}
function buildAlpha(url,cb){
 var img=new Image();
 img.onload=function(){try{var c=d.createElement('canvas');c.width=28;c.height=28;alphaCtx=c.getContext('2d');alphaCtx.drawImage(img,0,0,28,28);var data=alphaCtx.getImageData(0,0,28,28).data,op=0;for(var i=3;i<data.length;i+=4){if(data[i]>16)op++;}if(cb)cb(op>=16);}catch(e){alphaCtx=null;if(cb)cb(false);}};
 img.onerror=function(){if(cb)cb(false);};
 img.src=url;
}
function alphaAt(x,y){
 if(!alphaCtx||!poster)return 255;
 var r=poster.getBoundingClientRect();if(!r.width)return 255;
 var px=Math.max(0,Math.min(27,Math.floor((x-r.left)/r.width*28))),py=Math.max(0,Math.min(27,Math.floor((y-r.top)/r.height*28)));
 try{return alphaCtx.getImageData(px,py,1,1).data[3];}catch(e){return 255;}
}
var capRetries=0,capBusy=false;
function capture(){
 /* Async capture (toBlob): the PNG encode/readback of a WebGL canvas must not
    stall the main thread — a synchronous toDataURL cost ~0.4s under software
    GL in the rig. The blob lands when ready and only then swaps to poster;
    a stale capture (model or node changed meanwhile) is discarded.
    The frame is validated before it is accepted: a capture taken before the
    module's first draw of a (new) model is transparent — those are rejected
    and retried after a brief visible window so the module can draw. While
    the canvas is hidden the module does not draw, so a hidden canvas is
    shown for one short beat first (preserveDrawingBuffer keeps the frame
    readable once hidden again). */
 if(!inScopeP6())return false;
 if(!canvas||!canvas.dataset.model)return false;
 var node=canvas,id=canvas.dataset.model;
 if(capBusy)return true;
 if(!node.getClientRects().length){
  /* Canvas is CSS-hidden by default in this skin (the v106.6 discipline —
     a live canvas software-renders per frame). Show it for one short beat
     so the module draws the current model, then capture while visible;
     toPoster() hides it again on success. The species photo is masked
     during the beat so the two never stack. */
  if(!poster.classList.contains('dot-poster-ready'))poster.style.visibility='hidden'; /* v106.9: only the species photo is masked during the beat — a READY captured frame stays visible (re-capture beats under a stale claim cache otherwise kept the mascot invisible for seconds at a time) */
  node.style.display='block';
  setTimeout(function(){if(canvas===node&&canvas.dataset.model===id){capture();}},160);
  return true;
 }
 capBusy=true;
 setTimeout(function(){capBusy=false;},3000);
 var done=function(url){
  capBusy=false;
  if(!url)return;
  if(canvas!==node||canvas.dataset.model!==id){try{URL.revokeObjectURL(url);}catch(e){}return;}
  if(gesture||pickerOpen()){try{URL.revokeObjectURL(url);}catch(e){}return;}
  buildAlpha(url,function(ok){
   if(canvas!==node||canvas.dataset.model!==id){try{URL.revokeObjectURL(url);}catch(e){}return;}
   if(!ok){
    if(capRetries<3){capRetries++;node.style.display='block';setTimeout(function(){if(canvas===node&&canvas.dataset.model===id){capture();}},160);}
    else{poster.style.visibility='';}
    return;
   }
   capRetries=0;
   if(posterUrl)try{URL.revokeObjectURL(posterUrl);}catch(e){}
   posterUrl=url;capId=id;capDirty=false;poster.src=url;poster.classList.add('dot-poster-ready');poster.style.visibility='';syncPosterSize();toPoster();
  });
 };
 if(node.toBlob){
  try{node.toBlob(function(blob){if(blob){done(URL.createObjectURL(blob));}else{captureSync(node,id,done);}},'image/png');return true;}catch(e){}
 }
 captureSync(node,id,done);
 return true;
}
function captureSync(node,id,done){
 try{
  var u=node.toDataURL('image/png');
  if(u&&u.length>1000){done(u);}
 }catch(e){}
}
function toPoster(){
 if(!inScopeP6())return;
 if(gesture||mode==='fallback')return;
 syncPosterSize();
 if(!poster.classList.contains('dot-poster-ready'))return;
 drag.classList.add('dot-poster');mode='poster';
 poster.style.visibility='';
 /* Inline display, not just the class: the skin's own refine pass can strip
    classes from the greet subtree at any time, and a class-only hide left
    the canvas live — the module then software-rendered 13.5k tris per frame
    indefinitely (regression S1: +93s of long tasks in the 90s idle watch). */
 if(canvas)canvas.style.display='none';
}
function toLive(){
 if(mode==='live')return;
 drag.classList.remove('dot-poster');mode='live';
 if(canvas)canvas.style.display='block';
 if(poster)poster.style.visibility='hidden';
}
function settle(ms){
 if(!inScopeP6())return;
 clearTimeout(capT);
 capT=setTimeout(function(){
  if(!inScopeP6())return;
  if(gesture||pickerOpen())return;
  var st=window.__glbState||{};
  if(st.fallback){fallbackNative();return;}
  if(selectedPending()){
   if(!selWaitSince)selWaitSince=Date.now();
   if(Date.now()-selWaitSince<5000){settle(500);return;}
  } else selWaitSince=0;
  if(canvas&&canvas.dataset.model){
   capTries=0;
   /* Already holding a frame for this exact model and no gesture since:
      re-assert poster mode only — never recapture. Dashboard re-renders
      (refine) may strip the class or swap the poster node; recapturing on
      every strip was a ~1s toBlob loop (seeded-dash diagnosis 2026-12-31). */
   if(capId===canvas.dataset.model&&!capDirty&&posterUrl){
    if(poster.src!==posterUrl){poster.src=posterUrl;poster.classList.add('dot-poster-ready');buildAlpha(posterUrl);}
    toPoster();return;
   }
   capture();
  }
  else if(capTries<3){capTries++;settle(900);}
 },ms||600);
}
/* GLB failed: the module itself falls back to the vector mascot of the same
   selected variant (#dashMascot12) — un-hide it in this skin and keep the
   portrait img out. Never another mascot's model or photo. */
function fallbackNative(){
 drag.classList.add('dot-fallback');mode='fallback';
}
function wake(e){
 /* dot P6 spec: tap starts the live model, horizontal drags rotate, vertical
    drags stay with page scroll (poster uses touch-action:pan-y and the real
    event is never swallowed); reduced-motion stays static. */
 if(REDUCED)return;
 if(mode!=='poster'||!canvas||pickerOpen())return;
 if(e.target&&e.target.closest&&e.target.closest('button')&&e.target!==poster)return;
 var r=poster.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
 if(alphaAt(e.clientX,e.clientY)<128)return;
 toLive();gesture=true;
 try{
  canvas.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType||'touch',isPrimary:true,button:0}));
 }catch(err){}
}
function wire(){
 /* Per-node wiring: the greet subtree is rebuilt by dashboard re-renders, so
    wiring latches onto node identity (dataset flags), never a global flag —
    a replaced canvas/drag gets wired when find() sees the new nodes. */
 if(!drag||!canvas||!poster)return;
 if(!drag.__p6w){drag.__p6w=1;drag.addEventListener('pointerdown',wake,true);}
 if(!canvas.__p6o){canvas.__p6o=1;const o2=new MutationObserver(function(){
   if(!inScopeP6())return; /* v106.8: never re-poster outside the focus skin (this branch undid p6Cleanup after skin switches) */
   /* The module re-shows the canvas when it (re)loads a model; while in
      poster mode re-hide inline at once (a no-change set fires no further
      mutation, so this cannot self-loop). A model change marks the held
      frame dirty and re-captures fast: every second the canvas stays live
      before capture is a second of per-frame software GL in the rig —
      the original 700-1000ms settle delays were the chain-freeze source. */
   if(mode==='poster'&&canvas.style.display!=='none')canvas.style.display='none';
   if(canvas.dataset.model&&canvas.dataset.model!==capId){capDirty=true;settle(60);}
   else if(canvas.dataset.model&&canvas.dataset.model===capId&&posterUrl&&!capDirty){
    /* Synchronous poster restore — no settle delay to starve. */
    if(poster.src!==posterUrl){poster.src=posterUrl;poster.classList.add('dot-poster-ready');buildAlpha(posterUrl);}
    toPoster();
   }
   else{capTries=0;settle(700);}
  }); o2.observe(canvas,{attributes:true,attributeFilter:['data-model','style']}); p6Obs.push(o2);}
 if(!wired){wired=true;
  window.addEventListener('pointerup',function(){if(gesture){gesture=false;capDirty=true;settle(1200);}},true);
  window.addEventListener('pointercancel',function(){if(gesture){gesture=false;capDirty=true;settle(600);}},true);
  ['glbPicker','glbOnboard'].forEach(function(id){
   var el=d.getElementById(id);if(!el)return;
   const op=new MutationObserver(function(){if(!pickerOpen())settle(700);});op.observe(el,{attributes:true,attributeFilter:['class']});p6Obs.push(op);
  });
 }
 settle(300);
}
function find(){
 if(!inScopeP6()){p6Cleanup();return;}
 var nd=d.getElementById('dashMascotDrag');if(!nd)return;
 var nc=d.getElementById('glbMascot');
 var np=nd.querySelector('.dot-portrait');
 if(!nc){
  /* v106.8: WebGL unavailable — the module removed its canvas and set the
     svg fallback state; the capture path never engages without a canvas,
     so land .dot-fallback here or the greet mascot stays CSS-hidden
     (dotapp-home hides #dashMascot12 until .dot-fallback arrives). */
  if(window.__glbState&&window.__glbState.fallback==='svg'){nd.classList.add('dot-fallback');return;}
  /* v106.9: canvas not created YET (greet rebuild mid-flight — the module
     builds its canvas after the drag box). Put the held frame on the
     fresh img at once so the mascot is present for the whole rebuild;
     when the canvas lands, the swap branch hides it behind this frame. */
  if(np&&capId&&posterUrl){
   if(np.src!==posterUrl){np.src=posterUrl;np.classList.add('dot-poster-ready');buildAlpha(posterUrl);}
   nd.classList.add('dot-poster');mode='poster';drag=nd;poster=np;
  }
  return;
 }
 if(!np)return;
 if(nc!==canvas||nd!==drag||np!==poster){
  drag=nd;canvas=nc;poster=np;capTries=0;
  /* Node swap alone is not a state change. v106.9: a held frame for the
     standing selection goes onto the fresh img AT ONCE (model attr empty
     or already matching) and only then is the canvas pre-hidden — the
     mascot is never absent across a rebuild. v106.8 asserted poster mode
     + pre-hid the canvas while the fresh img was still empty whenever
     the model attr had not landed yet, so every dashboard rebuild and
     skin re-entry opened an absence window as long as the model reload
     (or the selected-pending defer) took — owner frames 2026-12-31
     22:39 (tap -> jump -> mascot gone). If the fresh canvas already
     carries a DIFFERENT model, stay live: the canvas observer marks the
     held frame dirty and the capture path re-frames from the visible
     canvas. No frame held yet: stay live (native first-load). */
  if(capId&&posterUrl&&(!nc.dataset.model||nc.dataset.model===capId)){
   nc.style.display='none';
   if(np.src!==posterUrl){np.src=posterUrl;np.classList.add('dot-poster-ready');buildAlpha(posterUrl);}
   nd.classList.add('dot-poster');mode='poster';
  } else { mode='live'; }
 }
 if(poster&&drag&&drag.classList.contains('dot-poster')&&poster.classList.contains('dot-poster-ready')&&poster.style.visibility==='hidden')poster.style.visibility=''; /* v106.9: only un-hide while poster mode is asserted on the box — the old mode!=='poster' condition also undid toLive()'s hide, leaving the 53px portrait ghost visible next to the live canvas after every wake */
 syncPosterSize();
 wire();
}
new MutationObserver(find).observe(d.documentElement,{childList:true,subtree:true});
new MutationObserver(function(){if(inScopeP6())find();else p6Cleanup();}).observe(d.documentElement,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});
if(mq6&&mq6.addEventListener)mq6.addEventListener('change',function(){if(inScopeP6())find();else p6Cleanup();});
find();
})();
