/* Appearance-only: device-local preference, not learning mode/session/cloud sync. */
(function(){
'use strict';
if(window.__animoAppearance)return;
var KEY='animo_ui_appearance_v1',root=document.documentElement,mode='standard',EXTRA=true;
try{if(['focus','studio','journal'].includes(localStorage.getItem(KEY)))mode=localStorage.getItem(KEY)}catch(_){}
root.dataset.animoView='standard';
function unauthSurface(){
 return ['wbLanding','wbLoginOverlay'].some(function(id){var e=document.getElementById(id);if(!e)return false;var st=getComputedStyle(e);return st.display!=='none'&&st.visibility!=='hidden'&&e.getClientRects().length>0});
}
function syncEffective(){var active=unauthSurface()?'standard':mode;if(active==='journal'&&!journalEntitled())active='standard';if(previewOn&&isDashRoute())active='journal';root.dataset.animoView=active==='studio'?'focus':active;root.dataset.animoStudio=active==='studio'?'1':'0';if(active==='journal')root.dataset.skin='journal';else if(root.dataset.skin==='journal')delete root.dataset.skin;if(active!=='studio')root.dataset.studioDrawer='0';journalDecor()}
function labels(){
 document.querySelectorAll('[data-animo-view-toggle]').forEach(function(b){
  var next={standard:'focus',focus:'studio',studio:'journal',journal:'standard'}[mode];var names={standard:'标准模式',focus:'简洁模式',studio:'专注模式',journal:'手账风'};b.setAttribute('aria-pressed',String(mode!=='standard'));b.setAttribute('aria-label','当前'+names[mode]+'，点击选择外观');b.title='选择外观（当前'+names[mode]+'）';b.setAttribute('aria-haspopup','menu');if(!menuEl||menuAnchor!==b)b.setAttribute('aria-expanded','false');b.querySelector('span').textContent=names[mode]+' ▾';
 });
 document.querySelectorAll('[data-animo-view-status]').forEach(function(el){el.textContent=({standard:'当前：标准 · 原有 Ánimo 视觉',focus:'当前：简洁 · 低装饰，保留全部功能',studio:'当前：专注 · 目录侧栏与中性内容区',journal:'当前：手账 · 杏色午后'})[mode]+' · '+syncCaliberText()});
}
function apply(next,persist){
 var previous=mode;
 if(persist&&['focus','studio','journal'].includes(next)&&!canUseSkin(next)){
  var _c=skinCfg(next);
  if(_c&&_c.on===false){try{window.dispatchEvent(new CustomEvent('animo:skinOff',{detail:{skin:next}}))}catch(_){}}
  else if(userTier()==='guest'){try{window.dispatchEvent(new CustomEvent('animo:skinGuest',{detail:{skin:next}}))}catch(_){}}
  else{openSkinCarousel(next)}
  labels();closeMenu();return mode;
 }
 mode=['focus','studio','journal'].includes(next)?next:'standard';syncEffective();
 if(persist&&previous!==mode){try{localStorage.setItem(KEY,mode);localStorage.setItem(TSKEY,String(Math.max(Date.now(),prefTs()+1)))}catch(_){}clearTimeout(window.__animoUiSyncT);window.__animoUiSyncT=setTimeout(function(){try{if(window.__wbSyncEntitled&&window.__wbSyncEntitled()&&typeof window.__animoQueueAppearanceSync==='function')window.__animoQueueAppearanceSync();}catch(_){}},800)}
 labels();closeMenu();journalDecor();
 /* 换肤后问候区布局变了，词气泡按新位置重排避让，不压字不遮吉祥物 */
 try{requestAnimationFrame(function(){if(window.__glbPlaceBubbles)window.__glbPlaceBubbles()});
 setTimeout(function(){if(window.__glbPlaceBubbles)window.__glbPlaceBubbles()},240)}catch(_){}
 return mode;
}


/* ===== Dashboard single-page preview (no persist, no sync) + locked carousel ===== */
var previewOn=false;
function isDashRoute(){var h=location.hash||'';return h===''||h==='#'||h==='#dash'}
function openSkinCarousel(skin){
 try{
  if(window.__animoSkinPreview){window.__animoSkinPreview.open(skin);return}
  var sc=document.createElement('script');sc.id='animoSkinPreviewScript';sc.src=new URL('animo-skin-preview-7b499447f10e.js',journalBase).href;sc.async=true;
  sc.onload=function(){if(window.__animoSkinPreview)window.__animoSkinPreview.open(skin)};
  document.head.appendChild(sc);
 }catch(_){}
}
function enterJournalPreview(){
 var c=skinCfg('journal');if(!c||c.on===false||c.preview===false)return;
 if(canUseSkin('journal'))return;
 previewOn=true;syncEffective();journalDecor();showPreviewChip();
 try{window.scrollTo(0,0)}catch(_){}
}
function exitJournalPreview(){
 if(!previewOn)return;previewOn=false;hidePreviewChip();syncEffective();journalDecor();
}
function showPreviewChip(){
 hidePreviewChip();
 if(!document.getElementById('animoPreviewChipStyle')){
  var st=document.createElement('style');st.id='animoPreviewChipStyle';
  st.textContent='@media (max-width:560px){#animoPreviewChip .apc-detail{display:none}}';
  document.head.appendChild(st);
 }
 var chip=document.createElement('div');chip.id='animoPreviewChip';
 chip.setAttribute('style','position:fixed;top:14px;right:14px;z-index:10006;display:flex;align-items:center;gap:10px;background:rgba(255,252,247,.96);border:1px solid #E5CDB9;border-radius:999px;padding:7px 8px 7px 14px;box-shadow:0 12px 32px rgba(120,90,60,.22);font-size:12.5px;color:#6B4A35');
 chip.innerHTML='<span class="apc-label"><b>手账风预览</b><span class="apc-detail"> · 只看仪表盘这一页，不保存不切换</span></span>';
 var btn=document.createElement('button');btn.type='button';btn.textContent='退出预览';
 btn.setAttribute('style','border:0;border-radius:999px;background:#B4703F;color:#FFF8F0;padding:6px 12px;cursor:pointer;font-size:12.5px');
 btn.addEventListener('click',function(){exitJournalPreview()});
 chip.appendChild(btn);document.body.appendChild(chip);
 reservePreviewBand(chip);
}
var _apcPrevPad=null;
function reservePreviewBand(chip){
 try{
  if(_apcPrevPad===null)_apcPrevPad=document.body.style.paddingTop||'';
  document.documentElement.classList.add('animo-preview-on');
  requestAnimationFrame(function(){
   if(!document.getElementById('animoPreviewChip'))return;
   document.body.style.paddingTop=(chip.offsetHeight+22)+'px';
  });
 }catch(_){}
}
function releasePreviewBand(){
 try{
  document.documentElement.classList.remove('animo-preview-on');
  if(_apcPrevPad!==null){document.body.style.paddingTop=_apcPrevPad;_apcPrevPad=null}
 }catch(_){}
}
function hidePreviewChip(){var c=document.getElementById('animoPreviewChip');if(c)c.remove();releasePreviewBand()}
function maybePreviewEntry(){
 var old=document.querySelector('.journal-preview-entry');
 var ok=isDashRoute()&&!canUseSkin('journal')&&skinCfg('journal').on!==false&&skinCfg('journal').preview!==false;
 if(old){if(!ok)old.remove();else return}
 if(!ok)return;
 var grid=document.querySelector('#main .home-grid');if(!grid||grid.querySelector('.journal-preview-entry'))return;
 var card=document.createElement('article');card.className='journal-preview-entry';
 card.setAttribute('style','position:relative;border:1.5px dashed #D9B98F;border-radius:20px;padding:18px 20px;background:linear-gradient(150deg,#FDF9F2,#F7EBD9);color:#5A4232;cursor:pointer');
 card.setAttribute('role','button');card.setAttribute('tabindex','0');
 card.innerHTML='<span style="position:absolute;top:12px;right:14px;background:#B4703F;color:#FFF8F0;font-size:11px;border-radius:999px;padding:3px 9px">预览</span>'
  +'<div style="font-size:15px;font-weight:700;margin-bottom:6px">手账风 · 杏色午后</div>'
  +'<div style="font-size:12.5px;line-height:1.7">先在仪表盘这一页看看效果。预览不保存、不切换，离开仪表盘就恢复现在的皮肤。</div>'
  +'<div style="font-size:12.5px;margin-top:8px;color:#B4703F;font-weight:700">点这里预览 →</div>';
 card.addEventListener('click',function(){enterJournalPreview()});
 card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();enterJournalPreview()}});
 grid.appendChild(card);
}
window.addEventListener('hashchange',function(){if(previewOn&&!isDashRoute())exitJournalPreview();maybePreviewEntry()});

