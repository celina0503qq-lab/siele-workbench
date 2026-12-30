/* dotcomp dock: mascot fold dock for studio/standard portrait (extracted from dot sub.js, v106.2) */
(()=>{
'use strict';
const d=document, q=(s,r=d)=>r.querySelector(s);
const portrait=()=>matchMedia('(max-width:600px) and (orientation:portrait)').matches&&(()=>{const v=d.documentElement.dataset.animoView,st=d.documentElement.dataset.animoStudio;return (v==='focus'&&st==='1')||v==='standard';})();
function dock(){
 const b=q('#mascotMini');if(!b)return;
 let toggle=q('#r4-dock-fold');
 if(!toggle){
   toggle=d.createElement('button');toggle.id='r4-dock-fold';toggle.type='button';d.body.append(toggle);
   toggle.addEventListener('click',()=>{
     const close=d.body.dataset.r4Dock==='open';d.body.dataset.r4Dock=close?'closed':'open';
     try{localStorage.setItem('animo_app_mascot_fold_v1',close?'closed':'open');}catch(_){}
     dock();
   });
 }
 if(!portrait()){delete d.body.dataset.r4Dock;delete d.body.dataset.cdock;return;} d.body.dataset.cdock='1';
 if(!d.body.dataset.r4Dock){try{d.body.dataset.r4Dock=localStorage.getItem('animo_app_mascot_fold_v1')==='closed'?'closed':'open';}catch(_){d.body.dataset.r4Dock='open';}}
 const closed=d.body.dataset.r4Dock==='closed';
 toggle.textContent=closed?'›':'‹';toggle.setAttribute('aria-label',closed?'展开吉祥物召唤':'折叠吉祥物召唤');toggle.setAttribute('aria-expanded',String(!closed));toggle.title=toggle.getAttribute('aria-label');
 const name=String(window.__mascotName||'Tomás').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 const map={tomas:'tomas',paco:'paco',nube:'nube',bruno:'bruno'};
 let variant='toro';try{const cache=JSON.parse(localStorage.getItem('animo_mascot_state_cache_v1')||'null');if(cache?.variant)variant=cache.variant;}catch(_){} const byVariant={toro:'tomas',toro2:'nube',toro3:'bruno',loro:'paco'}; const image=byVariant[variant]||map[name];if(image){b.dataset.r4Image=image;b.style.setProperty('--r4-mascot-image','url("'+new URL('assets/app-r4/'+image+'.png',document.baseURI).href+'")');}else{delete b.dataset.r4Image;b.style.removeProperty('--r4-mascot-image');}
 b.setAttribute('data-mascot-chat','');
}
dock();
setInterval(dock,1400);
matchMedia('(max-width:600px) and (orientation:portrait)').addEventListener('change',dock);
new MutationObserver(()=>requestAnimationFrame(dock)).observe(d.documentElement,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});
})();
