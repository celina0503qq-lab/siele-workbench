/* Appearance-only: device-local preference, not learning mode/session/cloud sync. */
(function(){
'use strict';
if(window.__animoAppearance)return;
var KEY='animo_ui_appearance_v1',root=document.documentElement,mode='standard',EXTRA=true;
try{if(localStorage.getItem(KEY)==='focus')mode='focus'}catch(_){}
root.dataset.animoView='standard';
function unauthSurface(){
 return ['wbLanding','wbLoginOverlay'].some(function(id){var e=document.getElementById(id);if(!e)return false;var st=getComputedStyle(e);return st.display!=='none'&&st.visibility!=='hidden'&&e.getClientRects().length>0});
}
function syncEffective(){root.dataset.animoView=unauthSurface()?'standard':mode}
function labels(){
 document.querySelectorAll('[data-animo-view-toggle]').forEach(function(b){
  var on=mode==='focus';b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'当前简洁模式，切换标准模式':'当前标准模式，切换简洁模式');
  b.title=on?'恢复标准模式':'切换简洁模式';b.querySelector('span').textContent=on?'标准模式':'简洁模式';
 });
 document.querySelectorAll('[data-animo-view-status]').forEach(function(el){el.textContent=mode==='focus'?'当前：简洁 · 低装饰，保留全部功能':'当前：标准 · 原有 Ánimo 视觉'});
}
function apply(next,persist){
 mode=next==='focus'?'focus':'standard';syncEffective();
 if(persist)try{localStorage.setItem(KEY,mode)}catch(_){}
 labels();
 /* 换肤后问候区布局变了，词气泡按新位置重排避让，不压字不遮吉祥物 */
 try{requestAnimationFrame(function(){if(window.__glbPlaceBubbles)window.__glbPlaceBubbles()});
 setTimeout(function(){if(window.__glbPlaceBubbles)window.__glbPlaceBubbles()},240)}catch(_){}
 return mode;
}
function button(){
 var b=document.createElement('button');b.type='button';b.className='animo-view-toggle';b.dataset.animoViewToggle='1';
 b.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="3"/><path d="M6 7h8M6 10h8M6 13h5"/></svg><span></span>';
 b.addEventListener('click',function(e){e.stopPropagation();apply(mode==='focus'?'standard':'focus',true)});return b;
}
var watchedSurfaces=new WeakSet(),surfaceObserver=new MutationObserver(function(){syncEffective();labels()});
function mount(){
 ['wbLanding','wbLoginOverlay'].forEach(function(id){var el=document.getElementById(id);if(el&&!watchedSurfaces.has(el)){watchedSurfaces.add(el);surfaceObserver.observe(el,{attributes:true,attributeFilter:['style','class','hidden']})}});
 syncEffective();
 var nav=document.querySelector('.topnav');if(nav&&!nav.querySelector('[data-animo-view-toggle]')){var anchor=nav.querySelector('#mpTopBtn');nav.insertBefore(button(),anchor||null);}
 var drop=document.getElementById('mpDrop');if(EXTRA&&drop&&!drop.querySelector('[data-animo-view-toggle]')){var db=button();db.classList.add('mpd-row');var head=drop.querySelector('.mpd-head');if(head)head.insertAdjacentElement('afterend',db);else drop.prepend(db);}
 var mine=document.querySelector('#main .mp');if(EXTRA&&mine&&!mine.querySelector('[data-animo-view-panel]')){
  var block=document.createElement('section');block.className='animo-view-panel';block.dataset.animoViewPanel='1';
  var copy=document.createElement('div');copy.innerHTML='<strong>界面外观 · Apariencia</strong><small data-animo-view-status></small>';block.append(copy,button());
  var existing=mine.querySelector('.mp-mode');var card=existing&&existing.closest('.mp-card');
  if(card&&card.parentNode===mine)card.insertAdjacentElement('afterend',block);else mine.prepend(block);
 }
 labels();
}
var pending=false;function queue(){if(!pending){pending=true;requestAnimationFrame(function(){pending=false;mount()});}}
function init(){mount();var observer=new MutationObserver(queue);observer.observe(document.body,{childList:true});var main=document.getElementById('main');if(main)observer.observe(main,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.addEventListener('storage',function(e){if(e.key===KEY)apply(e.newValue,false)});
window.__animoAppearance={get:function(){return mode},set:function(v){return apply(v,true)},mount:mount};
})();
