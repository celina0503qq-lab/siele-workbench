/* ============================================================
 * guest-mode.js — SIELE 工作台 · 游客模式（一期：纯前端）
 *
 * 设计口径（2026-11-21 站长定版）：
 *  - 游客 = 合成用户，权限走现行 flags 门禁（window._wbFlagsAllowed 同一道门）
 *  - 策略结构 global（全体默认）+ overrides（按 guestId 单个覆盖），
 *    与二期服务端下发的结构完全一致，一期只用 global 段
 *  - 额度 = 集中计数器 _guestConsume(feature)，按日滚动，存本地
 *  - 游客记录 siele_guest_v1：guestId / firstSeen / lastSeen / active
 *  - 内容取数统一口：_guestContent(feature) —— 一期本地直通，
 *    二期在此换成云端试用包（getDataBundle guest 层）
 *  - 二期接口占位（siele-auth 预留 action 名，一期为本地实现）：
 *    guestStart / guestSyncPolicy / guestReportUsage
 *  - 游客不建云端会话；管理员后台一期不可见（站长已知悉）
 * ============================================================ */
(function () {
  'use strict';

  var LS_KEY = 'siele_guest_v1';

  /* ---------- 策略（结构与二期服务端版一致，勿改形状） ---------- */
  window.GUEST_POLICY = {
    global: {
      flags: {
        quizBack: false,
        deleSpecial: false,
        sieleSpecial: false,
        refinePack: true,
        sieleSpecial: true, // 2026-11-21 站长加定：SIELE 专项开试用（每 Tarea 每天 1 题，组卷禁用）
        writingEnabled: false,
        oralEnabled: false,
        asrCloudEnabled: false
      },
      quotas: { cards: 50, quiz: 10, shadow: 10, refine: 1, sielePerTarea: 1 } // 每日上限；sielePerTarea = SIELE 每种 Tarea 每天可录音评分的题数
    },
    overrides: {} // { guestId: { flags:{...}, quotas:{...} } } —— 二期由后台下发
  };

  var FEATURE_LABEL = { cards: '单词卡', quiz: '题库', shadow: '跟读', refine: '外刊精炼', sielePerTarea: 'SIELE 专项' };

  /* ---------- 游客记录 ---------- */
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function newGuestId() {
    return 'g_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }
  function loadRec() {
    try {
      var r = JSON.parse(localStorage.getItem(LS_KEY) || 'null');
      if (r && r.guestId) return r;
    } catch (e) { try { console.warn('[guest] 记录读取失败', e); } catch (_e) {} }
    return null;
  }
  function saveRec(r) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(r)); }
    catch (e) { try { console.warn('[guest] 记录保存失败', e); } catch (_e) {} }
  }
  function ensureRec() {
    var r = loadRec();
    var now = Date.now();
    if (!r) {
      r = { guestId: newGuestId(), firstSeen: now, lastSeen: now, active: false, day: todayStr(), counters: {}, countedDates: {}, keyed: {}, refineUnlocked: {} };
    }
    r.lastSeen = now;
    if (r.day !== todayStr()) { r.day = todayStr(); r.counters = {}; r.countedDates = {}; r.keyed = {}; r.srvBlocked = {}; }
    if (!r.keyed) r.keyed = {};
    if (!r.srvBlocked) r.srvBlocked = {}; // v98.68：服务端额度裁定（按日，见 srvBlocked/markSrvBlocked）
    if (!r.refineUnlocked) r.refineUnlocked = {}; // 已解锁期号集：跨日不重置（点过即永久解锁，2026-12-04 站长定）
    saveRec(r);
    return r;
  }
  function policyFor(guestId) {
    var g = window.GUEST_POLICY.global;
    var o = (window.GUEST_POLICY.overrides || {})[guestId] || {};
    return {
      flags: Object.assign({}, g.flags, o.flags || {}),
      quotas: Object.assign({}, g.quotas, o.quotas || {})
    };
  }
  function hasRealSession() {
    try {
      var s = JSON.parse(localStorage.getItem('swa_cloud_session_v1') || 'null');
      return !!(s && s.username && s.sessionToken);
    } catch (e) { return false; }
  }
  function isActive() {
    var r = loadRec();
    return !!(r && r.active) && !hasRealSession();
  }

  /* ---------- 服务端额度裁定（v98.68 前端配合；v98.69 与 r14 定版契约对齐） ----------
   * 背景：五类定量原只在本地计数，清缓存/换浏览器即归零（站长 2026-12-05 亲测指出）。
   * r14 起改由服务端按 IP 记账执法。【r14 定版契约（DEPLOY-HANDOFF-r14 接口契约节）】
   * guestReportUsage 成功回 { ok:true, code:"USAGE_RECORDED", day, kind, used, limit }
   * （used/limit 均为数字）；超限回 { ok:false, code:"GUEST_LIMIT_REACHED", day, kind,
   * used, limit }。前端只认 code==="GUEST_LIMIT_REACHED" 为到顶裁定——不得用子串
   * 匹配 'LIMIT'：同函数的节流回码 RATE_LIMITED 含 "LIMIT" 子串却是临时节流
   * （30 次/15 分钟/IP），误判会把功能整日误封并把未落账的上报当已送达扣减。
   * 前端收到裁定即记入 rec.srvBlocked（按日持久化、随日重置）：普通 kind 按 kind 名
   * 记，SIELE 按 Tarea 分键记（键 'siele:T<n>'，与 consumeKey 的 key 同形）；此后
   * consume/consumeKey 先查服务端裁定，本地计数退为横幅展示与服务端无回音时的兜底。
   * r13 回包不带该回码，行为与旧版完全一致（向后兼容）。 */
  var SRV_LIMIT_KINDS = { cards: 1, quiz: 1, shadow: 1, refine: 1, sielePerTarea: 1 };
  function srvBlocked(feature) {
    var r = loadRec();
    if (!r || !r.srvBlocked) return false;
    return r.srvBlocked[feature] === todayStr();
  }
  function markSrvBlocked(feature) {
    var isSieleKey = String(feature).indexOf('siele:') === 0;
    if (!SRV_LIMIT_KINDS[feature] && !isSieleKey) return; // visit 等非定量 kind 不入裁定
    var r = ensureRec();
    if (!r.srvBlocked) r.srvBlocked = {};
    var first = r.srvBlocked[feature] !== todayStr();
    r.srvBlocked[feature] = todayStr();
    saveRec(r);
    if (first && isActive()) {
      if (isSieleKey) showWall(null, 'SIELE 专项'); else showWall(feature);
      try { renderBanner(); } catch (e) {}
    }
  }
  function respIsLimit(resp) {
    if (!resp || typeof resp !== 'object') return false;
    if (resp.code === 'GUEST_LIMIT_REACHED') return true; // r14 定版超限回码（精确匹配）
    if (resp.limit === true || resp.exceeded === true || resp.allowed === false) return true;
    return false;
  }

  /* ---------- 额度计数器（单一入口，二期搬服务端） ---------- */
  function remaining(feature) {
    if (srvBlocked(feature)) return 0; // v98.68：服务端已裁定到顶，展示归零
    var r = ensureRec();
    var pol = policyFor(r.guestId);
    var cap = pol.quotas[feature];
    if (typeof cap !== 'number') return Infinity;
    return Math.max(0, cap - (r.counters[feature] || 0));
  }
  function consume(feature) {
    if (!isActive()) return true; // 非游客不拦
    if (srvBlocked(feature)) { showWall(feature); return false; } // v98.68：服务端裁定优先于本地计数
    if (remaining(feature) <= 0) { showWall(feature); return false; }
    var r = ensureRec();
    r.counters[feature] = (r.counters[feature] || 0) + 1;
    saveRec(r);
    reportUsage(feature);
    renderBanner();
    return true;
  }
  /* 分键计数（如 SIELE 每种 Tarea 各自计数）：key 任意字符串，cap 为每日上限 */
  function consumeKey(key, cap, wallLabel) {
    if (!isActive()) return true;
    /* v98.68：SIELE 分键计数同归 sielePerTarea 服务端裁定（上报 kind 即 sielePerTarea）
     * v98.69：裁定按 Tarea 分键查（srvBlocked(key)），v98.68 记下的整 kind 裁定兼容续查 */
    if (String(key).indexOf('siele:') === 0 && (srvBlocked(key) || srvBlocked('sielePerTarea'))) { showWall(null, wallLabel); return false; }
    var r = ensureRec();
    if ((r.keyed[key] || 0) >= cap) { showWall(null, wallLabel); return false; }
    r.keyed[key] = (r.keyed[key] || 0) + 1;
    saveRec(r);
    /* v98.69：r14 契约——sielePerTarea 上报须带 sub=Tarea 键（key 去 'siele:' 前缀），
     * 服务端按 Tarea 分别执法；不带 sub 时服务端退回 kind 总量执法（各 Tarea 共用一份额）。 */
    if (String(key).indexOf('siele:') === 0) reportUsage('sielePerTarea', String(key).slice(6));
    renderBanner();
    return true;
  }
  /* 内容取数统一口：一期本地直通（内容随页面发布）；二期在此换云端试用包 */
  function guestContent(feature) { return true; }

  /* ---------- 二期：云端策略同步 + 用量上报（2026-11-22 函数批配套） ----------
   * 策略：进入游客模式时经桥拉 getGuestPolicy；成功才覆盖 global.quotas 并置
   * window.__GUEST_AUDIO_CLOUD（TTS 云开关读取点）；失败/超时保持内置默认
   * （评审裁定：拉取失败回落内置默认值，不用旧缓存策略）。
   * 上报：consume 成功后按 kind 累积，3 秒批量 flush 一次 guestReportUsage；
   * flush 先把缓冲并入 localStorage 待发箱（独立键 siele_guest_usage_pending_v1），
   * 逐 kind 发送、成功才从待发箱扣减，失败留存待下次 flush／进页／pagehide 补发，
   * 不再先清后发、失败静默丢弃（2026-12-04 修复：二期上线以来上报零落库的根源）。
   * 进入游客模式成功即发一条 kind='visit' 到访登记（并入待发箱＋立即 flush），
   * 让后台「游客数」表示当天来过的设备（函数侧按 anon 哈希去重，visit 不进
   * 五类功能计数）。纯观测用途，失败一律静默，绝不影响游客功能。
   * v98.68 续：flush 回包若为超限裁定（r14 按 IP 执法，定版契约见 srvBlocked 处
   * 注释），即记服务端裁定并停用对应功能，本地计数退为展示/兜底。 */
  var _policySynced = false;
  function syncPolicyFromCloud() {
    if (_policySynced) return;
    _policySynced = true;
    try {
      if (typeof window._deleCloudCall !== 'function') return;
      window._deleCloudCall('getGuestPolicy', {}).then(function (resp) {
        try {
          if (!resp || !resp.ok || !resp.limits) return;
          var q = window.GUEST_POLICY.global.quotas;
          ['cards', 'quiz', 'shadow', 'refine', 'sielePerTarea'].forEach(function (k) {
            var v = Number(resp.limits[k]);
            if (isFinite(v) && v >= -1) q[k] = Math.floor(v);
          });
          window.__GUEST_AUDIO_CLOUD = resp.guestAudioCloud === true;
          try { renderBanner(); } catch (e) {}
        } catch (e) {}
      }).catch(function () {});
    } catch (e) {}
  }
  var USAGE_PENDING_KEY = 'siele_guest_usage_pending_v1';
  var _usageBuf = {};
  var _usageTimer = null;
  var _usageFlushing = false;
  function loadUsagePending() {
    try {
      var p = JSON.parse(localStorage.getItem(USAGE_PENDING_KEY) || 'null');
      if (p && typeof p === 'object' && !Array.isArray(p)) return p;
    } catch (e) {}
    return {};
  }
  function saveUsagePending(p) {
    try {
      var has = Object.keys(p).some(function (k) { return Math.floor(Number(p[k]) || 0) > 0; });
      if (has) localStorage.setItem(USAGE_PENDING_KEY, JSON.stringify(p));
      else localStorage.removeItem(USAGE_PENDING_KEY);
    } catch (e) {}
  }
  function stashUsage(map) {
    var p = loadUsagePending();
    Object.keys(map).forEach(function (k) {
      var n = Math.floor(Number(map[k]) || 0);
      if (n > 0) p[k] = Math.floor(Number(p[k]) || 0) + n;
    });
    saveUsagePending(p);
  }
  /* v98.69：sub 为可选分键（仅 sielePerTarea 用，值=Tarea 键如 'T1'）；缓冲/待发箱
   * 以复合键 'kind#sub' 存，flush 时拆回 kind＋sub 发出。无 sub 的旧待发条目照旧
   * 按 kind 发（服务端对 sielePerTarea 无 sub 时按 kind 总量执法，兼容）。 */
  function reportUsage(kind, sub) {
    var bk = sub ? kind + '#' + sub : kind;
    _usageBuf[bk] = (_usageBuf[bk] || 0) + 1;
    if (_usageTimer) return;
    _usageTimer = setTimeout(flushUsage, 3000);
  }
  /* 到访登记：进游客成功即调用——visit 并入待发箱并立即 flush（不走 3 秒缓冲） */
  function reportVisit() {
    stashUsage({ visit: 1 });
    flushUsage();
  }
  function flushUsage() {
    if (_usageTimer) { clearTimeout(_usageTimer); _usageTimer = null; }
    if (Object.keys(_usageBuf).length) { stashUsage(_usageBuf); _usageBuf = {}; }
    if (_usageFlushing) return;
    var out = loadUsagePending();
    var kinds = Object.keys(out).filter(function (k) { return Math.floor(Number(out[k]) || 0) > 0; });
    if (!kinds.length) return;
    if (typeof window._deleCloudCall !== 'function') return; /* 桥未就绪：存货留在待发箱，下次触发补发 */
    _usageFlushing = true;
    var r = loadRec(); var anon = r ? r.guestId : '';
    var left = kinds.length;
    var anyFail = false;
    kinds.forEach(function (kind) {
      var n = Math.floor(Number(out[kind]) || 0);
      var done = function (okSend) {
        if (okSend) {
          var p = loadUsagePending();
          if (p[kind]) {
            p[kind] = Math.floor(Number(p[kind]) || 0) - n;
            if (p[kind] <= 0) delete p[kind];
            saveUsagePending(p);
          }
        } else { anyFail = true; }
        if (--left === 0) {
          _usageFlushing = false;
          /* 本轮全送达但待发箱又有新存货（多为 flush 期间新进的），或缓冲有新数据，
           * 再排一次；本轮有失败时不死循环重试，留待下次触发（consume／进页／pagehide）补发。 */
          var pendLeft = Object.keys(loadUsagePending()).length > 0;
          if (((!anyFail && pendLeft) || Object.keys(_usageBuf).length) && !_usageTimer) {
            _usageTimer = setTimeout(flushUsage, 3000);
          }
        }
      };
      /* v98.69：复合键 'kind#sub' 拆回 kind＋sub（r14 契约 sielePerTarea 必带 sub）；
       * 裁定落点：带 sub 的记到该 Tarea 分键 'siele:<sub>'，不带 sub 的记 kind 本名 */
      var hashAt = kind.indexOf('#');
      var sendKind = hashAt >= 0 ? kind.slice(0, hashAt) : kind;
      var sendSub = hashAt >= 0 ? kind.slice(hashAt + 1) : '';
      var blockName = sendSub ? 'siele:' + sendSub : sendKind;
      try {
        var payload = { kind: sendKind, n: n, anon: anon };
        if (sendSub) payload.sub = sendSub;
        var pr = window._deleCloudCall('guestReportUsage', payload);
        if (pr && typeof pr.then === 'function') pr.then(function (resp) {
          /* v98.68/v98.69：服务端回 GUEST_LIMIT_REACHED = 已送达且当日到顶——记裁定并按已送达扣减待发箱，不重发 */
          if (respIsLimit(resp)) { markSrvBlocked(blockName); done(true); return; }
          done(!!(resp && resp.ok));
        }, function () { done(false); });
        else done(false); /* 无 Promise 返回视为未送达，留存待发箱 */
      } catch (e) { done(false); }
    });
  }
  try {
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') flushUsage();
    });
    window.addEventListener('pagehide', function () { flushUsage(); });
  } catch (e) {}

  /* ---------- 额度墙 ---------- */
  function showWall(feature, labelOverride) {
    var label = labelOverride || FEATURE_LABEL[feature] || '该功能';
    var old = document.getElementById('guestWall');
    if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'guestWall';
    d.style.cssText = 'position:fixed;inset:0;z-index:999990;background:rgba(61,47,42,.38);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
    d.innerHTML =
      '<div style="background:linear-gradient(160deg,#FBF6F1,#FAF4F6 52%,#F6F3FA);border:1px solid rgba(255,255,255,.85);border-radius:22px;max-width:400px;width:100%;padding:28px 24px;text-align:center;box-shadow:0 18px 44px rgba(90,60,80,.22)">' +
      '<div style="font-size:34px">🌱</div>' +
      '<h3 style="margin:8px 0 6px;font-size:17px">今日' + label + '试用额度用完啦</h3>' +
      '<p style="font-size:13px;color:#8a7a68;line-height:1.7;margin:0 0 16px">游客每天可以免费试用一部分内容。<br>注册正式账号后不限量，还能云端同步进度。</p>' +
      '<button id="guestWallReg" style="display:block;width:100%;border:0;border-radius:999px;padding:13px;font-size:15px;font-weight:700;color:#fff;background:linear-gradient(135deg,#B98A76,#AA8FB4);cursor:pointer;font-family:inherit;margin-bottom:10px">免费注册</button>' +
      '<button id="guestWallOk" style="display:block;width:100%;border:0;background:transparent;padding:9px;font-size:13.5px;color:#96806f;cursor:pointer;font-family:inherit">明天再来</button>' +
      '</div>';
    document.body.appendChild(d);
    document.getElementById('guestWallOk').addEventListener('click', function () { d.remove(); });
    document.getElementById('guestWallReg').addEventListener('click', function () { d.remove(); guestGoLogin('reg'); });
  }

  /* ---------- 游客条 ---------- */
  function renderBanner() {
    var bar = document.getElementById('guestBar');
    if (!isActive()) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'guestBar';
      bar.style.cssText = 'position:sticky;top:0;z-index:99990;background:linear-gradient(90deg,#3a2418,#5a3620);color:#f5e9d6;font-size:12px;padding:6px 12px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;box-shadow:0 2px 10px rgba(0,0,0,.25)';
      bar.innerHTML =
        '<b>👀 游客模式</b><span id="guestBarQuota" style="color:#ffe1a8"></span><span style="flex:1"></span>' +
        '<a href="javascript:void(0)" id="guestBarReg" style="color:#ffd98a;font-weight:700;text-decoration:none">免费注册 →</a>' +
        '<a href="javascript:void(0)" id="guestBarExit" style="color:#d8c4aa;text-decoration:none">退出游客</a>';
      document.body.insertBefore(bar, document.body.firstChild);
      document.getElementById('guestBarReg').addEventListener('click', function(){guestGoLogin('reg');});
      document.getElementById('guestBarExit').addEventListener('click', function () { exitGuest(); });
    }
    var q = document.getElementById('guestBarQuota');
    if (q) {
      var n = function (f) { return '<b style="background:rgba(255,255,255,.93);color:#3a2418;font-weight:800;border-radius:6px;padding:0 6px;margin:0 1px">' + remaining(f) + '</b>'; };
      q.innerHTML = '今日剩余：单词卡 ' + n('cards') + ' · 题库 ' + n('quiz') + ' · 跟读 ' + n('shadow') + ' · 外刊 ' + n('refine') + ' · SIELE 每 Tarea 日限 1 题（进度只存本机）';
    }
  }

  /* ---------- 进入 / 退出 ---------- */
  var savedFlags = null;
  function applyGuestFlags() {
    var r = ensureRec();
    var pol = policyFor(r.guestId);
    if (savedFlags === null) {
      try { savedFlags = Object.assign({}, window._wbFlags || {}); } catch (e) { savedFlags = {}; }
    }
    window._wbFlags = Object.assign({}, pol.flags);
  }
  function restoreFlags() {
    if (savedFlags !== null) { window._wbFlags = savedFlags; savedFlags = null; }
    else if (typeof window._wbFlagsLoad === 'function') { try { window._wbFlagsLoad(); } catch (e) {} }
    if (hasRealSession() && typeof window._wbFlagsFetch === 'function') { try { window._wbFlagsFetch(true); } catch (e) {} }
  }
  function enterGuest(resume) {
    if (hasRealSession()) return false;
    var r = ensureRec();
    r.active = true; saveRec(r);
    window.__guestActive = true; // 渲染层游客开关（renderNav/renderMain 的无会话拦截据此放行）
    try { if (typeof window._wbSyncChipGate === 'function') window._wbSyncChipGate(); } catch (e) {} /* v98.62：进游客即隐藏同步芯片 */
    /* 状态隔离（案 A）：渲染前先把内存 ST 换成游客独立桶，账号进度原样留在账号桶 */
    try { if (typeof window._stEnterGuestBucket === 'function') window._stEnterGuestBucket(); } catch (e) {}
    syncPolicyFromCloud();
    applyGuestFlags();
    try { if (typeof window._wbLandingHide === 'function') window._wbLandingHide(); } catch (e) {}
    var ld = document.getElementById('wbLanding'); if (ld) ld.style.display = 'none';
    var ov = document.getElementById('wbLoginOverlay'); if (ov) ov.classList.add('hide');
    try { document.body.style.overflow = ''; } catch (e) {}
    renderBanner();
    try { if (typeof renderNav === 'function') renderNav(); } catch (e) { try { console.warn('[guest] renderNav', e); } catch (_e) {} }
    try { if (typeof renderMain === 'function') renderMain(); } catch (e) { try { console.warn('[guest] renderMain', e); } catch (_e) {} }
    /* 声明搬家配套：进游客即触发语法前置拉包（游客通道 getGuestBundle），首访无缓存时包到即补齐语法数据 */
    try { if (typeof window.__grammarFetchNow === 'function') window.__grammarFetchNow(); } catch (e) {}
    /* C1 云端独供配套（v98.86）：进游客即触发题库前置拉包（游客通道 getGuestBundle），首访无缓存时包到即注入题库 */
    try { if (typeof window.__qbankFetchNow === 'function') window.__qbankFetchNow(); } catch (e) {}
    /* WP5 备料配套：进游客即触发词汇小包前置拉取（游客通道 getGuestBundle），首访无缓存时包到即灌入词汇 */
    try { if (typeof window.__vocabFetchNow === 'function') window.__vocabFetchNow(); } catch (e) {}
    /* 到访登记（2026-12-04）：进游客成功即发 visit，让后台「游客数」记准（函数侧按设备去重，同日重复进不重复计） */
    try { reportVisit(); } catch (e) {}
    if (!resume && typeof toast === 'function') toast('👀 已进入游客模式，进度只保存在这台设备上', 'ok');
    return true;
  }
  function exitGuest() {
    var r = ensureRec();
    r.active = false; saveRec(r);
    window.__guestActive = false;
    try { if (typeof window._wbSyncChipGate === 'function') window._wbSyncChipGate(); } catch (e) {} /* v98.62：出游客恢复同步芯片（随后整页刷新亦会重判） */
    /* 状态隔离（案 A）：刷新前把游客 ST 落回游客桶、内存换回账号桶 */
    try { if (typeof window._stExitGuestBucket === 'function') window._stExitGuestBucket(); } catch (e) {}
    restoreFlags();
    renderBanner();
    try { location.reload(); } catch (e) {}
  }
  function guestGoLogin(mode) {
    window._guestLoginIntent = Date.now();
    try { sessionStorage.setItem('animo_guest_reg_intent', mode === 'login' ? 'login' : 'reg'); } catch (e) {}
    /* 残留串号修复：游客去注册/登录时主站无会话，后台独立键里旧账号（站长）活令牌
       是孤儿残留——不清掉，注册页 iframe 会凭它自动登进旧账号后台。 */
    try { if (!hasRealSession()) localStorage.removeItem('swa_admin_session_v1'); } catch (e) {}
    window.__guestActive = false;
    try { if (typeof window._wbSyncChipGate === 'function') window._wbSyncChipGate(); } catch (e) {} /* v98.62：去登录恢复同步芯片 */
    var r = loadRec(); if (r) { r.active = false; saveRec(r); }
    /* 状态隔离（案 A）：去登录前先换回账号桶，登录激活只见账号态 */
    try { if (typeof window._stExitGuestBucket === 'function') window._stExitGuestBucket(); } catch (e) {}
    restoreFlags();
    renderBanner();
    try { location.reload(); } catch (e) {}
  }

  /* ---------- 门禁与登录罩钩子 ---------- */
  var origFlagsAllowed = window._wbFlagsAllowed;
  if (typeof origFlagsAllowed === 'function') {
    window._wbFlagsAllowed = function (k) {
      if (isActive()) {
        var r = ensureRec();
        return !!policyFor(r.guestId).flags[k];
      }
      /* v98.95：注册用户 SIELE 专项试用——未开通 sieleSpecial 的登录用户仅此一门
       * 按试用放行进页（题量/组卷限制在录音与组卷入口另行执法，见下方试用节）；
       * 其余板块、已开通用户、管理员一律走原门禁，零改动。 */
      if (k === 'sieleSpecial' && userTrialInfo()) return true;
      return origFlagsAllowed(k);
    };
  }
  var origShowLogin = window.showLoginOverlay;
  if (typeof origShowLogin === 'function') {
    window.showLoginOverlay = function () {
      if (isActive()) {
        var intent = window._guestLoginIntent && (Date.now() - window._guestLoginIntent < 1500);
        if (!intent) {
          try { if (typeof window._wbLandingHide === 'function') window._wbLandingHide(); } catch (e) {}
          var ld = document.getElementById('wbLanding'); if (ld) ld.style.display = 'none';
          var ov = document.getElementById('wbLoginOverlay'); if (ov) ov.classList.add('hide');
          return;
        }
      }
      return origShowLogin.apply(this, arguments);
    };
  }
  // 真登录/注册入口点击 = 明确意图（落地页与登录罩内的登录/注册按钮）
  document.addEventListener('click', function (ev) {
    try {
      var t = ev.target;
      while (t && t !== document) {
        if (t.id === 'wbGoReg') { window._guestLoginIntent = Date.now(); return; }
        if (t.hasAttribute && (t.hasAttribute('data-wr-gate-login') || t.hasAttribute('data-acct-gate-login') ||
            t.hasAttribute('data-cm-gate-login') || t.hasAttribute('data-guest-gate-login'))) {
          window._guestLoginIntent = Date.now(); return;
        }
        t = t.parentNode;
      }
    } catch (e) {}
  }, true);

  // 游客版「未开通」页（原版文案是给学员的「联系管理员开通」，游客不适用）
  var origNoAccess = window._renderNoAccess;
  if (typeof origNoAccess === 'function') {
    window._renderNoAccess = function () {
      if (isActive()) {
        return '<div style="max-width:400px;margin:24px auto;background:linear-gradient(160deg,#FBF6F1,#FAF4F6 52%,#F6F3FA);border:1px solid rgba(255,255,255,.85);border-radius:22px;padding:28px 24px;text-align:center;box-shadow:0 18px 44px rgba(90,60,80,.22)"><div style="width:56px;height:56px;margin:0 auto;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;background:rgba(255,252,248,.92)">🔒</div><h3 style="margin:10px 0 8px;font-size:19px;color:#3d2f2a">此功能 · 注册后使用</h3><p style="margin:0 0 20px;font-size:14px;line-height:1.75;color:#7a6558">写作、口语、SIELE/DELE 专项等完整功能只对注册用户开放。游客可以先逛学习功能，注册免费账号后就能使用。</p><button type="button" style="display:block;width:100%;border:0;border-radius:999px;padding:13px;font-size:15px;font-weight:700;color:#fff;background:linear-gradient(135deg,#B98A76,#AA8FB4);cursor:pointer;font-family:inherit" onclick="window._guestGoLogin&&window._guestGoLogin(\'reg\')">免费注册</button><button type="button" style="display:block;width:100%;margin-top:10px;border:1px solid #E7DCD4;border-radius:999px;padding:12px;font-size:14.5px;font-weight:700;color:#7C4A56;background:rgba(255,252,248,.92);cursor:pointer;font-family:inherit" onclick="window._guestGoLogin&&window._guestGoLogin(\'login\')">已有账号，去登录</button></div>';
      }
      return origNoAccess.apply(this, arguments);
    };
  }
  window._guestGoLogin = guestGoLogin;
  try {
    var _regIntent = sessionStorage.getItem('animo_guest_reg_intent');
    if (_regIntent && !isActive()) {
      sessionStorage.removeItem('animo_guest_reg_intent');
      setTimeout(function () {
        try { if (_regIntent === 'reg' && window.openAdminPanel) { openAdminPanel('reg'); return; } } catch (e) {}
        if (typeof window._wbLandingToLogin === 'function') { try { window._wbLandingToLogin(); } catch (e) {} }
        else if (typeof window.showLoginOverlay === 'function') { try { window.showLoginOverlay(); } catch (e) {} }
      }, 600);
    }
  } catch (e) {}

  /* 导航守卫补丁：go() 内置守卫对未授权页只弹「请管理员开通」提示并弹回仪表盘，
   * 游客改为展示游客版拦截页（与 renderMain 内的 _renderNoAccess 游客文案一致）。
   * 页→开关映射与 go() 原守卫保持一致。 */
  function guestPageNeed(page) {
    var pg = String(page);
    if (pg === 'refine') return 'refinePack';
    if (pg === 'siele') return 'sieleSpecial';
    if (pg === 'writing') return 'writingEnabled';
    if (pg === 'speaking') return 'oralEnabled';
    if (/^dele/.test(pg)) return 'deleSpecial';
    return null;
  }
  var origGo = window.go;
  if (typeof origGo === 'function') {
    window.go = function (page) {
      if (isActive()) {
        var need = guestPageNeed(page);
        if (need && !policyFor(ensureRec().guestId).flags[need]) {
          var r = origGo.call(this, 'dash');
          var m = document.getElementById('main');
          if (m) m.innerHTML = window._renderNoAccess();
          try { history.replaceState(null, '', '#' + String(page)); } catch (e) {}
          try { window.scrollTo(0, 0); } catch (e) {}
          return r;
        }
      }
      return origGo.apply(this, arguments);
    };
  }
  /* 游客态导航里把「需管理员开启」字样换成「游客未包含」（原字样是给学员的） */
  var origRenderNav = window.renderNav;
  if (typeof origRenderNav === 'function') {
    window.renderNav = function () {
      var r = origRenderNav.apply(this, arguments);
      if (isActive()) {
        try {
          var nav = document.getElementById('nav');
          if (nav && nav.innerHTML.indexOf('需管理员开启') >= 0) {
            nav.innerHTML = nav.innerHTML.split('需管理员开启').join('游客未包含');
          }
        } catch (e) {}
      }
      return r;
    };
  }

  /* ---------- 计数钩子（包原函数，非游客直通） ---------- */
  function wrapCount(fnName, feature) {
    var orig = window[fnName];
    if (typeof orig !== 'function') { try { console.warn('[guest] 未找到计数点', fnName); } catch (e) {} return; }
    window[fnName] = function () {
      if (isActive() && !consume(feature)) return undefined;
      return orig.apply(this, arguments);
    };
  }
  wrapCount('answerQuiz', 'quiz');       // 题库答题
  wrapCount('scoreShadow', 'shadow');    // 跟读评分（录音走云识别时另有 asr 开关，游客为关）
  // checkFlashAnswer 不走 wrapCount：练习按题去重计费，包装在下方 wrapFlashCards 里（consumePracticeOnce）

  /* ---------- 单词卡·翻牌记忆：同一张卡当日只计一次（2026-12-04 口径修复） ----------
   * 站长实测原口径漏洞：只有评级扣 cards，「下一个」不扣 → 只翻不评可无限看卡。
   * 定版口径：评级计 1 次；未评级点「下一个」离开该卡也计 1 次；同一张卡当日不重复计
   * （评级后再点下一个不二次扣；已计过的卡回头重评/再离开免费）。
   * 计数标记借 countedDates（ensureRec 按日重置）
   * 存 'card:<词>'；扣额仍走 consume('cards') 单一入口，上报/弹墙/横幅口径不变。
   * 练习模式不在此计（走下方 consumePracticeOnce 按题去重）。 */
  function currentFlipWord() {
    try {
      if (typeof getFlashPool !== 'function' || typeof syncFlashPosition !== 'function') return '';
      if (typeof ST === 'undefined' || !ST) return '';
      var pool = syncFlashPosition(getFlashPool());
      var v = pool && pool[ST.flashIdx];
      return (v && v.es) ? String(v.es) : '';
    } catch (e) { return ''; }
  }
  function consumeCardOnce() {
    if (!isActive()) return true;
    var word = currentFlipWord();
    if (!word) return consume('cards'); // 取不到当前卡身份 → 退回逐次计数（旧口径），不放水
    var r = ensureRec();
    if (r.countedDates['card:' + word]) return true; // 这张卡今日已计过
    if (!consume('cards')) return false;             // 额度不足：consume 内已弹墙并拦截
    r = ensureRec(); r.countedDates['card:' + word] = 1; saveRec(r);
    return true;
  }

  /* ---------- 单词卡·中西对应练习：每道题当日只计一次（2026-12-04 01:13 站长裁定续改） ----------
   * 定版口径：练习每题计 1 次——被答（checkFlashAnswer）或被跳过（点「下一题」离开未答的题）
   * 二者取其一，先发生者扣，后者不重复扣。答完 1.4s 自动跳题走同一个 nextFlash，
   * 已答题已标记、跳过时不再扣（防双扣是本次续改的前提）。点「上一题」回看不计
   * （prevFlash 本就不包装）；回到未计的题再答/再跳时计一次。
   * 题目身份与练习本体同口径：pool[_praIdxOf(pool)].es（checkFlashAnswer 内部取的正是它）；
   * 去重标记存 countedDates 的 'pra:<词>'（按日重置，与 'card:<词>' 同机制、不同命名空间，
   * 翻牌与练习互不抵扣）；扣额仍走 consume('cards')，额度耗尽时答题/跳题同被现有额度墙拦。 */
  function currentPracticeWord() {
    try {
      if (typeof getFlashPool !== 'function' || typeof _praIdxOf !== 'function') return '';
      var pool = getFlashPool();
      if (!pool || !pool.length) return '';
      var v = pool[_praIdxOf(pool)];
      return (v && v.es) ? String(v.es) : '';
    } catch (e) { return ''; }
  }
  function consumePracticeOnce() {
    if (!isActive()) return true;
    var word = currentPracticeWord();
    if (!word) return consume('cards'); // 取不到题目身份 → 退回逐次计数（旧口径），不放水
    var r = ensureRec();
    if (r.countedDates['pra:' + word]) return true; // 这道题今日已计过（答过或跳过）
    if (!consume('cards')) return false;            // 额度不足：consume 内已弹墙并拦截
    r = ensureRec(); r.countedDates['pra:' + word] = 1; saveRec(r);
    return true;
  }
  (function wrapFlashCards() {
    var origRate = window.rateFlash;
    if (typeof origRate === 'function') {
      window.rateFlash = function () {
        if (isActive() && !consumeCardOnce()) return undefined;
        return origRate.apply(this, arguments);
      };
    } else { try { console.warn('[guest] 未找到计数点', 'rateFlash'); } catch (e) {} }
    var origCheck = window.checkFlashAnswer;
    if (typeof origCheck === 'function') {
      window.checkFlashAnswer = function () {
        if (isActive() && !consumePracticeOnce()) return undefined;
        return origCheck.apply(this, arguments);
      };
    } else { try { console.warn('[guest] 未找到计数点', 'checkFlashAnswer'); } catch (e) {} }
    var origNext = window.nextFlash;
    if (typeof origNext === 'function') {
      window.nextFlash = function () {
        if (isActive()) {
          var mode = '';
          try { mode = (typeof ST !== 'undefined' && ST) ? ST.flashMode : ''; } catch (e) {}
          if (mode === 'practice') { if (!consumePracticeOnce()) return undefined; } // 离开当前练习题：未答跳过计一次，已答不双扣
          else if (!consumeCardOnce()) return undefined;
        }
        return origNext.apply(this, arguments);
      };
    } else { try { console.warn('[guest] 未找到计数点', 'nextFlash'); } catch (e) {} }
  })();

  // 外刊精炼（2026-12-04 站长改定；v99.9 修「没选就被限额」）：点过即永久解锁——
  // 游客进页只出目录（index renderRefine 侧），点选未解锁期先弹确认、确认才扣当日限额
  // 并写入 refineUnlocked，取消不扣不打开；已解锁的期任意日复学免费、不计数不弹确认；
  // 每日限额只限「新开」一期，额度已用完时走 consume 的限额提示墙。
  // v99.9 删 renderRefineBody 自动 consume 包装器：渲染正文不再替游客选期扣额，
  // 扣额只发生在下面 selectRefineDate 的确认路径（与云端按拉单期包登记解锁同口径）。
  var origSelectRefineDate = window.selectRefineDate;
  if (typeof origSelectRefineDate === 'function') {
    window.selectRefineDate = function (d) {
      if (isActive()) {
        var r = ensureRec();
        if (!r.refineUnlocked[d]) {
          if (remaining('refine') <= 0) { consume('refine'); return undefined; } // 弹限额墙，不扣不打开
          var ok = true;
          try { ok = window.confirm('解锁本期将用掉今日免费额度（每天可新解锁 1 期），解锁后可永久复看。确定打开这一期吗？'); } catch (e) { ok = true; }
          if (!ok) return undefined; // 取消：不扣额、不解锁、不打开
          if (!consume('refine')) return undefined;
          r = ensureRec(); r.refineUnlocked[d] = 1; saveRec(r);
        }
      }
      return origSelectRefineDate.apply(this, arguments);
    };
  }

  /* ---------- SIELE 专项试用（2026-11-21 站长加定） ----------
   * 每种 Tarea 每天可录音评分 1 题（在开始录音时按 Tarea 分键计数）；
   * 组卷/模考对游客禁用（入口卡换锁定卡 + 启动函数兜底拦截）。 */
  function sieleTareaNum() {
    try { return (typeof _sieleOralTarea !== 'undefined' && _sieleOralTarea) ? Number(_sieleOralTarea) : 0; } catch (e) { return 0; }
  }
  function sieleGate() {
    var r = ensureRec();
    var cap = policyFor(r.guestId).quotas.sielePerTarea;
    if (typeof cap !== 'number') cap = 1;
    return consumeKey('siele:T' + sieleTareaNum(), cap, 'SIELE Tarea ' + (sieleTareaNum() || ''));
  }
  var origStartSieleOral = window.startSieleOral;
  if (typeof origStartSieleOral === 'function') {
    window.startSieleOral = function () {
      if (isActive() && !sieleGate()) return undefined;
      if (!isActive() && userTrialInfo() && !userTrialGate(false)) return undefined; /* v98.95 注册试用同门 */
      return origStartSieleOral.apply(this, arguments);
    };
  }
  var origAsrSieleCloud = window._wbAsrSieleOralCloud;
  if (typeof origAsrSieleCloud === 'function') {
    window._wbAsrSieleOralCloud = function () {
      if (isActive() && !sieleGate()) return undefined;
      if (!isActive() && userTrialInfo() && !userTrialGate(true)) return undefined; /* v98.95 注册试用同门（云识别入口，与开始录音同次去重） */
      return origAsrSieleCloud.apply(this, arguments);
    };
  }
  var origMockEntry = window._sieleMockEntryHtml;
  if (typeof origMockEntry === 'function') {
    window._sieleMockEntryHtml = function () {
      if (isActive()) {
        return '<div class="card" style="padding:12px;text-align:center;margin-bottom:10px"><b>🧩 组卷 / 全真模考</b><div style="font-size:12px;color:var(--soft);margin:6px 0">组卷模考是注册用户功能。游客可以逐个 Tarea 试用（每种 Tarea 每天 1 题）。</div><button class="btn sm pr" onclick="window._guestGoLogin&&window._guestGoLogin(\'reg\')">免费注册</button></div>';
      }
      if (userTrialInfo()) { /* v98.95：注册试用同样禁组卷/模考，入口卡换试用文案 */
        return '<div class="card" style="padding:12px;text-align:center;margin-bottom:10px"><b>🧩 组卷 / 全真模考</b><div style="font-size:12px;color:var(--soft);margin:6px 0">组卷模考需开通 SIELE 专项后使用。试用期间可以逐个 Tarea 练习（每种 Tarea 每天 1 题）。</div></div>';
      }
      return origMockEntry.apply(this, arguments);
    };
  }
  ['_sieleMockStartRandom', '_sieleMockStartCustom', 'toggleSieleMockPanel'].forEach(function (fn) {
    var orig = window[fn];
    if (typeof orig === 'function') {
      window[fn] = function () {
        if (isActive()) { showLocked('组卷模考是注册用户功能', '游客可以逐个 Tarea 试用（每种 Tarea 每天 1 题）；<br>组卷、全真模考与完整题库请注册后使用。'); return undefined; }
        if (userTrialInfo()) { showLockedUser('组卷模考需开通后使用', '试用期间可以逐个 Tarea 练习（每种 Tarea 每天 1 题）；<br>组卷、全真模考请联系管理员为你开通 SIELE 专项。'); return undefined; }
        return orig.apply(this, arguments);
      };
    }
  });

  /* ---------- 注册用户 SIELE 专项试用（v98.95 · 2026-12-09 站长批准补齐） ----------
   * 背景：游客试用（GUEST_POLICY）与注册板块开关（_wbFlags）是两套系统——游客能
   * 试用 SIELE 专项，未开通 sieleSpecial 的注册用户却被门禁整页挡住。现按游客
   * 同口径补齐：每种 Tarea 每天 1 题（开始录音时按 Tarea 分键计数）、组卷/模考
   * 禁用；已开通用户与管理员完全不受影响，游客路径零改动。
   * 计数口径与游客同规矩、不新造通道：本地按「用户＋日」分键计数（展示/兜底，
   * 独立键 wb_user_trial_v1，换账号/跨日自动重置）＋每次计数即经既有
   * guestReportUsage 通道上报云端 guest_usage_daily 账本执法（kind=sielePerTarea、
   * sub=T<n>、anon='u:'+用户名——服务端只存其 sha256 哈希）；限额读云端策略
   * limits.sielePerTarea（getGuestPolicy，与游客同一份策略，后台改一处两边同效）；
   * 服务端回 GUEST_LIMIT_REACHED 即记当日裁定，此后同 Tarea 直接拦截（与游客
   * srvBlocked 同语义）。上报失败 fail-open，与游客口径一致。 */
  var USER_TRIAL_KEY = 'wb_user_trial_v1';
  var _userTrialCap = null;       // 云端策略拉到后覆盖；未拉到先用 GUEST_POLICY 内置值
  var _userTrialCapSynced = false;
  var _userTrialLastConsume = { key: '', ts: 0 }; // 云识别入口与开始录音入口同属一次开始录音时的去重标记

  function sessionUser() {
    try {
      var s = JSON.parse(localStorage.getItem('swa_cloud_session_v1') || 'null');
      if (s && s.username && s.sessionToken) return { username: String(s.username), role: String(s.role || '') };
    } catch (e) {}
    return null;
  }
  /* 试用适用判定：有真实会话、非管理员、且 sieleSpecial 未开通。三者缺一即原路。 */
  function userTrialInfo() {
    if (isActive()) return null;                        // 游客走游客口径
    var su = sessionUser();
    if (!su) return null;                               // 未登录不适用
    if (su.role === 'admin' || su.role === 'owner') return null;
    try { if (typeof window._wbIsAdmin === 'function' && window._wbIsAdmin()) return null; } catch (e) {}
    if (window._wbFlags && window._wbFlags.sieleSpecial) return null; // 已开通：原路全功能
    return su;
  }
  function loadUserTrial() {
    var su = sessionUser();
    var r = null;
    try { r = JSON.parse(localStorage.getItem(USER_TRIAL_KEY) || 'null'); } catch (e) {}
    if (!r || r.u !== (su ? su.username : '') || r.day !== todayStr()) {
      r = { u: su ? su.username : '', day: todayStr(), keyed: {}, srvBlocked: {} };
    }
    if (!r.keyed) r.keyed = {};
    if (!r.srvBlocked) r.srvBlocked = {};
    return r;
  }
  function saveUserTrial(r) { try { localStorage.setItem(USER_TRIAL_KEY, JSON.stringify(r)); } catch (e) {} }
  function userTrialCap() {
    if (typeof _userTrialCap === 'number' && isFinite(_userTrialCap) && _userTrialCap >= 0) return _userTrialCap;
    var q = (window.GUEST_POLICY && window.GUEST_POLICY.global && window.GUEST_POLICY.global.quotas) || {};
    var v = Number(q.sielePerTarea);
    return (isFinite(v) && v >= 0) ? Math.floor(v) : 1;
  }
  function syncUserTrialCap() {
    if (_userTrialCapSynced) return;
    _userTrialCapSynced = true;
    try {
      if (typeof window._deleCloudCall !== 'function') return;
      window._deleCloudCall('getGuestPolicy', {}).then(function (resp) {
        try {
          if (resp && resp.ok && resp.limits) {
            var v = Number(resp.limits.sielePerTarea);
            if (isFinite(v) && v >= -1) _userTrialCap = Math.floor(v);
          }
        } catch (e) {}
      }).catch(function () {});
    } catch (e) {}
  }
  function userTrialReport(tnum) {
    try {
      if (typeof window._deleCloudCall !== 'function') return;
      var su = sessionUser();
      var pr = window._deleCloudCall('guestReportUsage', { kind: 'sielePerTarea', sub: 'T' + tnum, n: 1, anon: 'u:' + (su ? su.username : '') });
      if (pr && typeof pr.then === 'function') pr.then(function (resp) {
        if (respIsLimit(resp)) {
          var r = loadUserTrial();
          var key = 'siele:T' + tnum;
          var first = r.srvBlocked[key] !== todayStr();
          r.srvBlocked[key] = todayStr();
          saveUserTrial(r);
          if (first) showUserTrialWall();
        }
      }, function () {});
    } catch (e) {}
  }
  function userTrialGate(fromCloud) {
    syncUserTrialCap();
    var tnum = sieleTareaNum();
    var key = 'siele:T' + tnum;
    /* 双入口去重：云识别入口（_wbAsrSieleOralCloud）只会由 startSieleOral 在同一次
     * 开始录音里内部调起——5 秒内同 Tarea 已由开始录音入口计过数时不重复计。
     * 开始录音入口本身永不去重：新一次点录音即新一次尝试，额度已满必须当场拦。
     * （游客侧无此路径：云识别开关对游客恒关，开始录音只走本地识别单入口。） */
    if (fromCloud && _userTrialLastConsume.key === key && Date.now() - _userTrialLastConsume.ts < 5000) return true;
    var r = loadUserTrial();
    if (r.srvBlocked[key] === todayStr()) { showUserTrialWall(); return false; }
    if ((r.keyed[key] || 0) >= userTrialCap()) { showUserTrialWall(); return false; }
    r.keyed[key] = (r.keyed[key] || 0) + 1;
    saveUserTrial(r);
    _userTrialLastConsume = { key: key, ts: Date.now() };
    userTrialReport(tnum);
    return true;
  }
  /* 注册试用版额度墙（文案与游客墙分开：已注册用户不显示「注册」按钮） */
  function showUserTrialWall() {
    var old = document.getElementById('guestWall');
    if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'guestWall';
    d.style.cssText = 'position:fixed;inset:0;z-index:999990;background:rgba(61,47,42,.38);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
    d.innerHTML =
      '<div style="background:linear-gradient(160deg,#FBF6F1,#FAF4F6 52%,#F6F3FA);border:1px solid rgba(255,255,255,.85);border-radius:22px;max-width:400px;width:100%;padding:28px 24px;text-align:center;box-shadow:0 18px 44px rgba(90,60,80,.22)">' +
      '<div style="font-size:34px">🌱</div>' +
      '<h3 style="margin:8px 0 6px;font-size:17px">今日 SIELE 专项试用额度用完啦</h3>' +
      '<p style="font-size:13px;color:#8a7a68;line-height:1.7;margin:0 0 16px">未开通用户每种 Tarea 每天可以试用 1 题。<br>联系管理员开通 SIELE 专项后不限量使用。</p>' +
      '<button id="guestWallOk" style="display:block;width:100%;border:0;background:transparent;padding:9px;font-size:13.5px;color:#96806f;cursor:pointer;font-family:inherit">明天再来</button>' +
      '</div>';
    document.body.appendChild(d);
    document.getElementById('guestWallOk').addEventListener('click', function () { d.remove(); });
  }
  /* 注册试用版锁定卡（组卷模考拦截；无「注册」按钮） */
  function showLockedUser(title, msg) {
    var old = document.getElementById('guestWall');
    if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'guestWall';
    d.style.cssText = 'position:fixed;inset:0;z-index:999990;background:rgba(61,47,42,.38);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
    d.innerHTML =
      '<div style="background:linear-gradient(160deg,#FBF6F1,#FAF4F6 52%,#F6F3FA);border:1px solid rgba(255,255,255,.85);border-radius:22px;max-width:400px;width:100%;padding:28px 24px;text-align:center;box-shadow:0 18px 44px rgba(90,60,80,.22)">' +
      '<div style="font-size:34px">🔒</div>' +
      '<h3 style="margin:8px 0 6px;font-size:17px">' + title + '</h3>' +
      '<p style="font-size:13px;color:#8a7a68;line-height:1.7;margin:0 0 16px">' + msg + '</p>' +
      '<button id="guestWallOk" style="display:block;width:100%;border:0;background:transparent;padding:9px;font-size:13.5px;color:#96806f;cursor:pointer;font-family:inherit">知道了</button>' +
      '</div>';
    document.body.appendChild(d);
    document.getElementById('guestWallOk').addEventListener('click', function () { d.remove(); });
  }
  /* 供测试/外部查验：注册试用判定与剩余额度（只读） */
  window.__userTrial = {
    info: function () { return userTrialInfo(); },
    remaining: function (tnum) {
      var r = loadUserTrial();
      if (r.srvBlocked['siele:T' + tnum] === todayStr()) return 0;
      return Math.max(0, userTrialCap() - (r.keyed['siele:T' + tnum] || 0));
    }
  };

  /* 通用「注册功能」锁定卡（非额度类拦截，如组卷模考） */
  function showLocked(title, msg) {
    var old = document.getElementById('guestWall');
    if (old) old.remove();
    var d = document.createElement('div');
    d.id = 'guestWall';
    d.style.cssText = 'position:fixed;inset:0;z-index:999990;background:rgba(61,47,42,.38);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:20px';
    d.innerHTML =
      '<div style="background:linear-gradient(160deg,#FBF6F1,#FAF4F6 52%,#F6F3FA);border:1px solid rgba(255,255,255,.85);border-radius:22px;max-width:400px;width:100%;padding:28px 24px;text-align:center;box-shadow:0 18px 44px rgba(90,60,80,.22)">' +
      '<div style="font-size:34px">🔒</div>' +
      '<h3 style="margin:8px 0 6px;font-size:17px">' + title + '</h3>' +
      '<p style="font-size:13px;color:#8a7a68;line-height:1.7;margin:0 0 16px">' + msg + '</p>' +
      '<button id="guestWallReg" style="display:block;width:100%;border:0;border-radius:999px;padding:13px;font-size:15px;font-weight:700;color:#fff;background:linear-gradient(135deg,#B98A76,#AA8FB4);cursor:pointer;font-family:inherit;margin-bottom:10px">免费注册</button>' +
      '<button id="guestWallOk" style="display:block;width:100%;border:0;background:transparent;padding:9px;font-size:13.5px;color:#96806f;cursor:pointer;font-family:inherit">知道了</button>' +
      '</div>';
    document.body.appendChild(d);
    document.getElementById('guestWallOk').addEventListener('click', function () { d.remove(); });
    document.getElementById('guestWallReg').addEventListener('click', function () { d.remove(); guestGoLogin('reg'); });
  }

  /* ---------- 入口按钮注入 ---------- */
  function makeGuestBtn(big) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'guest-enter-btn';
    b.textContent = '👀 游客试用';
    b.style.cssText = big
      ? 'display:inline-flex;align-items:center;justify-content:center;border-radius:10px;font-weight:700;cursor:pointer;border:1.5px solid #C0392B;background:#fff;color:#C0392B;padding:10px 18px;font-size:14px;font-family:inherit'
      : 'display:inline-flex;align-items:center;justify-content:center;border-radius:10px;font-weight:700;cursor:pointer;border:1.5px solid #C0392B;background:#fff;color:#C0392B;padding:7px 13px;font-size:13px;font-family:inherit';
    b.addEventListener('click', function () { enterGuest(false); });
    return b;
  }
  function injectButtons() {
    try {
      var landing = document.getElementById('wbLanding');
      if (hasRealSession()) { document.querySelectorAll('.guest-enter-btn').forEach(function (b) { b.remove(); }); return; }
      if (landing && !landing.querySelector('.guest-enter-btn')) {
        var nav = landing.querySelector('.ln-nav .in') || landing.querySelector('.ln-wrap');
        if (nav) nav.appendChild(makeGuestBtn(false));
      }
      var card = document.querySelector('#wbLoginOverlay .wb-login-card');
      if (card && !card.querySelector('.guest-enter-btn')) {
        var wrap = document.createElement('div');
        wrap.style.cssText = 'margin-top:10px;text-align:center';
        var gb = makeGuestBtn(true);
        gb.style.cssText += ';display:flex;width:100%;padding:12px;font-size:15px;border-radius:10px;box-sizing:border-box';
        wrap.appendChild(gb);
        var tip = document.createElement('div');
        tip.style.cssText = 'font-size:11px;color:#94a3b8;margin-top:7px';
        tip.textContent = '不用注册，先进来看看 · 进度保存在本机';
        wrap.appendChild(tip);
        var main = card.querySelector('.wb-login-main');
        var loginBtn = card.querySelector('.btn-login');
        if (main && loginBtn && loginBtn.parentNode) loginBtn.parentNode.insertBefore(wrap, loginBtn.nextSibling);
        else if (main) main.appendChild(wrap);
        else card.appendChild(wrap);
      }
    } catch (e) { try { console.warn('[guest] 入口注入', e); } catch (_e) {} }
  }
  var mo = new MutationObserver(function () { injectButtons(); });
  try { mo.observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}

  /* ---------- 二期接口占位（一期本地实现，形状与服务端版一致） ---------- */
  window.GuestMode = {
    enter: enterGuest,
    exit: exitGuest,
    isActive: isActive,
    consume: consume,
    consumeKey: consumeKey,
    remaining: remaining,
    content: guestContent,
    record: function () { return loadRec(); },
    /* 游客 anon（函数 r31 契约）：设备号 guestId 本体，ensureRec 生成并落
       siele_guest_v1、同一设备稳定；refine_data 拉单期包与 index 签音频
       共用此口，勿另造标识。仅建记录不激活游客态（active 不动）。 */
    anon: function () { return ensureRec().guestId; },
    isRefineUnlocked: function (d) { var r = loadRec(); return !!(r && r.refineUnlocked && r.refineUnlocked[d]); },
    policy: function () { var r = ensureRec(); return policyFor(r.guestId); },
    api: {
      guestStart: function () { var r = ensureRec(); return { ok: true, guestId: r.guestId, firstSeen: r.firstSeen }; },
      guestSyncPolicy: function () { syncPolicyFromCloud(); return { ok: true, policy: window.GUEST_POLICY }; },
      guestReportUsage: function () { flushUsage(); var r = ensureRec(); return { ok: true, day: r.day, counters: r.counters, lastSeen: r.lastSeen }; }
    }
  };

  /* ---------- 启动：老游客自动恢复（留存） ---------- */
  function boot() {
    injectButtons();
    var r = loadRec();
    if (r && r.active && hasRealSession()) { r.active = false; saveRec(r); window.__guestActive = false; renderBanner(); }
    else if (r && r.active && !hasRealSession()) enterGuest(true);
    else if (Object.keys(loadUsagePending()).length) {
      /* 上次没发出去的用量存货：进页先排一次补发（桥就绪需一点时间，稍延后） */
      if (_usageTimer) clearTimeout(_usageTimer);
      _usageTimer = setTimeout(flushUsage, 2500);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