/* Appearance menu: three explicit options; select/outside/Escape closes.
   Footer states the sync caliber (entitled follow account, else local). */
var menuEl=null,menuAnchor=null;
function syncCaliberText(){try{return (window.__wbSyncEntitled&&window.__wbSyncEntitled())?'偏好随账号跨设备同步':'偏好只存本机 · 云同步权益账号跨设备跟随'}catch(_){return '偏好只存本机 · 云同步权益账号跨设备跟随'}}
function closeMenu(){if(menuEl){menuEl.remove();menuEl=null}if(menuAnchor){menuAnchor.setAttribute('aria-expanded','false');menuAnchor=null}}
function ensureMenuStyle(){if(document.getElementById('animoViewMenuStyle'))return;var st=document.createElement('style');st.id='animoViewMenuStyle';
 st.textContent='#animoViewMenu{position:fixed;z-index:10003;width:248px;max-width:calc(100vw - 20px);background:#fff;border:1px solid #e7e2ee;border-radius:14px;box-shadow:0 18px 44px rgba(58,43,75,.16);padding:6px;box-sizing:border-box}'
 +'.avm-item{display:flex;align-items:center;gap:9px;width:100%;text-align:left;border:0;background:transparent;border-radius:10px;padding:9px 10px;cursor:pointer;font-family:inherit;color:#333445}'
 +'.avm-item:hover,.avm-item:focus-visible{background:#f4eff9;outline:none}'
 +'.avm-item.on{background:#f4eff9}'
 +'.avm-check{flex:0 0 16px;text-align:center;color:#78618e;font-weight:800}'
 +'.avm-txt b{display:block;font-size:13.5px;line-height:1.35}'
 +'.avm-txt small{display:block;font-size:11px;color:#8a8393;line-height:1.4;margin-top:1px}'
 +'.avm-foot{border-top:1px solid #f0ebf4;margin-top:5px;padding:8px 10px 5px;font-size:11px;color:#8a8393;line-height:1.5}'
 +'.avm-item.locked .avm-txt b::after{content:" · 需开通";font-size:11px;color:#b0603f}.avm-item.off{opacity:.55}.avm-item.off .avm-txt b::after{content:" · 已下架";font-size:11px;color:#8a8393}';
 document.head.appendChild(st);}
