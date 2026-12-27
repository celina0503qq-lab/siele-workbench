/* refine_data.js — 云端版（v105.59 清单哈希前置比对降耗；v102.26 缓存迁 IndexedDB，旧 LS 键迁移后删除；v101.14 外刊音频 manifest v5 接入：缓存键升 v2 强制重拉清单与单期包；原 v99.9，替代仓内索引直载版；旧索引改名 refine_data.legacy.js 仅作过渡回落）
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
  window.__REFINE_CLOUD_FALLBACK = false; /* v104.55 dot第2批：外刊云包主通道定版，仓内回落关闭 */
  window.__REFINE_AUDIO_FALLBACK = true; /* 音频清单回落保留（音频仍静态托管） */
  /* v102.26: bundle cache lives in IndexedDB (siele-refine-cache/bundles),
     not localStorage -- the LS copy alone was ~1.1MB of the ~10MB quota.
     Legacy LS entries are read once into memory, merged into IDB (newer
     updatedAt wins per key), then the LS key is removed. IDB unavailable:
     fall back to a pruned LS copy (index + manifest + latest 2 issues). */
  var mem={};
  try{ var _legacy=JSON.parse(localStorage.getItem(LS)||'{}');
       if(_legacy&&typeof _legacy==='object') mem=_legacy; }catch(e){}
  var _db=null,_dbFailed=false,_migrated=false;
  function openDb(){
    return new Promise(function(resolve){
      if(_db){resolve(_db);return;}
      if(_dbFailed||!window.indexedDB){_dbFailed=true;resolve(null);return;}
      var req=null;
      try{req=indexedDB.open('siele-refine-cache',1);}catch(e){_dbFailed=true;resolve(null);return;}
      req.onupgradeneeded=function(){try{req.result.createObjectStore('bundles',{keyPath:'k'});}catch(e){}};
      req.onsuccess=function(){_db=req.result;resolve(_db);};
      req.onerror=function(){_dbFailed=true;resolve(null);};
      req.onblocked=function(){_dbFailed=true;resolve(null);};
    });
  }
  function idbPut(k,ent){
    return openDb().then(function(d){
      if(!d)return false;
      return new Promise(function(resolve){
        try{
          var tx=d.transaction('bundles','readwrite').objectStore('bundles')
                 .put({k:k,data:ent.data,updatedAt:ent.updatedAt||''});
          tx.onsuccess=function(){resolve(true);};
          tx.onerror=function(){resolve(false);};
        }catch(e){resolve(false);}
      });
    });
  }
  function pruneLsFallback(){
    try{
      var keep={},issues=[];
      Object.keys(mem).forEach(function(k){
        if(k==='refine_index'||k==='refine_tts_manifest')keep[k]=mem[k];
        else if(/^refine_\d{4}_\d{2}_\d{2}$/.test(k))issues.push(k);
      });
      issues.sort().reverse().slice(0,2).forEach(function(k){keep[k]=mem[k];});
      localStorage.setItem(LS,JSON.stringify(keep));
    }catch(e){}
  }
  function saveEntry(k,ent){
    mem[k]=ent;
    idbPut(k,ent).then(function(ok){
      if(ok){ try{localStorage.removeItem(LS);}catch(e){} }
      else pruneLsFallback();
    });
  }
  var idbReady=openDb().then(function(d){
    if(!d){pruneLsFallback();return false;}
    return new Promise(function(resolve){
      var out={};
      try{
        var cur=d.transaction('bundles','readonly').objectStore('bundles').openCursor();
        cur.onsuccess=function(){
          var c=cur.result;
          if(c){out[c.key]={data:c.value.data,updatedAt:c.value.updatedAt||''};c.continue();}
          else{
            Object.keys(out).forEach(function(k){
              var cur2=mem[k];
              if(!cur2||String(out[k].updatedAt||'')>=String(cur2.updatedAt||''))mem[k]=out[k];
            });
            var puts=Object.keys(mem).map(function(k){return idbPut(k,mem[k]);});
            Promise.all(puts).then(function(oks){
              if(oks.every(Boolean)){
                _migrated=true;
                try{localStorage.removeItem(LS);}catch(e){}
              }
              resolve(_migrated);
            });
          }
        };
        cur.onerror=function(){resolve(false);};
      }catch(e){resolve(false);}
    });
  }).catch(function(){return false;});
  window.__REFINE_CACHE_STORE__={
    ready:idbReady,
    migrated:function(){return _migrated;},
    keys:function(){return Object.keys(mem);}
  };
  function cache(){return mem;}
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
    /* v103.39 公开目录/清单走清单签名直下；单期包有解锁执法，绝不走 CDN。 */
    if((key==='refine_index'||key==='refine_tts_manifest') && typeof window._wbBundleManifestFetch==='function'){
      return window._wbBundleManifestFetch().then(function(manifest){
        var ent=manifest&&manifest.bundles&&manifest.bundles[key];
        if(ent&&cur&&String(ent.updatedAt)===String(cur.updatedAt||'')) return JSON.parse(cur.data);
        if(ent&&ent.url&&typeof fetch==='function'){
          return fetch(ent.url,{credentials:'omit'}).then(function(r){ if(!r.ok)throw new Error('cdn '+r.status); return r.text(); })
            .then(function(txt){ if(!txt)throw new Error('cdn empty'); saveEntry(key,{data:txt,updatedAt:ent.updatedAt}); return JSON.parse(txt); })
            .catch(function(){ return fetchBundleCloud(key); });
        }
        return fetchBundleCloud(key);
      }).catch(function(){ return fetchBundleCloud(key); });
    }
    return fetchBundleCloud(key);
  }
  function fetchBundleCloud(key){
    var c=cache(), cur=c[key];
    /* v105.59 降耗（后端 r184）：有本地缓存时先借清单 hashes 比对，
       哈希一致证明本地即最新 → 零云函数调用直接用缓存；
       不一致/清单未到/无缓存照旧走下方云端问询（knownUpdatedAt 短路）。 */
    if(cur && cur.updatedAt && typeof window._wbBundleManifestFetch==='function'){
      return window._wbBundleManifestFetch().then(function(manifest){
        var h=manifest&&manifest.hashes&&manifest.hashes[key];
        if(h&&String(h.u||'')===String(cur.updatedAt||'')){
          try{ return JSON.parse(cur.data); }catch(e){}
        }
        return fetchBundleCloudDirect(key);
      }).catch(function(){ return fetchBundleCloudDirect(key); });
    }
    return fetchBundleCloudDirect(key);
  }
  function fetchBundleCloudDirect(key){
    var c=cache(), cur=c[key];
    var action=hasSession()?'getDataBundle':'getGuestBundle';
    var params={key:key,knownUpdatedAt:(cur&&cur.updatedAt)||''};
    if(action==='getGuestBundle') params.anon=guestAnon();
    return window._deleCloudCall(action,params).then(function(r){
      if(r&&r.ok&&r.code==='BUNDLE_NOT_MODIFIED'&&cur) return JSON.parse(cur.data);
      if(r&&r.ok&&typeof r.data==='string'){
        saveEntry(key,{data:r.data,updatedAt:r.updatedAt});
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
  function refinePayloadOk(d){
    try{
      var arts=(d&&d.ARTICLES)||{}; var keys=Object.keys(arts);
      if(!keys.length) return false;
      return keys.some(function(k){ var ps=(arts[k]&&arts[k].paragraphs)||[];
        return ps.some(function(p){ return p&&String(p.es||'').trim(); }); });
    }catch(e){ return false; }
  }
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
  window.__REFINE_INDEX_READY__ = (__idxCached ? Promise.resolve(window.REFINE_PACKS) : idbReady.then(function(){
    var c2=cachedBundle('refine_index');
    if(c2&&c2.data){
      window.REFINE_PACKS={};
      (c2.data.issues||[]).forEach(function(it){window.REFINE_PACKS[it.date]=it;});
      refreshBundleBg('refine_index',function(){});
      rerenderRefineIfShowing();
      return window.REFINE_PACKS;
    }
    return fetchBundle('refine_index');
  }).then(function(p){
    if(window.REFINE_PACKS&&Object.keys(window.REFINE_PACKS).length&&p===window.REFINE_PACKS)return p;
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
    if(__cached && __cached.data && refinePayloadOk(__cached.data)){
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
    window.__REFINE_INFLIGHT[dateKey]=idbReady.then(function(){
      var c3=cachedBundle(key);
      if(c3&&c3.data&&refinePayloadOk(c3.data)){
        var pl={WORDS:c3.data.WORDS||[],ARTICLES:c3.data.ARTICLES||{},orderVer:(c3.data.orderVer!=null?c3.data.orderVer:null)};
        window.__REFINE_CACHE[dateKey]=pl;
        delete window.__REFINE_INFLIGHT[dateKey];
        refreshBundleBg(key,function(){});
        return pl;
      }
      return fetchBundle(key).then(function(p){
      var payload={WORDS:p.WORDS||[],ARTICLES:p.ARTICLES||{},orderVer:(p.orderVer!=null?p.orderVer:null)};
      window.__REFINE_CACHE[dateKey]=payload;
      delete window.__REFINE_INFLIGHT[dateKey];
      return payload;
      });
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
  window.__TTS_MANIFEST_READY__ = idbReady.then(function(){
    var cm=cachedBundle('refine_tts_manifest');
    if(cm&&cm.data&&cm.data.manifest){
      window.__TTS_MANIFEST=cm.data.manifest;
      refreshBundleBg('refine_tts_manifest',function(p){if(p&&p.manifest)window.__TTS_MANIFEST=p.manifest;});
      return cm.data.manifest;
    }
    return fetchBundle('refine_tts_manifest').then(function(p){
    window.__TTS_MANIFEST=p.manifest; return p.manifest;
    });
  }).catch(function(){
    if(window.__REFINE_AUDIO_FALLBACK&&typeof document!=='undefined'){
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
