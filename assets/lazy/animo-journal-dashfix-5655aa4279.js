/* Ánimo 手账风仪表盘对齐补丁·装饰件（候选·未推送）
   只给快捷操作卡补呈现件：线描插画（自绘线条图标）＋副标题＋右下箭头。
   只动呈现层，不改任何功能、数据与跳转。 */
(function(){
  'use strict';
  var ICONS = {
    flash: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 8 C16 5.5 21 5.5 24 9 L24 40 C21 36.8 16 36.4 10 38.6 Z"/><path d="M38 8 C32 5.5 27 5.5 24 9 L24 40 C27 36.8 32 36.4 38 38.6 Z"/><path d="M15 15 C17.5 14.2 19.5 14.3 21 15.4 M15 22 C17.5 21.2 19.5 21.3 21 22.4 M27 15.4 C28.5 14.3 30.5 14.2 33 15 M27 22.4 C28.5 21.3 30.5 21.2 33 22"/></svg>',
    quiz: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="11" y="7" width="26" height="34" rx="3"/><path d="M18 17 l3 3 5 -6 M18 28 l3 3 5 -6 M30 18 h6 M30 29 h6" stroke-dasharray="0"/><path d="M17.5 17.5 l2.6 2.6 4.4 -5.4 M17.5 28.5 l2.6 2.6 4.4 -5.4"/></svg>',
    grammar: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M38 6 C24 8 13 18 11 33 L9 42 L18 40 C33 38 42 24 38 6 Z"/><path d="M13 37 C19 27 27 18 35 12 M17 30 h7 M20 24 h7 M24 18 h6"/></svg>',
    speak: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="19" y="5" width="10" height="20" rx="5"/><path d="M13 20 a11 11 0 0 0 22 0 M24 31 v7 M16 41 h16"/></svg>',
    generic: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="24" cy="24" r="4"/><path d="M24 8 v6 M24 34 v6 M8 24 h6 M34 24 h6"/></svg>'
  };
  /* v105.97：副标题补齐快捷池全部 14 个可选入口（站长 01:07 裁定：自选键位也补副标题）。
     池清单出自 index.html 的 window._wbQuickPool；固定四卡原文不动，余十项同风格「名词 · 说明」。 */
  var SUBS = { flash: '词卡 · 拼写与复习', quiz: '试题 · 自选练习', test: '试题 · 自选练习', grammar: '语法 · 系统学习', speak: '语音 · 发音跟读', shadow: '语音 · 发音跟读',
    errors: '错题 · 分类复盘', planner: '计划 · 复习安排', resources: '资源 · 精选推荐', reading: '外刊 · 原版阅读',
    dele: '备考 · DELE 专项', siele: '备考 · SIELE 专项', writing: '写作 · 动手练笔', speaking: '口语 · 话题练习',
    refine: '精炼 · 逐句精读', vocab: '词汇 · 全量查阅' };
  var ICONKEY = { flash: 'flash', quiz: 'quiz', test: 'quiz', grammar: 'grammar', speak: 'speak', shadow: 'speak' };
  function decorate(){
    if (document.documentElement.dataset.animoView !== 'journal') return;
    if (document.body.dataset.page !== 'dash') return;
    var btns = document.querySelectorAll('#main .quick-grid button[data-wq]:not([data-jq])');
    btns.forEach(function(b){
      b.setAttribute('data-jq', '1');
      var key = b.getAttribute('data-wq') || '';
      var ic = document.createElement('span'); ic.className = 'jq-ic'; ic.setAttribute('aria-hidden', 'true');
      ic.innerHTML = ICONS[ICONKEY[key] || 'generic'] || ICONS.generic;
      b.appendChild(ic);
      if (SUBS[key]) { var s = document.createElement('span'); s.className = 'jq-sub'; s.textContent = SUBS[key]; b.appendChild(s); }
      var a = document.createElement('span'); a.className = 'jq-arrow'; a.setAttribute('aria-hidden', 'true'); a.textContent = '\u2192';
      b.appendChild(a);
    });
  }
  function undecorate(){
    document.querySelectorAll('#main .quick-grid button[data-jq]').forEach(function(b){
      b.removeAttribute('data-jq');
      b.querySelectorAll('.jq-ic,.jq-sub,.jq-arrow').forEach(function(n){ n.remove(); });
    });
  }
  var mo = null;
  function mount(){
    decorate();
    if (!mo) { mo = new MutationObserver(function(){ decorate(); }); mo.observe(document.body, { childList: true, subtree: true }); }
  }
  function deactivate(){ undecorate(); if (mo) { mo.disconnect(); mo = null; } }
  window.__animoJournalDashfix = { mount: mount, deactivate: deactivate, decorate: decorate };
  if (document.documentElement.dataset.animoView === 'journal') mount();
})();