function toggleMenu(anchor){if(menuEl&&menuAnchor===anchor){closeMenu();return}openMenu(anchor)}
function openMenu(anchor){closeMenu();ensureMenuStyle();
 var m=document.createElement('div');m.id='animoViewMenu';m.setAttribute('role','menu');m.setAttribute('aria-label','选择界面外观');
 [['standard','标准模式','原有 Ánimo 视觉'],['focus','简洁模式','低装饰，保留全部功能'],['studio','专注模式','目录侧栏与中性内容区'],['journal','手账风','杏色午后 · 学习手册']].forEach(function(o){
  var _cu=canUseSkin(o[0]),_off=skinCfg(o[0])&&skinCfg(o[0]).on===false;
  var it=document.createElement('button');it.type='button';it.className='avm-item'+(mode===o[0]?' on':'')+(_off?' off':(!_cu?' locked':''));
  it.setAttribute('role','menuitemradio');it.setAttribute('aria-checked',String(mode===o[0]));
  it.innerHTML='<span class="avm-check">'+(mode===o[0]?'\u2713':'')+'</span><span class="avm-txt"><b>'+o[1]+'</b><small>'+(_off?'暂时下架':(!_cu?o[2]+' · '+skinAvailText(o[0]):o[2]))+'</small></span>';
  it.addEventListener('click',function(e){e.stopPropagation();apply(o[0],true);closeMenu();if(window.__mpDropClose)try{window.__mpDropClose()}catch(_){}});
  m.appendChild(it);});
 var foot=document.createElement('div');foot.className='avm-foot';foot.textContent=syncCaliberText();m.appendChild(foot);
 document.body.appendChild(m);menuEl=m;menuAnchor=anchor;anchor.setAttribute('aria-expanded','true');
 var r=anchor.getBoundingClientRect(),mw=248,mh=m.offsetHeight||210;
 m.style.left=Math.min(Math.max(10,r.left),Math.max(10,innerWidth-mw-10))+'px';
 var top=r.bottom+8;if(top+mh>innerHeight-10)top=Math.max(10,r.top-mh-8);
 m.style.top=top+'px';
 var cur=m.querySelector('.avm-item.on');if(cur)try{cur.focus({preventScroll:true})}catch(_){cur.focus()}
}
document.addEventListener('click',function(e){if(menuEl&&!(e.target.closest&&e.target.closest('#animoViewMenu'))&&!(e.target.closest&&e.target.closest('[data-animo-view-toggle]')))closeMenu()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menuEl){var a=menuAnchor;closeMenu();if(a)try{a.focus({preventScroll:true})}catch(_){}}});
window.addEventListener('resize',function(){closeMenu()});
function button(){
 var b=document.createElement('button');b.type='button';b.className='animo-view-toggle';b.dataset.animoViewToggle='1';
 b.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="3"/><path d="M6 7h8M6 10h8M6 13h5"/></svg><span></span>';
 b.addEventListener('click',function(e){e.stopPropagation();toggleMenu(b)});return b;
}
var watchedSurfaces=new WeakSet(),surfaceObserver=new MutationObserver(function(){syncEffective();labels()});
/* Only the generic appearance registry loads the fourth view on demand. */
var journalBase=(document.currentScript&&document.currentScript.src)||new URL('assets/lazy/animo-view-4f3fad1823.js',location.href).href;
var journalCSS=null,journalScript=null,dashfixCSS=null,dashfixScript=null;
var DASHFIX_URL=new URL('animo-journal-dashfix-1e8b18ab59.css',journalBase).href;
/* v106.0 F3 pairing self-heal (forensic report sec.9): a stale/mispinned
   dashfix whose <=1080 areas miss path/streak collapses the whole explicit
   grid (owner phone screenshot 2026-12-30 19:33, reproduced in the forensic
   report sec.5). Detect the missing names in the computed template and
   reload the stylesheet once with a cache-busting query; a failed load also
   retries once before giving up (previously onerror just removed it). */
