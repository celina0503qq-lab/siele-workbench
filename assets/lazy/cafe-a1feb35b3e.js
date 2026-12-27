
(function(){
if(window.__cafeGame)return;window.__cafeGame=true;
var BASE='assets/cafe-game/';
var TASKS=[['order','点单'],['milk','加奶'],['size','大小'],['food','吃的'],['here','堂食外带'],['pay','结账']];
var MENU='café grande 4,50€ / pequeño 3,00€ / té 2,50€ / zumo 3,00€ / croissant 2,00€';
var state=null,audioEl=null,rec=null,recStart=0,idleTimer=null,talkTimer=null,typeTimer=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function norm(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-zñ ]/g,' ').replace(/\s+/g,' ').trim();}
function npcEl(id){return document.querySelector('#cafeGame [data-npc="'+id+'"]');}
/* ---------- 动画：走动 / 动嘴 / 气泡打字 ---------- */
function walkTo(id,left,bottom){
 var el=npcEl(id);if(!el)return;
 var cur=parseFloat(el.style.left)||left;
 el.style.setProperty('--flip',left<cur?-1:1);
 el.classList.add('walking');
 el.style.left=left+'%';if(typeof bottom==='number')el.style.bottom=bottom+'%';
 if(id===bubbleSpeaker)placeBubble(id);
 setTimeout(function(){el.classList.remove('walking');},1300);
}
var bubbleSpeaker='fox';
function placeBubble(id){
 if(id)bubbleSpeaker=id;
 var fox=npcEl(bubbleSpeaker)||npcEl('fox'),b=document.getElementById('cgBubble'),st=document.getElementById('cgStage');
 if(!fox||!b||!st)return;
 var left=parseFloat(fox.style.left)||50;
 b.style.left=Math.max(24,Math.min(76,left))+'%';
 var want=(parseFloat(fox.style.bottom)||16)/100*st.offsetHeight+fox.offsetHeight*0.86;
 b.style.bottom=Math.min(want,Math.max(8,st.offsetHeight-(b.offsetHeight||64)-6))+'px';
}
function stopTalk(id){var el=npcEl(id||'fox');if(el)el.classList.remove('talking');if(talkTimer){clearTimeout(talkTimer);talkTimer=null;}}
function talk(id,ms){
 var el=npcEl(id);if(!el)return;
 el.classList.add('talking');
 if(talkTimer)clearTimeout(talkTimer);
 talkTimer=setTimeout(function(){stopTalk(id);},ms||2200);
}
function bubble(es,zh,id){
 var b=document.getElementById('cgBubble');if(!b)return;
 placeBubble(id||'fox');b.classList.add('show');
 if(typeTimer)clearInterval(typeTimer);
 var i=0;b.innerHTML='<span class="cg-bubble-es"></span>'+(zh?'<span class="cg-bubble-zh">'+esc(zh)+'</span>':'');
 var span=b.querySelector('.cg-bubble-es');
 typeTimer=setInterval(function(){
  i++;span.textContent=es.slice(0,i);
  if(i>=es.length){clearInterval(typeTimer);typeTimer=null;}
 },34);
}
var audioSeq=0;
function playClips(keys,es,id){
 id=id||'fox';var seq=++audioSeq;
 try{if(window.__wbSoundGet&&!window.__wbSoundGet().master)return;}catch(e){}
 talk(id,Math.max(1600,(es||'').length*95));
 var i=0;
 function next(){
  if(seq!==audioSeq)return;
  if(i>=keys.length){stopTalk(id);return;}
  var k=keys[i++];
  try{
   if(audioEl)audioEl.pause();
   audioEl=new Audio(BASE+'audio/'+k+'.mp3?v=cafe2');
   audioEl.preload='auto';
   audioEl.onended=next;
   audioEl.onerror=function(){if(seq===audioSeq)speakFallback(es,id);};
   var p=audioEl.play();if(p&&p.catch)p.catch(function(){if(seq===audioSeq)speakFallback(es,id);});
  }catch(e){speakFallback(es,id);}
 }
 next();
}
function speakFallback(es,id){
 try{
  if(typeof window.speak==='function'){window.speak(es,null,'es',.95);return;}
  speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(es);u.lang='es-ES';u.rate=.95;speechSynthesis.speak(u);
 }catch(e){}
}
function speak(es,id,keys){
 if(keys&&keys.length){playClips(keys,es,id);return;}
 speakFallback(es,id);
}
function playGreet(){playClips(['greet'],'¡Hola, hola! Buenos días. ¿Qué desea?','fox');}
function startIdle(){
 stopIdle();
 idleTimer=setInterval(function(){
  var g=document.getElementById('cafeGame');
  if(!g||!g.classList.contains('on')||document.hidden)return;
  if(state&&state.busy)return;
  var r=Math.random();
  if(r<.4)walkTo('fox',54+Math.random()*18,16);
  else if(r<.7)walkTo('rabbit',10+Math.random()*14,6);
  else walkTo('panda',78+Math.random()*14,8);
 },7000);
}
function stopIdle(){if(idleTimer){clearInterval(idleTimer);idleTimer=null;}}
/* ---------- 本地即时评分（零调用，先出标红） ---------- */
function localScore(input){
 var n=norm(input),words=n?n.split(' '):[],fixes=[],marks=[],grammar=100;
 if(/\buna\s+(cafe|te|zumo|croissant)\b/.test(n)){grammar-=25;marks.push({w:'una',t:'err'});fixes.push('una → un：café 是阳性名词，冠词用 un。');}
 if(/\bun\s+leche\b/.test(n)){grammar-=25;marks.push({w:'un',t:'err'});fixes.push('un leche → una leche：leche 是阴性名词。');}
 if(/\byo quiero\b/.test(n)){grammar-=8;marks.push({w:'Yo quiero',t:'up'});fixes.push('Yo quiero 可以升级成 Quisiera，更礼貌。');}
 var polite=/por favor|gracias|buenos dias|buenas/.test(n)?100:(/hola/.test(n)?70:45);
 if(polite<100)fixes.push('加上 por favor 或 gracias 更礼貌。');
 var vocab=Math.min(100,35+words.length*11);
 return{grammar:Math.max(0,grammar),vocab:vocab,polite:polite,fixes:fixes,marks:marks,words:words};
}
function markHtml(raw,marks){
 var out=esc(raw);
 marks.forEach(function(m){
  out=out.replace(new RegExp('\\b('+m.w.replace(/ /g,'\\s+')+')\\b','i'),
   '<span class="'+(m.t==='err'?'cg-err':'cg-up')+'">$1</span>');
 });
 return out;
}
/* ---------- 本地脚本接话（零 API：多意图一句识别，动画/评分全保留） ---------- */
function cgPrice(){
 var base={cafe:3,te:2.5,zumo:3}[state.drink]||0;
 var big={cafe:4.5,te:3.5,zumo:4}[state.drink]||0;
 var drink=state.size==='grande'?big:base;
 return drink+(state.foodItem?2:0);
}
function cgNext(){
 var d=state.done;
 if(!d.order)return{audio:['order_q'],es:'¿Qué te apetece? ¿Un café, un té o un zumo?',zh:'想喝点什么？咖啡、茶还是果汁？',
  suggest:['Quisiera un café, por favor.','Quisiera un té, por favor.','Quisiera un zumo, por favor.']};
 if(!d.milk)return{audio:['milk_q'],es:'¿Con leche o solo?',zh:'加奶还是纯咖啡？',suggest:['Con leche, por favor.','Solo, gracias.']};
 if(!d.size)return{audio:['size_q'],es:'¿Grande o pequeño?',zh:'大杯还是小杯？',suggest:['Grande, por favor.','Pequeño, por favor.']};
 if(!d.food)return{audio:['food_q'],es:'¿Algo para comer? El croissant está de muerte.',zh:'吃点什么？可颂好吃到没朋友。',
  suggest:['Sí, un croissant, por favor.','No, gracias.']};
 if(!d.here)return{audio:['here_q'],es:'¿Para aquí o para llevar?',zh:'堂食还是外带？',
  suggest:['Para aquí, por favor.','Para llevar, por favor.']};
 if(!d.pay)return{audio:['son_'+cgPrice().toFixed(2).replace('.','_'),'pay_q'],es:'Son '+cgPrice().toFixed(2).replace('.',',')+' euros. ¿Tarjeta o efectivo?',
  zh:'一共 '+cgPrice().toFixed(2).replace('.',',')+' 欧元。刷卡还是现金？',
  suggest:['Con tarjeta, por favor.','En efectivo, por favor.']};
 return{audio:['bye'],es:'¡Gracias! ¡Que tengas un buen día!',zh:'谢谢！祝你今天愉快！',suggest:['再来一局']};
}
function localReply(input){
 var n=norm(input),d=state.done,ack=[];
 state.turn=(state.turn||0)+1;
 function has(k){return n.indexOf(k)>=0;}
 function word(k){return new RegExp('\\b'+k+'\\b').test(n);}
 /* 问菜单 / 问价：先答，再回到当前任务 */
 if(has('que hay')||has('menu')||has('carta')){
  var nx=cgNext();
  return{audio:['menu'].concat(nx.audio||[]),es:'Tenemos café, té, zumo y croissant. '+nx.es,zh:'有咖啡、茶、果汁和可颂。'+nx.zh,suggest:nx.suggest};
 }
 if(has('cuanto')&&!has('tarjeta')&&!has('efectivo')){
  var nx2=cgNext();
  return{audio:['momento_'+cgPrice().toFixed(2).replace('.','_')].concat(nx2.audio||[]),es:'De momento son '+cgPrice().toFixed(2).replace('.',',')+' euros. '+nx2.es,
   zh:'目前一共 '+cgPrice().toFixed(2).replace('.',',')+' 欧元。'+nx2.zh,suggest:nx2.suggest};
 }
 /* 一句多意图：饮品/加奶/大小/吃的/堂食外带/支付全识别 */
 if(has('cafe')||word('te')||has('zumo')){
  state.drink=has('zumo')?'zumo':(word('te')&&!has('cafe')?'te':'cafe');
  d.order=true;
  if(state.drink!=='cafe')d.milk=true;
  ack.push([{cafe:'¡Un café, buena elección!',te:'¡Un té, muy bien!',zumo:'¡Un zumo fresquito!'}[state.drink],'ack_'+state.drink]);
 }
 if(has('con leche')||word('leche')){d.milk=true;ack.push(['Con leche, perfecto.','ack_leche']);}
 if(word('solo')||has('sin leche')){d.milk=true;ack.push(['¡Valiente! Solo, como debe ser.','ack_solo']);}
 if(has('grande')){state.size='grande';d.size=true;ack.push(['Grande, marchando.','ack_grande']);}
 if(has('pequeno')||has('pequena')){state.size='pequeno';d.size=true;ack.push(['Pequeño, perfecto.','ack_pequeno']);}
 if(has('croissant')){d.food=true;state.foodItem=true;ack.push(['¡Un croissant! Recién hecho.','ack_croissant']);}
 else if(d.size&&!d.food&&(has('no quiero')||has('nada mas')||has('solo eso')||(word('no')&&has('gracias')))){
  d.food=true;ack.push(['Sin problema.','ack_sinproblema']);
 }
 if(has('para aqui')||word('aqui')){d.here=true;ack.push(['Para aquí, te busco una mesa.','ack_aqui']);}
 if(has('para llevar')||word('llevar')){d.here=true;ack.push(['Para llevar, marchando.','ack_llevar']);}
 if(has('tarjeta')){d.pay=true;ack.push(['Con tarjeta, perfecto.','ack_tarjeta']);}
 if(has('efectivo')){d.pay=true;ack.push(['En efectivo, perfecto.','ack_efectivo']);}
 if(has('sin azucar'))ack.push(['Sin azúcar, apuntado.','ack_sinazucar']);
 else if(has('azucar'))ack.push(['Con azúcar, apuntado.','ack_conazucar']);
 state.price=cgPrice();
 if(d.order&&d.milk&&d.size&&d.food&&d.here&&d.pay){
  state.finished=true;
  return{audio:ack.map(function(x){return x[1];}).concat(['bye']),es:(ack.map(function(x){return x[0];}).join(' ')+' ¡Gracias! ¡Que tengas un buen día!').trim(),
   zh:'谢谢！祝你今天愉快！',suggest:['再来一局']};
 }
 if(ack.length){
  var nx3=cgNext();
  return{audio:ack.map(function(x){return x[1];}).concat(nx3.audio||[]),es:ack.map(function(x){return x[0];}).join(' ')+' '+nx3.es,zh:nx3.zh,suggest:nx3.suggest};
 }
 if(word('hola')||has('buenos dias')||has('buenas')){
  var nx4=cgNext();
  return{audio:['ack_hola'].concat(nx4.audio||[]),es:'¡Hola, hola! '+nx4.es,zh:'你好！'+nx4.zh,suggest:nx4.suggest};
 }
 if(has('gracias')){
  var nx5=cgNext();
  return{audio:['ack_denada'].concat(nx5.audio||[]),es:'¡De nada! '+nx5.es,zh:'不客气！'+nx5.zh,suggest:nx5.suggest};
 }
 var nx6=cgNext();
 var tries=[['Perdona, no te he entendido. ','ack_perdona'],['Uy, eso no lo he pillado. ','ack_uy'],['A ver, a ver… ','ack_aver']];
 var tr=tries[state.turn%3];return{audio:[tr[1]].concat(nx6.audio||[]),es:tr[0]+nx6.es,zh:'没太听懂。'+nx6.zh,suggest:nx6.suggest};
}
/* ---------- 界面 ---------- */
function build(){
 if(document.getElementById('cafeGame'))return;
 var d=document.createElement('div');d.id='cafeGame';
 d.innerHTML=
 '<div class="cg-top"><div><div class="cg-title">☕ 咖啡店点单</div><div class="cg-sub">Pedir un café · A1 · 狐狸店员本地接话，点地面走动</div></div>'+
 '<button class="cg-close" id="cgClose">关闭</button></div>'+
 '<div class="cg-tasks" id="cgTasks"></div>'+
 '<div class="cg-stage" id="cgStage"><div class="cg-loading">☕ 咖啡店开门中…</div><img class="cg-bg" src="'+BASE+'cafe-scene.webp?v=cafe2" alt="" loading="eager" fetchpriority="high" decoding="async">'+
 npcHtml('fox','狐狸店员',62,16,68,true,'56%','26.5%')+npcHtml('rabbit','兔子客人',16,6,54,false,'50%','24%')+
 npcHtml('panda','熊猫客人',86,8,58,false,'50%','25%')+npcHtml('unicorn','你',38,3,48,false,'52%','30%')+
 '<div class="cg-bubble" id="cgBubble"></div></div>'+
 '<div class="cg-panel" id="cgPanel"></div>';
 document.body.appendChild(d);
 var _imgs=d.querySelectorAll('.cg-stage img'),_done=0;
 function _imgDone(){_done++;if(_done>=_imgs.length){var st=document.getElementById('cgStage');if(st)st.classList.add('ready');}}
 _imgs.forEach(function(im){
  if(im.complete&&im.naturalWidth){_imgDone();return;}
  im.addEventListener('load',_imgDone);
  im.addEventListener('error',function(){
   if(!im.dataset.retried){im.dataset.retried='1';im.src=im.src.split('?')[0]+'?v=cafe2r'+Date.now();}
   else _imgDone();
  });
 });
 var _poll=setInterval(function(){var ok=true;_imgs.forEach(function(im){if(!im.complete||!im.naturalWidth)ok=false;});if(ok){clearInterval(_poll);var st=document.getElementById('cgStage');if(st)st.classList.add('ready');}},300);setTimeout(function(){clearInterval(_poll);var st=document.getElementById('cgStage');if(st)st.classList.add('ready');},6000);
 try{['greet','order_q','milk_q','size_q'].forEach(function(k){var a=new Audio(BASE+'audio/'+k+'.mp3?v=cafe2');a.preload='auto';});}catch(e){}
 function npcHtml(id,name,left,bottom,h,bang,mx,my){
  return '<div class="cg-npc" data-npc="'+id+'" style="left:'+left+'%;bottom:'+bottom+'%;height:'+h+'%">'+
  (bang?'<span class="cg-bang">!</span>':'')+
  '<div class="cg-body"><img src="'+BASE+id+'.webp?v=cafe2" alt="'+name+'" loading="eager" decoding="async">'+
  '<span class="cg-mouth" style="left:'+mx+';top:'+my+'"></span></div>'+
  '<span class="cg-name">'+name+'</span></div>';
 }
 d.querySelector('#cgClose').onclick=close;
 d.querySelector('#cgStage').addEventListener('click',function(e){
  var npc=e.target.closest('.cg-npc');
  if(npc){onNpc(npc.dataset.npc);return;}
  var r=e.currentTarget.getBoundingClientRect();
  walkTo('unicorn',Math.max(6,Math.min(94,(e.clientX-r.left)/r.width*100)),
   Math.max(0,Math.min(30,100-(e.clientY-r.top)/r.height*100-8)));
 });
 window.addEventListener('resize',placeBubble);
}
function onNpc(id){
 if(id==='fox'){walkTo('unicorn',50,3);walkTo('fox',60,16);
  if(!state||state.finished)startGame();else{var inp=document.getElementById('cgInput');if(inp)inp.focus();}}
 else if(id==='rabbit'){walkTo('unicorn',24,3);var _re='Buenos días. Yo siempre pido un croissant.',_rz='早上好。我每次都点可颂。';bubble(_re,_rz,'rabbit');addMsg('🐰',esc(_re),_rz);speak(_re,'rabbit',['panda']);}
 else if(id==='panda'){walkTo('unicorn',76,3);var _pe='¡Hola! El café de aquí es buenísimo.',_pz='你好！这里的咖啡特别好喝。';bubble(_pe,_pz,'panda');addMsg('🐼',esc(_pe),_pz);speak(_pe,'panda',['rabbit']);}
}
function renderTasks(){
 var t=document.getElementById('cgTasks');if(!t||!state)return;
 t.innerHTML=TASKS.map(function(x){
  return '<span class="cg-task '+(state.done[x[0]]?'done':'')+'">'+(state.done[x[0]]?'✓ ':'')+x[1]+'</span>';
 }).join('')+'<span class="cg-task done">'+state.price.toFixed(2).replace('.',',')+' €</span>';
}
function quotaLine(){return '本地脚本接话 · 不调用 API · 不耗额度 · 不限次';}
function renderPanel(suggest){
 var panel=document.getElementById('cgPanel');
 panel.innerHTML=
 '<div class="cg-log" id="cgLog"></div><div id="cgScoreBox"></div>'+
 '<div class="cg-chips" id="cgChips"></div>'+
 '<div class="cg-row"><button class="cg-btn ghost" id="cgMic">🎙️ 说</button>'+
 '<input class="cg-input" id="cgInput" maxlength="160" placeholder="自由打字，或点🎙️说话，狐狸本地接…" autocomplete="off">'+
 '<button class="cg-btn" id="cgSend">发送</button></div>'+
 '<div data-rt-picker="cafe"></div><div class="cg-hint" id="cgHint">'+quotaLine()+' · 语音识别用浏览器谷歌识别（0 积分），声音发送给谷歌识别，不保存录音。</div>';
 panel.querySelector('#cgSend').onclick=function(){
  var v=panel.querySelector('#cgInput').value.trim();if(v)submit(v,'text');
 };
 panel.querySelector('#cgInput').addEventListener('keydown',function(e){
  if(e.key==='Enter')panel.querySelector('#cgSend').click();
 });
 panel.querySelector('#cgMic').onclick=toggleMic;
 if(window._wbRtFillPickers)window._wbRtFillPickers();
 renderChips(suggest||['Buenos días. Quisiera un café, por favor.','Quisiera un té, por favor.','Quisiera un zumo, por favor.']);
}
function renderChips(list){
 if(state)state.expected=(list||[]).filter(function(x){return x!=='再来一局';})[0]||state.expected;
 var c=document.getElementById('cgChips');if(!c)return;
 c.innerHTML=(list||[]).slice(0,3).map(function(s){
  return '<button class="cg-chip cg-opt">'+esc(s)+'</button>';
 }).join('');
 c.querySelectorAll('.cg-opt').forEach(function(b){
  b.onclick=function(){
   if(b.textContent==='再来一局'){startGame();return;}
   submit(b.textContent,'text');
  };
 });
}
function addMsg(who,html,zh){
 var log=document.getElementById('cgLog');if(!log)return null;
 var div=document.createElement('div');div.className='cg-msg';
 div.innerHTML='<span class="who">'+who+'</span>'+html+(zh?'<span class="zh">'+esc(zh)+'</span>':'');
 log.appendChild(div);log.scrollTop=log.scrollHeight;
 return div;
}
function setBusy(b){
 if(state)state.busy=b;
 ['cgSend','cgMic'].forEach(function(id){var el=document.getElementById(id);if(el)el.disabled=b;});
 document.querySelectorAll('#cafeGame .cg-opt').forEach(function(x){x.disabled=b;});
}
function startGame(){
 state={done:{},price:0,scores:[],history:[],busy:false,finished:false,drink:null,size:null,foodItem:false,turn:0};
 renderTasks();renderPanel();
 walkTo('fox',60,16);walkTo('unicorn',42,3);
 var es='¡Hola, hola! Buenos días. ¿Qué desea?',zh='早上好！您想要什么？随便说，我本地接话，不耗额度。';
 bubble(es,zh);addMsg('🦊',esc(es),zh);
 state.history.push({role:'assistant',content:es});
 playGreet();startIdle();
}
function toggleMic(_gate){
 var btn=document.getElementById('cgMic');
 var _cgPick='google';try{_cgPick=window._wbAsrPick?window._wbAsrPick('cafe'):'google';}catch(e){}
 if(_cgPick&&_cgPick!=='google'){
  if(window.__cgRtSess){var _s=window.__cgRtSess;window.__cgRtSess=null;btn.textContent='🎙️ 说';btn.classList.remove('rec');
   _s.stop().then(function(t){t=String(t||'').trim();if(t)submit(t,'voice',0,(Date.now()-recStart)/1000);else alert('没听清，再说一次，或打字。');})
   .catch(function(e){alert(String(e&&e.message||e));});return;}
  recStart=Date.now();btn.textContent='⏹ 停';btn.classList.add('rec');
  try{window.__cgRtSess=window._wbVoiceOnceStart('cafe',{maxSec:60,onPartial:function(t){var inp=document.getElementById('cgInput');if(inp)inp.value=t;}});}
  catch(e){btn.textContent='🎙️ 说';btn.classList.remove('rec');alert(String(e&&e.message||e));}
  return;}
 if(rec){try{rec.stop();}catch(e){}return;}
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){alert('当前浏览器不支持语音识别，可以打字，或换 Chrome / Edge。');return;}
 if(!_gate){window._wbGoogleGate('cafe',function(g){toggleMic(g);},function(msg){alert(msg);});return;}
 rec=new SR();rec.lang='es-ES';rec.interimResults=true;rec.continuous=true;rec.maxAlternatives=1;var _cgTxt='',_cgConf=0,_cgDone=false; /* 识别语言锁定西班牙语 es-ES */
 btn.textContent='⏹ 停';btn.classList.add('rec');recStart=Date.now();
 rec.onresult=function(e){
  var txt='',fin=false,conf=0;
  for(var i=0;i<e.results.length;i++){txt+=e.results[i][0].transcript;if(e.results[i].isFinal){fin=true;conf=e.results[i][0].confidence||0;}}
  _cgTxt=txt;if(conf)_cgConf=conf;
  var inp=document.getElementById('cgInput');if(inp)inp.value=txt;
  if(fin&&txt.trim()&&!_cgDone){_cgDone=true;window._wbGoogleSuccess(_gate);try{rec.stop();}catch(e){}submit(txt.trim(),'voice',_cgConf,(Date.now()-recStart)/1000);}
 };
 rec.onend=function(){rec=null;var b=document.getElementById('cgMic');if(b){b.textContent='🎙️ 说';b.classList.remove('rec');}
  if(!_cgDone&&_cgTxt.trim()){_cgDone=true;window._wbGoogleSuccess(_gate);submit(_cgTxt.trim(),'voice',_cgConf,(Date.now()-recStart)/1000);}};
 rec.onerror=function(e){var _err=e&&e.error||'';rec=null;var b=document.getElementById('cgMic');if(b){b.textContent='🎙️ 说';b.classList.remove('rec');}
  if(_err==='not-allowed'||_err==='service-not-allowed')alert('麦克风被拒绝，请允许麦克风权限后重试，或打字。');
  else if(_err==='network')alert('谷歌语音服务连接失败（network），请检查网络/代理，或打字。');
  else if(_err&&_err!=='aborted'&&_err!=='no-speech')alert('语音识别失败：'+_err+'，可以打字。');};
 try{rec.start();}catch(e){rec=null;}
}
function showScore(total,detail){
 var box=document.getElementById('cgScoreBox');if(!box)return;
 box.innerHTML='<div class="cg-score" id="cgScore"><button id="cgScoreBtn">评分 '+total+' 分 · 展开 ›</button>'+
  '<div class="cg-score-detail">'+detail+'<br>'+quotaLine()+'</div></div>';
 box.querySelector('#cgScoreBtn').onclick=function(){
  var s=box.querySelector('#cgScore');s.classList.toggle('open');
  this.textContent='评分 '+total+' 分 · '+(s.classList.contains('open')?'收起 ‹':'展开 ›');
 };
}
function finishTurn(input,mode,ls,vs,reply,aiGrammar,fix,better){
 (reply.tasks||[]).forEach(function(k){if(state.done.hasOwnProperty(k)||TASKS.some(function(t){return t[0]===k;}))state.done[k]=true;});
 if(typeof reply.price==='number'&&reply.price>=0&&reply.price<50)state.price=reply.price;
 if(reply.done)state.finished=true;
 renderTasks();
 var grammar=typeof aiGrammar==='number'?Math.round((ls.grammar+aiGrammar)/2):ls.grammar;
 var _doneN=TASKS.filter(function(t){return state.done[t[0]];}).length;
 var taskScore=Math.round(_doneN/TASKS.length*100);
 var sieleScore=Math.round(grammar*.35+ls.vocab*.25+ls.polite*.15+taskScore*.25);
 var shadowScore=null;
 if(vs&&typeof calcScore==='function'&&state.expected){try{shadowScore=calcScore(state.expected,input,vs.dur||0).total;}catch(e){}}
 var total=shadowScore==null?sieleScore:Math.round(shadowScore*.55+sieleScore*.45);
 state.scores.push(total);
 var detail='跟读训练 '+(shadowScore==null?'未测（打字）':shadowScore+'（准确/完整/流利/重音/语速）')+
  ' · SIELE专项 '+sieleScore+'（任务完成 '+taskScore+' · 语法 '+grammar+' · 用词 '+ls.vocab+' · 礼貌 '+ls.polite+'）'+
  (vs?' · 发音 '+vs.pron+' · 流利 '+vs.fluency:'')+
  (fix?'<br>'+esc(fix):'')+(better?'<br>改进句：<b>'+esc(better)+'</b>':'');
 showScore(total,detail);
 addMsg('🦊',esc(reply.es),reply.zh||'');
 state.history.push({role:'user',content:String(input).slice(0,160)});
 state.history.push({role:'assistant',content:reply.es});
 if(state.history.length>12)state.history=state.history.slice(-12);
 walkTo('fox',56+Math.random()*14,16);
 bubble(reply.es,reply.zh||'');
 speak(reply.es,'fox',reply.audio);
 renderChips(state.finished?['再来一局']:(reply.suggest||[]));
 var hint=document.getElementById('cgHint');if(hint)hint.textContent=quotaLine()+' · 语音识别用浏览器谷歌识别（0 积分），不保存录音。';
 if(state.finished){
  var avg=Math.round(state.scores.reduce(function(a,b){return a+b;},0)/state.scores.length);
  addMsg('🎉','本局完成，平均 '+avg+' 分，共 '+state.price.toFixed(2).replace('.',',')+' €','点「再来一局」继续练。');
 }
 setBusy(false);
 var inp=document.getElementById('cgInput');if(inp){inp.value='';inp.focus();}
}
function voiceDims(input,confidence,dur,ls){
 var words=ls.words;
 var pron=confidence>0?Math.round(55+confidence*45):80;
 var wps=dur>0.4?words.length/dur:1.6;
 var fluency=wps>=1.2&&wps<=3.2?95:(wps<1.2?Math.max(40,Math.round(wps/1.2*95)):80);
 return{pron:Math.min(100,pron),fluency:fluency,dur:dur||0};
}
function submit(input,mode,confidence,dur){
 if(!state||state.busy||state.finished)return;
 input=String(input||'').trim().slice(0,160);if(!input)return;
 setBusy(true);
 var ls=localScore(input);
 var vs=mode==='voice'?voiceDims(input,confidence||0,dur||0,ls):null;
 addMsg('你',markHtml(input,ls.marks),ls.fixes.join(' '));
 if(/[\u4e00-\u9fff]/.test(input)){
  finishTurn(input,mode,ls,vs,{audio:['chinese'],es:'En español, tú puedes. ¿Un café o un té?',zh:'用西语试试，你可以的。咖啡还是茶？',
   suggest:['Quisiera un café, por favor.','Quisiera un té, por favor.']},null,'','');
  return;
 }
 var think=addMsg('🦊','<span class="cg-think">…</span>','');
 bubble('…','');talk('fox',900);
 setTimeout(function(){
  if(think)think.remove();
  finishTurn(input,mode,ls,vs,localReply(input),null,ls.fixes.join(' '),'');
 },420);
}
function open(){build();document.getElementById('cafeGame').classList.add('on');
 if(!state||state.finished)startGame();else startIdle();
 setTimeout(placeBubble,80);}
function close(){if(window.__cgRtSess){window.__cgRtSess.discard();window.__cgRtSess=null;}var d=document.getElementById('cafeGame');if(d)d.classList.remove('on');
 audioSeq++;if(audioEl)audioEl.pause();try{speechSynthesis.cancel();}catch(e){}
 stopTalk('fox');stopIdle();if(rec){try{rec.stop();}catch(e){}}}
window.openCafeGame=open;window.closeCafeGame=close;
document.addEventListener('click',function(e){
 var c=e.target.closest&&e.target.closest('.oral-scn[data-scene="咖啡店点单"]');
 if(c){e.preventDefault();e.stopPropagation();open();}
},true);
if(location.hash==='#cafe-game')setTimeout(open,600);
window.addEventListener('hashchange',function(){if(location.hash==='#cafe-game')open();});
})();
