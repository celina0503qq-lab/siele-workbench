(()=>{
'use strict';
const d=document, q=(s,r=d)=>r.querySelector(s);
const portrait=()=>matchMedia('(max-width:600px) and (orientation:portrait)').matches&&d.documentElement.dataset.animoView==='focus'&&d.documentElement.dataset.animoStudio!=='1';
let moved=[];
function h(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function name(){
 let n=q('.home-b-greet .hiname')?.textContent?.trim();
 if(!n){try{const s=JSON.parse(localStorage.getItem('swa_cloud_session_v1')||'null');n=s?.username||'';}catch(_){}}
 return n|| (window.__guestActive?'游客':'学习者');
}
function root(){let r=q('#r3sub');if(r)return r;r=d.createElement('section');r.id='r3sub';r.hidden=true;r.setAttribute('aria-live','polite');d.body.appendChild(r);return r;}
function shell(kind,title,sub,html){
 if(moved.length)restoreArchive();
 const r=root();window.scrollTo(0,0);
 r.dataset.kind=kind;
 /* r202 A批乙-4：胶囊文案按 kind 的真实落点生成（落点分流是既定设计、本次只改贴标）；
    表外 kind 默认「返回」。 */
 const backMap={archive:'我的',extras:'我的',tools:'学习',examinfo:'备考',practice:'练习',mine:'仪表盘',learn:'仪表盘',exam:'仪表盘'};
 const backLabel=backMap[kind]||'返回';
 const backAria=backMap[kind]?('返回'+backLabel):'返回';
 r.innerHTML='<div class="r3sub-scroll"><header class="r3sub-head"><button class="r3sub-back" type="button" data-r3-close aria-label="'+backAria+'"><span aria-hidden="true">‹</span><small>'+backLabel+'</small></button><div class="r3sub-title"><h1>'+h(title)+'</h1><p>'+h(sub)+'</p></div><span class="r3sub-mark" aria-hidden="true">Á</span></header><div class="r3sub-content">'+html+'</div></div>';
 r.hidden=false;d.body.dataset.r3sub=kind;
 if(typeof window.__navCommit==='function')window.__navCommit(); /* r202 A批乙-1：高亮改道单一写者（原此处按 kind 直写 .on 已摘除） */
 return r;
}
function route(p){const k=q('#r3sub')?.dataset.kind;close();if(typeof window.go==='function')window.go(p);if(k&&typeof window.__wbSetHubOrigin==='function')window.__wbSetHubOrigin(k);}
function openPractice(){
 const r=shell('practice','练习','选一个方向，开始今天的训练。',
 '<section class="r3-practice-feature"><div class="r3-practice-feature-top"><span class="r3-eyebrow">客观题训练</span><img class="r4-float-mascot r4-feature-mascot" src="assets/app-r4/nube.png" alt="" aria-hidden="true"></div><h2>题库测验</h2><p>选好题型，答完就能看反馈。</p><button type="button" class="r3-primary" data-r3-route="quiz">开始测验 <span aria-hidden="true">↗</span></button></section>'+
 '<section class="r3-practice-group"><div class="r3-section-head"><div><span class="r3-overline">EXPRESIÓN</span><h2>表达练习</h2></div><span class="r3-section-note">写 · 说</span></div><button type="button" class="r3-action-row r3-writing" data-r3-route="writing"><span class="r3-action-icon" aria-hidden="true">'+iconColor('writing')+'</span><span class="r3-action-copy"><b>写作练习</b><small>练习书面表达</small></span><span class="r3-chevron">›</span></button><button type="button" class="r3-action-row r3-speaking" data-r3-route="speaking"><span class="r3-action-icon" aria-hidden="true">'+iconColor('speaking')+'</span><span class="r3-action-copy"><b>口语话题</b><small>按话题练习西语表达</small></span><span class="r3-chevron">›</span></button><button type="button" class="r3-action-row" data-r3-route="frases"><span class="r3-action-icon">'+iconColor('daily')+'</span><span class="r3-action-copy"><b>每日造句</b><small>每日句子与语序练习</small></span><span class="r3-chevron">›</span></button></section>'+
 '<section class="r3-practice-group r3-review-group"><div class="r3-section-head"><div><span class="r3-overline">REPASO</span><h2>复习整理</h2></div><span class="r3-section-note">回看与巩固</span></div><button type="button" class="r3-action-row r3-wordbook" data-r3-route="wordbook"><span class="r3-action-icon" aria-hidden="true">'+iconColor('wordbook')+'</span><span class="r3-action-copy"><b>生词本</b><small>复习收藏的词汇</small></span><span class="r3-chevron">›</span></button><button type="button" class="r3-action-row r3-errors" data-r3-route="errors"><span class="r3-action-icon" aria-hidden="true">'+iconColor('errors')+'</span><span class="r3-action-copy"><b>错题集</b><small>按来源复习做错的题</small></span><span class="r3-chevron">›</span></button></section>'+
 '');
 return r;
}

/* R4D: separate semantic shapes, following the original v1/v2 icon setting. */
const customArt={
 archive:['#F3Bfe6','#AD7CC7','<path d="M9 20h20l6 6h20v26H9z" fill="P"/><path d="M17 27V9h29v33H17z" fill="#FFF8EA"/><path d="M23 17h17M23 23h12M23 30h17" fill="none" stroke="#AA83BB" stroke-width="3.5"/><path d="M8 34h48l-5 22H13z" fill="P"/><path d="M26 44h13" stroke="#FFF8EA" stroke-width="4"/>'],
 fav:['#FFD1DC','#DF619A','<path d="M15 8h34v47L32 43 15 55z" fill="P"/><path d="M32 36 22 26a6 6 0 0 1 10-7 6 6 0 0 1 10 7z" fill="#FFF4F8"/>'],
 week:['#FFD6A6','#EC9565','<path d="M12 9h34l7 7v39H12z" fill="#FFF8EA"/><path d="M12 9h34l7 7v11H12z" fill="P"/><path d="M21 35h6v12h-6z" fill="#79B6E8"/><path d="M30 31h6v16h-6z" fill="#B19BEB"/><path d="M39 39h6v8h-6z" fill="#EE84A8"/><path d="M18 50h30" fill="none" stroke="#A98972"/>'],
 member:['#FFE3A3','#F0B442','<path d="M7 20l12 10 13-16 13 16 12-10-7 30H14z" fill="P"/><circle cx="7" cy="20" r="4" fill="#F49AB8"/><circle cx="32" cy="14" r="4" fill="#F49AB8"/><circle cx="57" cy="20" r="4" fill="#F49AB8"/><path d="M17 44h30" stroke="#FFF8EA" stroke-width="4" fill="none"/><path d="M30 35l2-5 3 5-3 5z" fill="#FFF8EA"/>'],
 setting:['#BCD5FA','#7B9DE3','<rect x="9" y="11" width="46" height="43" rx="8" fill="#FFF8EA"/><path d="M17 22h30M17 32h30M17 42h30" stroke="#8C84B5" stroke-width="4" fill="none"/><circle cx="26" cy="22" r="5" fill="P"/><circle cx="39" cy="32" r="5" fill="#EFA0BF"/><circle cx="23" cy="42" r="5" fill="P"/>'],
 privacy:['#C7C0FA','#8572D0','<path d="M32 6 53 15v20c0 13-11 21-21 25-10-4-21-12-21-25V15z" fill="P"/><rect x="23" y="29" width="18" height="17" rx="5" fill="#FFF8EA"/><path d="M27 29v-5a5 5 0 0 1 10 0v5M32 35v5" fill="none" stroke="#65528E" stroke-width="3.5"/>'],
 appearance:['#F6C8F0','#C990DA','<path d="M12 36C5 17 24 7 40 12c13 4 18 15 12 24-4 6-12 0-14 7-2 7-3 12-11 11-9-1-13-7-15-18z" fill="P"/><circle cx="22" cy="25" r="4" fill="#F7C56A"/><circle cx="34" cy="21" r="4" fill="#8FB7E9"/><circle cx="44" cy="29" r="4" fill="#EF8FAF"/><circle cx="23" cy="40" r="5.5" fill="#FFF8EA"/>'],
 extras:['#D6C5F6','#9373CE','<path d="M11 13h32a9 9 0 0 1 9 9v16a9 9 0 0 1-9 9H28L15 56v-9h-4a8 8 0 0 1-8-8V21a8 8 0 0 1 8-8z" fill="#FFF8EA"/><path d="M15 35h25M15 27h16" stroke="#B397CF" stroke-width="3.5" fill="none"/><path d="M46 4l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="P"/>'],
 all:['#C9CEFA','#8F90D7','<rect x="10" y="10" width="44" height="44" rx="10" fill="#FFF8EA"/><rect x="17" y="17" width="12" height="12" rx="3" fill="P"/><rect x="35" y="17" width="12" height="12" rx="3" fill="#F4A1BE"/><rect x="17" y="35" width="12" height="12" rx="3" fill="#F7C25F"/><rect x="35" y="35" width="12" height="12" rx="3" fill="#91C2EE"/>'],
 examplan:['#AED8FB','#648CD6','<path d="M13 10h35v45H13z" fill="#FFF8EA"/><path d="M13 10h35v13H13z" fill="P"/><path d="M20 7v10M41 7v10" stroke="#7D6BA0" stroke-width="5"/><circle cx="43" cy="43" r="15" fill="#F6D68A"/><path d="M43 34v10l7 4" stroke="#855F48" stroke-width="4" fill="none"/>'],
 structure:['#DBCBF8','#9D78D4','<rect x="23" y="7" width="18" height="16" rx="4" fill="P"/><path d="M32 23v10M13 33h38M13 33v9M32 33v9M51 33v9" fill="none" stroke="#8A719D" stroke-width="3.5"/><rect x="5" y="42" width="16" height="14" rx="4" fill="#A6C7F1"/><rect x="24" y="42" width="16" height="14" rx="4" fill="#F4A1BE"/><rect x="43" y="42" width="16" height="14" rx="4" fill="#FFD18A"/>'],
 tools:['#FAD1BD','#E69576','<path d="M24 16V10h16v6" stroke="#A16A66" stroke-width="4" fill="none"/><rect x="8" y="18" width="48" height="36" rx="8" fill="P"/><path d="M8 33h48" stroke="#BA7369" stroke-width="3.5"/><rect x="27" y="28" width="10" height="12" rx="3" fill="#FFF8EA"/>']
};
let customSeq=0;
function customIcon(n){
 const a=customArt[n],style=window.__baIconStyle?.get()==='v1'?'v1':'v2',id='r4g'+(++customSeq);
 const fill=style==='v1'?'url(#'+id+')':a[1];
 return '<svg class="ba-ic r4-custom-icon" data-r4-custom="'+n+'" data-ba-style="'+style+'" width="30" height="30" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="'+a[0]+'"/><stop offset="1" stop-color="'+a[1]+'"/></linearGradient></defs><ellipse cx="32" cy="59" rx="19" ry="2.7" fill="#7a5a4a" opacity=".15"/><g stroke="'+(style==='v2'?'#5B3A32':'#A58C9A')+'" stroke-width="'+(style==='v2'?3:1.7)+'" stroke-linejoin="round" stroke-linecap="round">'+a[2].replaceAll('fill="P"','fill="'+fill+'"')+'</g><ellipse cx="21" cy="26" rx="5" ry="2.2" fill="#fff" opacity=".40" transform="rotate(-20 21 26)"/></svg>';
}
function repaintCustomIcons(){d.querySelectorAll('#r3sub [data-r4-custom]').forEach(el=>{el.outerHTML=customIcon(el.dataset.r4Custom);});}
function iconColor(n){
 if(customArt[n])return customIcon(n);
 const map={cards:'flash',book:'vocab',grammar:'grammar',mic:'shadow',audio:'pron',news:'refine',map:'party',plan:'planner',target:'siele',cert:'dele',list:'zhuan4',writing:'writing',speaking:'speaking',errors:'errors',fav:'vocab',week:'overview',medal:'trophy',sync:'sync',setting:'dash',privacy:'overview',mail:'mail',about:'overview',timer:'tomato',daily:'frases_make',quiz:'quiz',wordbook:'z4wordbook',album:'mailbox',archive:'overview',all:'dash'};
 const key=map[n]||n;
 try{if(typeof window.__baIconSvg==='function'){const svg=window.__baIconSvg(key,30,true);if(svg)return svg;}}catch(_){}
 return glyph(n);
}
function glyph(n){
 const paths={cards:'M4 6H17V20H4Z M7 3H20V17 M8 11L11 7L14 11 M9 10H13',book:'M12 5Q7 3 3 5V20Q8 18 12 20Q16 18 21 20V5Q17 3 12 5V20 M6 9H9 M15 9H18',grammar:'M5 4H19V20H5Z M8 9H16 M8 13H16 M8 17H13',mic:'M9 6A3 3 0 0 1 15 6V12A3 3 0 0 1 9 12Z M5 11A7 7 0 0 0 19 11 M12 18V21 M9 21H15',audio:'M3 12H6L10 7V17L6 12 M14 9Q17 12 14 15 M17 6Q23 12 17 18',news:'M4 4H19V21H4Z M7 7H16 M7 11H16 M7 15H10 M13 15H16 M7 18H16',map:'M3 6L9 3L15 6L21 3V18L15 21L9 18L3 21Z M9 3V18 M15 6V21',plan:'M4 5H20V21H4Z M8 3V7 M16 3V7 M4 10H20 M8 14H11 M14 14H17 M8 17H11',target:'M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3 M12 7A5 5 0 1 0 12 17A5 5 0 1 0 12 7 M12 11A1 1 0 1 0 12 13A1 1 0 1 0 12 11',cert:'M7 3H17V15H7Z M10 7H14 M10 10H14 M9 15L7 21L12 18L17 21L15 15',list:'M4 5H20V20H4Z M7 9H17 M7 13H17 M7 17H13',leaderboard:'M4 20V11 M10 20V4 M16 20V14 M21 20H3',type:'M5 5H19 M12 5V19 M9 19H15',logout:'M9 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H9 M16 17L21 12L16 7 M21 12H9',status:'M12 20.5C6.5 16 3.5 12.8 3.5 9.6A4.6 4.6 0 0 1 12 6.9A4.6 4.6 0 0 1 20.5 9.6C20.5 12.8 17.5 16 12 20.5Z',cache:'M4 7H20 M9 7V4H15V7 M6.5 7L7.4 20H16.6L17.5 7 M10 11V16 M14 11V16'};
 return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[n]||paths.book)+'"/></svg>';
}
function gate(id){const flag={refine:'refinePack',siele:'sieleSpecial',dele:'deleSpecial'}[id];return flag&&typeof window._wbFlagsAllowed==='function'&&!window._wbFlagsAllowed(flag);}
function row(id,label,detail,icon,group=''){return '<button type="button" class="r4-row '+group+'" data-r3-route="'+id+'"><span class="r4-icon">'+iconColor(icon)+'</span><span class="r4-copy"><b>'+label+'</b><small>'+detail+'</small></span>'+(gate(id)?'<span class="r4-lock">受限</span>':'')+'<i aria-hidden="true">›</i></button>';}
function head(es,cn,note){return '<div class="r4-grouphead"><div><span class="r3-overline">'+es+'</span><h2>'+cn+'</h2></div><small>'+note+'</small></div>';}
function openLearn(){
 return shell('learn','多元学习','词汇、语法、听说、精读与文化。',
 '<section class="r4-learning-lead"><div class="r4-lead-copy"><span class="r3-overline">APRENDE · 西语学习</span><h2>从词句到真实语境</h2><p>选择今天想学习的方向。</p></div><img src="assets/app-r4/tomas.png" alt="Tomás · Ánimo 吉祥物" class="r4-float-mascot" /></section>'+
 '<section class="r4-group">'+head('BASE','基础积累','词汇 · 语法')+'<div class="r4-bento"><button data-r3-route="flash" type="button" class="r4-bento-main"><span>'+iconColor('cards')+'</span><b>单词卡片</b><small>翻面、发音、例句</small><i>›</i></button><div class="r4-bento-side"><button data-r3-route="vocab" type="button">'+iconColor('book')+'<b>词汇库</b><i>›</i></button><button data-r3-route="grammar" type="button">'+iconColor('grammar')+'<b>语法库</b><i>›</i></button></div></div></section>'+
 '<section class="r4-group">'+head('ESCUCHA Y LEE','听说与阅读','分项学习')+'<div class="r4-list">'+row('pron','发音训练','练习西语语音','audio','blue')+row('shadow','跟读训练','跟练与发音反馈','mic','blue')+row('refine','外刊精炼','阅读、理解与跟读','news','blue')+'</div></section>'+
 '<section class="r4-group">'+head('EXPLORA','探索与规划','学以致用')+'<div class="r4-cultural"><button data-r3-route="scene" type="button"><img class="r4-map-mascot" src="assets/app-r4/paco.png" alt="" aria-hidden="true"><span><b>情景区 · 文化地图</b><small>阿根廷 · 西班牙 · 16座城市</small></span><i>›</i></button></div><div class="r4-list r4-tools-list">'+row('planner','学习计划','计划与每日学习安排','plan','rose')+'<button type="button" class="r4-row" data-r3-open-tools><span class="r4-icon">'+iconColor('tools')+'</span><span class="r4-copy"><b>学习工具</b><small>番茄钟、签到月历、复习计划</small></span><i>›</i></button></div></section>');
}
function openExam(){
 const ss=gate('siele'),dd=gate('dele');
 return shell('exam','备考','选定考试，进入对应的训练。',
 '<section class="r4-feature r4-exam-feature"><div class="r4-feature-top"><span class="r3-overline">EXAMEN · SIELE</span><img class="r4-float-mascot r4-feature-mascot" src="assets/app-r4/bruno.png" alt="" aria-hidden="true"></div><h2>SIELE 专项</h2><p>阅读、听力、写作、口语与模考。</p><button class="r4-cta" data-r3-route="siele">'+(ss?'查看权限与训练':'进入专项')+' <span>↗</span></button></section>'+
 '<section class="r4-group">'+head('OTROS EXÁMENES','其他考试','按考试方向')+'<div class="r4-exam-grid"><button type="button" data-r3-route="dele" class="r4-exam-tile"><span class="r4-icon">'+iconColor('cert')+'</span><b>DELE 专项</b><small>A1 – C2 等级'+(dd?' · 受限':'')+'</small><i>›</i></button><button type="button" data-r3-route="zhuan4" class="r4-exam-tile"><span class="r4-icon rose">'+iconColor('list')+'</span><b>西语专四</b><small>高校专业考试</small><i>›</i></button></div></section>'+
 '<section class="r4-group">'+head('PLAN','备考安排','目标 · 结构')+'<div class="r4-list"><button type="button" class="r4-row" data-r3-native="examplan"><span class="r4-icon">'+iconColor('examplan')+'</span><span class="r4-copy"><b>设置考试计划</b><small>原站考试目标与日期</small></span><i>›</i></button><button type="button" class="r4-row" data-r3-native="examstructure"><span class="r4-icon">'+iconColor('structure')+'</span><span class="r4-copy"><b>考试结构</b><small>查看 DELE 与 SIELE 说明</small></span><i>›</i></button>'+row('planner','学习计划','查看既有学习安排','plan')+'</div></section>');
}

function openMine(){
 const nm=name(),role=window.__guestActive?'游客模式':'学习账户';
 let sessRole='';try{const ssx=JSON.parse(localStorage.getItem('swa_cloud_session_v1')||'null');sessRole=(ssx&&ssx.role)||'';}catch(_){}
 const isAdmin=sessRole==='owner'||sessRole==='admin';
 let modeOn='general';try{if(localStorage.getItem('mp_learn_mode')==='listen')modeOn='listen';}catch(_){}
 let fontPct=100;try{const fv=parseFloat(localStorage.getItem('swa_font_scale')||'1');if([0.75,1,1.12,1.25,1.5,1.75,2].indexOf(fv)>=0)fontPct=Math.round(fv*100);}catch(_){}
 let statusZh='点开选择当前状态';try{if(typeof window.__animoStatusCur==='function'){const cz=window.__animoStatusCur();if(cz&&cz.zh)statusZh='当前：'+cz.zh+(cz.es?' · '+cz.es:'');}}catch(_){}
 function item(action,title,sub,ico){return '<button class="r4-row" type="button" data-r3-native="'+action+'"><span class="r4-icon">'+iconColor(ico)+'</span><span class="r4-copy"><b>'+title+'</b><small>'+sub+'</small></span><i>›</i></button>';}
 return shell('mine','我的','个人资料与学习记录。',
 '<section class="r4-profile"><div class="r3-avatar" aria-hidden="true">'+h((nm.trim()[0]||'Á').toUpperCase())+'</div><div class="r3-profile-copy"><span class="r3-overline">MI PERFIL</span><h2>'+h(nm)+'</h2><p>'+h(role)+'</p></div><button type="button" class="r3-profile-open" data-r3-native="account" aria-label="打开账号设置">›</button></section>'+
 '<div class="r4-personal-pair"><button type="button" data-r3-open-archive><span>'+iconColor('archive')+'</span><b>学习档案</b><small>统计 · 学习路径</small><i>›</i></button><button type="button" data-r3-native="album"><span>'+iconColor('album')+'</span><b>我的邮册</b><small>邮票 · 成就 · 生涯图鉴</small><i>›</i></button></div>'+
 '<section class="r4-group">'+head('MI ESTUDIO','个人学习','收藏 · 周报 · 成就')+'<div class="r4-list">'+item('act:fav','我的收藏','收藏记录','fav')+item('act:week','学习周报','查看上一周记录','week')+item('act:medal','勋章馆','已获得的勋章与成就','medal')+'<button class=\"r4-row\" type=\"button\" data-r3-native=\"act:detail\"><span class=\"r4-icon\">'+iconColor('week')+'</span><span class=\"r4-copy\"><b>学习详情</b><small>学习进度与统计详情</small></span><i>›</i></button>'+item('act:leaderboard','排行榜','日榜 · 周榜 · 月榜','leaderboard')+'<button class=\"r4-row\" type=\"button\" data-r3-native=\"act:vocab\"><span class=\"r4-icon\">'+iconColor('fav')+'</span><span class=\"r4-copy\"><b>我的词汇量</b><small>已学 · 掌握 · 待复习</small></span><i>›</i></button>'+'<button class=\"r4-row\" type=\"button\" data-animo-community-entry=\"1\"><span class=\"r4-icon\">'+iconColor('mail')+'</span><span class=\"r4-copy\"><b>学苑讨论</b><small>与学友交流讨论</small></span><i>›</i></button>'+item('membership','会员中心','当前权益与积分','member')+'</div></section>'+
 '<section class="r4-group">'+head('AJUSTES','账户与偏好','数据 · 安全')+'<div class="r4-list">'+item('settings','学习设置','学习偏好与考试目标','setting')+item('act:sync','云同步','账号内同步状态','sync')+item('act:privacy','隐私设置','个人资料与数据管理','privacy')+'<div class="r4-icon-setting"><span class="r4-icon">'+iconColor('appearance')+'</span><span class="r4-copy"><b>图标风格</b><small>与全站图标同步</small></span><div class="r4-icon-segment"><button type="button" data-r4-icon-style="v1" aria-pressed="'+(window.__baIconStyle?.get()==='v1')+'">渐变</button><button type="button" data-r4-icon-style="v2" aria-pressed="'+(window.__baIconStyle?.get()==='v2')+'">贴纸</button></div></div>'+item('act:sound','声音设置','朗读声音与识别引擎','audio')+item('status','我的状态','<span class=\"r3-status-cur\">'+statusZh+'</span>','status')+'<div class=\"r4-icon-setting\"><span class=\"r4-icon\">'+iconColor('setting')+'</span><span class=\"r4-copy\"><b>学习模式</b><small>与原个人中心同一设置</small></span><div class=\"r4-icon-segment\"><button type=\"button\" data-r3-mode=\"general\" aria-pressed=\"'+(modeOn==='general')+'\">通用</button><button type=\"button\" data-r3-mode=\"listen\" aria-pressed=\"'+(modeOn==='listen')+'\">听辨</button></div></div>'+'<div class=\"r3-font-block\"><div class=\"r3-font-head\"><span class=\"r4-icon\">'+iconColor('type')+'</span><span class=\"r4-copy\"><b>全站字号</b><small>当前 <span class=\"r3-font-cur\">'+fontPct+'%</span> · 与全站同步</small></span></div><input class=\"r3-font-range\" type=\"range\" min=\"75\" max=\"200\" step=\"1\" value=\"'+fontPct+'\" aria-label=\"全站字号\"><div class=\"r3-font-ticks\"><span>75%</span><span>100%</span><span>125%</span><span>150%</span><span>200%</span></div></div>'+item('extras','外观预览与意见','试阅皮肤、反馈建议','extras')+item('act:about','关于我们','平台说明与版本','about')+item('act:feedback','意见与建议','问题反馈与联系客服','mail')+item('hubcache','清理缓存','<span class=\"r3-cache-cur\">页面缓存，不动学习数据</span>','cache')+item('hubupdate','检查更新','<span class=\"r3-update-cur\">当前 '+(window.swVer||'')+'</span>','sync')+(isAdmin?item('adminroute','后台管理','站长后台入口','setting')+item('adminusers','用户管理','账号与权益管理','member'):'')+item('logout','退出登录','退出当前学习账号','logout')+'</div></section>');
}
/* v106.6 N3: 借用守卫——借出期间仪表盘整页重渲染会在 #main 重建同名节点（重复 id），守卫即时移除重建副本，保借出节点全站唯一 */
let borrowObs=null;
function borrowGuard(){if(borrowObs||!moved.length||!window.MutationObserver)return;const m=q('#main');if(!m)return;borrowObs=new MutationObserver(()=>{for(const x of moved){if(!x.sel)continue;d.querySelectorAll(x.sel).forEach(n=>{if(n!==x.node&&n.closest('#main')&&!n.closest('#r3sub')){try{n.remove();}catch(_){}}});}});borrowObs.observe(m,{childList:true,subtree:true});}
function borrowGuardStop(){if(borrowObs){try{borrowObs.disconnect();}catch(_){}borrowObs=null;}}
function restoreArchive(){
 borrowGuardStop();
 for(let i=moved.length-1;i>=0;i--){const x=moved[i];if(!x.node)continue;try{
  if(x.sel){d.querySelectorAll(x.sel).forEach(n=>{if(n!==x.node&&!n.closest('#r3sub')){try{n.remove();}catch(_){}}});} /* v106.6 N3: 归还前清掉重渲染重建的同名副本 */
  x.node.classList.remove('r4-moved');x.node.classList.remove('r3-archive-module'); /* v106.6: 归还即清借用标记 */
  if(x.parent&&x.parent.isConnected){if(x.next&&x.next.parentNode===x.parent)x.parent.insertBefore(x.node,x.next);else x.parent.appendChild(x.node);}
  else{const g=q('#main .home-grid');if(g)g.appendChild(x.node);} /* v106.6: 原父节点已被重渲染冲掉时改投当前仪表盘，不把卡片还进脱离文档的旧父节点 */
 }catch(_){}}
 moved=[];
}
function ensureDash(){if(!q('#main .home-grid')&&typeof window.go==='function')window.go('dash');}
function mountNative(r,selectors){
 restoreArchive(); /* v106.6: 借前先清账——异常退出遗留的借用先统一归还，再借新的 */
 const target=q('.r4-native-slot',r);
 for(const sel of selectors){const node=q(sel);if(!target||!node)continue;moved.push({node,parent:node.parentNode,next:node.nextSibling,sel});node.classList.add('r4-moved');target.append(node);}
 borrowGuard();
}
function openTools(){ensureDash();const r=shell('tools','学习工具','专注、签到、复习。','<div class="r4-native-slot"></div>');mountNative(r,['#dashQuickAnchor','.home-b-check','.home-b-plan']);return r;}
function openExamInfo(){ensureDash();const r=shell('examinfo','考试结构与计划','按原站口径安排考试。','<div class="r4-native-slot"></div>');mountNative(r,['#dashExamCard','.home-b-side']);return r;}
/* v106.7 F5: extras page rebuilt — current skin header, four real-capture
   samples with page/orientation switch, and two separate actions below
   (apply via the canonical __animoAppearance.set, feedback via the native
   mp feedback panel). Preview selection writes nothing and syncs nothing.
   The old borrow targets are gone: #fbxCard exists nowhere in the app. */
const XP={skin:'standard',page:'dash',orient:'port'};
function xpName(k){return {focus:'简洁',studio:'专注',standard:'标准',journal:'手账风'}[k]||k;}
function xpCur(){try{return (window.__animoAppearance&&window.__animoAppearance.get())||localStorage.getItem('animo_ui_appearance_v1')||'standard';}catch(_){return 'standard';}}
function xpImg(){return 'assets/skin-preview/'+XP.skin+'-'+XP.page+'-'+XP.orient+'.jpg';}
function xpSync(){
 const r=q('#r3sub');if(!r)return;
 const img=q('.xp-img',r);if(img&&img.getAttribute('src')!==xpImg())img.src=xpImg();
 r.querySelectorAll('[data-xp-skin]').forEach(b=>b.classList.toggle('on',b.dataset.xpSkin===XP.skin));
 r.querySelectorAll('[data-xp-page]').forEach(b=>b.classList.toggle('on',b.dataset.xpPage===XP.page));
 r.querySelectorAll('[data-xp-orient]').forEach(b=>b.classList.toggle('on',b.dataset.xpOrient===XP.orient));
 const cur=q('.xp-cur b',r);if(cur)cur.textContent=xpName(xpCur());
 const ap=q('[data-xp-apply]',r);if(ap)ap.textContent=XP.skin===xpCur()?'已是当前外观':'应用「'+xpName(XP.skin)+'」';
}
function openExtras(){
 XP.skin=xpCur();XP.page='dash';XP.orient=(window.innerWidth>window.innerHeight)?'land':'port';
 const skins=['standard','focus','studio','journal'].map(k=>'<button type="button" class="xp-chip" data-xp-skin="'+k+'">'+xpName(k)+(k==='journal'?'<em>Lite+</em>':'')+'</button>').join('');
 const html='<style>'
 +'.xp-cur{font-size:13.5px;color:#6f6879;margin:2px 0 12px}.xp-cur b{color:#3d3547;font-size:15px}'
 +'.xp-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}'
 +'.xp-chip{border:1px solid #e4dcf0;background:#fff;border-radius:999px;padding:8px 14px;font-size:13.5px;color:#574f68;cursor:pointer}'
 +'.xp-chip.on{background:#f3eafd;border-color:#b9a3e5;color:#4c3280;font-weight:700}'
 +'.xp-chip em{font-style:normal;font-size:10.5px;background:#f9e8ef;color:#ac4269;border-radius:999px;padding:2px 6px;margin-left:6px}'
 +'.xp-tabs{display:flex;gap:8px;margin-bottom:10px;align-items:center}'
 +'.xp-tab{border:1px solid #e7e2ef;background:#faf9fc;border-radius:10px;padding:6px 12px;font-size:12.5px;color:#6f6879;cursor:pointer}'
 +'.xp-tab.on{background:#25252e;color:#fff;border-color:#25252e}'
 +'.xp-view{background:#f1eef7;border-radius:16px;overflow:hidden;border:1px solid #e7e0f2}'
 +'.xp-img{display:block;width:100%;height:auto}'
 +'.xp-note{font-size:12px;color:#8a8496;line-height:1.6;margin:10px 2px 14px}'
 +'.xp-actions{display:flex;gap:10px}'
 +'.xp-apply{flex:1;border:0;border-radius:14px;background:#ac4269;color:#fff;padding:13px;font-size:14.5px;font-weight:700;cursor:pointer}'
 +'.xp-fb{border:1px solid #ddd5ea;border-radius:14px;background:#fff;color:#574f68;padding:13px 18px;font-size:14px;cursor:pointer}'
 +'</style>'
 +'<div class="xp-cur">当前外观：<b>'+xpName(XP.skin)+'</b></div>'
 +'<div class="xp-chips">'+skins+'</div>'
 +'<div class="xp-tabs"><button type="button" class="xp-tab" data-xp-page="dash">仪表盘</button><button type="button" class="xp-tab" data-xp-page="prac">练习</button><button type="button" class="xp-tab" data-xp-page="mine">我的</button><span style="flex:1"></span><button type="button" class="xp-tab" data-xp-orient="port">竖屏</button><button type="button" class="xp-tab" data-xp-orient="land">横屏</button></div>'
 +'<div class="xp-view"><img class="xp-img" alt="皮肤效果预览"></div>'
 +'<p class="xp-note">预览图为真实页面截取，只试阅：不改设置、不触发云同步。四款皮肤功能、数据、计分完全互通；手账风为 Lite 及以上档位。</p>'
 +'<div class="xp-actions"><button type="button" class="xp-apply" data-xp-apply>应用外观</button><button type="button" class="xp-fb" data-xp-feedback>提交反馈</button></div>';
 const r=shell('extras','外观预览与反馈','上方试阅四款皮肤，满意再应用；反馈走下方按钮。',html);
 xpSync();
 return r;
}
function openArchive(){
 restoreArchive();ensureDash();
 const r=shell('archive','学习档案','回顾学习记录与路径。','<div class="r3-archive-body"><div class="r3-archive-slot" data-r3-stats></div><div class="r3-archive-slot" data-r3-path></div></div>');
 const stats=q('#main .home-grid>.g.g4'), path=q('#main .home-b-path');
 for(const [node,target,nsel] of [[stats,q('[data-r3-stats]',r),'#main .home-grid>.g.g4'],[path,q('[data-r3-path]',r),'.home-b-path']]){
  if(!node||!target)continue;
  moved.push({node,parent:node.parentNode,next:node.nextSibling,sel:nsel});
  node.classList.add('r3-archive-module');target.appendChild(node);
 }
 const archive=q('.r3-archive-body',r); for(const sel of ['.home-b-data','#phStreakBar']){const node=q('#main '+sel);if(!node||!archive)continue;moved.push({node,parent:node.parentNode,next:node.nextSibling,sel:'#main '+sel});node.classList.add('r4-moved');archive.append(node);} borrowGuard(); return r;
}
function close(){
 const r=q('#r3sub');if(!r)return;
 if(moved.length)restoreArchive();
 r.hidden=true;r.innerHTML='';delete d.body.dataset.r3sub;
 if(typeof window.__navCommit==='function')window.__navCommit(); /* r202 A批乙-1：高亮改道单一写者（原此处写死 main 已摘除——关覆层后按底层实际页面归属） */
}
function fmtBytes(b){if(!isFinite(b)||b<0)return '—';if(b<1024)return b+' B';if(b<1048576)return (b/1024).toFixed(1)+' KB';if(b<1073741824)return (b/1048576).toFixed(1)+' MB';return (b/1073741824).toFixed(2)+' GB';}
function cacheBytes(){if(!window.caches)return Promise.resolve(0);return caches.keys().then(function(names){let total=0;return names.reduce(function(p,name){return p.then(function(){return caches.open(name).then(function(c){return c.keys().then(function(reqs){return reqs.reduce(function(p2,req){return p2.then(function(){return c.match(req).then(function(res){if(!res)return;const len=Number(res.headers&&res.headers.get('content-length'));if(Number.isFinite(len)&&len>0){total+=len;return;}return res.clone().blob().then(function(bl){total+=bl.size;}).catch(function(){});}).catch(function(){});});},Promise.resolve());});}).catch(function(){});});},Promise.resolve()).then(function(){return total;});}).catch(function(){return 0;});}
let hubCacheBusy=false;
function hubCacheClear(){
 if(hubCacheBusy)return;hubCacheBusy=true;
 const done=function(){hubCacheBusy=false;};
 if(!window.caches){if(window.toast)window.toast('此浏览器不支持页面缓存清理，学习数据未动','warn');done();return;}
 caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));}).then(function(){return cacheBytes();}).then(function(left){
  if(window.toast)window.toast(left===0?'页面缓存已清理，学习数据与登录状态保留':'页面缓存已清理，仍有约 '+fmtBytes(left)+'，学习数据保留','ok');
  const el=q('#r3sub .r3-cache-cur');if(el)el.textContent='已清理 · 当前约 '+fmtBytes(left);
 }).catch(function(){if(window.toast)window.toast('页面缓存清理失败，学习数据未动','err');}).then(done,done);
}
let hubUpdBusy=false;
function hubCheckUpdate(){
 if(hubUpdBusy)return;hubUpdBusy=true;
 const cur=window.swVer||'';const done=function(){hubUpdBusy=false;};
 const ctl=(typeof AbortSignal!=='undefined'&&AbortSignal.timeout)?AbortSignal.timeout(8000):undefined;
 fetch('version.txt?check='+Date.now(),{cache:'no-store',signal:ctl}).then(function(res){
  if(!res||!res.ok)throw new Error('probe');
  return res.text();
 }).then(function(txt){
  const latest=String(txt||'').trim().split(/\s+/)[0];
  if(!/^v\d+\.\d+/.test(latest))throw new Error('bad');
  if(latest===cur){if(window.toast)window.toast('已是最新版 '+cur,'ok');done();return;}
  const el=q('#r3sub .r3-update-cur');if(el)el.textContent='发现新版本 '+latest;
  const ask=(typeof window._wbConfirm==='function')?window._wbConfirm('发现新版本 '+latest+'（当前 '+cur+'）。现在刷新更新吗？未保存的输入请先保存。'):Promise.resolve(window.confirm('发现新版本 '+latest+'，现在刷新更新吗？'));
  return Promise.resolve(ask).then(function(ok){
   if(!ok)return;
   const go2=function(){try{const u=new URL(location.href);u.searchParams.set('v',latest);location.replace(u.toString());}catch(_){location.reload();}};
   if(navigator.serviceWorker&&navigator.serviceWorker.getRegistrations){navigator.serviceWorker.getRegistrations().then(function(regs){return Promise.all(regs.map(function(r){return r.update().catch(function(){});}));}).then(go2,go2);}
   else go2();
  });
 }).catch(function(){if(window.toast)window.toast('检查更新失败，请稍后重试','err');}).then(done,done);
}
function refreshStatusRow(){const el=q('#r3sub .r3-status-cur');if(!el)return;try{if(typeof window.__animoStatusCur==='function'){const cz=window.__animoStatusCur();if(cz&&cz.zh)el.textContent='当前：'+cz.zh+(cz.es?' · '+cz.es:'');}}catch(_){}}
function fillMineAsync(){
 refreshStatusRow();
 const cc=q('#r3sub .r3-cache-cur');if(cc&&window.caches){cacheBytes().then(function(b){const el=q('#r3sub .r3-cache-cur');if(el)el.textContent='页面缓存约 '+fmtBytes(b)+'，不动学习数据';}).catch(function(){});}
}
function native(which){
 if(which==='act:week'&&window.__animoWeekly&&typeof window.__animoWeekly.open==='function'){if(typeof window.__wbSetMpOrigin==='function')window.__wbSetMpOrigin('mine');window.__animoWeekly.open();return;}
 if(which==='act:leaderboard'&&typeof window.__lbOpen==='function'){window.__lbOpen();return;}
 if(which==='status'){if(typeof window.__animoStatusOpen==='function')window.__animoStatusOpen();else if(window.toast)window.toast('状态选择马上就好','info');return;}
 if(which==='hubcache'){hubCacheClear();return;}
 if(which==='hubupdate'){hubCheckUpdate();return;}
 close();
 const MP_PANEL={'account':1,'album':1,'membership':1,'act:fav':1,'act:week':1,'act:sync':1,'act:privacy':1,'act:detail':1,'act:book':1,'act:medal':1,'act:leaderboard':1,'act:sound':1,'act:about':1,'act:feedback':1,'act:vocab':1};
 if(MP_PANEL[which]){if(typeof window.__wbSetMpOrigin==='function')window.__wbSetMpOrigin('mine');}
 else{window.__wbMpOrigin=null;}
 if(which==='extras'){openExtras();return;}
 if(which==='logout'){if(typeof window.wbLogout==='function')window.wbLogout();return;}
 if(which==='adminroute'){route('admin');return;}
 if(which==='adminusers'){route('admin-users');return;}
 if(which==='all'){if(typeof window.__mpOpen==='function')window.__mpOpen();return;}
 if(which.startsWith('act:')){
  if(typeof window.__mpOpen==='function')window.__mpOpen();
  const action=which.slice(4);let n=0;
  const activate=()=>{const el=[...d.querySelectorAll('.mp [data-act]')].find(x=>x.dataset.act===action&&x.isConnected&&x.getClientRects().length);if(el)el.click();else if(n++<8)setTimeout(activate,120);};
  setTimeout(activate,120);return;
 }
 if(which==='examstructure'){openExamInfo();return;}
 if(which==='examplan'){
  if(typeof window.go==='function')window.go('dash');
  setTimeout(()=>{
    if(which==='examplan'){q('#sidePlanBtn')?.click();return;}
    const card=q('#dashExamCard');if(!card)return;
    const summary=card.querySelector('summary')||card.querySelector('h3');
    if(summary){const detail=summary.closest('details');if(detail)detail.open=true;else if(!card.classList.contains('open'))summary.click();}
    card.scrollIntoView({block:'center',behavior:'auto'});
  },180);return;
 }
 if(which==='settings'){
  const b=q('.home-setbtn');if(b){b.click();return;}
  if(typeof window.go==='function')window.go('dash');
  setTimeout(()=>q('.home-setbtn')?.click(),350);return;
 }
 if(which==='membership'){
  if(typeof window.openMyAccount==='function'){window.openMyAccount('member');return;}
  if(typeof window.__mpOpen==='function')window.__mpOpen();
  setTimeout(()=>{if(typeof window.openMyAccount==='function')window.openMyAccount('member');},180);return;
 }
 if(typeof window.__mpOpen==='function')window.__mpOpen();
 const click=()=>{
  const mp=q('.mp');let el=null;
  if(which==='album')el=mp?.querySelector('[data-act="album"]');
  if(which==='account')el=mp?.querySelector('[data-act="account"]')||mp?.querySelector('.mp-head');
  if(el){el.click();return;}
  if(which==='album'&&typeof window.__mpAlbumOpen==='function'){window.__mpAlbumOpen();return;}
  if(window.toast)window.toast('请从「我的」页面打开这个入口','info');
 };
 setTimeout(click,100);
}
function onClick(e){
 const xp=e.target.closest?.('[data-xp-skin],[data-xp-page],[data-xp-orient],[data-xp-apply],[data-xp-feedback]');
 if(xp){e.preventDefault();
  if(xp.hasAttribute('data-xp-skin')){XP.skin=xp.dataset.xpSkin;xpSync();}
  else if(xp.hasAttribute('data-xp-page')){XP.page=xp.dataset.xpPage;xpSync();}
  else if(xp.hasAttribute('data-xp-orient')){XP.orient=xp.dataset.xpOrient;xpSync();}
  else if(xp.hasAttribute('data-xp-apply')){if(window.__animoAppearance)window.__animoAppearance.set(XP.skin);setTimeout(xpSync,350);}
  else if(xp.hasAttribute('data-xp-feedback')){/* B批c项方案B：不拆页直调意见箱浮层，保留原页来路 */if(typeof window._fbxOpen==='function')window._fbxOpen();else native('act:feedback');}
  return;}
 const modeBtn=e.target.closest?.('[data-r3-mode]');
 if(modeBtn){e.preventDefault();const v=modeBtn.dataset.r3Mode;try{localStorage.setItem('mp_learn_mode',v);}catch(_){}d.querySelectorAll('#r3sub [data-r3-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.r3Mode===v)));if(window.toast)window.toast(v==='listen'?'已切换为听辨模式':'已切换为通用模式','ok');return;}
 const styleBtn=e.target.closest?.('[data-r4-icon-style]');
 if(styleBtn){e.preventDefault();if(window.__baIconStyle?.set){window.__baIconStyle.set(styleBtn.dataset.r4IconStyle);repaintCustomIcons();d.querySelectorAll('[data-r4-icon-style]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.r4IconStyle===window.__baIconStyle.get())));}return;}
 const t=e.target.closest?.('[data-r3-close],[data-r3-route],[data-r3-open-archive],[data-r3-native],[data-r3-open-tools],[data-r3-native-overlay]');if(!t)return;
 if(t.hasAttribute('data-r3-native-overlay')){ /* r202 A批乙-2 借用契约：被借进覆层的原生钮在覆层内改走 native() 正路（先关覆层再执行）；在仪表盘本体上不拦截、走其内联原逻辑 */
  if(t.closest('#r3sub')){e.preventDefault();native(t.dataset.r3NativeOverlay);}
  return;}
 if(t.hasAttribute('data-r3-close')){e.preventDefault();const k=q('#r3sub')?.dataset.kind;if(k==='tools'){openLearn();return;}if(k==='examinfo'){openExam();return;}if(k==='extras'||k==='archive'){openMine();return;}close();return;}
 if(t.hasAttribute('data-r3-open-tools')){e.preventDefault();openTools();return;}
 if(t.hasAttribute('data-r3-open-archive')){e.preventDefault();openArchive();return;}
 if(t.hasAttribute('data-r3-route')){
  e.preventDefault();const p=t.dataset.r3Route;
  if(p==='wordbook'){
   const k=q('#r3sub')?.dataset.kind||'practice';close();if(typeof window.__wbGoWordBook==='function')window.__wbGoWordBook('hub:'+k);else if(typeof window.go==='function')window.go('zhuan4');if(typeof window.__wbSetHubOrigin==='function')window.__wbSetHubOrigin(k);
  }else route(p);return;
 }
 if(t.hasAttribute('data-r3-native')){e.preventDefault();native(t.dataset.r3Native);}
}
function open(kind){
 if(!portrait())return false;
 if(kind==='prac'||kind==='practice')openPractice();else if(kind==='me'||kind==='mine'){openMine();setTimeout(fillMineAsync,80);}else if(kind==='archive')openArchive();else if(kind==='learn')openLearn();else if(kind==='exam')openExam();else return false;
 return true;
}
function bindDockToggle(toggle){
 if(toggle.__r4DockBound)return;
 toggle.__r4DockBound=1;
 toggle.addEventListener('click',()=>{
   const close=d.body.dataset.r4Dock==='open';d.body.dataset.r4Dock=close?'closed':'open';
   try{localStorage.setItem('animo_app_mascot_fold_v1',close?'closed':'open');}catch(_){}
   dock();
 });
}
/* v106.9 group-3 (bottom-bar single state key): body[data-skinroot] is the only skin key.
   This pack owns data-r4-dock only while skinroot==='focus'; the twin 1400ms pollers (this
   pack + dotcomp-dock) used to set/delete the attribute against each other after skin
   switches, flipping #navBTab geometry in steady state. Polling removed: sync is
   event-driven, and a non-owner pack never writes the attribute (it is cleared only by
   the owner, or by any pack while no skinroot is present at all). */
function dock(){
 let toggle=q('#r4-dock-fold');
 if(toggle)bindDockToggle(toggle);
 if(d.body.dataset.skinroot!=='focus'){
   if(!d.body.dataset.skinroot&&d.body.dataset.r4Dock)delete d.body.dataset.r4Dock;
   return;
 }
 if(!matchMedia('(max-width:600px) and (orientation:portrait)').matches){if(d.body.dataset.r4Dock)delete d.body.dataset.r4Dock;return;}
 if(!toggle){
   toggle=d.createElement('button');toggle.id='r4-dock-fold';toggle.type='button';d.body.append(toggle);
   bindDockToggle(toggle);
 }
 if(!d.body.dataset.r4Dock){try{d.body.dataset.r4Dock=localStorage.getItem('animo_app_mascot_fold_v1')==='closed'?'closed':'open';}catch(_){d.body.dataset.r4Dock='open';}}
 const closed=d.body.dataset.r4Dock==='closed';
 toggle.textContent=closed?'›':'‹';toggle.setAttribute('aria-label',closed?'展开吉祥物召唤':'折叠吉祥物召唤');toggle.setAttribute('aria-expanded',String(!closed));toggle.title=toggle.getAttribute('aria-label');
 const b=q('#mascotMini');if(!b)return;
 const name=String(window.__mascotName||'Tomás').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
 const map={tomas:'tomas',paco:'paco',nube:'nube',bruno:'bruno'};
 let variant='toro';try{const cache=JSON.parse(localStorage.getItem('animo_mascot_state_cache_v1')||'null');if(cache?.variant)variant=cache.variant;}catch(_){} const byVariant={toro:'tomas',toro2:'nube',toro3:'bruno',loro:'paco'}; const image=byVariant[variant]||map[name];if(image){b.dataset.r4Image=image;b.style.setProperty('--r4-mascot-image','url("'+new URL('assets/app-r4/'+image+'.png',document.baseURI).href+'")');}else{delete b.dataset.r4Image;b.style.removeProperty('--r4-mascot-image');}
 b.setAttribute('data-mascot-chat','');
}
dock();
matchMedia('(max-width:600px) and (orientation:portrait)').addEventListener('change',()=>requestAnimationFrame(dock));
new MutationObserver(()=>requestAnimationFrame(dock)).observe(d.documentElement,{attributes:true,attributeFilter:['data-animo-view','data-animo-studio']});
new MutationObserver(()=>requestAnimationFrame(dock)).observe(d.body,{attributes:true,attributeFilter:['data-skinroot','data-r4-dock','data-page']});
d.addEventListener('animo-profile-synced',()=>setTimeout(dock,30));
window.r3SubOpen=open;
window.r3SubOpenNative=function(kind){if(!portrait())return false;if(kind==='tools')return !!openTools();if(kind==='examinfo')return !!openExamInfo();if(kind==='archive')return !!openArchive();return false;};
window.r3Archive=()=>portrait()?!!openArchive():false;
function syncParent(){
 if(!portrait()||d.body.dataset.r3sub)return;
 const cp=d.body.dataset.page;
 const book=cp==='zhuan4'&&(location.hash==='#zhuan4-book'||q('#main')?.innerText.includes('生词总数'));
 const section=book?'prac':{flash:'learn',vocab:'learn',pron:'learn',pronLesson:'learn',scene:'learn',grammar:'learn',shadow:'learn',refine:'learn',planner:'learn',frases:'prac',quiz:'prac',writing:'prac',speaking:'prac',errors:'prac',siele:'exam',dele:'exam',zhuan4:'exam'}[cp]||(/^dele/.test(cp||'')?'exam':null);
 if(section&&typeof window.__navCommit==='function')window.__navCommit(); /* r202 A批乙-1：高亮改道单一写者（栏目判定与生词本特例已并入 __navCommit） */
}
new MutationObserver(()=>requestAnimationFrame(syncParent)).observe(d.body,{attributes:true,attributeFilter:['data-page','data-r3sub']});
window.addEventListener('hashchange',()=>setTimeout(syncParent,180));
d.addEventListener('click',onClick);
// Route bottom-tab Practice / Me through these purpose-built portrait pages.
d.addEventListener('click',e=>{
 if(!portrait())return;
 const b=e.target.closest?.('#navBTab button[data-sec]');if(!b)return;
 const k=b.dataset.sec;if(k==='main'&&d.body.dataset.r3sub){e.preventDefault();e.stopImmediatePropagation();close();if(d.body.dataset.page!=='dash'&&typeof window.go==='function')window.go('dash');return;}if(!['prac','me','learn','exam'].includes(k)){if(d.body.dataset.r3sub)close();return;}
 e.preventDefault();e.stopImmediatePropagation();open(k);
},true);
// Restore moved dashboard nodes if another native route replaces the dashboard.
matchMedia('(max-width:600px) and (orientation:portrait)').addEventListener('change',()=>{if(!portrait())close()});
window.addEventListener('hashchange',()=>{if(!q('#r3sub')?.hidden&&q('#r3sub')?.dataset.kind==='archive'&&location.hash!=='#dash')restoreArchive();});
d.addEventListener('input',e=>{const r=e.target.closest?.('#r3sub .r3-font-range');if(!r)return;const lab=q('#r3sub .r3-font-cur');if(lab)lab.textContent=r.value+'%';});
d.addEventListener('change',e=>{const r=e.target.closest?.('#r3sub .r3-font-range');if(!r)return;const steps=[75,100,112,125,150,175,200];const v=steps.reduce((a,b)=>Math.abs(b-(+r.value))<Math.abs(a-(+r.value))?b:a,100);r.value=v;try{localStorage.setItem('swa_font_scale',String(v/100));Object.keys(localStorage).filter(k=>k.indexOf('swa_fs_page_')===0).forEach(k=>{try{localStorage.removeItem(k);}catch(_){}});}catch(_){}const m=q('#main');if(m){m.style.zoom=String(v/100);m.style.setProperty('--wb-fs',String(v/100));}const lab=q('#r3sub .r3-font-cur');if(lab)lab.textContent=v+'%';});
d.addEventListener('animo-status-changed',()=>setTimeout(refreshStatusRow,30));
d.addEventListener('animo-profile-synced',()=>setTimeout(refreshStatusRow,30));
/* v106.5：旧个人中心退役——竖屏简洁皮下 go('me') 与 #me 深链改落「我的」枢纽（其他皮肤/横屏不受影响） */
(function(){
 function redirectMe(){
  if(!portrait()||location.hash!=='#me')return;
  if(typeof window.__mpCleanup==='function')window.__mpCleanup();
  const g=window.go;if(typeof g==='function')g('dash');
  setTimeout(()=>{if(portrait())openMine();},50);
 }
 if(typeof window.go==='function'&&!window.go.__r3me){
  const pg=window.go;
  const wg=function(p){if(p==='me'&&portrait()){openMine();return;}return pg.apply(this,arguments);};
  try{for(const k in pg){try{wg[k]=pg[k];}catch(_){}}}catch(_){}
  wg.__r3me=true;window.go=wg;
 }
 window.addEventListener('hashchange',()=>setTimeout(redirectMe,80));
 setTimeout(redirectMe,900);
})();
})();
