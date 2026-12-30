/* 西语学习系统 Service Worker · network-first
   策略：始终优先拉取网络最新版本（避免浏览器缓存导致页面停留在旧版、功能缺失），
   网络失败时才回退到缓存副本（离线可用）。 */
const CACHE = 'siele-suite-v105.110-20261230121623';
/* v102.60 降耗项5：长缓存——带 ?v= 版本串的静态资源（内容随版本串失效）与图片
   进独立长缓存，发版换 CACHE 时不清，长缓存命中零网络；HTML 仍 network-first。 */
const LONG_CACHE = 'siele-long-v2';

// 核心资源 - 安装时预缓存
const CORE_ASSETS = [
  /* v103.183 降耗止血：预缓存不再拉 index/admin（合计 5.48MB，每次发版 SW 更新
     全量重拉是出流量大头）；HTML 走条件重验证，未变更 304。 */
  './manifest.webmanifest?v=1054',
  './icon-glossy-192.png?v=1054',
  './icon-glossy-512.png?v=1054',
  './icon-glossy-maskable-512.png?v=1054',
  './apple-touch-glossy.png?v=1054'
  /* v92.3: 移除 siele-tarea2-scenes.png（2.7MB）——T2 已全部改用本地小图 assets/images/t2-scenes/*.jpg */
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // 预缓存核心资源，失败不阻塞安装
    await Promise.allSettled(CORE_ASSETS.map(u => c.add(u)));
    self.skipWaiting();
  })());
});

/* v104.41 版本滞后修复：页面上报忙碌（考试/录音/音视频/输入）的 client id 集合，
   SW 激活导航非可见标签时避开忙碌页，只排队不强刷。 */
const _busyClients = new Set();
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => /^siele-(suite|long)-/.test(k) && k !== CACHE && k !== LONG_CACHE).map(k => caches.delete(k))); /* v105.12 F07-04 只清自家缓存，不动同源其他应用 */
    await self.clients.claim();
    /* 非可见标签自动导航到新版（带 ?v=新版本标记回原 hash 路由）；
       可见标签只广播，页面弹常驻横幅由用户点，绝不打断学习。
       忙碌上报页与考试/录音 hash 路由不导航，等页面自身排队逻辑。 */
    try {
      const ver = CACHE.replace(/^siele-suite-/, '');
      const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      await Promise.all(wins.map(async (c) => {
        try { c.postMessage({ type: 'SW_ACTIVATED', ver: CACHE }); } catch (err) {}
        try {
          if (c.visibilityState !== 'hidden') return;
          if (_busyClients.has(c.id)) return;
          const u = new URL(c.url);
          if (!/(^|\/)siele-workbench(\/|$)/.test(u.pathname) && !/tcloudbaseapp\.com$/.test(u.hostname)) return; /* v105.12 F07-04 只导航本站路径 */
          if (/#(quiz|exam|siele|speaking|shadow|pron|zhuan4|dele)/.test(u.hash || '')) return;
          if (u.searchParams.get('v') === ver) return;
          u.searchParams.set('v', ver);
          await c.navigate(u.toString());
        } catch (err) { /* 单个 client 导航失败不阻塞激活 */ }
      }));
    } catch (err) { /* 导航失败不阻塞激活，页面横幅/探针兜底 */ }
  })());
});

/* 2026-09-26 新增：响应页面版本自检 —— 回传本 SW 的缓存版本，
   供 index.html 与页面内联 swVer 比对，不一致时弹「检测到新版本」横幅。
   ⚠️ 铁律：本文件的 CACHE 与 index.html 内联的 swVer 必须同步修改。 */
