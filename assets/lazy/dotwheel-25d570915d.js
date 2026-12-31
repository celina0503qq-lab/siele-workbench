/* v106.7 unified utility fan (ONE instance shared by focus/studio/standard portrait).
   Replaces the two near-identical R5.3 wheel scripts (dotapp-wheel + dotcomp-wheel),
   whose twin 400ms ticks fought over body[data-r5-wheel] when both packs had loaded
   in one session (late sequential mount + attr fighting = the visible flicker).
   Mount condition (dot ruling 2026-12-31): portrait + width<=1080 + skin in
   {focus, studio, standard}, keyed on body[data-skinroot] (<=600) or
   body[data-skinwide] (601-1080). Updates are event-driven only (media-query
   change, html/body attribute observers, sync-chip mutation, lifecycle) — no
   polling interval, no node borrowing: the tray is created once and kept;
   leaving the condition only removes body[data-r5-wheel], which also restores
   the native sync/font floaters (their hide rules key on that attribute).
   v106.8: button class names aligned to the wheel CSS contract
   (.r5-wheel-item / .r5-wheel-toggle) — v106.7 built the buttons with
   classes no stylesheet matched, leaving them unstyled in normal flow
   (the right-edge vertical floater column seen on real devices).
   v106.8 (dot review): the R5.3 interaction contract is restored in full —
   same look, same REAL actions, only the lifecycle is new (the two old
   polling scripts stay retired):
   - font opens the native #fsPop directly (body[data-r5-font] + .open);
     it does NOT route through #fsDrag.click(), and the wheel stays open.
   - up/down scroll to the top/bottom of the current scroll surface
     (#r3sub scroller when present, else the window) — they are NOT
     section/page switchers.
   - open rotates the disc (--r5-turn +40deg per open), item clicks set
     the per-item rotation + tray[data-selected]; items are keyboard
     reachable only while open (tabIndex 0/-1); the toggle carries
     aria-expanded and swaps its label; Escape and outside pointerdown
     close the wheel (Escape refocuses the toggle); page changes close it.
   - cloud mirrors the sync chip: disabled when the chip is missing,
     hidden or the session is a guest; title/aria-label follow the chip
     text; data-status attention/ok/neutral follows the chip text; the
     action itself is the chip's own click (the original sync action). */
