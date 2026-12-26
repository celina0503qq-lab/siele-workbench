/* Candidate presentation; the native renderDash, NAV, ST, go, handlers remain unmodified. */
(function(){
 'use strict';
 if(new URLSearchParams(location.search).get('dashdesign')!=='notebook')return;
 document.documentElement.dataset.dashRedesign='notebook';
 var selected='a',pending=false,navClosed=false,desktopOpen=null;
 function pressable(el){if(!el||el.matches('button,a,input,select,textarea'))return; if(el.dataset.dcKeyboard)return;el.dataset.dcKeyboard='1';el.setAttribute('role','button');el.tabIndex=0;el.addEventListener('keydown',function(e){if(e.target!==el)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click()}})}
 function updateTabs(section,focus){
  var a=Array.from(section.querySelectorAll('[role=tab]'));a.forEach(function(t){var on=t.dataset.tab===selected;t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;if(on&&focus)t.focus()});
  section.querySelectorAll('[role=tabpanel]').forEach(function(p){p.hidden=p.dataset.prompt!==selected});
 }
 function promptCard(grid){
  if(grid.querySelector('.dc-prompt'))return;
  var el=document.createElement('section');el.className='card dc-prompt';el.dataset.dcNew='prompt-layout-only';el.setAttribute('aria-label','API 思辨提示词，内容待补');
  el.innerHTML='<div class="dc-head"><h3>API 思辨提示词</h3><span class="dc-badge">内容待补</span></div><div role="tablist" aria-label="提示词三版"><button type="button" id="dc-tab-a" role="tab" data-tab="a" aria-controls="dc-panel-a">A 版</button><button type="button" id="dc-tab-b" role="tab" data-tab="b" aria-controls="dc-panel-b">B 版</button><button type="button" id="dc-tab-c" role="tab" data-tab="c" aria-controls="dc-panel-c">C 版</button></div><div role="tabpanel" id="dc-panel-a" aria-labelledby="dc-tab-a" data-prompt="a"><strong>版本 A · 正文容器</strong><p>尚无经站长确认的提示词正文。</p></div><div role="tabpanel" id="dc-panel-b" aria-labelledby="dc-tab-b" data-prompt="b" hidden><strong>版本 B · 清单容器</strong><p>尚无经站长确认的提示词正文。</p></div><div role="tabpanel" id="dc-panel-c" aria-labelledby="dc-tab-c" data-prompt="c" hidden><strong>版本 C · 票面容器</strong><p>尚无经站长确认的提示词正文。</p></div><p class="dc-note">仅切换展示结构，不调用模型、不发送任何数据。</p>';
  el.addEventListener('click',function(e){var t=e.target.closest('[role=tab]');if(t){selected=t.dataset.tab;updateTabs(el,false)}});
  el.addEventListener('keydown',function(e){if(!e.target.matches('[role=tab]'))return;var k=['a','b','c'];if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.key==='Home'||e.key==='End'){e.preventDefault();selected=e.key==='Home'?'a':e.key==='End'?'c':k[(k.indexOf(selected)+(e.key==='ArrowRight'?1:2))%3];updateTabs(el,true)}});
  grid.appendChild(el);updateTabs(el,false);
 }
 function closeNav(g){if(!g)return;g.classList.remove('dc-open');var b=g.querySelector('.dc-nav-toggle');if(b)b.setAttribute('aria-expanded','false');if(desktopOpen===g)desktopOpen=null;}
 function nav(grid){
  var ex=document.getElementById('navBSub');
  if(!grid){if(ex){ex.classList.remove('dc-nav-collapsed');ex.querySelector('.dc-nav-toggle-mobile')?.remove()} document.querySelectorAll('#nav .dc-nav-toggle').forEach(function(b){var l=b.parentNode.querySelector('.ng-label');if(l?.dataset.dcOldLabel){l.textContent=l.dataset.dcOldLabel;delete l.dataset.dcOldLabel}b.remove()});document.querySelectorAll('#nav .dc-open').forEach(closeNav);return;}
  document.querySelectorAll('#nav>.nav-group').forEach(function(g){
   var l=g.querySelector('.ng-label'),d=g.querySelector('.nav-drop');if(!l||!d)return;
   pressable(l);
   if(g.querySelector('.dc-nav-toggle'))return;
   l.dataset.dcOldLabel=l.textContent; l.textContent=l.textContent.replace(/\s*▾\s*$/,'').trim();
   var t=document.createElement('button');t.type='button';t.className='dc-nav-toggle';t.textContent='⌄';t.setAttribute('aria-label',l.textContent.trim()+' 展开/收起');t.setAttribute('aria-expanded','false');
   g.insertBefore(t,d);
   t.addEventListener('click',function(e){e.stopPropagation();if(g.classList.contains('dc-open')){closeNav(g);return;}if(desktopOpen)closeNav(desktopOpen);g.classList.add('dc-open');desktopOpen=g;t.setAttribute('aria-expanded','true')});
   t.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();if(!g.classList.contains('dc-open'))t.click();d.querySelector('button')?.focus()}});
  });
  if(ex&&!ex.querySelector('.dc-nav-toggle-mobile')){
   var m=document.createElement('button');m.type='button';m.className='dc-nav-toggle-mobile';var g=ex.querySelector('.dgrid');if(!g)return;g.id=g.id||'dc-mobile-grid';m.setAttribute('aria-controls',g.id);
   function update(){m.textContent=navClosed?'展开菜单 ▾':'收起菜单 ▴';m.setAttribute('aria-expanded',String(!navClosed));ex.classList.toggle('dc-nav-collapsed',navClosed)}
   m.addEventListener('click',function(e){e.stopPropagation();e.preventDefault();navClosed=!navClosed;update()});ex.insertBefore(m,g);update();
  }
 }
 document.addEventListener('click',function(e){if(desktopOpen&&!e.target.closest('.dc-nav-toggle')&&(!desktopOpen.contains(e.target)||e.target.closest('.nav-drop button,.ng-label')))closeNav(desktopOpen)},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&desktopOpen){var t=desktopOpen.querySelector('.dc-nav-toggle');closeNav(desktopOpen);t?.focus()}});
 function kick(){
  var grid=document.querySelector('#main>.home-grid');nav(grid);if(!grid)return;
  var greet=grid.querySelector('.home-b-greet>div');if(greet&&!greet.querySelector('.dc-kicker')){var x=document.createElement('span');x.className='dc-kicker';x.setAttribute('aria-hidden','true');x.textContent='ÁNIMO · CUADERNO DE ESTUDIO';greet.prepend(x)}
  /* Identify existing exclusively by exact original route, never manufacture an entry. */
  Array.from(grid.children).forEach(function(n){if(n.getAttribute('onclick')==="go('scene')"){n.classList.add('dc-scene');pressable(n)}});
  grid.querySelectorAll('.day-cell[onclick],#dashExamCard>h3').forEach(pressable);if(innerWidth<=1080)grid.querySelectorAll('.home-fold>h3').forEach(pressable);
  promptCard(grid);

 }
 function schedule(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;kick()})}
 var observer=new MutationObserver(function(rs){if(rs.some(function(r){return r.target.nodeType===1&&(r.target.closest('#main,#nav')||Array.from(r.addedNodes).some(function(n){return n.nodeType===1&&(n.id==='main'||n.id==='nav'||n.querySelector('.home-grid'))}))}))schedule()});
 observer.observe(document.body,{childList:true,subtree:true});schedule();
})();
