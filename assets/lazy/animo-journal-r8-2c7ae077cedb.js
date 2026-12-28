/* Journal view DOM only; no learning state, network, timers or independent persistence. */
(function(){'use strict';var root=document.documentElement;if(window.__animoJournalView)return;
function journalQuizDecor(){
 var main=document.getElementById('main');if(!main)return;
 var wrap=main.querySelector(':scope > .journal-quiz-tools');
 if(root.dataset.animoView!=='journal'||document.body.dataset.page!=='quiz'){
  if(wrap){while(wrap.firstChild)main.insertBefore(wrap.firstChild,wrap);wrap.remove();}
  return;
 }
 if(wrap)return;
 var levels=main.querySelector(':scope > #v3Quiz'),filters=main.querySelector(':scope > .quiz-fbar');
 if(!levels||!filters)return;
 wrap=document.createElement('aside');wrap.className='journal-quiz-tools';wrap.setAttribute('aria-label','题库选择与筛选');
 main.insertBefore(wrap,levels);wrap.append(levels,filters);
}
function journalDecor(){journalQuizDecor();
 var main=document.getElementById('main'),g=main&&main.querySelector('.home-grid');
 if(!g)return;
 var existing=g.querySelector('.journal-membership');
 if(root.dataset.animoView!=='journal'){if(existing)existing.remove();g.querySelectorAll('.journal-scene-entry').forEach(function(e){e.classList.remove('journal-scene-entry')});return;}
 if(!existing){var card=document.createElement('section');card.className='journal-membership';card.setAttribute('aria-label','会员介绍');card.setAttribute('role','button');card.setAttribute('tabindex','0');card.style.cursor='pointer';card.innerHTML='<svg class="jm-icon" viewBox="0 0 64 72" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M9 6H55V15L60 19L55 23V31L60 35L55 39V47L60 51L55 55V66H9V58L4 54L9 50V42L4 38L9 34V26L4 22L9 18Z"/><rect x="16" y="16" width="32" height="39" rx="2"/><path d="M21 29L27 35L32 25L37 35L43 29L40 44H24Z"/></svg><div><div class="jm-note">ÁNIMO CLUB · 会员介绍</div><h3>会员介绍</h3><p>五档权益、四款皮肤与积分说明，点这里查看。</p></div>';card.addEventListener('click',function(){if(window.openMemberPay)window.openMemberPay()});card.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&window.openMemberPay){e.preventDefault();window.openMemberPay()}});g.appendChild(card);}
 Array.from(g.children).forEach(function(e){if(e.textContent.trim().startsWith('🗺️ 情景区')||e.textContent.trim().startsWith('情景区 · 文化地图'))e.classList.add('journal-scene-entry')});
}

window.__animoJournalView={mount:journalDecor,deactivate:journalDecor};
if(root.dataset.animoView==='journal')journalDecor();
})();