(function(){
'use strict';
if(window.__r5WheelBoot)return;window.__r5WheelBoot=1;
const d=document,root=d.documentElement;
const mq=matchMedia('(max-width:1080px) and (orientation:portrait)');
let tray=null,items={},turn=0,sequence=0,pageKey='';
const $=(s,r)=> (r||d).querySelector(s);
function family(){const v=root.dataset.animoView,st=root.dataset.animoStudio;if(v==='focus'&&st==='1')return 'studio';if(v==='focus')return 'focus';if(v==='standard')return 'standard';return '';}
function active(){const f=family();if(!f||!mq.matches||!d.body)return false;return d.body.dataset.skinroot===f||d.body.dataset.skinwide===f;}
function icon(name){return {'home':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg>','cloud':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 18.5h-11A4.5 4.5 0 1 1 7.6 9.7a6 6 0 0 1 11.5 1.6 3.8 3.8 0 0 1-1.6 7.2Z"/><path d="M12 12v8"/><path d="m9.5 15.5 2.5-2.5 2.5 2.5"/></svg>','font':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20 12 4l7 16"/><path d="M7.5 14h9"/></svg>','up':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5h14"/><path d="M12 20V8"/><path d="m7 13 5-5 5 5"/></svg>','down':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19h14"/><path d="M12 4v12"/><path d="m7 11 5 5 5-5"/></svg>','toggle':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h10"/><path d="M18 8h2"/><path d="M4 16h4"/><path d="M12 16h8"/><circle cx="16" cy="8" r="2"/><circle cx="10" cy="16" r="2"/></svg>'}[name]||''}
function make(cls,label,ic,tool){const b=d.createElement('button');b.type='button';b.className=cls;b.setAttribute('aria-label',label);if(tool){b.dataset.r5Tool=tool;b.tabIndex=-1;}b.innerHTML=icon(ic)+'<span>'+label+'</span>';return b}
function closeFont(){const p=$('#fsPop');if(p)p.classList.remove('open');if(d.body)d.body.removeAttribute('data-r5-font');}
function setOpen(v){
 if(!tray)return;
 const open=!!v;sequence++;
 tray.dataset.open=String(open);
 const tg=items.toggle;
 if(tg){tg.setAttribute('aria-expanded',String(open));tg.setAttribute('aria-label',open?'收起快捷工具盘':'展开快捷工具盘');tg.title=open?'收起快捷工具盘':'展开快捷工具盘';}
 Object.values(items).forEach(b=>{if(b&&b!==tg)b.tabIndex=open?0:-1;});
 if(!open){closeFont();tray.removeAttribute('data-selected');}
 else{turn+=40;tray.style.setProperty('--r5-turn',turn+'deg');}
}
function scrollToEnd(bottom){
 const sub=d.querySelector('#r3sub:not([hidden]) .r3sub-scroll');
 const smooth=!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(sub&&sub.scrollHeight>sub.clientHeight){sub.scrollTo({top:bottom?sub.scrollHeight:0,behavior:smooth?'smooth':'auto'});return;}
 window.scrollTo({top:bottom?d.documentElement.scrollHeight:0,behavior:smooth?'smooth':'auto'});
}
function act(k){
 if(!tray||tray.dataset.open!=='true')return;
 const order={home:90,cloud:135,font:180,up:225,down:270};
 if(order[k]!=null){turn=Math.ceil(turn/360)*360+order[k];tray.style.setProperty('--r5-turn',turn+'deg');tray.dataset.selected=k;}
 const seq=++sequence;
 const reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>{
  if(sequence!==seq||!tray||tray.dataset.open!=='true'||!active())return;
  if(k==='font'){const p=$('#fsPop');if(!p)return;if(d.body)d.body.setAttribute('data-r5-font','1');p.classList.add('open');return;}
  setOpen(false);
  if(k==='home'){const b=$('#navBTab [data-sec="main"]');if(b)b.click();else if(typeof window.go==='function')window.go('dash');}
  else if(k==='cloud'){const c=$('#wbSyncChip');if(c)c.click();}
  else if(k==='up'){scrollToEnd(false);}
  else if(k==='down'){scrollToEnd(true);}
 },reduced?0:210);
}
function initialize(){
 if(tray&&tray.isConnected)return;
 const old=$('#r5wheel');
 if(old){tray=old;items={home:$('.r5-home',tray),cloud:$('.r5-cloud',tray),font:$('.r5-font',tray),up:$('.r5-up',tray),down:$('.r5-down',tray),toggle:$('.r5-toggle',tray)};return;}
 tray=d.createElement('aside');tray.id='r5wheel';tray.setAttribute('aria-label','快捷工具');
 const disc=d.createElement('div');disc.className='r5-wheel-disc';disc.setAttribute('aria-hidden','true');tray.append(disc);
 items.home=make('r5-wheel-item r5-home','仪表盘','home','home');
 items.cloud=make('r5-wheel-item r5-cloud','云同步','cloud','cloud');
 items.font=make('r5-wheel-item r5-font','字号','font','font');
 items.up=make('r5-wheel-item r5-up','回顶部','up','up');
 items.down=make('r5-wheel-item r5-down','到底部','down','down');
 Object.values(items).forEach(b=>tray.append(b));
 items.toggle=make('r5-wheel-toggle r5-toggle','展开快捷工具盘','toggle','');
 items.toggle.setAttribute('aria-expanded','false');items.toggle.title='展开快捷工具盘';
 tray.append(items.toggle);d.body.append(tray);
 tray.addEventListener('click',e=>{
  if(!active())return;
  if(e.target.closest('.r5-wheel-toggle')){setOpen(tray.dataset.open!=='true');return;}
  const b=e.target.closest('[data-r5-tool]');
  if(!b||b.disabled||tray.dataset.open!=='true')return;
  act(b.dataset.r5Tool);
 });
}
function tick(){
 if(!d.body)return;
 if(active())initialize();
 if(!tray)return;
 const on=active();
 d.body.toggleAttribute('data-r5-wheel',on);
 if(on)d.body.dataset.r5Wheel='';else delete d.body.dataset.r5Wheel;
 if(!on){setOpen(false);return;}
 const pk=(d.body.dataset.page||'')+'|'+(d.body.dataset.r3sub||'')+'|'+location.hash;
 if(pk!==pageKey){pageKey=pk;setOpen(false);}
 const chip=$('#wbSyncChip');
 if(items.cloud){
  const chipVis=!!chip&&chip.style.display!=='none'&&!!chip.getClientRects().length;
  const dis=!chipVis||!!window.__guestActive;
  items.cloud.disabled=dis;items.cloud.setAttribute('aria-disabled',String(dis));
  const txt=dis?'登录后同步':((chip.textContent||'').trim()||chip.title||'云同步');
  items.cloud.title=txt;items.cloud.setAttribute('aria-label',txt);
  items.cloud.dataset.status=/失败|错误|未配置/.test(txt)?'attention':/已同步|成功/.test(txt)?'ok':'neutral';
 }
 if(items.font){const dis=!$('#fsPop');items.font.disabled=dis;items.font.setAttribute('aria-disabled',String(dis));}
}
function boot(){
 tick();
 try{mq.addEventListener('change',tick);}catch(_){ }
 try{new MutationObserver(tick).observe(root,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});}catch(_){ }
 try{new MutationObserver(tick).observe(d.body,{attributes:true,attributeFilter:['data-page','data-skinroot','data-skinwide','data-r3sub']});}catch(_){ }
 try{
  const chipObs=new MutationObserver(tick);
  const findChip=()=>{const c=$('#wbSyncChip');if(c){chipObs.observe(c,{subtree:true,characterData:true,attributes:true,attributeFilter:['disabled','aria-disabled','class']});return true;}return false;};
  if(!findChip()){const bodyObs=new MutationObserver(()=>{if(findChip())bodyObs.disconnect();});bodyObs.observe(d.body,{childList:true,subtree:true});}
 }catch(_){ }
 d.addEventListener('pointerdown',e=>{
  if(!tray||tray.dataset.open!=='true')return;
  const pop=$('#fsPop');
  if(tray.contains(e.target)||(pop&&pop.contains(e.target)))return;
  setOpen(false);
 },true);
 d.addEventListener('keydown',e=>{
  if(!tray||tray.dataset.open!=='true'||e.key!=='Escape')return;
  setOpen(false);
  if(items.toggle)items.toggle.focus();
 });
 window.addEventListener('hashchange',tick);
 d.addEventListener('visibilitychange',()=>{if(!d.hidden)tick();});
 setTimeout(tick,600);
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',boot);else boot();
window.addEventListener('load',tick);
})();
