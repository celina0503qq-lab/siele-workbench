/* Native DOM relocation, scoped to the concise portrait design. No original data/state mutation. */
(function(){const d=document,root=d.documentElement,mq=matchMedia('(max-width:600px) and (orientation:portrait)');let item=null,anchor=null;
function active(){return mq.matches&&root.dataset.animoView==='focus'&&root.dataset.animoStudio!=='1'&&d.body?.dataset.skinroot==='focus'&&d.body.dataset.page==='grammar'}
function restore(){if(item?.isConnected&&anchor?.isConnected)anchor.replaceWith(item);else anchor?.remove();item=null;anchor=null}
function update(){if(!active()){restore();return}let main=d.querySelector('#main'),index=main?.querySelector('#v3Grammar'),check=main?.querySelector(':scope>.ckb');if(!main||!index||!check)return;if(item===check&&anchor?.isConnected)return;restore();anchor=d.createComment('r6 grammar check-in original location');check.before(anchor);index.after(check);item=check}
function start(){setInterval(update,350);mq.addEventListener?.('change',update);update()}
if(d.body)start();else d.addEventListener('DOMContentLoaded',start,{once:true})
})();
