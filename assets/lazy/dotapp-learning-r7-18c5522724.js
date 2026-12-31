/* Pronunciation page: actual video/lesson and oral scenarios, reordered without cloning data. */
(function(){
 const d=document,root=d.documentElement,mq=matchMedia('(max-width:600px) and (orientation:portrait)');let item=null,anchor=null,tabs=null,mode='course';
 const active=()=>mq.matches&&root.dataset.animoView==='focus'&&root.dataset.animoStudio!=='1'&&d.body?.dataset.skinroot==='focus'&&d.body.dataset.page==='pron';
 function restore(){if(item?.isConnected&&anchor?.isConnected)anchor.replaceWith(item);else anchor?.remove();tabs?.remove();d.body?.removeAttribute('data-r7-pron-mode');item=null;anchor=null;tabs=null;}
 function paint(){if(!tabs?.isConnected)return;d.body.dataset.r7PronMode=mode;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));}
 function update(){if(!active()){restore();return}const main=d.querySelector('#main'),hero=main?.querySelector(':scope>.pron-hero'),oral=main?.querySelector(':scope>#oralSection');if(!hero||!oral)return;if(tabs?.isConnected&&item===oral)return;restore();mode='course';anchor=d.createComment('r7 oral original position');oral.before(anchor);hero.after(oral);item=oral;tabs=d.createElement('div');tabs.className='r7-pron-tabs';tabs.innerHTML='<button type="button" data-mode="course">发音课程 <small>36课</small></button><button type="button" data-mode="oral">情境陪练</button>';oral.before(tabs);tabs.addEventListener('click',e=>{let b=e.target.closest('button[data-mode]');if(!b)return;mode=b.dataset.mode;paint()});paint();}
 function start(){ /* v106.6: 350ms 轮询补丁下线，改事件驱动（#main 变更观察 + 页/皮肤属性变更 + hash + 朝向） */
  let queued=false;
  const kick=()=>{ if(queued) return; queued=true; requestAnimationFrame(()=>{ queued=false; update(); }); };
  const m0=d.querySelector('#main'); if(m0) new MutationObserver(kick).observe(m0,{childList:true,subtree:true});
  new MutationObserver(kick).observe(d.body,{attributes:true,attributeFilter:['data-page','data-skinroot']});
  new MutationObserver(kick).observe(root,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});
  window.addEventListener('hashchange',kick);
  mq.addEventListener?.('change',update); update();
}
 if(d.body)start();else d.addEventListener('DOMContentLoaded',start,{once:true});
})();
