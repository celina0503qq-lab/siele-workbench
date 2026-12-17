/* refine_data.js — 云端版（v101.14 外刊音频 manifest v5 接入：缓存键升 v2 强制重拉清单与单期包；原 v99.9，替代仓内索引直载版；旧索引改名 refine_data.legacy.js 仅作过渡回落）
 * 期目索引与单期数据改走 content_bundles 云包：
 *   refine_index（期目）/ refine_YYYY_MM_DD（单期）/ refine_tts_manifest（音频清单）
 * 登录 getDataBundle、游客 getGuestBundle，均带 knownUpdatedAt：
 * 未变更回 BUNDLE_NOT_MODIFIED 不下发包体、不计闸门次；本地缓存 localStorage。
 * 游客拉包另带 anon（函数 r31 契约）：解锁主体＝anon 哈希，拉单期包与
 * getMediaUrls 签已解锁期音频必须同一 anon，否则音频被拒。anon 取
 * guest-mode 既有设备号（siele_guest_v1.guestId，生成/存储只此一处）。
 * 过渡期 window.__REFINE_CLOUD_FALLBACK=true 时云端失败回落旧仓文件，
 * 观察窗满、仓内 articles/ 删除后关此开关（改 false 并删回落段）。
 */
(function(){
  'use strict';
  var LS='swa_refine_bundle_cache_v2';
  window.__REFINE_CLOUD_FALLBACK = true;
  function cache(){ try{return JSON.parse(localStorage.getItem(LS)||'{}');}catch(e){return {};} }
  function saveCache(c){ try{localStorage.setItem(LS,JSON.stringify(c));}catch(e){} }
  function hasSession(){ try{var s=JSON.parse(localStorage.getItem('swa_cloud_session_v1')||'null');return !!(s&&s.sessionToken);}catch(e){return false;} }
  /* 游客 anon：优先 GuestMode.anon()（ensureRec 生成并落 siele_guest_v1，
     同一设备稳定）；guest-mode 未就绪时直读同一记录（与 aiAnon 同口径）。
     每次拉包现取、不缓存快照，防首拉时记录未建、后建号与签音频不一致。 */
  function guestAnon(){
    try{ if(window.GuestMode&&typeof window.GuestMode.anon==='function') return window.GuestMode.anon()||''; }catch(e){}
    try{ var r=JSON.parse(localStorage.getItem('siele_guest_v1')||'null'); return (r&&r.guestId)||''; }catch(e){ return ''; }
  }
  function fetchBundle(key){
    var c=cache(), cur=c[key];
    var action=hasSession()?'getDataBundle':'getGuestBundle';
    var params={key:key,knownUpdatedAt:(cur&&cur.updatedAt)||''};
    if(action==='getGuestBundle') params.anon=guestAnon();
    return window._deleCloudCall(action,params).then(function(r){
      if(r&&r.ok&&r.code==='BUNDLE_NOT_MODIFIED'&&cur) return JSON.parse(cur.data);
      if(r&&r.ok&&typeof r.data==='string'){
        /* 索引/清单并发拉包：落缓存前重读合并，防后到者用旧快照覆盖先到者的键 */
        var merged=cache(); merged[key]={data:r.data,updatedAt:r.updatedAt}; saveCache(merged);
        return JSON.parse(r.data);
      }
      var err=new Error((r&&r.code)||'BUNDLE_FETCH_FAILED'); err.code=r&&r.code; throw err;
    });
  }
  /* 索引晚到时若正停在精炼页（加载占位在 DOM 里），重渲出目录；
     currentPage 是 let 全局、不在 window 上，故以 DOM 占位判定，不读 window.currentPage */
  function rerenderRefineIfShowing(){
    try{
      if(typeof document!=='undefined'&&document.getElementById('refineBody')&&typeof window.renderMain==='function'){
        window.renderMain();
        if(typeof window._refineAutoLoad==='function') window._refineAutoLoad();
      }
    }catch(e){}
  }
  /* v101.75 缓存先行（SWR）：有本地缓存立即用缓存渲染，后台刷新更新缓存；
     旧版每次打开都等云端往返才出目录/正文，拉包慢且页面半截。 */
  function cachedBundle(key){
    var cur = cache()[key];
    if(!cur || typeof cur.data !== 'string') return null;
    try{ return { data: JSON.parse(cur.data), updatedAt: cur.updatedAt || '' }; }catch(e){ return null; }
  }
  function refreshBundleBg(key, onChanged){
    fetchBundle(key).then(function(p){
      var cur = cache()[key];
      if(onChanged && cur) onChanged(p, cur.updatedAt || '');
    }).catch(function(){});
  }
  var __idxCached = cachedBundle('refine_index');
  if(__idxCached && __idxCached.data){
    window.REFINE_PACKS = {};
    (__idxCached.data.issues || []).forEach(function(it){ window.REFINE_PACKS[it.date] = it; });
    refreshBundleBg('refine_index', function(p, updatedAt){
      if(updatedAt && updatedAt !== __idxCached.updatedAt){
        window.REFINE_PACKS = {};
        (p.issues || []).forEach(function(it){ window.REFINE_PACKS[it.date] = it; });
        rerenderRefineIfShowing();
      }
    });
  }
  window.__REFINE_INDEX_READY__ = (__idxCached ? Promise.resolve(window.REFINE_PACKS) : fetchBundle('refine_index').then(function(p){
    window.REFINE_PACKS={};
    (p.issues||[]).forEach(function(it){ window.REFINE_PACKS[it.date]=it; });
    rerenderRefineIfShowing();
    return window.REFINE_PACKS;
  })).catch(function(e){
    if(window.__REFINE_CLOUD_FALLBACK&&typeof document!=='undefined'){
      return new Promise(function(res,rej){
        var s=document.createElement('script'); s.src='refine_data.legacy.js';
        s.onload=function(){rerenderRefineIfShowing();res(window.REFINE_PACKS);}; s.onerror=rej;
        document.head.appendChild(s);
      });
    }
    throw e;
  });
  window.loadRefineData=function(dateKey){
    if(!window.__REFINE_CACHE) window.__REFINE_CACHE={};
    if(!window.__REFINE_INFLIGHT) window.__REFINE_INFLIGHT={};
    if(window.__REFINE_CACHE[dateKey]) return Promise.resolve(window.__REFINE_CACHE[dateKey]);
    if(window.__REFINE_INFLIGHT[dateKey]) return window.__REFINE_INFLIGHT[dateKey];
    var key='refine_'+String(dateKey).replace(/-/g,'_');
    var __cached = cachedBundle(key);
    if(__cached && __cached.data){
      var __payload = {WORDS:__cached.data.WORDS||[],ARTICLES:__cached.data.ARTICLES||{},orderVer:(__cached.data.orderVer!=null?__cached.data.orderVer:null)};
      window.__REFINE_CACHE[dateKey] = __payload;
      refreshBundleBg(key, function(p, updatedAt){
        if(updatedAt && updatedAt !== __cached.updatedAt){
          delete window.__REFINE_CACHE[dateKey];
          if(typeof document!=='undefined' && document.getElementById('refineBody') && typeof window.renderRefineBody==='function'){
            window.renderRefineBody(true);
          }
        }
      });
      return Promise.resolve(__payload);
    }
    window.__REFINE_INFLIGHT[dateKey]=fetchBundle(key).then(function(p){
      var payload={WORDS:p.WORDS||[],ARTICLES:p.ARTICLES||{},orderVer:(p.orderVer!=null?p.orderVer:null)};
      window.__REFINE_CACHE[dateKey]=payload;
      delete window.__REFINE_INFLIGHT[dateKey];
      return payload;
    }).catch(function(e){
      delete window.__REFINE_INFLIGHT[dateKey];
      if(window.__REFINE_CLOUD_FALLBACK&&typeof document!=='undefined'&&e.code!=='GUEST_LIMIT_REACHED'&&e.code!=='REFINE_NOT_ENABLED'){
        return new Promise(function(res,rej){
          var s=document.createElement('script'); s.src='articles/data/'+dateKey+'.js';
          s.onload=function(){var p={WORDS:window.WORDS||[],ARTICLES:window.ARTICLES||{},orderVer:(typeof window.__REFINE_ORDER_VER__!=='undefined'?window.__REFINE_ORDER_VER__:null)};
            window.__REFINE_CACHE[dateKey]=p; res(p);};
          s.onerror=rej; document.head.appendChild(s);
        });
      }
      throw e;
    });
    return window.__REFINE_INFLIGHT[dateKey];
  };
  /* 音频清单云包：替代 audio/manifest.js 直载（index 已撤该 script 标签）；全条目 'c'（云端签名播放）。
     过渡回落开关开时云端失败回落旧清单文件，观察窗满随开关一并删。 */
  window.__TTS_MANIFEST_READY__ = fetchBundle('refine_tts_manifest').then(function(p){
    window.__TTS_MANIFEST=p.manifest; return p.manifest;
  }).catch(function(){
    if(window.__REFINE_CLOUD_FALLBACK&&typeof document!=='undefined'){
      return new Promise(function(res){
        var s=document.createElement('script'); s.src='audio/manifest.js';
        s.onload=function(){res(window.__TTS_MANIFEST||null);};
        s.onerror=function(){res(null);};
        document.head.appendChild(s);
      });
    }
    return null;
  });
})();
