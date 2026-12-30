/* Pronunciation page: actual video/lesson and oral scenarios, reordered without cloning data. */
(function(){
 const d=document,root=d.documentElement,mq=matchMedia('(max-width:600px) and (orientation:portrait)');let item=null,anchor=null,tabs=null,mode='course';
 const active=()=>mq.matches&&root.dataset.animoView==='focus'&&root.dataset.animoStudio!=='1'&&d.body?.dataset.skinroot==='focus'&&d.body.dataset.page==='pron';
 function restore(){if(item?.isConnected&&anchor?.isConnected)anchor.replaceWith(item);else anchor?.remove();tabs?.remove();d.body?.removeAttribute('data-r7-pron-mode');item=null;anchor=null;tabs=null;}
 function paint(){if(!tabs?.isConnected)return;d.body.dataset.r7PronMode=mode;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));}
 function update(){if(!active()){restore();return}const main=d.querySelector('#main'),hero=main?.querySelector(':scope>.pron-hero'),oral=main?.querySelector(':scope>#oralSection');if(!hero||!oral)return;if(tabs?.isConnected&&item===oral)return;restore();mode='course';anchor=d.createComment('r7 oral original position');oral.before(anchor);hero.after(oral);item=oral;tabs=d.createElement('div');tabs.className='r7-pron-tabs';tabs.innerHTML='<button type="button" data-mode="course">发音课程 <small>36课</small></button><button type="button" data-mode="oral">情境陪练</button>';oral.before(tabs);tabs.addEventListener('click',e=>{let b=e.target.closest('button[data-mode]');if(!b)return;mode=b.dataset.mode;paint()});paint();}
 function start(){setInterval(update,350);mq.addEventListener?.('change',update);update()}
 if(d.body)start();else d.addEventListener('DOMContentLoaded',start,{once:true});
})();