function dashfixPairCheck(){
 try{
  if(root.dataset.animoView!=='journal'||innerWidth>1080)return;
  var g=document.querySelector('#main .home-grid');if(!g)return;
  var a=getComputedStyle(g).gridTemplateAreas||'';
  if(a.indexOf('path')<0||a.indexOf('streak')<0){
   if(dashfixCSS&&!dashfixCSS.dataset.healed){dashfixCSS.dataset.healed='1';dashfixCSS.href=DASHFIX_URL+'?r=2';}
  }
 }catch(_){}
}
function journalDecor(){
 var active=root.dataset.animoView==='journal';
 if(!active){
   if(journalCSS)journalCSS.disabled=true;
   if(dashfixCSS)dashfixCSS.disabled=true;
   if(window.__animoJournalView)window.__animoJournalView.deactivate();
   if(window.__animoJournalDashfix)window.__animoJournalDashfix.deactivate();
   return;
 }
 if(!journalCSS){
   journalCSS=document.createElement('link');journalCSS.id='animoJournalStyle';journalCSS.rel='stylesheet';journalCSS.href=new URL('animo-journal-94f65722268b.css',journalBase).href;
   journalCSS.onerror=function(){journalCSS.remove();journalCSS=null;};
   document.head.appendChild(journalCSS);
 }else journalCSS.disabled=false;
 if(!journalScript&&!window.__animoJournalView){
   journalScript=document.createElement('script');journalScript.id='animoJournalScript';journalScript.src=new URL('animo-journal-r8-2c7ae077cedb.js',journalBase).href; journalScript.async=true;
   journalScript.onload=function(){if(window.__animoJournalView){if(root.dataset.animoView==='journal')window.__animoJournalView.mount();else window.__animoJournalView.deactivate();}};
   journalScript.onerror=function(){journalScript.remove();journalScript=null;};
   document.head.appendChild(journalScript);
 }
 if(window.__animoJournalView)window.__animoJournalView.mount();
 if(!dashfixCSS){
   dashfixCSS=document.createElement('link');dashfixCSS.id='animoJournalDashfixStyle';dashfixCSS.rel='stylesheet';dashfixCSS.href=DASHFIX_URL;
   dashfixCSS.onload=function(){setTimeout(dashfixPairCheck,350);};
   dashfixCSS.onerror=function(){
     if(!dashfixCSS.dataset.retried){dashfixCSS.dataset.retried='1';dashfixCSS.href=DASHFIX_URL+'?r=1';return;}
     dashfixCSS.remove();dashfixCSS=null;
   };
   document.head.appendChild(dashfixCSS);
 }else dashfixCSS.disabled=false;
 if(!dashfixScript&&!window.__animoJournalDashfix){
   dashfixScript=document.createElement('script');dashfixScript.id='animoJournalDashfixScript';dashfixScript.src=new URL('animo-journal-dashfix-5655aa4279.js',journalBase).href;dashfixScript.async=true;
   dashfixScript.onload=function(){if(window.__animoJournalDashfix&&root.dataset.animoView==='journal')window.__animoJournalDashfix.mount();};
   dashfixScript.onerror=function(){dashfixScript.remove();dashfixScript=null;};
   document.head.appendChild(dashfixScript);
 }
 if(window.__animoJournalDashfix)window.__animoJournalDashfix.mount();
 setTimeout(dashfixPairCheck,600);
}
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
 labels();journalDecor();maybePreviewEntry();if(previewOn&&!isDashRoute())exitJournalPreview();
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
/* Same keys and field as the three-state registry; core data bridge owns the actual queue/snapshot. */
/* ===== Skin tier config: single source for gating + member-page copy =====
   Defaults below are the built-in fallback (owner-decided table). The live values
   come from getSiteConfig.skinConfig (admin-maintained, site_config + audit trail),
   cached 1h in localStorage like the image-watermark config; any failure keeps
   defaults, never white-screens, never locks everything.
   Tier ranks: guest 0, free 1, lite 2, plus 3, pro 4, proplus 5, admin/owner 6. */
