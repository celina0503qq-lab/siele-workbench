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

/* ============================================================
   意见箱（v98.78 · siele-auth fnbatch-r20 配套）
   入口与 section 由本 IIFE 注入（生产页结构不动）：侧栏「用户管理」
   之后加「意见箱」按钮（未读琥珀徽标＋待回复计数），section 插在
   #pg-users 之后；window.go 包一层，go('feedback') 时渲染列表。
   删除按钮仅 owner 渲染（函数侧 requireOwner 双保险）。
   ============================================================ */
(function(){
  'use strict';
  var CATS = { suggest:'建议', bug:'遇到问题', correction:'内容纠错', other:'其他' };
  var ERR_MSG = {
    FEEDBACK_EMPTY:'回复正文是空的。', FEEDBACK_TOO_LONG:'回复超 1000 字上限。',
    FEEDBACK_THREAD_NOT_FOUND:'这帖已不存在（可能已被删除）。'
  };
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function fmtT(ts){
    if(!ts) return '';
    var d = new Date(ts), p = function(n){ return (n < 10 ? '0' : '') + n; };
    return p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function ses(){ try { return (typeof cloudSession === 'function') ? cloudSession() : null; } catch(e){ return null; } }
  function isAdmin(){ var s = ses(); return !!(s && s.sessionToken && typeof cloudIsAdminSes === 'function' && cloudIsAdminSes(s)); }
  function isOwner(){ var s = ses(); return !!(s && typeof cloudIsOwnerSes === 'function' && cloudIsOwnerSes(s)); }
  function callA(action, payload){
    var s = ses();
    return callSieleAuth({ action: action, sessionToken: s && s.sessionToken, payload: payload || {} })
      .then(function(r){ return r || { ok:false, code:'BRIDGE_ERROR' }; }, function(){ return { ok:false, code:'BRIDGE_ERROR' }; });
  }
  function authorLabel(it){
    if(it.displayName) return esc(it.displayName);
    if(it.authorKind === 'guest') return '匿名访客';
    if(it.authorKind === 'user_anon') return '匿名用户';
    return '—';
  }
  var state = { page: 1, category: '', onlyPending: false, counts: { unread: 0, pending: 0, total: 0 } };

  /* ---------- 注入导航与 section ---------- */
  function inject(){
    var usersBtn = document.querySelector('.ni[data-p="users"]');
    if(usersBtn && !document.getElementById('fbxNav')){
      var btn = document.createElement('button');
      btn.className = 'ni'; btn.id = 'fbxNav'; btn.setAttribute('data-p', 'feedback');
      btn.setAttribute('onclick', "go('feedback')");
      btn.innerHTML = '<span class="ic"><svg class="icn" aria-hidden="true"><use href="#ic-e-mail"></use></svg></span>意见箱' +
        '<span class="bdg" id="fbxBdgUnread" style="background:#E08E0B;color:#fff;margin-left:auto;display:none">0</span>' +
        '<span class="fbx-pend" id="fbxBdgPend" style="display:none">待回复 0</span>';
      var _sub=document.getElementById('usersSubmenu');
      (_sub||usersBtn).insertAdjacentElement('afterend', btn);
    }
    var usersSec = document.getElementById('pg-users');
    if(usersSec && !document.getElementById('pg-feedback')){
      var sec = document.createElement('section');
      sec.className = 'page'; sec.id = 'pg-feedback';
      sec.innerHTML =
        '<h2 style="margin:2px 0 4px;font-size:19px">意见箱 <span style="font-size:12px;color:#94A3B8;font-weight:600">Bandeja de opiniones</span></h2>' +
        '<div id="fbxAdmMain"><div class="fbx-empty">正在加载…</div></div>';
      usersSec.insertAdjacentElement('afterend', sec);
    }
  }
  function setBadges(){
    var u = document.getElementById('fbxBdgUnread'), p = document.getElementById('fbxBdgPend');
    if(u){ u.style.display = state.counts.unread > 0 ? '' : 'none'; u.textContent = state.counts.unread; }
    if(p){ p.style.display = state.counts.pending > 0 ? '' : 'none'; p.textContent = '待回复 ' + state.counts.pending; }
  }
  function refreshBadges(){
    if(!isAdmin()) return;
    callA('adminListFeedback', { page: 1, pageSize: 1 }).then(function(r){
      if(r && r.ok){ state.counts = { unread: r.unreadCount || 0, pending: r.pendingCount || 0, total: r.allTotal || 0 }; setBadges(); }
    });
  }

  /* ---------- 列表视图 ---------- */
  function chipsHTML(){
    var defs = [ ['', '全部'], ['suggest', '建议'], ['bug', '遇到问题'], ['correction', '内容纠错'], ['other', '其他'] ];
    var h = defs.map(function(d){
      return '<button class="fbx-chip' + (state.category === d[0] && !state.onlyPending ? ' on' : '') + '" data-fcat="' + d[0] + '">' + d[1] + '</button>';
    }).join('');
    h += '<button class="fbx-chip' + (state.onlyPending ? ' on' : '') + '" data-fpend="1">只看待回复</button>';
    return h;
  }
  function itemHTML(it){
    var pending = it.threadState === 'pending_reply';
    var tags = '<span class="fbx-tag">' + esc(CATS[it.category] || '其他') + '</span>' +
      '<span>' + authorLabel(it) + '</span><span>' + esc(fmtT(it.createdAt)) + '</span>' +
      (pending ? '<span class="fbx-tag amber">待回复</span>' : '<span class="fbx-tag green">已回复</span>') +
      '<span style="margin-left:auto">共 ' + Number(it.msgCount || 0) + ' 轮</span>';
    if(it.status === 'unread'){
      return '<div class="fbx-item" data-fid="' + esc(it._id) + '">' +
        '<div class="fbx-item-h"><span class="fbx-unreadot"></span>' + tags + '</div>' +
        '<div class="fbx-item-b">' + esc(it.body) + '</div>' +
        (it.contact ? '<div class="fbx-contact">联系方式：' + esc(it.contact) + '</div>' : '') +
        '<div class="fbx-item-f">' +
          '<button class="fbx-btn pri" data-fact="reply">回复</button>' +
          '<button class="fbx-btn" data-fact="fold">收起（标已读）</button>' +
          (isOwner() ? '<button class="fbx-btn danger" data-fact="del">删除</button>' : '') +
        '</div><div class="fbx-thread-slot"></div></div>';
    }
    return '<div class="fbx-folded" data-fid="' + esc(it._id) + '" data-fact="expand">' +
      '<span class="fbx-tag">' + esc(CATS[it.category] || '其他') + '</span>' +
      '<span class="fbx-sum-t">' + esc(it.body) + '</span>' +
      '<span>' + esc(fmtT(it.createdAt)) + '</span>' +
      (pending ? '<span class="fbx-tag amber">待回复</span>' : '<span class="fbx-tag green">已回复</span>') +
      '<span>共 ' + Number(it.msgCount || 0) + ' 轮</span><span>▾</span></div>';
  }
  function renderList(){
    var main = document.getElementById('fbxAdmMain');
    if(!main) return;
    if(!isAdmin()){ main.innerHTML = '<div class="fbx-empty">仅管理员会话可查看意见箱。</div>'; return; }
    var payload = { page: state.page, pageSize: 30 };
    if(state.category) payload.category = state.category;
    if(state.onlyPending) payload.onlyPending = true;
    callA('adminListFeedback', payload).then(function(r){
      if(!r || !r.ok){ main.innerHTML = '<div class="fbx-empty">加载失败（' + esc((r && r.code) || '网络错误') + '），刷新页面再试。</div>'; return; }
      state.counts = { unread: r.unreadCount || 0, pending: r.pendingCount || 0, total: r.allTotal || 0 };
      setBadges();
      var h = '<div class="fbx-sum"><span>未读 <b>' + r.unreadCount + '</b></span>' +
        '<span class="fbx-warn">待回复 ' + r.pendingCount + '</span>' +
        '<span>共 <b>' + r.allTotal + '</b> 帖</span>' +
        '<span style="margin-left:auto" class="fbx-chips">' + chipsHTML() + '</span></div>';
      if(!r.items.length) h += '<div class="fbx-empty">这一栏暂时没有帖子。</div>';
      h += r.items.map(itemHTML).join('');
      if(r.total > r.pageSize){
        h += '<div style="display:flex;gap:8px;justify-content:center;margin:6px 0 14px">' +
          (state.page > 1 ? '<button class="fbx-btn" data-fpage="prev">← 上一页</button>' : '') +
          '<span style="font-size:12px;color:#94A3B8;align-self:center">第 ' + r.page + ' 页 · 共 ' + r.total + ' 帖</span>' +
          (state.page * r.pageSize < r.total ? '<button class="fbx-btn" data-fpage="next">下一页 →</button>' : '') + '</div>';
      }
      main.innerHTML = h;
    });
  }

  /* ---------- 线程（就地展开） ---------- */
  function renderThreadInto(slot, threadId){
    callA('adminGetFeedbackThread', { id: threadId }).then(function(r){
      if(!r || !r.ok){ slot.innerHTML = '<div class="fbx-err on">' + esc(ERR_MSG[(r && r.code)] || '加载失败，再试一次。') + '</div>'; return; }
      var th = r.thread || {};
      var msgs = '';
      (r.messages || []).forEach(function(m){
        if(m.from === 'admin') msgs += '<div class="fbx-msg adm"><div class="fbx-who">管理员</div>' + esc(m.body) + '<span class="fbx-mt">' + esc(fmtT(m.createdAt)) + '</span></div>';
        else msgs += '<div class="fbx-msg me"><div class="fbx-who">投稿人</div>' + esc(m.body) + '<span class="fbx-mt">' + esc(fmtT(m.createdAt)) + '</span></div>';
      });
      slot.innerHTML =
        '<div class="fbx-threadbox">' + msgs +
          '<div style="font-size:11px;font-weight:800;letter-spacing:.06em;color:#94A3B8">回复 · RESPONDER（署名「管理员」，不限额）</div>' +
          '<textarea class="fbx-ta" rows="3" maxlength="1000" placeholder="写回复…"></textarea>' +
          '<div class="fbx-err"></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button class="fbx-btn pri" data-fact="send">发送回复</button>' +
            '<button class="fbx-btn" data-fact="collapse">收起</button>' +
            (isOwner() ? '<button class="fbx-btn danger" data-fact="del" style="margin-left:auto">删除整帖（不可恢复）</button>' : '') +
          '</div>' +
        '</div>';
      refreshBadges();
    });
  }
  function doDelete(id){
    if(!window.confirm('删除整帖后不可恢复（帖子和全部对话一起删），确认删除？')) return;
    callA('adminDeleteFeedback', { id: id }).then(function(r){
      if(r && r.ok){ renderList(); }
      else alert('删除失败：' + ((r && r.code) || '网络错误'));
    });
  }

  /* ---------- 事件委托 ---------- */
  document.addEventListener('click', function(ev){
    var sec = document.getElementById('pg-feedback');
    if(!sec || !sec.contains(ev.target)) return;
    var chip = ev.target.closest('[data-fcat],[data-fpend]');
    if(chip){
      if(chip.hasAttribute('data-fpend')){ state.onlyPending = !state.onlyPending; }
      else { state.category = chip.getAttribute('data-fcat'); state.onlyPending = false; }
      state.page = 1; renderList(); return;
    }
    var pg = ev.target.closest('[data-fpage]');
    if(pg){ state.page += (pg.getAttribute('data-fpage') === 'next' ? 1 : -1); renderList(); return; }
    var holder = ev.target.closest('[data-fid]');
    if(!holder) return;
    var id = holder.getAttribute('data-fid');
    var btn = ev.target.closest('[data-fact]');
    var act = btn ? btn.getAttribute('data-fact') : (holder.classList.contains('fbx-folded') ? 'expand' : '');
    var slot = holder.querySelector('.fbx-thread-slot');
    if(act === 'expand'){
      if(holder.classList.contains('fbx-folded')){ renderListAndExpand(id); }
      else if(slot && !slot.innerHTML) renderThreadInto(slot, id);
    }
    else if(act === 'reply'){ if(slot) renderThreadInto(slot, id); }
    else if(act === 'fold' || act === 'collapse'){
      callA('adminMarkFeedbackRead', { ids: [id] }).then(renderList);
    }
    else if(act === 'del'){ doDelete(id); }
    else if(act === 'send'){
      var box = holder.querySelector('.fbx-threadbox');
      var ta = box && box.querySelector('textarea');
      var err = box && box.querySelector('.fbx-err');
      if(!ta) return;
      var text = ta.value.trim();
      if(!text){ if(err){ err.textContent = ERR_MSG.FEEDBACK_EMPTY; err.classList.add('on'); } return; }
      btn.disabled = true;
      callA('adminReplyFeedback', { id: id, body: text, clientRequestId: 'adm-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) }).then(function(r){
        btn.disabled = false;
        if(r && r.ok){ if(slot) renderThreadInto(slot, id); refreshBadges(); }
        else if(err){ err.textContent = ERR_MSG[(r && r.code)] || '发送失败，再试一次。'; err.classList.add('on'); }
      });
    }
  });
  function renderListAndExpand(id){
    /* 已读折叠行点开：就地换成展开卡并加载线程（adminGetFeedbackThread 打开即标已读，已读帖无副作用） */
    callA('adminGetFeedbackThread', { id: id }).then(function(r){
      if(!r || !r.ok) return;
      var holder = document.querySelector('#pg-feedback [data-fid="' + id + '"]');
      if(!holder) return;
      var div = document.createElement('div');
      div.innerHTML = itemHTML(Object.assign({}, r.thread, { status: 'unread' }));
      var card = div.firstChild;
      holder.replaceWith(card);
      var slot = card.querySelector('.fbx-thread-slot');
      if(slot) renderThreadInto(slot, id);
    });
  }

  /* ---------- go() 包装与启动 ---------- */
  function boot(){
    inject();
    if(typeof window.go === 'function' && !window.__fbxGoWrapped){
      var origGo = window.go;
      window.go = function(p){
        origGo(p);
        if(p === 'feedback') renderList();
      };
      window.__fbxGoWrapped = true;
    }
    refreshBadges();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.__fbxAdmin = { refresh: renderList, badges: refreshBadges };
})();
