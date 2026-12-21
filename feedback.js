/* ============================================================
   意见投稿 · 主站接线（v98.78 · siele-auth fnbatch-r20 配套）
   入口共用一个弹层：页脚直达链/顶栏信箱钮（window._fbxOpen 分流）/
   「我的」区可折叠卡；新回复提醒挂入口红角标（v5，撤悬浮胶囊；
   v5.1 顶栏钮为第三处角标位）。
   调用走全站统一桥 window._deleCloudCall
   （action＋payload 透传，桥在 admin.html 侧转发云函数）。
   凭据存 localStorage swa_feedback_threads（只存本机），草稿存
   swa_feedback_draft（提交成功才清）。视觉口径见 feedback.css。
   ============================================================ */
(function(){
  'use strict';
  var LS_THREADS = 'swa_feedback_threads';
  var LS_DRAFT = 'swa_feedback_draft';
  var CATS = [ ['suggest','建议'], ['bug','遇到问题'], ['correction','内容纠错'], ['other','其他'] ];
  var ERR_MSG = {
    FEEDBACK_EMPTY: '正文还没写呢，先写两句再提交吧。',
    FEEDBACK_TOO_LONG: '内容有点长（上限 1000 字），精简一下再发。',
    FEEDBACK_DAILY_LIMIT: '今天的投稿/追问次数已用完，明天再来吧。',
    FEEDBACK_TOO_FAST: '发得有点快，歇一分钟再试。',
    FEEDBACK_THREAD_NOT_FOUND: '没找到这条意见（可能已被删除，或凭据已失效）。',
    FEEDBACK_CODE_INVALID: '查询码不对，检查一下再试（共 8 位，如 K7QX-29MD）。',
    FEEDBACK_CODE_LOCKED: '试错次数太多，这个查询入口先锁 1 小时；本机发过的帖子不受影响。',
    NETWORK_ERROR: '网络不太稳，没发出去，稍后再试一次。',
    BRIDGE_ERROR: '网络不太稳，没发出去，稍后再试一次。',
    NET_CLIENT_ERROR: '网络不太稳，没发出去，稍后再试一次。',
    SDK_LOAD_FAILED: '网络不太稳，没发出去，稍后再试一次。',
    UNKNOWN_BRIDGE_ACTION: '这个版本还没接通意见功能，刷新一下页面再试。'
  };
  function errText(r){ return ERR_MSG[(r && r.code) || ''] || '没成功，再试一次。'; }
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function fmtT(ts){
    if(!ts) return '';
    var d = new Date(ts), p = function(n){ return (n < 10 ? '0' : '') + n; };
    return p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function catName(k){ for(var i = 0; i < CATS.length; i++) if(CATS[i][0] === k) return CATS[i][1]; return '其他'; }
  function session(){
    try { return JSON.parse(localStorage.getItem('swa_cloud_session_v1') || 'null'); } catch(e){ return null; }
  }
  function loggedIn(){ var s = session(); return !!(s && s.username && !window.__guestActive); }
  function myName(){ var s = session(); return (s && s.username) || ''; }
  function loadThreads(){
    try { var a = JSON.parse(localStorage.getItem(LS_THREADS) || '[]'); return Array.isArray(a) ? a : []; } catch(e){ return []; }
  }
  function saveThread(token, threadId){
    if(!token || !threadId) return;
    var a = loadThreads().filter(function(x){ return x.threadId !== threadId; });
    a.unshift({ token: token, threadId: threadId, savedAt: Date.now() });
    try { localStorage.setItem(LS_THREADS, JSON.stringify(a.slice(0, 30))); } catch(e){}
  }
  function dropThread(threadId){
    try { localStorage.setItem(LS_THREADS, JSON.stringify(loadThreads().filter(function(x){ return x.threadId !== threadId; }))); } catch(e){}
  }
  function tokenFor(threadId){
    var a = loadThreads();
    for(var i = 0; i < a.length; i++) if(a[i].threadId === threadId) return a[i].token;
    return '';
  }
  function loadDraft(){
    try { return JSON.parse(localStorage.getItem(LS_DRAFT) || 'null') || {}; } catch(e){ return {}; }
  }
  function saveDraft(d){ try { localStorage.setItem(LS_DRAFT, JSON.stringify(d)); } catch(e){} }
  function clearDraft(){ try { localStorage.removeItem(LS_DRAFT); } catch(e){} }
  function call(action, payload){
    if(typeof window._deleCloudCall !== 'function') return Promise.resolve({ ok:false, code:'NETWORK_ERROR' });
    return window._deleCloudCall(action, { payload: payload || {} }).then(function(r){
      return r || { ok:false, code:'NETWORK_ERROR' };
    }, function(){ return { ok:false, code:'NETWORK_ERROR' }; });
  }
  function newCrid(){ return 'fb-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10); }

  /* ---------------- 汇总状态（卡头/我的意见/入口角标共用） ---------------- */
  var summary = { threads: [], totalUnseen: 0, adminUnseen: 0, adminPending: 0, adminTotal: 0, loaded: false };
  function isAdminSes(){ var s = session(); return !!(s && (s.role === 'admin' || s.role === 'owner')); }
  /* 回复署名：管理员·账号ID / 站长·账号ID；历史消息查不到回复人只显「管理员」 */
  function admWho(m){
    m = m || {};
    var name = m.replierName || m.replyByName || m.fromName || m.adminName || m.authorName || m.username || '';
    if(name && typeof name === 'object') name = name.username || name.name || '';
    name = String(name || '').trim();
    if(/^usr_/.test(name)) name = '';
    var role = String(m.replierRole || m.replyByRole || m.fromRole || m.adminRole || m.role || '');
    var label = role === 'owner' ? '站长' : '管理员';
    return name ? (label + '·' + name) : '管理员';
  }
  window.__fbxAdmWho=admWho;
  function mySig(){
    var s = session();
    if(!s || !s.username) return '管理员';
    return (s.role === 'owner' ? '站长·' : '管理员·') + s.username;
  }
  /* v101.75 信箱小红点双向：普通用户＝管理员新回复未读（totalUnseen）；
     管理员/站长＝新投稿与用户追问未读（adminListFeedback.unreadCount）。
     两数合并挂横栏邮箱角标；点开分流见 _fbxOpen。 */
  var _fbSumBusy = false, _fbSumAt = 0, _fbSumQueued = null, _fbSumQueuedRes = null;
  function refreshSummary(){
    if(_fbSumBusy){
      /* 忙碌时排队补跑一轮，不吞掉 markSeen/关闭弹层后的刷新（旧版直接 resolve，
         角标停在旧值看完不消） */
      if(!_fbSumQueued) _fbSumQueued = new Promise(function(res){ _fbSumQueuedRes = res; });
      return _fbSumQueued;
    }
    _fbSumBusy = true; _fbSumAt = Date.now();
    var tokens = loadThreads().map(function(x){ return x.token; });
    if(!tokens.length && !loggedIn()){ _fbSumBusy = false; summary = { threads: [], totalUnseen: 0, adminUnseen: 0, adminPending: 0, adminTotal: 0, loaded: true }; renderSummary(); _fbSumDrain(); return Promise.resolve(); }
    var jobs = [call('checkFeedbackReplies', { tokens: tokens })];
    if(isAdminSes()) jobs.push(call('adminListFeedback', { page: 1, pageSize: 1 }));
    return Promise.all(jobs).then(function(rs){
      _fbSumBusy = false;
      var r = rs[0], ra = rs[1];
      if(r && r.ok){ summary.threads = r.threads || []; summary.totalUnseen = r.totalUnseen || 0; }
      if(ra && ra.ok){ summary.adminUnseen = ra.unreadCount || 0; summary.adminPending = ra.pendingCount || 0; summary.adminTotal = ra.allTotal || 0; }
      else if(!isAdminSes()){ summary.adminUnseen = 0; summary.adminPending = 0; summary.adminTotal = 0; }
      summary.loaded = true;
      renderSummary();
      _fbSumDrain();
    }, function(){ _fbSumBusy = false; _fbSumDrain(); });
  }
  function _fbSumDrain(){
    if(!_fbSumQueued) return;
    var res = _fbSumQueuedRes; _fbSumQueued = null; _fbSumQueuedRes = null;
    refreshSummary().then(res, res);
  }
  function unseenTotal(){ return (summary.totalUnseen || 0) + (summary.adminUnseen || 0); }
  /* r121 C: 信箱未读并入 60s ping, 角标随心跳更新, 不再 30 秒独立轮询 */
  window.__fbxApplyPing = function(fb){
    if(!fb || typeof fb.totalUnseen !== 'number') return;
    summary.totalUnseen = fb.totalUnseen; summary.loaded = true; renderSummary();
  };
  function renderSummary(){
    var n = unseenTotal(), cnt = summary.threads.length;
    var sub = document.getElementById('fbxCardSub');
    if(sub){
      if(isAdminSes()){
        sub.innerHTML = '管理员模式 · 未读 ' + (summary.adminUnseen || 0) +
          ' · <span class="fbx-new">待回复 ' + (summary.adminPending || 0) + '</span>，点开在线回复';
      } else {
        sub.innerHTML = 'Tu opinión · ' + ((summary.totalUnseen || 0) > 0
          ? '<span class="fbx-new">' + summary.totalUnseen + ' 条新回复</span>，点开看看'
          : (cnt > 0 ? '已投 ' + cnt + ' 帖，随时追问' : '有建议或问题，写给我们'));
      }
    }
    var admCard = document.getElementById('fbxCardAdmin');
    var formCard = document.getElementById('fbxCardForm');
    if(admCard) admCard.style.display = isAdminSes() ? '' : 'none';
    if(formCard) formCard.style.display = isAdminSes() ? 'none' : '';
    var admCardCounts = document.getElementById('fbxCardAdminCounts');
    if(admCardCounts) admCardCounts.textContent =
      '未读 ' + (summary.adminUnseen || 0) + ' · 待回复 ' + (summary.adminPending || 0) +
      ' · 共 ' + (summary.adminTotal || 0) + ' 帖';
    var mine = document.getElementById('fbxMineRow');
    if(mine){
      if(cnt > 0){
        mine.style.display = '';
        mine.innerHTML = '📁 <span>我的意见（<b>' + cnt + ' 帖</b>' + ((summary.totalUnseen || 0) > 0 ? ' · <span class="fbx-new">' + summary.totalUnseen + ' 条新回复</span>' : '') + '）</span><span>查看并追问 →</span>';
      } else mine.style.display = 'none';
    }
    var admMine = document.getElementById('fbxAdmMineRow');
    if(admMine) admMine.innerHTML = admMineText();
    var admCounts = document.getElementById('fbxAdmCounts');
    if(admCounts && admState.loaded) admCounts.textContent = admCountsText();
    renderBadges(n);
  }
  /* 入口红角标（v5）：卡头、页脚直达链、顶栏信箱钮（v5.1）与落地页顶栏信箱钮（v5.2）
     共用同一未读数，无未读不渲染。页脚链与落地顶栏钮在落地页与应用内各有一份
     （同名角标不止一个），必须遍历全部统一更新——只取第一个会漏掉落地页那份
     （v5.1 补拍整页图实测发现，2026-12-06 修复）。 */
  function renderBadges(n){
    var label = n > 99 ? '99+' : String(n);
    var card = document.getElementById('fbxCardBadge');
    if(card){ card.textContent = label; card.style.display = n > 0 ? '' : 'none'; }
    document.querySelectorAll('.fbx-foot-link .fbx-badge').forEach(function(foot){
      foot.textContent = label; foot.style.display = n > 0 ? '' : 'none';
    });
    document.querySelectorAll('.fbx-land-badge').forEach(function(land){
      land.textContent = label; land.style.display = n > 0 ? '' : 'none';
    });
    var top = document.getElementById('fbxTopBadge');
    if(top){ top.textContent = label; top.style.display = n > 0 ? '' : 'none'; }
  }
  /* 落地页顶栏会被 _wbLandingRefresh 整段重建 innerHTML，新钮角标回到空态；
     sweep 里对账一次（值一致就不写 DOM，避免 MutationObserver 自激循环）。 */
  function syncLandBadges(){
    var n = unseenTotal();
    var label = n > 99 ? '99+' : String(n), disp = n > 0 ? '' : 'none';
    document.querySelectorAll('.fbx-land-badge').forEach(function(b){
      if(b.textContent !== label || b.style.display !== disp){ b.textContent = label; b.style.display = disp; }
    });
  }

  /* ---------------- 表单（卡内与弹层共用一份构建器） ---------------- */
  function formHTML(prefix){
    var d = loadDraft();
    var chips = CATS.map(function(c){
      return '<button type="button" class="fbx-chip' + ((d.category || 'bug') === c[0] ? ' on' : '') + '" data-cat="' + c[0] + '">' + c[1] + '</button>';
    }).join('');
    var idRow = '';
    if(loggedIn()){
      idRow = '<div class="fbx-flabel">身份 · CÓMO FIRMAR</div>' +
        '<div class="fbx-seg" id="' + prefix + 'Seg">' +
        '<button type="button" class="' + (!d.anon ? 'on' : '') + '" data-anon="0">挂名提交 · ' + esc(myName()) + '</button>' +
        '<button type="button" class="' + (d.anon ? 'on' : '') + '" data-anon="1">匿名提交</button></div>';
    } else {
      idRow = '<div class="fbx-flabel">称呼（选填）· NOMBRE</div>' +
        '<input class="fbx-in" id="' + prefix + 'Name" maxlength="20" placeholder="选填，怎么称呼你都行" value="' + esc(d.displayName || '') + '">';
    }
    return idRow +
      '<div class="fbx-flabel">分类 · TIPO</div><div class="fbx-chips" id="' + prefix + 'Chips">' + chips + '</div>' +
      '<div class="fbx-flabel">正文 · TU MENSAJE</div>' +
      '<textarea class="fbx-ta" id="' + prefix + 'Body" rows="5" maxlength="1000" placeholder="想说点什么？建议、遇到的问题、发现的错处，都可以写在这里。">' + esc(d.body || '') + '</textarea>' +
      '<div class="fbx-count"><span id="' + prefix + 'Count">' + String(d.body || '').length + '</span> / 1000</div>' +
      '<div class="fbx-flabel">联系方式（选填）· CONTACTO</div>' +
      '<input class="fbx-in" id="' + prefix + 'Contact" maxlength="100" placeholder="选填，留邮箱/微信方便我们回复你，不留也没关系" value="' + esc(d.contact || '') + '">' +
      '<input class="fbx-honey" id="' + prefix + 'Hp" type="text" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<div class="fbx-err" id="' + prefix + 'Err"></div>' +
      '<button type="button" class="fbx-submit" id="' + prefix + 'Submit">提交意见 · Enviar</button>' +
      '<div class="fbx-hint">游客每天可投 3 条、登录用户 10 条（追问合并计数）；管理员会在后台看到并回复，有新回复时这个入口上会挂红色角标提醒你。站内回复不收费，也不用留联系方式。</div>';
  }
  function wireForm(prefix, onDone){
    var state = { category: loadDraft().category || 'bug', anon: !!loadDraft().anon, openedAt: Date.now() };
    var body = document.getElementById(prefix + 'Body');
    var count = document.getElementById(prefix + 'Count');
    var contact = document.getElementById(prefix + 'Contact');
    var nameIn = document.getElementById(prefix + 'Name');
    var err = document.getElementById(prefix + 'Err');
    function draftNow(){
      var d = { body: body ? body.value : '', category: state.category, anon: state.anon };
      if(contact) d.contact = contact.value;
      if(nameIn) d.displayName = nameIn.value;
      return d;
    }
    if(body) body.addEventListener('input', function(){ if(count) count.textContent = body.value.length; saveDraft(draftNow()); });
    if(contact) contact.addEventListener('input', function(){ saveDraft(draftNow()); });
    if(nameIn) nameIn.addEventListener('input', function(){ saveDraft(draftNow()); });
    var chips = document.getElementById(prefix + 'Chips');
    if(chips) chips.addEventListener('click', function(ev){
      var b = ev.target.closest('.fbx-chip'); if(!b) return;
      state.category = b.getAttribute('data-cat');
      chips.querySelectorAll('.fbx-chip').forEach(function(x){ x.classList.toggle('on', x === b); });
      saveDraft(draftNow());
    });
    var seg = document.getElementById(prefix + 'Seg');
    if(seg) seg.addEventListener('click', function(ev){
      var b = ev.target.closest('button'); if(!b) return;
      state.anon = b.getAttribute('data-anon') === '1';
      seg.querySelectorAll('button').forEach(function(x){ x.classList.toggle('on', x === b); });
      saveDraft(draftNow());
    });
    var btn = document.getElementById(prefix + 'Submit');
    if(btn) btn.addEventListener('click', function(){
      if(err) err.classList.remove('on');
      var text = body ? body.value.trim() : '';
      if(!text){ if(err){ err.textContent = ERR_MSG.FEEDBACK_EMPTY; err.classList.add('on'); } return; }
      btn.disabled = true; btn.textContent = '提交中…';
      var payload = {
        body: text, category: state.category,
        contact: contact ? contact.value.trim() : '',
        clientRequestId: newCrid(), formOpenedAt: state.openedAt
      };
      var hp = document.getElementById(prefix + 'Hp');
      if(hp && hp.value) payload.website = hp.value;
      if(loggedIn()){ if(state.anon) payload.anon = true; }
      else if(nameIn && nameIn.value.trim()) payload.displayName = nameIn.value.trim();
      call('submitFeedback', payload).then(function(r){
        btn.disabled = false; btn.textContent = '提交意见 · Enviar';
        if(r && r.ok && (r.id || r.duplicate)){
          clearDraft();
          if(r.threadToken) saveThread(r.threadToken, r.id);
          refreshSummary();
          onDone(r);
        } else if(err){ err.textContent = errText(r); err.classList.add('on'); }
      });
    });
    return state;
  }

  /* ---------------- 弹层（三视图：表单/成功/我的意见/线程） ---------------- */
  var overlay = document.createElement('div');
  overlay.className = 'fbx-overlay'; overlay.id = 'fbxOverlay';
  overlay.innerHTML =
    '<div class="fbx-modal">' +
      '<div class="fbx-modal-h"><div class="fbx-card-ic">✉</div>' +
        '<div class="fbx-card-t"><span id="fbxModalTitle">意见与建议</span><small id="fbxModalSub">Tu opinión nos importa · 每条都会看</small></div>' +
        '<button class="fbx-x" id="fbxClose" aria-label="关闭">✕</button></div>' +
      '<div class="fbx-modal-b" id="fbxModalBody"></div>' +
    '</div>';
  document.body.appendChild(overlay);
  var mBody = document.getElementById('fbxModalBody');
  var mTitle = document.getElementById('fbxModalTitle');
  var mSub = document.getElementById('fbxModalSub');
  document.getElementById('fbxClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', function(ev){ if(ev.target === overlay) closeModal(); });
  function closeModal(){ overlay.classList.remove('on'); refreshSummary(); }
  function setHead(t, s, wide){ mTitle.textContent = t; mSub.textContent = s;
    var modal = overlay.querySelector('.fbx-modal');
    if(modal) modal.classList.toggle('fbx-wide', !!wide); }

  function showForm(forceTest){
    if(isAdminSes() && !forceTest){ showAdminInbox(); return; }
    setHead('意见与建议', isAdminSes() ? '测试投稿 · 投稿后回意见箱回复' : 'Tu opinión nos importa · 每条都会看');
    mBody.innerHTML =
      (isAdminSes() ? '<div class="fbx-linkrow" id="fbxBackAdmin" style="margin:0 0 11px">← 返回管理员意见箱</div>' : '') +
      formHTML('fbxM') +
      '<div class="fbx-linkrow" id="fbxGoMine">📁 我的意见（查看回复 / 追问）→</div>' +
      '<div class="fbx-linkrow" id="fbxGoCode">🔑 有查询码？凭码找回 →</div>';
    wireForm('fbxM', showSuccess);
    var backAdm = document.getElementById('fbxBackAdmin');
    if(backAdm) backAdm.addEventListener('click', showAdminInbox);
    document.getElementById('fbxGoMine').addEventListener('click', showMine);
    document.getElementById('fbxGoCode').addEventListener('click', showCodeFind);
    overlay.classList.add('on');
  }
  function showSuccess(r){
    setHead('提交成功', '¡Recibido! · 已经收进意见箱');
    mBody.innerHTML =
      '<div class="fbx-ok-note">谢谢你写下来。管理员看到后会在这里回复你；有新回复时，「意见与建议」入口上会挂红色角标提醒。</div>' +
      (r.queryCode ? '<div class="fbx-flabel" style="text-align:center">你的查询码 · CÓDIGO（请存好，换设备凭码找回）</div>' +
        '<div class="fbx-bigcode">' + esc(r.queryCode) + '</div>' +
        '<button class="fbx-copy" id="fbxCopyCode">复制查询码</button>' : '') +
      '<button class="fbx-submit" id="fbxOkMine">查看我的意见</button>' +
      '<div class="fbx-linkrow" id="fbxOkAgain">再写一条 →</div>';
    overlay.classList.add('on');
    var cp = document.getElementById('fbxCopyCode');
    if(cp) cp.addEventListener('click', function(){
      var done = function(){ cp.textContent = '已复制 ✓'; };
      if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(r.queryCode).then(done, done);
      else done();
    });
    document.getElementById('fbxOkMine').addEventListener('click', showMine);
    document.getElementById('fbxOkAgain').addEventListener('click', function(){ showForm(isAdminSes()); });
  }
  function showMine(){
    setHead('我的意见', 'Mis mensajes · 一帖一线程');
    if(!summary.loaded){ mBody.innerHTML = '<div class="fbx-empty">正在加载…</div>'; overlay.classList.add('on'); refreshSummary().then(showMine); return; }
    if(!summary.threads.length){
      mBody.innerHTML = '<div class="fbx-empty">这台设备上还没有你投过的意见。<br>在别的设备投过？可以凭查询码找回。</div>' +
        '<div class="fbx-linkrow" id="fbxMineCode">🔑 凭查询码找回 →</div>' +
        '<button class="fbx-submit" id="fbxMineWrite">写一条意见</button>';
      overlay.classList.add('on');
      document.getElementById('fbxMineCode').addEventListener('click', showCodeFind);
      document.getElementById('fbxMineWrite').addEventListener('click', function(){ showForm(isAdminSes()); });
      return;
    }
    var rows = summary.threads.map(function(t){
      return '<div class="fbx-trow" data-tid="' + esc(t.threadId) + '">' +
        '<span class="fbx-tag">' + esc(catName(t.category)) + '</span>' +
        '<span class="fbx-sum-t">' + esc(t.bodyExcerpt || '') + '</span>' +
        (t.unseenReplies > 0 ? '<span class="fbx-new">' + t.unseenReplies + ' 条新回复</span>' : '') +
        '<span>' + esc(fmtT(t.lastAt)) + '</span><span>→</span></div>';
    }).join('');
    mBody.innerHTML = '<div class="fbx-tlist">' + rows + '</div>' +
      '<div class="fbx-linkrow" id="fbxMineCode2">🔑 凭查询码找回其他设备上的帖子 →</div>';
    overlay.classList.add('on');
    mBody.querySelectorAll('.fbx-trow').forEach(function(row){
      row.addEventListener('click', function(){ showThread(row.getAttribute('data-tid')); });
    });
    document.getElementById('fbxMineCode2').addEventListener('click', showCodeFind);
  }
  function showCodeFind(){
    setHead('凭码找回', 'Recuperar con código');
    mBody.innerHTML =
      '<div class="fbx-ok-note">输入投稿成功时给你的 8 位查询码，就能在这台设备上接着看回复、追问。找回会让旧设备上的凭据失效。</div>' +
      '<div class="fbx-codefind"><input class="fbx-in" id="fbxCodeIn" maxlength="9" placeholder="如 K7QX-29MD"><button id="fbxCodeGo">找回</button></div>' +
      '<div class="fbx-err" id="fbxCodeErr"></div>';
    overlay.classList.add('on');
    var go = document.getElementById('fbxCodeGo');
    var inp = document.getElementById('fbxCodeIn');
    var err = document.getElementById('fbxCodeErr');
    function submit(){
      err.classList.remove('on');
      var code = inp.value.trim();
      if(!code){ err.textContent = ERR_MSG.FEEDBACK_CODE_INVALID; err.classList.add('on'); return; }
      go.disabled = true;
      call('lookupFeedbackByCode', { queryCode: code }).then(function(r){
        go.disabled = false;
        if(r && r.ok && r.threadToken){
          saveThread(r.threadToken, r.threadId);
          refreshSummary().then(function(){ showThread(r.threadId); });
        } else { err.textContent = errText(r); err.classList.add('on'); }
      });
    }
    go.addEventListener('click', submit);
    inp.addEventListener('keydown', function(ev){ if(ev.key === 'Enter') submit(); });
  }
  function showThread(threadId){
    setHead('我的意见', 'Mis mensajes · 一帖一线程');
    mBody.innerHTML = '<div class="fbx-empty">正在加载对话…</div>';
    overlay.classList.add('on');
    var token = tokenFor(threadId);
    call('getFeedbackThread', { threadId: threadId, threadToken: token }).then(function(r){
      if(!r || !r.ok){
        mBody.innerHTML = '<div class="fbx-err on">' + esc(errText(r)) + '</div><div class="fbx-linkrow" id="fbxThBack">← 返回我的意见</div>';
        document.getElementById('fbxThBack').addEventListener('click', showMine);
        return;
      }
      var th = r.thread || {};
      var msgs = '<div class="fbx-msg me">' + esc(th.body || '') + '<span class="fbx-mt">我 · ' + esc(fmtT(th.createdAt)) + '</span></div>';
      (r.messages || []).forEach(function(m){
        if(m.from === 'admin') msgs += '<div class="fbx-msg adm"><div class="fbx-who">' + esc(admWho(m)) + '</div>' + esc(m.body) + '<span class="fbx-mt">' + esc(fmtT(m.createdAt)) + '</span></div>';
        else msgs += '<div class="fbx-msg me">' + esc(m.body) + '<span class="fbx-mt">我 · ' + esc(fmtT(m.createdAt)) + '</span></div>';
      });
      mBody.innerHTML =
        '<div class="fbx-linkrow" id="fbxThBack2" style="margin:0 0 11px">← 返回我的意见</div>' +
        '<div class="fbx-thread">' + msgs + '</div>' +
        '<div class="fbx-follow"><input class="fbx-in" id="fbxFollowIn" maxlength="1000" placeholder="就这条继续追问…"><button id="fbxFollowGo">发送</button></div>' +
        '<div class="fbx-err" id="fbxFollowErr"></div>' +
        '<div class="fbx-hint">一帖一线程：追问会回到管理员的待回复列表里，不用重新投稿。追问与投稿合并计数。</div>' +
        '<div style="margin-top:10px"><button type="button" class="fbx-admbtn danger" id="fbxThDel">删除这条意见</button></div>';
      document.getElementById('fbxThBack2').addEventListener('click', showMine);
      document.getElementById('fbxThDel').addEventListener('click', function(){
        if(!window.confirm('删除这条意见？帖子和全部对话一起删，不可恢复。')) return;
        var dbtn = document.getElementById('fbxThDel'); dbtn.disabled = true;
        call('deleteMyFeedback', { threadId: threadId, threadToken: tokenFor(threadId) }).then(function(rr){
          if(rr && rr.ok){ dropThread(threadId); refreshSummary().then(showMine); }
          else { dbtn.disabled = false; ferr.textContent = errText(rr); ferr.classList.add('on'); }
        });
      });
      var box = mBody.querySelector('.fbx-thread');
      if(box) box.scrollTop = box.scrollHeight;
      var _unseenHere = Math.max(Number(th.unseenReplies || 0),
        (summary.threads.filter(function(x){ return x.threadId === threadId; })[0] || {}).unseenReplies || 0);
      if(_unseenHere > 0){
        summary.threads.forEach(function(x){ if(x.threadId === threadId) x.unseenReplies = 0; });
        summary.totalUnseen = Math.max(0, (summary.totalUnseen || 0) - _unseenHere);
        renderSummary();
        call('markFeedbackSeen', { threadId: threadId, threadToken: token }).then(refreshSummary);
      }
      var fin = document.getElementById('fbxFollowIn');
      var fgo = document.getElementById('fbxFollowGo');
      var ferr = document.getElementById('fbxFollowErr');
      function send(){
        ferr.classList.remove('on');
        var text = fin.value.trim();
        if(!text){ ferr.textContent = ERR_MSG.FEEDBACK_EMPTY; ferr.classList.add('on'); return; }
        fgo.disabled = true;
        call('followUpFeedback', { threadId: threadId, threadToken: tokenFor(threadId), body: text, clientRequestId: newCrid() }).then(function(rr){
          fgo.disabled = false;
          if(rr && rr.ok){ refreshSummary(); showThread(threadId); }
          else { ferr.textContent = errText(rr); ferr.classList.add('on'); }
        });
      }
      fgo.addEventListener('click', send);
      fin.addEventListener('keydown', function(ev){ if(ev.key === 'Enter') send(); });
    });
  }

  /* ---------------- 管理员意见箱（v101.84 混合案） ----------------
     结合 A/B 优点：点信箱不跳页，弹层内先在线回复（待回复优先）；
     顶部「进入后台意见箱」直达完整后台（筛选/分页/删除全功能）；
     投稿表单对管理员折叠为底部「测试投稿」小链接，不再给自己提意见。
     动作走同一桥：adminListFeedback/adminGetFeedbackThread/
     adminReplyFeedback/adminMarkFeedbackRead/adminDeleteFeedback
     （桥白名单在 admin.html 同批补齐，权限仍全在云函数侧执法）。 */
  var admState = { onlyPending: false, expandedId: '', notice: '',
                   counts: { unread: 0, pending: 0, total: 0 }, items: [], loaded: false };
  function isOwnerSes(){ var s = session(); return !!(s && s.role === 'owner'); }
  function admAuthor(it){
    if(it.displayName) return esc(it.displayName);
    if(it.authorKind === 'guest') return '匿名访客';
    if(it.authorKind === 'user_anon') return '匿名用户';
    return '—';
  }
  function admCountsText(){
    return '未读 ' + admState.counts.unread + ' · 待回复 ' + admState.counts.pending +
           ' · 共 ' + admState.counts.total + ' 帖' +
           ((summary.totalUnseen || 0) > 0 ? ' · 我的新回复 ' + summary.totalUnseen : '');
  }
  function admMineText(){
    return (summary.totalUnseen || 0) > 0
      ? '📁 我的意见 · <span class="fbx-new">' + summary.totalUnseen + ' 条新回复</span> →'
      : '📁 我的意见（查看回复 / 追问）→';
  }
  function showAdminInbox(){
    if(!isAdminSes()){ showForm(); return; }
    setHead('意见箱 · 管理员', '在线回复 · 完整管理进后台', true);
    mBody.innerHTML =
      '<div class="fbx-admbar"><div class="fbx-admbar-t"><b>管理员模式</b>' +
      '<small id="fbxAdmCounts">正在加载…</small></div>' +
      '<button type="button" class="fbx-adm-backend" data-adm-act="backend">进入后台意见箱 →</button></div>' +
      '<div class="fbx-admtools"><div class="fbx-chips">' +
      '<button type="button" class="fbx-chip' + (!admState.onlyPending ? ' on' : '') + '" data-adm-act="filter-all">全部</button>' +
      '<button type="button" class="fbx-chip' + (admState.onlyPending ? ' on' : '') + '" data-adm-act="filter-pending">只看待回复</button></div>' +
      '<button type="button" class="fbx-chip" data-adm-act="refresh">刷新</button></div>' +
      '<div id="fbxAdmNotice"></div>' +
      '<div id="fbxAdmList"><div class="fbx-empty">正在加载意见…</div></div>' +
      '<div class="fbx-hint">随手回复在这里就能发；分类筛选、分页、批量处理等完整管理进后台意见箱。</div>' +
      '<div class="fbx-linkrow" data-adm-act="test-form">✍️ 我也要提意见（测试投稿）→</div>' +
      '<div class="fbx-linkrow" data-adm-act="mine" id="fbxAdmMineRow">' + admMineText() + '</div>';
    overlay.classList.add('on');
    if(!mBody.dataset.admWired){
      mBody.dataset.admWired = '1';
      mBody.addEventListener('click', admClick);
    }
    loadAdminInbox(admState.expandedId);
  }
  function admItemHTML(it){
    var pending = it.threadState === 'pending_reply';
    return '<div class="fbx-admitem" data-adm-id="' + esc(it._id) + '">' +
      '<div class="fbx-admitem-h">' +
        (it.status === 'unread' ? '<span class="fbx-admdot" title="未读"></span>' : '') +
        '<span class="fbx-tag">' + esc(catName(it.category)) + '</span>' +
        '<span>' + admAuthor(it) + '</span><span>' + esc(fmtT(it.createdAt)) + '</span>' +
        (pending ? '<span class="fbx-tag fbx-tag-amber">待回复</span>'
                 : '<span class="fbx-tag fbx-tag-green">已回复</span>') +
        '<span class="fbx-admrounds">共 ' + Number(it.msgCount || 0) + ' 轮</span></div>' +
      '<div class="fbx-admitem-b">' + esc(it.body || '') + '</div>' +
      (it.contact ? '<div class="fbx-admcontact">联系方式：' + esc(it.contact) + '</div>' : '') +
      '<div class="fbx-admitem-f">' +
        '<button type="button" class="fbx-admbtn pri" data-adm-act="expand">' +
          (admState.expandedId === it._id ? '收起线程' : '回复 / 查看线程') + '</button>' +
        (it.status === 'unread'
          ? '<button type="button" class="fbx-admbtn" data-adm-act="mark">标已读</button>' : '') +
        (isOwnerSes()
          ? '<button type="button" class="fbx-admbtn danger" data-adm-act="del">删除整帖</button>' : '') +
      '</div><div class="fbx-admslot"></div></div>';
  }
  function loadAdminInbox(keepId){
    var list = document.getElementById('fbxAdmList');
    if(!list) return;
    var payload = { page: 1, pageSize: 30 };
    if(admState.onlyPending) payload.onlyPending = true;
    call('adminListFeedback', payload).then(function(r){
      var list2 = document.getElementById('fbxAdmList');
      if(!list2) return;
      if(!r || !r.ok){
        list2.innerHTML = '<div class="fbx-err on">意见加载失败（' + esc((r && r.code) || '网络错误') +
          '）。可以点上方「进入后台意见箱」处理，或稍后刷新。</div>';
        return;
      }
      admState.counts = { unread: r.unreadCount || 0, pending: r.pendingCount || 0, total: r.allTotal || 0 };
      admState.items = r.items || []; admState.loaded = true;
      summary.adminUnseen = admState.counts.unread;
      summary.adminPending = admState.counts.pending;
      summary.adminTotal = admState.counts.total;
      renderBadges(unseenTotal());
      var c = document.getElementById('fbxAdmCounts');
      if(c) c.textContent = admCountsText();
      var notice = document.getElementById('fbxAdmNotice');
      if(notice) notice.innerHTML = admState.notice
        ? '<div class="fbx-admnotice">' + esc(admState.notice) + '</div>' : '';
      admState.notice = '';
      if(!admState.items.length){
        list2.innerHTML = '<div class="fbx-empty">' +
          (admState.onlyPending ? '没有待回复的意见，都处理完了。' : '意见箱暂时是空的。') + '</div>';
        admState.expandedId = '';
        return;
      }
      list2.innerHTML = admState.items.map(admItemHTML).join('');
      if(keepId && admState.items.some(function(x){ return x._id === keepId; })){
        admState.expandedId = keepId;
        expandAdminThread(keepId, true);
      } else {
        admState.expandedId = '';
      }
    });
  }
  function expandAdminThread(id, force){
    var holder = mBody.querySelector('[data-adm-id="' + id + '"]');
    if(!holder) return;
    var slot = holder.querySelector('.fbx-admslot');
    if(!slot) return;
    if(!force && admState.expandedId === id && slot.innerHTML){
      slot.innerHTML = '';
      admState.expandedId = '';
      var b0 = holder.querySelector('[data-adm-act="expand"]');
      if(b0) b0.textContent = '回复 / 查看线程';
      return;
    }
    admState.expandedId = id;
    var b1 = holder.querySelector('[data-adm-act="expand"]');
    if(b1) b1.textContent = '收起线程';
    slot.innerHTML = '<div class="fbx-empty">正在加载对话…</div>';
    call('adminGetFeedbackThread', { id: id }).then(function(r){
      var holder2 = mBody.querySelector('[data-adm-id="' + id + '"]');
      var slot2 = holder2 && holder2.querySelector('.fbx-admslot');
      if(!slot2 || admState.expandedId !== id) return;
      if(!r || !r.ok){
        slot2.innerHTML = '<div class="fbx-err on">' + esc(errText(r)) + '</div>';
        return;
      }
      var msgs = '';
      (r.messages || []).forEach(function(m){
        if(m.from === 'admin') msgs += '<div class="fbx-msg adm"><div class="fbx-who">' + esc(admWho(m)) + '</div>' + esc(m.body) + '<span class="fbx-mt">' + esc(fmtT(m.createdAt)) + '</span></div>';
        else msgs += '<div class="fbx-msg me"><div class="fbx-who">投稿人</div>' + esc(m.body) + '<span class="fbx-mt">' + esc(fmtT(m.createdAt)) + '</span></div>';
      });
      if(!msgs) msgs = '<div class="fbx-empty">还没有回复，在下面写第一条。</div>';
      slot2.innerHTML =
        '<div class="fbx-admthread">' + msgs + '</div>' +
        '<div class="fbx-flabel">在线回复 · RESPONDER（署名「' + esc(mySig()) + '」）</div>' +
        '<textarea class="fbx-ta fbx-admreply" rows="3" maxlength="1000" placeholder="写回复…"></textarea>' +
        '<div class="fbx-err fbx-admerr"></div>' +
        '<div class="fbx-admitem-f"><button type="button" class="fbx-admbtn pri" data-adm-act="send">发送回复</button>' +
        '<button type="button" class="fbx-admbtn" data-adm-act="collapse">收起</button></div>';
      var box = slot2.querySelector('.fbx-admthread');
      if(box) box.scrollTop = box.scrollHeight;
      refreshSummary();
    });
  }
  function admClick(ev){
    var btn = ev.target.closest ? ev.target.closest('[data-adm-act]') : null;
    if(!btn || !mBody.contains(btn)) return;
    var act = btn.getAttribute('data-adm-act');
    var holder = btn.closest ? btn.closest('[data-adm-id]') : null;
    var id = holder ? holder.getAttribute('data-adm-id') : '';
    if(act === 'backend'){
      overlay.classList.remove('on');
      if(typeof window.openAdminPanel === 'function'){
        window.openAdminPanel('feedback');
        setTimeout(refreshSummary, 1500);
      } else {
        showAdminInbox();
        admState.notice = '后台入口还没就绪，稍后再试。';
      }
    }
    else if(act === 'filter-all'){ admState.onlyPending = false; showAdminInbox(); }
    else if(act === 'filter-pending'){ admState.onlyPending = true; showAdminInbox(); }
    else if(act === 'refresh'){ loadAdminInbox(admState.expandedId); }
    else if(act === 'test-form'){ showForm(true); }
    else if(act === 'mine'){ showMine(); }
    else if(act === 'expand' && id){ expandAdminThread(id, false); }
    else if(act === 'collapse' && id){ expandAdminThread(id, false); }
    else if(act === 'mark' && id){
      btn.disabled = true;
      call('adminMarkFeedbackRead', { ids: [id] }).then(function(r){
        if(r && r.ok){ admState.notice = '已标为已读。'; loadAdminInbox(''); refreshSummary(); }
        else { btn.disabled = false; admState.notice = '标已读失败，再试一次。'; loadAdminInbox(admState.expandedId); }
      });
    }
    else if(act === 'del' && id){
      if(!window.confirm('删除整帖后不可恢复（帖子和全部对话一起删），确认删除？')) return;
      btn.disabled = true;
      call('adminDeleteFeedback', { id: id }).then(function(r){
        if(r && r.ok){ admState.notice = '整帖已删除。'; admState.expandedId = ''; loadAdminInbox(''); refreshSummary(); }
        else { btn.disabled = false; admState.notice = '删除失败，再试一次。'; loadAdminInbox(admState.expandedId); }
      });
    }
    else if(act === 'send' && id && holder){
      var ta = holder.querySelector('.fbx-admreply');
      var err = holder.querySelector('.fbx-admerr');
      if(!ta) return;
      var text = ta.value.trim();
      if(!text){ if(err){ err.textContent = ERR_MSG.FEEDBACK_EMPTY; err.classList.add('on'); } return; }
      btn.disabled = true; btn.textContent = '发送中…';
      call('adminReplyFeedback', { id: id, body: text, clientRequestId: 'adm-' + newCrid(), replierName: myName(), replierRole: (session() || {}).role || '' }).then(function(r){
        if(r && r.ok){
          admState.notice = '回复已发送。';
          loadAdminInbox(id);
          refreshSummary();
        } else {
          btn.disabled = false; btn.textContent = '发送回复';
          if(err){ err.textContent = errText(r); err.classList.add('on'); }
        }
      });
    }
  }

  /* 页脚直达链/顶栏信箱钮入口：管理员进混合意见箱（在线回复+直达后台）；
     普通用户有未读回复时直达「我的意见」，否则开投稿表单 */
  window._fbxOpen = function(){
    if(isAdminSes()){ showAdminInbox(); return; }
    if((summary.totalUnseen || 0) > 0) showMine();
    else showForm();
  };
  var topBtn = document.getElementById('fbxTopBtn');
  if(topBtn) topBtn.addEventListener('click', function(){ window._fbxOpen(); });
  /* 落地页顶栏信箱钮（入口 E，v5.2）：钮随落地 nav 两态构建/重建而生灭，
     不能绑单节点，统一走事件委托；点击分流与顶栏钮、页脚链同路（_fbxOpen）。 */
  document.addEventListener('click', function(ev){
    var t = ev.target;
    var b = (t && t.closest) ? t.closest('.fbx-land-btn') : null;
    if(b) window._fbxOpen();
  });

  /* ---------------- 主页可折叠投稿卡 ---------------- */
  function cardHTML(){
    return '<div class="fbx-card-h"><div class="fbx-card-ic">✉</div>' +
      '<div class="fbx-card-t">意见与建议<small id="fbxCardSub">Tu opinión · 有建议或问题，写给我们</small></div>' +
      '<span class="fbx-badge" id="fbxCardBadge" style="display:none" title="有新回复，点开看"></span>' +
      '<span class="fbx-card-arw">▾</span></div>' +
      '<div class="fbx-card-b">' +
        '<div class="fbx-mine" id="fbxMineRow" style="display:none"></div>' +
        '<div id="fbxCardAdmin" style="display:none">' +
          '<div class="fbx-admbar"><div class="fbx-admbar-t"><b>管理员模式</b>' +
          '<small id="fbxCardAdminCounts">正在加载…</small></div>' +
          '<button type="button" class="fbx-adm-backend" id="fbxCardAdminBackend">进入后台意见箱 →</button></div>' +
          '<button type="button" class="fbx-submit" id="fbxCardAdminReply">在线回复意见</button>' +
          '<div class="fbx-linkrow" id="fbxCardAdminTest">✍️ 我也要提意见（测试投稿）→</div>' +
        '</div>' +
        '<div id="fbxCardForm">' + formHTML('fbxC') + '</div>' +
      '</div>';
  }
  function injectCard(){
    var grid = document.querySelector('.home-grid');
    if(!grid || document.querySelector('.fbx-card')) return;
    var card = document.createElement('div');
    card.className = 'fbx-card'; card.id = 'fbxCard';
    card.innerHTML = cardHTML();
    grid.insertAdjacentElement('afterend', card);
    card.querySelector('.fbx-card-h').addEventListener('click', function(){ card.classList.toggle('open'); });
    var badge = document.getElementById('fbxCardBadge');
    if(badge) badge.addEventListener('click', function(ev){
      ev.stopPropagation();
      if(isAdminSes()) showAdminInbox(); else showMine();
    });
    var mine = document.getElementById('fbxMineRow');
    if(mine) mine.addEventListener('click', showMine);
    var admReply = document.getElementById('fbxCardAdminReply');
    if(admReply) admReply.addEventListener('click', function(){ if(isAdminSes()) showAdminInbox(); });
    var admBackend = document.getElementById('fbxCardAdminBackend');
    if(admBackend) admBackend.addEventListener('click', function(){
      if(isAdminSes() && typeof window.openAdminPanel === 'function') window.openAdminPanel('feedback');
    });
    var admTest = document.getElementById('fbxCardAdminTest');
    if(admTest) admTest.addEventListener('click', function(){ if(isAdminSes()) showForm(true); });
    wireForm('fbxC', showSuccess);
    renderSummary();
  }
  var pending = false;
  function sweep(){
    if(pending) return; pending = true;
    setTimeout(function(){ pending = false; try{ injectCard(); syncLandBadges(); }catch(e){} }, 60);
  }
  new MutationObserver(sweep).observe(document.body, { childList: true, subtree: true });
  sweep();

  /* ---------------- 进站查回复＋轮询小红点 ----------------
     v101.75：旧版只进站查一次，管理员回复/新投稿要刷新才亮红点。
     改为可见时每 60 秒查一次、回前台立即查；隐藏页不查省云调用。
     v101.77 提速：60 秒太慢，她要求 3 秒内，改可见页每 2 秒一查（在途防重入）。 */
  if(document.readyState === 'complete') setTimeout(refreshSummary, 800);
  else window.addEventListener('load', function(){ setTimeout(refreshSummary, 800); });
  /* v101.80 红点轮询管理员开关：关＝信箱定时轮询停（点开信箱/回复等主动刷新不受影响）；
     间隔跟随后台 intervalSec。开关状态由主站模块拉 getSiteConfig 维护。 */
  var _fbPollLast = 0;
  function fbPollTick(force){
    var g = window.__animoRedDotPoll;
    if(g && g.enabled === false) return;
    if(!force && window.__animoIdleTier && window.__animoIdleTier(window.__animoIdleMs()) === 'stopped') return; /* r121 闲置停跑, 回前台force恢复补查 */
    /* r121: ping 新鲜且已登录非管理员时信箱已随心跳更新, 独立轮询停;
       管理员待回复计数 ping 不带, 仍查但下限 60 秒 */
    if(window.__animoPingFresh && window.__animoPingFresh() && loggedIn() && !isAdminSes()) return;
    if(!force && g && Date.now() - _fbPollLast < Math.max(60, g.intervalSec || 60) * 1000) return;
    if(document.hidden) return;
    _fbPollLast = Date.now();
    refreshSummary();
  }
  setInterval(function(){ fbPollTick(false); }, 1000);
  window.addEventListener('focus', function(){ fbPollTick(true); });
  document.addEventListener('visibilitychange', function(){ if(!document.hidden) fbPollTick(true); });

  /* ---------------- 截图/外部控制钩子 ---------------- */
  window.__fbx = {
    card: function(open){ var c = document.getElementById('fbxCard'); if(c){ c.classList.toggle('open', !!open); c.scrollIntoView({ block: 'center' }); } },
    modal: function(){ if(isAdminSes()) showAdminInbox(); else showForm(); },
    admin: function(){ showAdminInbox(); },
    success: function(){ showSuccess({ queryCode: 'K7QX-29MD' }); },
    mine: function(){ showMine(); },
    thread: function(id){
      if(id) showThread(id);
      else if(summary.threads.length) showThread(summary.threads[0].threadId);
      else showMine();
    },
    foot: function(){ var d = document.querySelector('.sf2-cred'); if(d){ d.open = true; d.scrollIntoView({ block: 'center' }); } },
    topbar: function(){ var b = document.getElementById('fbxTopBtn'); if(b) b.scrollIntoView({ block: 'center' }); return !!b; },
    landtop: function(){ var b = document.querySelector('#wbLanding .fbx-land-btn'); if(b) b.scrollIntoView({ block: 'center' }); return !!b; },
    refresh: refreshSummary,
    summary: function(){ return summary; }
  };
})();