self.addEventListener('message', e => {
  try {
    if (e.data && e.data.type === 'SW_VER' && e.ports && e.ports[0]) {
      e.ports[0].postMessage({ type: 'SW_VER_RESULT', ver: CACHE });
    }
    if (e.data && e.data.type === 'SW_BUSY' && e.source && e.source.id) {
      if (e.data.busy) _busyClients.add(e.source.id);
      else _busyClients.delete(e.source.id);
    }
  } catch (err) { /* 忽略 */ }
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.headers.has('range')) return; // 音频拖进度走原生 Range，不拦截
  const url = new URL(req.url);
  if (url.origin !== location.origin) {
    /* v103.183 跨域静态资产长缓存：腾讯静态托管音频/图片/manifest 命中零出流量。
       manifest 6h TTL（Date 头判龄），mp3/图片内容不可变缓存优先。云函数等不拦截。 */
    if (/(tcloudbaseapp\.com|tcb\.qcloud\.la)$/.test(url.hostname) && /\/(assets|audio)\//.test(url.pathname)) {
      e.respondWith((async () => {
        const c = await caches.open(LONG_CACHE);
        const hit = await c.match(req);
        if (hit) {
          if (!/manifest\.json$/.test(url.pathname)) return hit;
          const d = hit.headers.get('date');
          if (d && (Date.now() - Date.parse(d)) < 6 * 3600 * 1000) return hit;
        }
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) { try { await c.put(req, fresh.clone()); } catch (_e) {} }
          return fresh;
        } catch (err) { if (hit) return hit; throw err; }
      })());
    }
    return;
  }
  const _p0 = url.pathname;
  if (_p0.endsWith('/version.txt')) {
    e.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }
  /* v102.60：带版本串的 js/css（?v=版本）内容不可变，缓存优先长存 */
  if (/\.(js|css)$/i.test(_p0) && /[?&]v=/.test(url.search)) {
    e.respondWith((async () => {
      const c = await caches.open(LONG_CACHE);
      const hit = await c.match(req);
      if (hit) return hit;
      const fresh = await fetch(req);
      if (fresh && fresh.ok) { try { c.put(req, fresh.clone()); } catch (_e) {} }
      return fresh;
    })());
    return;
  }
  /* v105.44 成长树 3D 渲染图:文件名固定不变,长缓存优先零网络 */
  if (/\/assets\/growth-tree\/[^/]+\/[^/]+\.webp$/i.test(_p0)) {
    e.respondWith((async () => {
      const c = await caches.open(LONG_CACHE);
      const hit = await c.match(req);
      if (hit) return hit;
      const fresh = await fetch(req);
      if (fresh && fresh.ok) { try { c.put(req, fresh.clone()); } catch (_e) {} }
      return fresh;
    })());
    return;
  }
  /* 懒加载模块:内容哈希命名不可变,长缓存优先零网络 */
  if (/\/assets\/lazy\/[^/]+\.(js|css)$/i.test(_p0)) {
    e.respondWith((async () => {
      const c = await caches.open(LONG_CACHE);
      const hit = await c.match(req);
      if (hit) return hit;
      const fresh = await fetch(req);
      if (fresh && fresh.ok) { try { c.put(req, fresh.clone()); } catch (_e) {} }
      return fresh;
    })());
    return;
  }
  /* v92.3: 静态图片「缓存优先 + 后台校验」——避免每次刷新都走网络（T2 场景图等）；v102.60 改存长缓存 */
  if (/(\.png|\.jpe?g|\.webp|\.gif|\.svg|\.ico)$/i.test(_p0) || _p0.indexOf('/assets/images/') === 0) {
    e.respondWith((async () => {
      const c = await caches.open(LONG_CACHE);
      let hit = await c.match(req); /* v105.12 F07-08 图片缓存键含 ?v= 版本串，同名换图不读旧图 */
      if (hit && !/^image\//.test(hit.headers.get('content-type') || '')) { try { await c.delete(req); } catch (_e) {} hit = null; } /* v104.62: 非图片缓存(SPA回退页)不得当图片发 */
      if (hit) return hit; /* v103.183：命中零网络（原每次命中还后台全量重拉一遍） */
      const fresh = await fetch(req);
      if (fresh && fresh.ok && /^image\//.test(fresh.headers.get('content-type') || '')) { try { c.put(req, fresh.clone()); } catch (_e) {} }
      return fresh;
    })());
    return;
  }
  e.respondWith((async () => {
    try {
      const fresh = await fetch(req,{cache:'no-cache'}); /* HTML 强制条件重验证，未变更 304，防 HTTP 缓存卡旧版 */
      if (fresh && fresh.ok) {
        /* v105.43 转圈修复：立即把响应交回浏览器流式渲染，完整性校验+落缓存
           放后台 waitUntil。原实现 await 整包 arrayBuffer 才 return，5.5MB
           全部下完页面才开始画，标签长时间转圈。校验口径不变（截断不落缓存）。 */
        const p0 = req.url.split('?')[0];
        const forCache = fresh.clone();
        e.waitUntil((async () => {
          let okToCache = true;
          try {
            if (/(\.html|\.js|\.css)$/.test(p0) || p0.endsWith('/')) {
              const cl = forCache.headers.get('content-length');
              const buf = await forCache.clone().arrayBuffer();
              if (cl && !forCache.headers.get('content-encoding') && Number(cl) !== buf.byteLength) okToCache = false;
              if (okToCache && (p0.endsWith('index.html') || p0.endsWith('admin.html'))) {
                const tail = new TextDecoder().decode(buf.slice(-32)).trimEnd();
                if (!tail.endsWith('</html>')) okToCache = false;
              }
            }
          } catch (_e) { okToCache = false; }
          if (okToCache) {
            try { const c = await caches.open(CACHE); await c.put(p0, forCache); } catch (_e) {}
          }
        })());
      }
      return fresh;
    } catch (err) {
      const c = await caches.open(CACHE);
      const hit = await c.match(req.url.split('?')[0]) || await c.match(req);
      if (hit) return hit;
      throw err;
    }
  })());
});
