/* Native DOM relocation, scoped to the concise portrait design. No original data/state mutation. */
(function(){const d=document,root=d.documentElement,mq=matchMedia('(max-width:600px) and (orientation:portrait)');let item=null,anchor=null;
function active(){return mq.matches&&root.dataset.animoView==='focus'&&root.dataset.animoStudio!=='1'&&d.body?.dataset.skinroot==='focus'&&d.body.dataset.page==='grammar'}
function restore(){if(item?.isConnected&&anchor?.isConnected)anchor.replaceWith(item);else anchor?.remove();item=null;anchor=null}
function update(){if(!active()){restore();return}let main=d.querySelector('#main'),index=main?.querySelector('#v3Grammar'),check=main?.querySelector(':scope>.ckb');if(!main||!index||!check)return;if(item===check&&anchor?.isConnected)return;restore();anchor=d.createComment('r6 grammar check-in original location');check.before(anchor);index.after(check);item=check}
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
