/* Only presenter-level summary. Native shared todayTodos remains untouched in dashboard + planner. */
(function(){
 const d=document,root=d.documentElement,mq=matchMedia('(max-width:600px) and (orientation:portrait)');
 let last=null;
 const active=()=>mq.matches&&root.dataset.animoView==='focus'&&root.dataset.animoStudio!=='1'&&d.body?.dataset.skinroot==='focus'&&d.body.dataset.page==='dash';
 function update(){
  if(!active()){last?.remove();last=null;return}
  const block=d.querySelector('#main .home-b-todo');if(!block)return;
  let el=block.querySelector('.r10-home-summary');
  if(!el){el=d.createElement('div');el.className='r10-home-summary';el.innerHTML='<div><small>下一项</small><b class="r10-next-text"></b></div><button type="button">查看计划 <span aria-hidden="true">›</span></button>';block.append(el);el.querySelector('button').addEventListener('click',()=>window.go?.('planner'));last=el}
  const rows=[...block.querySelectorAll('li')],next=rows.find(x=>!x.querySelector('input[type=checkbox]')?.checked),label=next?.querySelector('span')?.innerText|| (rows.length?'今日任务已完成':'今日暂无任务');
  const text=el.querySelector('.r10-next-text');if(text.textContent!==label)text.textContent=label;
 }
 function start(){setInterval(update,350);mq.addEventListener?.('change',update);update()}
 if(d.body)start();else d.addEventListener('DOMContentLoaded',start,{once:true});
})();
