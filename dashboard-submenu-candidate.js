/* Only active with ?dashmenu=a|b|c. Native navigation and permissions are not replaced. */
(function(){
 'use strict';
 var mode=new URLSearchParams(location.search).get('dashmenu');
 if(!/^[abc]$/.test(mode||''))return;
 document.documentElement.dataset.dmVariant=mode;
 var arrow='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 var opened=null, collapsed=Object.create(null), pending=false, seq=0;
 function setAttr(el,k,v){if(el.getAttribute(k)!==v)el.setAttribute(k,v);}
 function close(g,focus){if(!g)return;g.classList.remove('dm-open');g.classList.remove('open');var b=g.querySelector('.dm-disclosure');if(b){setAttr(b,'aria-expanded','false');if(focus)b.focus()}if(opened===g)opened=null;}
 function position(g){var r=g.getBoundingClientRect(),w=Math.min(mode==='b'?378:mode==='c'?306:270,innerWidth-16);g.style.setProperty('--dm-width',w+'px');g.style.setProperty('--dm-left',(Math.min(Math.max(8,r.left),innerWidth-w-8)-r.left)+'px');}
 function open(g){if(opened&&opened!==g)close(opened);position(g);g.classList.add('dm-open');opened=g;var b=g.querySelector('.dm-disclosure');if(b)setAttr(b,'aria-expanded','true');}
 function wireDesktop(){
  document.querySelectorAll('#nav>.nav-group').forEach(function(g){
   var l=g.querySelector(':scope>.ng-label'),d=g.querySelector(':scope>.nav-drop');
   if(!l||!d)return;
   if(!g.querySelector(':scope>.dm-disclosure')){
    var title=l.textContent.replace(/\s*▾\s*$/,'').trim();
    if(l.textContent!==title)l.textContent=title; // only move decorative arrow, retain original group navigation
    l.setAttribute('role','button');l.tabIndex=0;l.title=title+'：进入本组首个页面';
    l.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();l.click();}});
    d.id=d.id||('dm-drop-'+(++seq));d.setAttribute('role','group');d.setAttribute('aria-label',title+'子菜单');
    var b=document.createElement('button');b.type='button';b.className='dm-disclosure';b.innerHTML=arrow;
    b.setAttribute('aria-label',title+'子菜单');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',d.id);
    g.insertBefore(b,d);
    b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(opened===g)close(g);else open(g);});
    b.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();open(g);var first=d.querySelector('button');if(first)first.focus();}});
    // Retain mouse hover access, independently from label's existing first-page click.
    g.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'&&e.target!==b)open(g);});
    g.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&!g.contains(document.activeElement))close(g);});
    g.addEventListener('focusout',function(){requestAnimationFrame(function(){if(!g.contains(document.activeElement)&&!g.matches(':hover'))close(g);});});
   }
   d.querySelectorAll('button[data-page]').forEach(function(b){
    var lb=b.querySelector('.lbl'),ds=b.querySelector('.dsc');if(lb){setAttr(b,'title',lb.textContent+(ds?' · '+ds.textContent.trim():''));}
    if(b.classList.contains('on'))setAttr(b,'aria-current','page');else if(b.hasAttribute('aria-current'))b.removeAttribute('aria-current');
   });
  }); if(opened&&!opened.isConnected)opened=null;
 }
 function wireMobile(){
  var ex=document.getElementById('navBSub');if(!ex)return;
  var grid=ex.querySelector('.dgrid');if(!grid)return;
  var sec=ex.dataset.sec||'main', names={main:'首页',learn:'学习',prac:'练习',exam:'备考',me:'我的'}, header=ex.querySelector('.dm-header');
  var items=grid.querySelectorAll('button[data-go]');ex.style.setProperty('--dm-count',String(Math.max(1,items.length)));
  if(!header){
   header=document.createElement('div');header.className='dm-header';
   var heading=document.createElement('span');heading.className='dm-section';header.appendChild(heading);
   var toggle=document.createElement('button');toggle.type='button';toggle.className='dm-mobile-toggle';header.appendChild(toggle);
   grid.id=grid.id||'dm-mobile-grid';toggle.setAttribute('aria-controls',grid.id);
   ex.insertBefore(header,grid);
   toggle.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var key=ex.dataset.sec||'main';collapsed[key]=!collapsed[key];wireMobile();});
  }
  var h=header.querySelector('.dm-section'),t=header.querySelector('.dm-mobile-toggle'),label=names[sec]||'菜单';
  if(h.textContent!==label)h.textContent=label;
  if(t.textContent!==(collapsed[sec]?'展开 ▾':'收起 ▴'))t.textContent=collapsed[sec]?'展开 ▾':'收起 ▴';
  setAttr(t,'aria-label',label+'子菜单 '+(collapsed[sec]?'展开':'收起'));setAttr(t,'aria-expanded',String(!collapsed[sec]));
  ex.classList.toggle('dm-collapsed',!!collapsed[sec]);setAttr(ex,'role','group');setAttr(ex,'aria-label',label+'子菜单');
  items.forEach(function(b){var lb=b.querySelector('.lb');if(lb){var title=lb.textContent+(b.classList.contains('lock')?' · 需管理员开启':'');setAttr(b,'title',title);setAttr(b,'aria-label',title);}
    if(b.classList.contains('on'))setAttr(b,'aria-current','page');else if(b.hasAttribute('aria-current'))b.removeAttribute('aria-current');
  });
 }
 function schedule(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;wireDesktop();wireMobile();});}
 document.addEventListener('click',function(e){
  if(opened&&(!opened.contains(e.target)||e.target.closest('.nav-drop button[data-page]')||e.target.closest('.ng-label')))close(opened);
 },true);
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'&&opened){e.preventDefault();close(opened,true);}
  if(e.key==='Escape'){var ex=document.getElementById('navBSub');if(ex&&ex.contains(document.activeElement)&&!ex.classList.contains('dm-collapsed')){var b=ex.querySelector('.dm-mobile-toggle');if(b){e.preventDefault();b.click();b.focus();}}}
 });
 window.addEventListener('resize',function(){if(opened)position(opened);});
 var mo=new MutationObserver(function(records){
  for(var i=0;i<records.length;i++){var r=records[i],target=r.target;if(target.nodeType===1&&(target.closest('#nav,#navBSub')||Array.prototype.some.call(r.addedNodes,function(n){return n.nodeType===1&&(n.id==='navBSub'||n.id==='nav'||n.querySelector('#navBSub,#nav'));}))){schedule();break;}}
 });
 mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','data-sec']});
 schedule();
})();