var SKIN_TIERS=['guest','free','lite','plus','pro','proplus'];
var SKIN_DEFAULTS={
 standard:{on:true,min:'guest'},
 focus:{on:true,min:'guest'},
 studio:{on:true,min:'guest'},
 journal:{on:true,min:'lite',preview:true},
 copy:{
  standard:'原有 Ánimo 视觉，清爽熟悉，永久免费。',
  focus:'低装饰，保留全部功能，永久免费。',
  studio:'目录侧栏与中性内容区，沉浸专注，永久免费。',
  journal:'杏色午后 · 学习手册，是另一种风格取向，和其它皮肤只有风格之别，没有高下之分。',
  interop:'四款皮肤共用同一份学习数据：功能、进度、计分、云同步完全互通，换皮肤不重拉数据、不丢进度。',
  journalPrice:'手账风不单独定价、不设单独购买入口，随 Lite 及以上档位开通。'
 }
};
var SKIN_CFG=JSON.parse(JSON.stringify(SKIN_DEFAULTS));
function skinTierRank(t){var i=SKIN_TIERS.indexOf(t);return i<0?6:i}
function userTier(){
 try{
  var s=JSON.parse(localStorage.getItem('swa_cloud_session_v1')||'null');
  if(!s||!s.sessionToken)return 'guest';
  var u=s.user||s.me||{};var role=String(s.role||u.role||'').toLowerCase();
  var rexp=Number(s.roleExpiresAt||u.roleExpiresAt||0);
  if(role==='owner'||role.indexOf('站长')>=0)return 'owner';
  if((role==='admin'||role.indexOf('管理员')>=0)&&!(rexp&&rexp<=Date.now()))return 'admin';
  var plan=String(s.plan||u.plan||'free').toLowerCase();
  if(plan==='entry'||plan==='lite')return 'lite';
  if(plan==='plus')return 'plus';if(plan==='pro')return 'pro';if(plan==='proplus'||plan==='pro+')return 'proplus';
  return 'free';
 }catch(_){return 'guest'}
}
function skinCfg(k){return SKIN_CFG[k]||SKIN_DEFAULTS[k]}
function canUseSkin(k){var c=skinCfg(k);if(!c||c.on===false)return false;return skinTierRank(userTier())>=skinTierRank(c.min||'guest')}
function journalEntitled(){return canUseSkin('journal')}
function skinAvailText(k){
 var c=skinCfg(k);if(!c||c.on===false)return '暂时下架';
 var m=c.min||'guest';
 if(m==='guest')return '全员可用';
 if(m==='free')return '注册即可用';
 return ({lite:'Lite',plus:'Plus',pro:'Pro',proplus:'Pro+'})[m]+' 及以上可用';
}
function setSkinConfig(cfg){
 if(!cfg||typeof cfg!=='object')return false;var changed=false;
 ['standard','focus','studio','journal'].forEach(function(k){
  var v=cfg[k];if(!v||typeof v!=='object')return;
  var t=Object.assign({},SKIN_CFG[k]);
  if(typeof v.on==='boolean')t.on=v.on;
  if(SKIN_TIERS.indexOf(v.min)>=0)t.min=v.min;
  if(k==='journal'&&typeof v.preview==='boolean')t.preview=v.preview;
  SKIN_CFG[k]=t;changed=true;
 });
 if(cfg.copy&&typeof cfg.copy==='object'){
  var cp=Object.assign({},SKIN_CFG.copy);
  ['standard','focus','studio','journal','interop','journalPrice'].forEach(function(k){if(typeof cfg.copy[k]==='string'&&cfg.copy[k])cp[k]=cfg.copy[k]});
  SKIN_CFG.copy=cp;changed=true;
 }
 if(changed){try{syncEffective();labels();journalDecor()}catch(_){}}
 return changed;
}
window.__animoSkinAboutSkins=function(){
 var cp=SKIN_CFG.copy||SKIN_DEFAULTS.copy;
 function li(name,k){return '<li>'+name+'：'+cp[k]+'（'+skinAvailText(k)+'）</li>'}
 return '<ul>'+li('标准模式','standard')+li('简洁模式','focus')+li('专注模式','studio')+li('手账风','journal')+'</ul><p>'+cp.interop+'</p><p>'+cp.journalPrice+'</p>';
};
window.__animoSetSkinConfig=setSkinConfig;
window.__animoSkinConfigNow=function(){return JSON.parse(JSON.stringify(SKIN_CFG))};
(function loadSkinConfig(){
 try{var c=JSON.parse(localStorage.getItem('wb_skin_cfg_v1')||'null');if(c&&c.cfg&&(Date.now()-(c.at||0)<3600000))setSkinConfig(c.cfg);}catch(_){}
 var tries=0;var iv=setInterval(function(){
  tries++;
  if(typeof window._deleCloudCall!=='function'){if(tries>40)clearInterval(iv);return}
  clearInterval(iv);
  try{window._deleCloudCall('getSiteConfig',{}).then(function(r){
   if(r&&r.ok&&r.skinConfig){if(setSkinConfig(r.skinConfig)){try{localStorage.setItem('wb_skin_cfg_v1',JSON.stringify({at:Date.now(),cfg:r.skinConfig}))}catch(_){}}}
  }).catch(function(){});}catch(_){}
 },500);
})();

var TSKEY='animo_ui_appearance_ts_v1';
function prefTs(){try{return Number(localStorage.getItem(TSKEY))||0}catch(_){return 0}}
function validMode(v){return ['standard','focus','studio','journal'].indexOf(v)>=0}
function mergePref(u){
 if(!u||!validMode(u.mode)||!Number.isFinite(Number(u.ts))||Number(u.ts)<=prefTs())return false;
 if(!canUseSkin(u.mode))return false;
 try{localStorage.setItem(KEY,u.mode);localStorage.setItem(TSKEY,String(Number(u.ts)))}catch(_){}
 apply(u.mode,false);return true;
}
window.__animoAppearance={get:function(){return mode},set:function(v){return apply(v,true)},mount:mount,mergePref:mergePref};
})();
