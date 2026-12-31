/* dotcomp dock: mascot fold dock for studio/standard portrait (extracted from dot sub.js, v106.3)
   v106.9 group-3 (bottom-bar single state key): the only skin key is body[data-skinroot],
   maintained by the index stub from the confirmed appearance. This pack owns data-r4-dock
   while skinroot is studio|standard. The pre-v106.9 twin 1400ms pollers (this pack and the
   focus pack in dotapp-sub) stayed alive after skin switches and set/deleted the attribute
   against each other, flipping #navBTab geometry in steady state; polling is gone — sync is
   event-driven (attribute mutations, portrait mq changes, profile events, the fold toggle).
   A non-owner pack never writes data-r4-dock; it is cleared only by the owner, or by any
   pack while no skinroot is present at all (inert state, idempotent). */
(()=>{
'use strict';
const d=document, q=(s,r=d)=>r.querySelector(s);
const mqP=matchMedia('(max-width:600px) and (orientation:portrait)');
const mine=()=>{const v=d.body&&d.body.dataset.skinroot;return v==='studio'||v==='standard';};
function bindToggle(toggle){
 if(toggle.__r4DockBound)return;
 toggle.__r4DockBound=1;
 toggle.addEventListener('click',()=>{
  const close=d.body.dataset.r4Dock==='open';d.body.dataset.r4Dock=close?'closed':'open';
  try{localStorage.setItem('animo_app_mascot_fold_v1',close?'closed':'open');}catch(_){}
  dock();
 });
}
function dock(){
 let toggle=q('#r4-dock-fold');
 if(toggle)bindToggle(toggle);
 if(!mine()){
  if(d.body&&!d.body.dataset.skinroot&&d.body.dataset.r4Dock)delete d.body.dataset.r4Dock;
  return;
 }
 if(!mqP.matches){if(d.body.dataset.r4Dock)delete d.body.dataset.r4Dock;return;}
 if(!toggle){
  toggle=d.createElement('button');toggle.id='r4-dock-fold';toggle.type='button';d.body.append(toggle);
  bindToggle(toggle);
 }
 if(!d.body.dataset.r4Dock){try{d.body.dataset.r4Dock=localStorage.getItem('animo_app_mascot_fold_v1')==='closed'?'closed':'open';}catch(_){d.body.dataset.r4Dock='open';}}
 const closed=d.body.dataset.r4Dock==='closed';
 toggle.textContent=closed?'›':'‹';toggle.setAttribute('aria-label',closed?'展开吉祥物召唤':'折叠吉祥物召唤');toggle.setAttribute('aria-expanded',String(!closed));toggle.title=toggle.getAttribute('aria-label');
 const b=q('#mascotMini');if(!b)return;
 const name=String(window.__mascotName||'Tomás').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 const map={tomas:'tomas',paco:'paco',nube:'nube',bruno:'bruno'};
 let variant='toro';try{const cache=JSON.parse(localStorage.getItem('animo_mascot_state_cache_v1')||'null');if(cache?.variant)variant=cache.variant;}catch(_){} const byVariant={toro:'tomas',toro2:'nube',toro3:'bruno',loro:'paco'}; const image=byVariant[variant]||map[name];if(image){b.dataset.r4Image=image;b.style.setProperty('--r4-mascot-image','url("'+new URL('assets/app-r4/'+image+'.png',document.baseURI).href+'")');}else{delete b.dataset.r4Image;b.style.removeProperty('--r4-mascot-image');}
 b.setAttribute('data-mascot-chat','');
}
let queued=false;
function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;dock();});}
dock();
mqP.addEventListener('change',schedule);
new MutationObserver(schedule).observe(d.documentElement,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});
if(d.body)new MutationObserver(schedule).observe(d.body,{attributes:true,attributeFilter:['data-skinroot','data-r4-dock','data-page']});
d.addEventListener('animo-profile-synced',schedule);
d.addEventListener('animo-status-changed',schedule);
if(!q('#mascotMini')&&d.body){
 const mo=new MutationObserver(()=>{if(q('#mascotMini')){mo.disconnect();dock();}});
 mo.observe(d.body,{childList:true,subtree:true});
}
})();
