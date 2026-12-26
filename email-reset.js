(function(){
'use strict';
const $=id=>document.getElementById(id);
const forms={aer:$('formResetPwdEmailAnon'),pe:$('formChangePwdEmail')};
if(!forms.aer||!forms.pe)return;
const states={aer:{end:0,busy:false,done:false,epoch:0},pe:{end:0,busy:false,done:false,epoch:0}};
const authCard=$('peCard'),home=authCard.parentNode,anchor=document.createComment('email-reset-card-home');home.insertBefore(anchor,authCard);
let route=null, currentIdentity=null, bound=false, boundLoading=false, boundEpoch=0;
const controls=(p)=>({form:forms[p],s:states[p],email:$('aerEmail'),code:$(p+'Code'),n1:$(p+'NewPwd1'),n2:$(p+'NewPwd2'),send:$(p+'SendBtn'),submit:forms[p].querySelector('.er-submit'),done:forms[p].querySelector('.er-done')});
const rules={email:v=>v.length<=80&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),code:v=>/^\d{6}$/.test(v),password:v=>v.length>=8&&v.length<=32&&/[A-Za-z]/.test(v)&&/\d/.test(v)};
const message={
INVALID_EMAIL:'请输入完整、有效的邮箱地址。',INVALID_CODE:'请输入6位数字验证码。',
WEAK_PASSWORD:'新密码需为8–32位，且含字母和数字。',PWD_SAME_AS_OLD:'请设置一个与原密码不同的新密码。',
NO_PENDING_CODE:'验证码无效或已过期，请重新发送。',CODE_EXPIRED:'验证码已过期或尝试次数过多，请重新发送。',
CODE_MISMATCH:'验证码不正确或已失效，请核对后重试。',RESEND_TOO_SOON:'发送过频，请等待倒计时结束后再试。',
EMAIL_DAILY_LIMIT:'今日发送次数已达上限，请明天再试。',RATE_LIMITED:'操作过于频繁，请稍后再试。',
EMAIL_SEND_FAILED:'邮件服务暂不可用，请稍后重试。',EMAIL_VERIFY_FAILED:'暂时无法验证，请稍后重试。',
EMAIL_NOT_BOUND:'尚未绑定邮箱，请先绑定后再使用本功能。',UNAUTHORIZED:'登录状态已失效，请重新登录。',
SESSION_REVOKED:'登录状态已失效，请重新登录。',USER_DISABLED:'账号不可用，请联系站长。',SERVER_ERROR:'账号服务暂不可用，请稍后重试。'
};
function status(p,text,kind='info'){const el=$('er-'+p+'-status');el.hidden=!text;el.textContent=text||'';el.dataset.kind=kind;}
function err(p,key,text){const el=$('er-'+p+'-'+key); const id={email:'aerEmail',code:p+'Code',new1:p+'NewPwd1',new2:p+'NewPwd2'}[key];const input=$(id);if(el){el.textContent=text||'';el.hidden=!text;}if(input){if(text)input.setAttribute('aria-invalid','true');else input.removeAttribute('aria-invalid');}return !text;}
function focusError(p){const e=forms[p].querySelector('[aria-invalid=true]');if(e)e.focus();}
function getSession(){
  try{
    if(window.parent!==window&&route==='auth'){
      const s=JSON.parse(localStorage.getItem('swa_cloud_session_v1')||'null');
      return s&&s.uid&&s.username&&s.sessionToken&&typeof __sieleTokenAlive==='function'&&__sieleTokenAlive(s.sessionToken)?s:null;
    }
    return typeof cloudSession==='function'?cloudSession():null;
  }catch(e){return null;}
}
function identity(s){return s?String(s.uid||'')+'|'+String(s.username||''):null;}
function authSession(){const s=getSession();return s&&currentIdentity&&identity(s)===currentIdentity?s:null;}
function tick(p){
  const c=controls(p),left=Math.max(0,Math.ceil((c.s.end-Date.now())/1000));
  c.send.disabled=c.s.busy||c.s.done||left>0||(p==='pe'&&(!bound||boundLoading));
  c.submit.disabled=c.s.busy||c.s.done||(p==='pe'&&(!bound||boundLoading));
  [c.code,c.n1,c.n2,...(p==='aer'?[c.email]:[])].forEach(el=>{el.disabled=c.s.busy||c.s.done;});
  c.send.textContent=c.s.sending?'正在发送…':left>0?left+' 秒后重发':'发送验证码';
  c.submit.textContent=c.s.submitting?'正在验证…':p==='pe'?'验证并修改密码':'验证并重置密码';
}
function cooldown(p,res){const c=controls(p);const raw=Number(res&&res.retryAfterMs);const delay=Number.isFinite(raw)&&raw>0?Math.max(60000,Math.min(raw,86400000)):60000;c.s.end=Math.max(c.s.end,Date.now()+delay);tick(p);}
setInterval(()=>{if(states.aer.end||states.pe.end){tick('aer');tick('pe');}},1000);
function clearSecrets(p,clearEmail=false){
  const c=controls(p);c.code.value='';c.n1.value='';c.n2.value='';
  if(clearEmail&&p==='aer')c.email.value='';
  c.form.querySelectorAll('[data-er-eye]').forEach(b=>{const input=$(b.dataset.erEye);input.type='password';b.textContent='显示';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','显示'+(input===c.n1?'新密码':'确认新密码'));});
  ['code','new1','new2'].forEach(key=>err(p,key,''));if(p==='aer')err(p,'email','');
  strength(p);
}
function strength(p){
  const v=controls(p).n1.value;let score=0,desc='未填写';
  if(v){score=1;desc='弱';if(rules.password(v)){score=2;desc='符合要求';if(v.length>=12){score=3;desc='较强';if(/[^A-Za-z0-9]/.test(v)&&v.length>=14){score=4;desc='较强 · 长密码含符号';}}}}
  const el=$('er-'+p+'-strength');el.dataset.score=String(score);el.querySelectorAll('i').forEach((x,j)=>x.classList.toggle('on',j<score));$('er-'+p+'-strength-text').textContent='密码强度：'+desc;
}
function resetForm(p,clearEmail){
 const c=controls(p);c.s.epoch++;c.s.done=false;c.s.busy=false;c.s.sending=false;c.s.submitting=false;
 c.done.hidden=true;clearSecrets(p,clearEmail);status(p,'');tick(p);
}
function failure(p,r,phase){
 const k=r&&r.code;
 // On anonymous flow never display account-existence-specific error text.
 if(p==='aer'&&['EMAIL_NOT_BOUND','USER_NOT_FOUND','PWD_USER_NOT_FOUND','USER_DISABLED','PWD_USER_DISABLED','NO_PENDING_CODE','CODE_EXPIRED','CODE_MISMATCH'].includes(k)){
   const t=phase==='send'?'若邮箱已绑定且可用，验证码将发送；如未收到，请稍后重试。':'验证码无效或已过期，请重新发送。';
   if(phase==='confirm'){err(p,'code',t);focusError(p);}status(p,t,phase==='send'?'info':'error'); if(phase==='send')cooldown(p,r);return;
 }
 const msg=message[k]||'账号服务暂不可用，请稍后重试。';
 if(['INVALID_CODE','CODE_MISMATCH','NO_PENDING_CODE','CODE_EXPIRED'].includes(k)){err(p,'code',msg);focusError(p);}
 else if(k==='INVALID_EMAIL'&&p==='aer'){err(p,'email',msg);focusError(p);}
 else if(k==='WEAK_PASSWORD'||k==='PWD_SAME_AS_OLD'){err(p,'new1',msg);focusError(p);}
 if(['RESEND_TOO_SOON','RATE_LIMITED','EMAIL_DAILY_LIMIT'].includes(k))cooldown(p,r);
 if(p==='pe'&&['UNAUTHORIZED','SESSION_REVOKED','EMAIL_NOT_BOUND','USER_DISABLED'].includes(k)){bound=false;tick(p);}
 status(p,msg,'error');
}
async function send(p){
 const c=controls(p),s=c.s; if(s.busy||s.done||Date.now()<s.end)return false;
 let payload;
 if(p==='aer'){
   const email=c.email.value.trim().toLowerCase();if(!err(p,'email',rules.email(email)?'':message.INVALID_EMAIL)){focusError(p);return false;}
   payload={action:'requestPasswordResetByEmail',email};
 }else{
   const ses=authSession();if(!ses||!bound){status(p,sessionMessage(ses),'error');return false;}
   payload={action:'requestPasswordResetCodeAuth',sessionToken:ses.sessionToken};
 }
 s.busy=true;s.sending=true;const epoch=s.epoch;tick(p);status(p,'正在向账号服务请求验证码…');
 try{
   const r=await callSieleAuth(payload);if(epoch!==s.epoch)return false;
   if(r&&r.ok===true&&r.code==='RESET_CODE_SENT'){
     cooldown(p,r);
     status(p,p==='aer'?'若该邮箱已绑定账号，验证码将发送。请检查收件箱及垃圾邮件。':'验证码发送请求已受理，请检查绑定邮箱及垃圾邮件。');
     c.code.focus();
   }else failure(p,r,'send');
 }catch(e){if(epoch===s.epoch){status(p,'连接中断，发送结果未知。请先查看邮箱，60秒后再试。','error');cooldown(p);}}
 finally{if(epoch===s.epoch){s.busy=false;s.sending=false;tick(p);if(c.form.querySelector('[aria-invalid=true]'))focusError(p);else if(c.s.end>Date.now())c.code.focus();}}
 return false;
}
function sessionMessage(s){return s?message.EMAIL_NOT_BOUND:message.UNAUTHORIZED;}
async function submit(p){
 const c=controls(p),s=c.s;if(s.busy||s.done)return false;
 let valid=true,email='';
 if(p==='aer'){email=c.email.value.trim().toLowerCase();valid=err(p,'email',rules.email(email)?'':message.INVALID_EMAIL)&&valid;}
 const code=c.code.value.trim(),pwd=c.n1.value;
 valid=err(p,'code',rules.code(code)?'':message.INVALID_CODE)&&valid;
 valid=err(p,'new1',rules.password(pwd)?'':message.WEAK_PASSWORD)&&valid;
 valid=err(p,'new2',pwd&&pwd===c.n2.value?'':'两次输入的密码不一致。')&&valid;
 if(!valid){focusError(p);return false;}
 let payload,requestIdentity=null;
 if(p==='aer')payload={action:'confirmPasswordResetByEmail',email,code,newPassword:pwd};
 else{const ses=authSession();if(!ses||!bound){status(p,sessionMessage(ses),'error');return false;}requestIdentity=identity(ses);payload={action:'confirmPasswordResetAuth',sessionToken:ses.sessionToken,code,newPassword:pwd};}
 s.busy=true;s.submitting=true;const epoch=s.epoch;tick(p);status(p,'正在验证验证码并修改密码…');
 try{
   const r=await callSieleAuth(payload);
   // A confirmed server mutation must invalidate the matching local session even if the route changed.
   if(r&&r.ok===true&&(r.code==='PASSWORD_RESET'||r.code==='PASSWORD_CHANGED')){
     if(epoch===s.epoch){s.done=true;clearSecrets(p,true);status(p,'密码已修改成功。请使用新密码重新登录。','success');c.done.hidden=false;c.done.focus();}
     if(p==='pe'){
       // Main site's existing logout handler handles account state. Verify the exact identity.
       if(window.parent!==window){
         window.parent.postMessage({type:'siele-email-reset-success',identity:requestIdentity},location.origin);
       }else if(identity(getSession())===requestIdentity){
         try{if(typeof doLogout==='function')doLogout({silent:true});if(typeof toast==='function')toast('密码已修改成功，请重新登录','ok');}catch(e){}
       }
     }
   }else if(epoch===s.epoch)failure(p,r,'confirm');
 }catch(e){if(epoch===s.epoch)status(p,'连接中断，改密结果未知。请先尝试使用新密码登录；若未生效，再重新获取验证码。','error');}
 finally{if(epoch===s.epoch){s.busy=false;s.submitting=false;tick(p);if(c.form.querySelector('[aria-invalid=true]'))focusError(p);}}
 return false;
}
async function openAuthCard(){
 const ses=getSession(),gen=++boundEpoch;currentIdentity=identity(ses);bound=false;boundLoading=true;tick('pe');
 $('erBoundEmail').textContent=ses?'正在读取…':'登录已失效';$('erBoundRetry').hidden=true;$('erBind').hidden=true;
 if(!ses){boundLoading=false;status('pe',message.UNAUTHORIZED,'error');tick('pe');return;}
 try{
   const r=await callSieleAuth({action:'getMyEmail',sessionToken:ses.sessionToken});
   if(gen!==boundEpoch||identity(getSession())!==currentIdentity)return;
   if(r&&r.ok===true){bound=r.bound===true;$('erBoundEmail').textContent=bound?(r.emailMasked||'已绑定邮箱'):'尚未绑定邮箱';$('erBind').hidden=bound;status('pe',bound?'验证码只会发往当前账号的绑定邮箱。':'请先绑定邮箱，再使用此方式。',bound?'info':'error');}
   else{$('erBoundEmail').textContent='无法读取绑定状态';$('erBoundRetry').hidden=false;failure('pe',r,'send');}
 }catch(e){if(gen===boundEpoch){$('erBoundEmail').textContent='读取失败';$('erBoundRetry').hidden=false;status('pe','绑定状态读取失败，请点重试。','error');}}
 finally{if(gen===boundEpoch){boundLoading=false;tick('pe');}}
}
function restore(){if(authCard.parentNode!==home)home.insertBefore(authCard,anchor.nextSibling);$('aprAuthMount').classList.add('hide');$('aprModes').classList.remove('hide');$('aprBack').textContent='← 返回登录';const h=$('authPasswdView').querySelector('.sub');if(h)h.textContent='忘记密码？重置密码 · 绑定邮箱验证码或邀请码';}
function close(){boundEpoch++;bound=false;boundLoading=false;currentIdentity=null;resetForm('aer',true);resetForm('pe',false);restore();route=null;$('authPasswdView').classList.add('hide');}
function open(auth){
 const target=auth?'auth':'anon';
 if(route===target&&!$('authPasswdView').classList.contains('hide'))return;
 close();route=target;
 $('authView').style.display='none';$('appView').classList.remove('on');$('mtop').style.display='none';$('authPasswdView').classList.remove('hide');
 if(auth){
   $('aprModes').classList.add('hide');$('aprEmailWrap').classList.add('hide');$('aprInviteWrap').classList.add('hide');
   $('aprAuthMount').classList.remove('hide');$('aprAuthMount').appendChild(authCard);$('aprBack').textContent='← 返回账号设置';
   const h=$('authPasswdView').querySelector('.sub');if(h)h.textContent='账号与安全 · 邮箱改密';
   openAuthCard();const title=$('authPasswdView').querySelector('h1');if(title){title.tabIndex=-1;title.focus({preventScroll:true});}window.scrollTo(0,0);
 }else{showAprMode('email');$('aerEmail').focus();}
}
function back(){
 if(!route)return false;
 const was=route;close();
 if(was==='auth'&&window.parent!==window){window.parent.postMessage({type:'siele-close-admin'},location.origin);return true;}
 $('authView').style.display='';if($('loginUser'))$('loginUser').focus();return true;
}
for(const p of ['aer','pe']){
 const c=controls(p); c.send.addEventListener('click',()=>send(p));
 c.form.addEventListener('submit',e=>{e.preventDefault();submit(p);});
 c.n1.addEventListener('input',()=>{err(p,'new1','');strength(p);err(p,'new2','');});
 c.n2.addEventListener('input',()=>err(p,'new2',''));c.code.addEventListener('input',()=>err(p,'code',''));
 if(p==='aer')c.email.addEventListener('input',()=>{err(p,'email','');c.code.value='';err(p,'code','');});
 c.form.querySelectorAll('[data-er-eye]').forEach(b=>b.addEventListener('click',()=>{const input=$(b.dataset.erEye),visible=input.type==='password';input.type=visible?'text':'password';b.textContent=visible?'隐藏':'显示';b.setAttribute('aria-pressed',String(visible));b.setAttribute('aria-label',(visible?'隐藏':'显示')+(input===c.n1?'新密码':'确认新密码'));}));
 c.done.addEventListener('click',()=>{close();$('authView').style.display='';if($('loginUser'))$('loginUser').focus();});tick(p);
}
$('erBoundRetry').addEventListener('click',openAuthCard);
$('erBind').addEventListener('click',()=>{const embedded=window.parent!==window;if(!authSession())return;close();$('appView').classList.add('on');$('mtop').style.display='';go('emailbind');if(embedded&&$('pg-emailbind'))$('pg-emailbind').scrollIntoView();});
$('aprModeInviteBtn').addEventListener('click',()=>clearSecrets('aer',true));
window.addEventListener('pagehide',()=>{clearSecrets('aer',true);clearSecrets('pe',false);});
window.AnimoEmailReset={open,close,back,send,submit,openAuthCard};
})();
