// admin-opt.js — 后台改版定版结构搬运（v98.60）：案七定版变体＋胶囊版式（opt8）
// 站长 2026-12-05 点定。只移动既有 DOM 节点（不克隆、不改任何 onclick 与功能逻辑），go() 等原函数照常工作。
// 定版口径：body[data-aopt="7"]＋body.aopt8（胶囊差异靠 .aopt8 类在 CSS 里分流）。
(function () {
  function apply() {
    var app = document.querySelector('#appView');
    var side = document.querySelector('#sideBar');
    if (!app || !side) return;
    if (document.body.getAttribute('data-aopt') === '7' && document.body.classList.contains('aopt8')) return;
    document.body.setAttribute('data-aopt', '7');
    document.body.classList.add('aopt8');
    var brand = side.querySelector('.brand');
    var nav = side.querySelector('.nav');
    // 图标替换（站长 2026-12-05 10:13 令）：左栏小图标换主站工作台同款——只改 <use> 指向，按钮/onclick/徽章原样。
    var swap = { dash: 'control-knobs', reviews: 'clipboard', passwd: 'locked' };
    side.querySelectorAll('.nav .ni').forEach(function (btn) {
      var use = btn.querySelector('use');
      if (!use) return;
      var dp = btn.getAttribute('data-p');
      if (dp && swap[dp]) use.setAttribute('href', '#ic-' + swap[dp]);
    });
    if (brand) {
      var h1 = brand.querySelector('h1');
      if (h1) h1.textContent = 'Ánimo 西班牙语学苑';
      var sub = brand.querySelector('.sub');
      if (sub) sub.textContent = '后台管理 · DELE & SIELE';
    }
    // 看板：云端数据视图与最近动态提为首行并排（节点本体移动，不克隆）
    var dash = document.querySelector('#pg-dash');
    if (dash && !document.querySelector('#dashRow7')) {
      var cardOf = function (id) { var e = document.getElementById(id); return e ? e.closest('.card') : null; };
      var cloud = cardOf('learnerSel');
      var recent = cardOf('recentList');
      if (cloud && recent && cloud.parentNode === dash) {
        var row = document.createElement('div');
        row.id = 'dashRow7';
        dash.insertBefore(row, cloud);
        row.appendChild(cloud);
        row.appendChild(recent);
      }
    }
  }
  window.__aoptApply = apply;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
