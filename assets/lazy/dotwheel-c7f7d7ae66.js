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
   the native sync/font floaters (their hide rules key on that attribute). */
(function(){
'use strict';
if(window.__r5WheelBoot)return;window.__r5WheelBoot=1;
const d=document,root=d.documentElement;
const mq=matchMedia('(max-width:1080px) and (orientation:portrait)');
let tray=null,items={};
const $=(s,r)=> (r||d).querySelector(s);
function family(){const v=root.dataset.animoView,st=root.dataset.animoStudio;if(v==='focus'&&st==='1')return 'studio';if(v==='focus')return 'focus';if(v==='standard')return 'standard';return '';}
function active(){const f=family();if(!f||!mq.matches||!d.body)return false;return d.body.dataset.skinroot===f||d.body.dataset.skinwide===f;}
function icon(name){return {'home':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg>','cloud':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 18.5h-11A4.5 4.5 0 1 1 7.6 9.7a6 6 0 0 1 11.5 1.6 3.8 3.8 0 0 1-1.6 7.2Z"/><path d="M12 12v8"/><path d="m9.5 15.5 2.5-2.5 2.5 2.5"/></svg>','font':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20 12 4l7 16"/><path d="M7.5 14h9"/></svg>','up':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>','down':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>','toggle':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h10"/><path d="M18 8h2"/><path d="M4 16h4"/><path d="M12 16h8"/><circle cx="16" cy="8" r="2"/><circle cx="10" cy="16" r="2"/></svg>'}[name]||''}
function make(cls,label,ic,fn){const b=d.createElement('button');b.type='button';b.className=cls;b.setAttribute('aria-label',label);b.innerHTML=icon(ic)+'<span>'+label+'</span>';b.addEventListener('click',fn);return b}
function initialize(){
 if(tray&&tray.isConnected)return;
 const old=$('#r5wheel');if(old){tray=old;items={home:$('.r5-home',tray),cloud:$('.r5-cloud',tray),font:$('.r5-font',tray),up:$('.r5-up',tray),down:$('.r5-down',tray),toggle:$('.r5-toggle',tray)};return;}
 tray=d.createElement('aside');tray.id='r5wheel';tray.setAttribute('aria-label','快捷工具');
 const disc=d.createElement('div');disc.className='r5-wheel-disc';disc.setAttribute('aria-hidden','true');tray.append(disc);
 items.home=make('r5-btn r5-home','首页','home',()=>{setOpen(false);const b=$('#navBTab [data-sec="main"]');if(b)b.click();else if(typeof window.go==='function')window.go('dash');});
 items.cloud=make('r5-btn r5-cloud','云同步','cloud',()=>{setOpen(false);const c=$('#wbSyncChip');if(c)c.click();});
 items.font=make('r5-btn r5-font','字号','font',()=>{setOpen(false);const f=$('#fsDrag');if(f)f.click();});
 items.up=make('r5-btn r5-up','上一页','up',()=>move(-1));
 items.down=make('r5-btn r5-down','下一页','down',()=>move(1));
 Object.values(items).forEach(b=>tray.append(b));
 items.toggle=make('r5-btn r5-toggle','工具','toggle',()=>setOpen(tray.dataset.open!=='true'));
 tray.append(items.toggle);d.body.append(tray);
}
function setOpen(v){if(tray)tray.dataset.open=String(!!v)}
function pages(){const p=d.body?.dataset.page||'';const secs=[['dash','main'],['learn','learn'],['vocab','learn'],['grammar','learn'],['scene','learn'],['prons','learn'],['refine','learn'],['prac','prac'],['quiz','prac'],['frases','prac'],['writing','prac'],['speaking','prac'],['errors','prac'],['z4wb','prac'],['exam','exam'],['siele','exam'],['dele','exam'],['zhuan4','exam'],['me','me'],['member','me']];const hit=secs.find(x=>x[0]===p);return ['main','learn','prac','exam','me'].map(k=>({key:k,on:!!hit&&hit[1]===k}))}
function currentIndex(){const list=pages();return Math.max(0,list.findIndex(x=>x.on))}
function move(dir){const list=pages();let i=currentIndex()+dir;i=Math.max(0,Math.min(list.length-1,i));const b=$('#navBTab [data-sec="'+list[i].key+'"]');if(b)b.click()}
function tick(){
 if(!d.body)return;
 if(active())initialize();
 if(!tray)return;
 const on=active();
 d.body.toggleAttribute('data-r5-wheel',on);
 if(on)d.body.dataset.r5Wheel='';else delete d.body.dataset.r5Wheel;
 if(!on){setOpen(false);return;}
 const chip=$('#wbSyncChip');
 if(items.cloud){const dis=!chip||chip.disabled||chip.getAttribute('aria-disabled')==='true';items.cloud.disabled=dis;items.cloud.setAttribute('aria-disabled',String(dis));const txt=(chip?.textContent||'').trim();items.cloud.classList.toggle('is-off',/关闭|未开启|不可用/.test(txt));items.cloud.classList.toggle('is-on',/已开启|同步中|已同步/.test(txt));}
 if(items.font){const dis=!$('#fsPop');items.font.disabled=dis;items.font.setAttribute('aria-disabled',String(dis));d.body.toggleAttribute('data-r5-font',!!$('#fsPop'));}
 const list=pages(),idx=currentIndex();
 if(items.up)items.up.disabled=idx<=0;
 if(items.down)items.down.disabled=idx>=list.length-1;
 if(items.home)items.home.setAttribute('aria-current',list[0].on?'page':'false');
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
 window.addEventListener('hashchange',tick);
 d.addEventListener('visibilitychange',()=>{if(!d.hidden)tick();});
 setTimeout(tick,600);
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',boot);else boot();
window.addEventListener('load',tick);
})();
