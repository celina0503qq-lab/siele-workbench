/* Skin preview carousel for locked skins: real final-build page captures,
   orientation-matched. Preview only: writes no preference, triggers no sync. */
(function(){
'use strict';
if(window.__animoSkinPreview)return;
var BASE=(document.currentScript&&document.currentScript.src)||'';
var SKINS={
 journal:{name:'手账风 · 杏色午后',pages:['me'],
  note:'手账风含在 Lite 及以上档位里，不单独收费；四款皮肤功能、数据、计分、云同步完全互通。'}
};
var overlay=null,idx=0,skin='journal',orient='land';
function imgs(){
 var s=SKINS[skin];orient=(window.matchMedia&&matchMedia('(orientation: portrait)').matches)?'port':'land';
 return s.pages.map(function(p){return new URL('../skin-preview/'+skin+'-'+p+'-'+orient+'.jpg',BASE).href});
}
function close(){if(overlay){overlay.remove();overlay=null;document.removeEventListener('keydown',onKey,true)}}
function go(d){var list=imgs();idx=(idx+d+list.length)%list.length;render()}
function onKey(e){
 if(!overlay)return;
 if(e.key==='Escape'){e.stopPropagation();close()}
 else if(e.key==='ArrowRight'){go(1)}else if(e.key==='ArrowLeft'){go(-1)}
}
function render(){
 if(!overlay)return;var list=imgs();var s=SKINS[skin];
 var img=overlay.querySelector('.asp-img');img.src=list[idx];
 overlay.querySelector('.asp-count').textContent=(idx+1)+' / '+list.length;
 overlay.querySelectorAll('.asp-dot').forEach(function(d,i){d.style.background=i===idx?'#B4703F':'rgba(180,140,100,.35)'});
}
function open(k){
 skin=SKINS[k]?k:'journal';idx=0;close();
 var s=SKINS[skin];
 overlay=document.createElement('div');overlay.id='animoSkinPreview';
 overlay.setAttribute('style','position:fixed;inset:0;z-index:10008;background:rgba(46,32,22,.55);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box');
 var card=document.createElement('div');
 card.setAttribute('style','background:#FFFDF8;border-radius:22px;max-width:880px;width:100%;max-height:92vh;overflow:auto;padding:20px 22px;box-shadow:0 30px 80px rgba(40,25,10,.35);color:#4A3828;box-sizing:border-box');
 card.innerHTML='<div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">'
  +'<b style="font-size:16.5px">'+s.name+'</b>'
  +'<span style="background:#B4703F;color:#FFF8F0;font-size:11px;border-radius:999px;padding:3px 9px">预览</span>'
  +'<button type="button" class="asp-x" aria-label="关闭" style="margin-left:auto;width:36px;height:36px;border-radius:50%;border:1px solid #EAD9C2;background:#FFF6E8;cursor:pointer;font-size:15px;color:#8A5A33">✕</button></div>'
  +'<div style="position:relative;background:#F7EBD9;border-radius:16px;overflow:hidden">'
  +'<img class="asp-img" alt="皮肤效果预览" style="display:block;width:100%;height:auto">'
  +'<button type="button" class="asp-prev" aria-label="上一张" style="position:absolute;left:10px;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,253,248,.92);cursor:pointer;font-size:17px;color:#8A5A33;box-shadow:0 6px 18px rgba(90,60,30,.25)">‹</button>'
  +'<button type="button" class="asp-next" aria-label="下一张" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:0;background:rgba(255,253,248,.92);cursor:pointer;font-size:17px;color:#8A5A33;box-shadow:0 6px 18px rgba(90,60,30,.25)">›</button>'
  +'</div>'
  +'<div style="display:flex;align-items:center;gap:8px;margin-top:12px">'
  +'<span class="asp-dots" style="display:flex;gap:6px"></span>'
  +'<span class="asp-count" style="font-size:12px;color:#9A8878"></span>'
  +'<span style="margin-left:auto;font-size:12.5px;color:#6B5138">'+s.note+'</span></div>'
  +'<div style="display:flex;gap:10px;margin-top:16px">'
  +'<button type="button" class="asp-cta" style="flex:1;border:0;border-radius:14px;background:#B4703F;color:#FFF8F0;padding:13px;font-size:14.5px;font-weight:700;cursor:pointer">开通 / 升级到 Lite 及以上</button>'
  +'<button type="button" class="asp-later" style="border:1px solid #EAD9C2;border-radius:14px;background:#FFF6E8;color:#8A5A33;padding:13px 18px;font-size:14px;cursor:pointer">先看看</button></div>';
 var dots=card.querySelector('.asp-dots');
 imgs().forEach(function(_,i){var d=document.createElement('span');d.className='asp-dot';d.style.cssText='width:8px;height:8px;border-radius:50%;background:rgba(180,140,100,.35)';dots.appendChild(d)});
 card.querySelector('.asp-x').addEventListener('click',close);
 card.querySelector('.asp-later').addEventListener('click',close);
 card.querySelector('.asp-prev').addEventListener('click',function(){go(-1)});
 card.querySelector('.asp-next').addEventListener('click',function(){go(1)});
 card.querySelector('.asp-cta').addEventListener('click',function(){close();try{if(window.openMemberPay)window.openMemberPay()}catch(_){}});
 var sx=0;
 card.addEventListener('pointerdown',function(e){sx=e.clientX});
 card.addEventListener('pointerup',function(e){var dx=e.clientX-sx;if(Math.abs(dx)>48)go(dx<0?1:-1)});
 overlay.appendChild(card);
 overlay.addEventListener('click',function(e){if(e.target===overlay)close()});
 document.body.appendChild(overlay);
 document.addEventListener('keydown',onKey,true);
 render();
}
window.__animoSkinPreview={open:open,close:close};
})();
