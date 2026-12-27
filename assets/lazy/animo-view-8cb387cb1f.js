/* Appearance-only: device-local preference, not learning mode/session/cloud sync. */
(function(){
'use strict';
if(window.__animoAppearance)return;
var KEY='animo_ui_appearance_v1',root=document.documentElement,mode='standard',EXTRA=true;
try{if(['focus','studio'].includes(localStorage.getItem(KEY)))mode=localStorage.getItem(KEY)}catch(_){}
root.dataset.animoView='standard';
function unauthSurface(){
 return ['wbLanding','wbLoginOverlay'].some(function(id){var e=document.getElementById(id);if(!e)return false;var st=getComputedStyle(e);return st.display!=='none'&&st.visibility!=='hidden'&&e.getClientRects().length>0});
}
function syncEffective(){var active=unauthSurface()?'standard':mode;root.dataset.animoView=active==='studio'?'focus':active;root.dataset.animoStudio=active==='studio'?'1':'0';if(active!=='studio')root.dataset.studioDrawer='0'}
function labels(){
 document.querySelectorAll('[data-animo-view-toggle]').forEach(function(b){
  var next={standard:'focus',focus:'studio',studio:'standard'}[mode];var names={standard:'标准模式',focus:'简洁模式',studio:'专注模式'};b.setAttribute('aria-pressed',String(mode!=='standard'));b.setAttribute('aria-label','当前'+names[mode]+'，切换'+names[next]);b.title='切换'+names[next];b.querySelector('span').textContent=names[mode]+' ▾';
 });
 document.querySelectorAll('[data-animo-view-status]').forEach(function(el){el.textContent=({standard:'当前：标准 · 原有 Ánimo 视觉',focus:'当前：简洁 · 低装饰，保留全部功能',studio:'当前：专注 · 目录侧栏与中性内容区'})[mode]});
}
function apply(next,persist){
 mode=['focus','studio'].includes(next)?next:'standard';syncEffective();
 if(persist){try{localStorage.setItem(KEY,mode);localStorage.setItem(TSKEY,String(Date.now()))}catch(_){}clearTimeout(window.__animoUiSyncT);window.__animoUiSyncT=setTimeout(function(){try{if(window.__wbSyncEntitled&&window.__wbSyncEntitled()&&typeof cloudSync==='function'){var _p=cloudSync(true);if(_p&&_p.catch)_p.catch(function(){})}}catch(_){}},800)}
 labels();
 /* 换肤后问候区布局变了，词气泡按新位置重排避让，不压字不遮吉祥物 */
 try{requestAnimationFrame(function(){if(window.__glbPlaceBubbles)window.__glbPlaceBubbles()});
 setTimeout(function(){if(window.__glbPlaceBubbles)window.__glbPlaceBubbles()},240)}catch(_){}
 return mode;
}
function button(){
 var b=document.createElement('button');b.type='button';b.className='animo-view-toggle';b.dataset.animoViewToggle='1';
 b.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="3"/><path d="M6 7h8M6 10h8M6 13h5"/></svg><span></span>';
 b.addEventListener('click',function(e){e.stopPropagation();apply({standard:'focus',focus:'studio',studio:'standard'}[mode],true)});return b;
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
 var navNode=document.querySelector('.topnav #nav'),top=document.querySelector('.topnav');
 if(top&&navNode&&!top.querySelector('.studio-rail-toggle')){
   var rail=document.createElement('button');rail.type='button';rail.className='studio-rail-toggle';rail.setAttribute('aria-label','展开或收起功能目录');rail.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M5.5 8h1M5.5 12h1"/></svg>';
   rail.addEventListener('click',function(){if(innerWidth>=1050){root.dataset.studioCollapsed=root.dataset.studioCollapsed==='1'?'0':'1';rail.setAttribute('aria-expanded',String(root.dataset.studioCollapsed!=='1'))}else{root.dataset.studioDrawer=root.dataset.studioDrawer==='1'?'0':'1';rail.setAttribute('aria-expanded',String(root.dataset.studioDrawer==='1'))}});top.insertBefore(rail,navNode);
   navNode.addEventListener('click',function(e){if(e.target.closest('button.ni')){root.dataset.studioDrawer='0';rail.setAttribute('aria-expanded','false')}});
   document.addEventListener('keydown',function(e){if(e.key==='Escape')root.dataset.studioDrawer='0'});
 }
 var railState=top&&top.querySelector('.studio-rail-toggle');if(railState)railState.setAttribute('aria-expanded',String(innerWidth>=1050?root.dataset.studioCollapsed!=='1':root.dataset.studioDrawer==='1'));
 if(navNode&&root.dataset.animoStudio==='1'){
   navNode.querySelectorAll('button.ni').forEach(function(b){var label=b.querySelector('.lbl');if(label){b.title=label.textContent;b.setAttribute('aria-label',label.textContent+(b.querySelector('.dsc')?' · '+b.querySelector('.dsc').textContent.trim():''))}});
 }
}
var pending=false;function queue(){if(!pending){pending=true;requestAnimationFrame(function(){pending=false;mount()});}}
function init(){mount();var observer=new MutationObserver(queue);observer.observe(document.body,{childList:true});var main=document.getElementById('main');if(main)observer.observe(main,{childList:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.addEventListener('storage',function(e){if(e.key===KEY)apply(e.newValue,false)});
window.__animoAppearance={get:function(){return mode},set:function(v){return apply(v,true)},mount:mount};

/* Cross-device: appearance pref rides existing snapshot cloud sync.
   LWW by ts; guests/free (not entitled) stay device-local, zero cloud calls. */
var TSKEY='animo_ui_appearance_ts_v1';
function prefTs(){try{return Number(localStorage.getItem(TSKEY))||0}catch(_){return 0}}
function hookSync(){
 if(window.__animoAppearanceSyncHooked)return true;
 if(typeof wbSnap!=='function'||typeof mergeWbSnapshot!=='function')return false;
 window.__animoAppearanceSyncHooked=true;
 var _snap=wbSnap;
 wbSnap=function(){var c=_snap();try{c.uiAppearance={mode:mode,ts:prefTs()}}catch(_){}return c};
 if(typeof calcSig==='function'){var _sig=calcSig;calcSig=function(){return _sig()+'|ui:'+mode+':'+prefTs()}}
 var _merge=mergeWbSnapshot;
 mergeWbSnapshot=function(remote,ts){var r=_merge.apply(this,arguments);
  try{var u=remote&&remote.uiAppearance;
   if(u&&['standard','focus','studio'].indexOf(u.mode)>=0&&(Number(u.ts)||0)>prefTs()){
    apply(u.mode,false);
    try{localStorage.setItem(KEY,mode);localStorage.setItem(TSKEY,String(Number(u.ts)||0))}catch(_){}
   }}catch(_){}
  return r};
 return true;
}
if(!hookSync()){var hookTries=0,hookTimer=setInterval(function(){if(hookSync()||++hookTries>120)clearInterval(hookTimer)},500)}
})();
