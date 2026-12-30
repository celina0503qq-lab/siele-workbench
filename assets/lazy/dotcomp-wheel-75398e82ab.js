/* dotcomp wheel (studio/standard) · R5.3 · portrait concise App utility fan; native functions remain authoritative. */
(function(){
'use strict';
const d=document, id=s=>d.getElementById(s), root=d.documentElement;
const mq=matchMedia('(max-width:600px) and (orientation:portrait)');
let tray,open=false,currentPageKey='',lastSyncText='',turn=0,sequence=0;
const glyphs={
 home:'<path d="M3 10.5 12 3l9 7.5v9a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/>',
 cloud:'<path d="M6 17a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 17 9a4 4 0 0 1 .5 8H6z"/><path d="m9 12 3-3 3 3m-3-3v7"/>',
 font:'<path d="m5 19 6.5-15L18 19M8 13h7M19 8h4m-2-2v4"/>',
 up:'<path d="M5 5h14M12 20V8m-5 5 5-5 5 5"/>',
 down:'<path d="M5 19h14M12 4v12m-5-5 5 5 5-5"/>',
 tools:'<circle cx="12" cy="12" r="2.8"/><circle cx="12" cy="4.8" r="1.4"/><circle cx="19.2" cy="12" r="1.4"/><circle cx="12" cy="19.2" r="1.4"/><circle cx="4.8" cy="12" r="1.4"/>'
};
const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[k]+'</svg>';
function active(){const v=root.dataset.animoView,st=root.dataset.animoStudio;return mq.matches&&((v==='focus'&&st==='1')||v==='standard')&&!!d.body?.dataset.skinroot}
function cmd(k,label){return '<button type="button" class="r5-wheel-item r5-'+k+'" data-r5-tool="'+k+'" aria-label="'+label+'">'+svg(k)+'<span>'+label+'</span></button>'}
function closeFont(){id('fsPop')?.classList.remove('open');d.body?.removeAttribute('data-r5-font')}
function setOpen(v){sequence++;open=!!v;if(!tray)return;tray.dataset.open=open?'true':'false';tray.querySelector('.r5-wheel-toggle').setAttribute('aria-expanded',String(open));tray.querySelector('.r5-wheel-toggle').setAttribute('aria-label',open?'收起快捷工具盘':'展开快捷工具盘');tray.querySelector('.r5-wheel-toggle').title=open?'收起快捷工具盘':'展开快捷工具盘';tray.querySelectorAll('.r5-wheel-item').forEach(b=>b.tabIndex=open?0:-1);if(!open){closeFont();tray.removeAttribute('data-selected')}else{turn+=40;tray.style.setProperty('--r5-turn',turn+'deg')}}
function scrollToEnd(bottom){const sub=d.querySelector('#r3sub:not([hidden]) .r3sub-scroll');if(sub&&sub.scrollHeight>sub.clientHeight){sub.scrollTo({top:bottom?sub.scrollHeight:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return}window.scrollTo({top:bottom?d.documentElement.scrollHeight:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function initialize(){
 if(tray)return;
 tray=d.createElement('aside');tray.id='r5wheel';tray.setAttribute('aria-label','快捷工具盘');
 tray.innerHTML='<div class="r5-wheel-disc" aria-hidden="true"></div><div class="r5-wheel-items">'+cmd('home','仪表盘')+cmd('cloud','云同步')+cmd('font','字号')+cmd('up','回顶部')+cmd('down','到底部')+'</div><button class="r5-wheel-toggle" type="button" aria-expanded="false" aria-label="展开快捷工具盘">'+svg('tools')+'<span>工具</span></button>';
 d.body.append(tray);setOpen(false);
 tray.addEventListener('click',e=>{
  if(!active())return;
  if(e.target.closest('.r5-wheel-toggle')){setOpen(!open);return}
  const b=e.target.closest('[data-r5-tool]');if(!b||!open||b.disabled)return;
  const k=b.dataset.r5Tool;
  const order={home:90,cloud:135,font:180,up:225,down:270};turn=Math.ceil(turn/360)*360+order[k];tray.style.setProperty('--r5-turn',turn+'deg');tray.dataset.selected=k;
  const seq=++sequence;
  setTimeout(()=>{if(sequence!==seq||!open||!active())return;
   if(k==='font'){const p=id('fsPop');if(!p)return;d.body.setAttribute('data-r5-font','1');p.classList.add('open');return}
   setOpen(false);
   if(k==='home'){const t=d.querySelector('#navBTab [data-sec=main]');if(t)t.click();else window.go?.('dash')}
   else if(k==='cloud'){id('wbSyncChip')?.click()}
   else if(k==='up'||k==='down'){scrollToEnd(k==='down')}
  },matchMedia('(prefers-reduced-motion:reduce)').matches?0:210);
 });
 d.addEventListener('pointerdown',e=>{if(open&&!tray.contains(e.target)&&!id('fsPop')?.contains(e.target))setOpen(false)},true);
 d.addEventListener('keydown',e=>{if(open&&e.key==='Escape'){setOpen(false);tray.querySelector('.r5-wheel-toggle').focus()}});
}
function tick(){
 if(!d.body)return;initialize();const on=active();
 if(!on){if(d.body.hasAttribute('data-r5-wheel')){d.body.removeAttribute('data-r5-wheel');setOpen(false)}return}
 if(!d.body.hasAttribute('data-r5-wheel'))d.body.setAttribute('data-r5-wheel','1');
 const pg=(d.body.dataset.page||'')+'|'+(d.body.dataset.r3sub||'')+'|'+location.hash;if(pg!==currentPageKey){currentPageKey=pg;setOpen(false)}
 const sync=id('wbSyncChip'),cb=tray.querySelector('[data-r5-tool=cloud]');
 const can=!!sync&&sync.style.display!=='none'&&!window.__guestActive;cb.disabled=!can;
 const txt=can?(sync.innerText||sync.title||'云同步'):'登录后同步';
 if(lastSyncText!==txt){lastSyncText=txt;cb.title=txt;cb.setAttribute('aria-label',txt);cb.dataset.status=/失败|错误|未配置/.test(txt)?'attention':/已同步|成功/.test(txt)?'ok':'neutral'}
 const fb=tray.querySelector('[data-r5-tool=font]');fb.disabled=!id('fsPop');
 /* Avoid covering native full-screen overlays and claim dialogs. */
}
function loop(){try{tick()}catch(e){console.warn('R5 utility wheel',e)}}
if(d.body)loop();else d.addEventListener('DOMContentLoaded',loop,{once:true});
setInterval(loop,400);mq.addEventListener?.('change',loop);
})();
