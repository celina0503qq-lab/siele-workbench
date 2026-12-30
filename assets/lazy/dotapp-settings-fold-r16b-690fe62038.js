(()=> {
 const d=document, m=matchMedia('(max-width:600px) and (orientation:portrait)');
 let original=null, busy=false;
 function active(){return m.matches&&d.documentElement.dataset.animoView==='focus'&&d.documentElement.dataset.animoStudio!=='1'&&d.body.dataset.dot==='app'&&d.body.dataset.page==='dash';}
 function restore(){if(!original)return;let {button,parent,next,html,label,controls}=original;original=null;if(!button.isConnected||!parent.isConnected)return;parent.insertBefore(button,next&&next.parentNode===parent?next:null);button.classList.remove('dot-settings-inline');button.innerHTML=html;if(label==null)button.removeAttribute('aria-label');else button.setAttribute('aria-label',label);if(controls==null)button.removeAttribute('aria-controls');else button.setAttribute('aria-controls',controls);}
 window.__dotSettingsFoldRestore=restore; /* staging lifecycle hook: home.js calls this first on deactivate so restore order is deterministic */
 function update(){
 if(busy)return;busy=true;
 try{
  if(!active()){restore();return;}
  const grid=d.querySelector('#main .home-grid'), panel=d.getElementById('homeSetPanel'), btn=grid?.querySelector('.home-setbtn');
  if(!grid||!panel||!btn||panel.parentElement!==grid){if(original&&!original.button.isConnected)original=null;return;}
  if(!original||original.button!==btn){original={button:btn,parent:btn.parentNode,next:btn.nextSibling,html:btn.innerHTML,label:btn.getAttribute('aria-label'),controls:btn.getAttribute('aria-controls')};}
  if(btn.parentElement!==grid)grid.insertBefore(btn,panel);
  btn.classList.add('dot-settings-inline');
  const expanded=!panel.hidden;
  const action=expanded?'收起':'展开';
  if(btn.dataset.dotSettingState!==action||!btn.querySelector('.dot-setting-name')){
   btn.dataset.dotSettingState=action;
   btn.innerHTML='<span class="dot-setting-name"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 7h5m4 0h9M3 17h10m4 0h4M12 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"/></svg>学习设置</span><span class="dot-setting-action">'+action+' <span aria-hidden="true" class="dot-setting-chevron">'+(expanded?'⌃':'⌄')+'</span></span>';
  }
  btn.setAttribute('aria-label',action+'学习设置');btn.setAttribute('aria-controls','homeSetPanel');if(btn.getAttribute('aria-expanded')!==String(expanded))btn.setAttribute('aria-expanded',String(expanded));
 }finally{busy=false;}
 }
 const obs=new MutationObserver(update);
 obs.observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','data-dot','data-page']});
 obs.observe(d.documentElement,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});
 m.addEventListener('change',update);update();
})();
