/* Native quiz filtering details; preserve all original controls and listeners. */
(function(){
 const d=document,root=d.documentElement,mq=matchMedia('(max-width:600px) and (orientation:portrait)');let details=null,items=[],open=false;
 const active=()=>mq.matches&&root.dataset.animoView==='focus'&&root.dataset.animoStudio!=='1'&&d.body?.dataset.skinroot==='focus'&&d.body.dataset.page==='quiz';
 function restore(){for(const {node,anchor} of items){if(node.isConnected&&anchor.isConnected)anchor.replaceWith(node);else anchor.remove()}items=[];details?.remove();details=null}
 function update(){
  if(!active()){restore();open=false;return}
  const main=d.querySelector('#main'),f1=main?.querySelector('#v3Quiz'),f2=main?.querySelector('.quiz-fbar'),quiz=main?.querySelector('.quiz-layout');if(!f1||!f2||!quiz)return;
  if(details?.isConnected&&details.contains(f1)&&details.contains(f2))return;
  restore();details=d.createElement('details');details.className='r8-quiz-filters';details.open=open;
  details.innerHTML='<summary><span>筛选与题库范围</span><small>考试 · 等级 · 题型</small><b aria-hidden="true">⌄</b></summary><div class="r8-quiz-filter-body"></div>';
  main.insertBefore(details,quiz);const stats=main.querySelector(':scope>.tb .v3-stats');for(const node of [stats,f1,f2].filter(Boolean)){let anchor=d.createComment('r8 quiz native filter position');node.before(anchor);items.push({node,anchor});details.querySelector('.r8-quiz-filter-body').append(node)}
  details.addEventListener('toggle',()=>{if(details?.isConnected)open=details.open})
 }
 function start(){ /* v106.6: 350ms 轮询补丁下线，改事件驱动（#main 变更观察 + 页/皮肤属性变更 + hash + 朝向） */
  let queued=false;
  const kick=()=>{ if(queued) return; queued=true; requestAnimationFrame(()=>{ queued=false; update(); }); };
  const m0=d.querySelector('#main'); if(m0) new MutationObserver(kick).observe(m0,{childList:true,subtree:true});
  new MutationObserver(kick).observe(d.body,{attributes:true,attributeFilter:['data-page','data-skinroot']});
  new MutationObserver(kick).observe(root,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});
  window.addEventListener('hashchange',kick);
  mq.addEventListener?.('change',update); update();
}
 if(d.body)start();else d.addEventListener('DOMContentLoaded',start,{once:true})
})();
