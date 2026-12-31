/* Presentation tabs: original task selection and editor DOM remain intact. */
(function(){
 const d=document,root=d.documentElement,mq=matchMedia('(max-width:600px) and (orientation:portrait)');let tabs=null,page='',mode='tasks';
 const active=()=>mq.matches&&root.dataset.animoView==='focus'&&root.dataset.animoStudio!=='1'&&d.body?.dataset.skinroot==='focus'&&['writing','speaking'].includes(d.body.dataset.page);
 function restore(){tabs?.remove();tabs=null;d.body?.removeAttribute('data-r9-view');page='';mode='tasks'}
 function paint(){if(!tabs?.isConnected)return;d.body.dataset.r9View=mode;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.r9Mode===mode)))}
 function update(){if(!active()){restore();return}const pg=d.body.dataset.page,main=d.querySelector('#main'),hero=main?.querySelector(':scope>.ow-tb'),area=d.getElementById(pg==='writing'?'writingArea':'speakingArea');if(!hero||!area){restore();return}if(tabs?.isConnected&&page===pg)return;tabs?.remove();if(page!==pg)mode='tasks';page=pg;tabs=d.createElement('div');tabs.className='r9-tabs';tabs.innerHTML='<button type="button" data-r9-mode="tasks">选题</button><button type="button" data-r9-mode="answer">'+(pg==='writing'?'写作区':'练习区')+'</button><button type="button" data-r9-mode="library">'+(pg==='writing'?'范文与模板':'专项题库')+'</button>';hero.after(tabs);tabs.addEventListener('click',e=>{let b=e.target.closest('[data-r9-mode]');if(!b)return;mode=b.dataset.r9Mode;paint()});paint()}
 d.addEventListener('click',e=>{if(!active())return;const target=e.target.closest('[onclick*="selectWriting("],[onclick*="selectSpeaking("]');if(!target||!target.closest('#main .ow-wrap'))return;mode='answer';paint()},false);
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
