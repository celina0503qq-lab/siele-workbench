(function(){
'use strict';
const $=id=>document.getElementById(id),view=$('accountSecurityView');if(!view)return;
let openState=false,identity=null,bound=null,mask='',mode='email',stage='idle',busy=false,done=false,epoch=0,end=0,grant='',grantUntil=0,requestId='',sentEmail='',statusLoaded=false;
const emailValid=e=>e.length<=120&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e),strong=p=>p.length>=8&&p.length<=32&&/[A-Za-z]/.test(p)&&/\d/.test(p);
const msg={INVALID_EMAIL:'请输入有效邮箱。',EMAIL_ALREADY_BOUND:'新邮箱与当前邮箱相同，请更换。',EMAIL_TAKEN:'该邮箱已被其他账号占用，请使用其他邮箱。',INVALID_CODE:'请输入6位数字验证码。',CODE_MISMATCH:'验证码不正确，请核对后重试。',CODE_EXPIRED:'验证码已过期或尝试次数过多，请重新发送。',NO_PENDING_CODE:'验证码已失效，请重新发送。',RESEND_TOO_SOON:'发送过频，请等待倒计时结束。',EMAIL_DAILY_LIMIT:'今日发送次数已达上限，请明天再试。',RATE_LIMITED:'尝试次数过多，请稍后再试。',EMAIL_SEND_FAILED:'暂时无法发送邮件，请稍后重试。',EMAIL_VERIFY_FAILED:'暂时无法校验验证码，请稍后重试。',REBIND_PASSWORD_MISMATCH:'当前密码不正确，身份确认失败。',PWD_OLD_MISMATCH:'原密码不正确，请重新输入。',REBIND_IDENTITY_REQUIRED:'身份确认已失效，请重新验证当前密码。',EMAIL_NOT_BOUND:'尚未绑定邮箱，请重新读取状态。',UNAUTHORIZED:'登录状态已失效，请重新登录。',SESSION_REVOKED:'登录状态已撤销，请重新登录。',USER_DISABLED:'账号不可用，请联系站长。',WEAK_PASSWORD:'新密码需为8–32位且同时含字母和数字。',PWD_SAME_AS_OLD:'新密码不能与原密码相同。',SERVER_ERROR:'账号服务暂不可用，请稍后重试。'};
function ses(){try{if(window.parent!==window){const x=JSON.parse(localStorage.getItem('swa_cloud_session_v1')||'null');return x&&x.uid&&x.username&&x.sessionToken&&__sieleTokenAlive(x.sessionToken)?x:null;}return cloudSession();}catch(e){return null;}}
function ident(s){return s?String(s.uid||'')+'|'+String(s.username||''):null;}
function active(){let s=ses();return ident(s)===identity&&s?s:null;}
function flag(id,visible){$(id).hidden=!visible;}
function status(id,text,kind='info'){const n=$(id);n.textContent=text||'';n.hidden=!text;n.dataset.kind=kind;}
const errors={asIdentityPwd:'asErrIdentity',asNewEmail:'asErrEmail',asCode:'asErrCode',asOldPwd:'asErrOld',asNewPwd:'asErrNew',asConfirmPwd:'asErrConfirm'};
function err(input,text){let node=$(input),el=$(errors[input]);if(!node||!el)return !text;el.textContent=text||'';el.hidden=!text;if(text)node.setAttribute('aria-invalid','true');else node.removeAttribute('aria-invalid');return !text;}
function focusError(form){const el=$(form).querySelector('[aria-invalid=true]');if(el)el.focus();}
function resetEyes(){view.querySelectorAll('[data-as-eye]').forEach(b=>{const n=$(b.dataset.asEye);n.type='password';b.textContent='显示';b.setAttribute('aria-pressed','false');b.setAttribute('aria-label','显示'+(view.querySelector('label[for="'+n.id+'"]')?.textContent||'密码'));});}
function clearAll(){Object.keys(errors).forEach(k=>{$(k).value='';err(k,'');});resetEyes();meter();grant='';grantUntil=0;requestId='';sentEmail='';}
function meter(){const v=$('asNewPwd').value;let n=0,label='未填写';if(v){n=1;label='弱';if(strong(v)){n=2;label='符合要求';if(v.length>=12){n=3;label='较强';if(v.length>=14&&/[^A-Za-z0-9]/.test(v)){n=4;label='较强 · 含符号';}}}}$('asStrength').dataset.score=String(n);$('asStrength').querySelectorAll('i').forEach((x,i)=>x.classList.toggle('on',i<n));$('asStrengthText').textContent='密码强度：'+label;}
function tick(){
 const left=Math.max(0,Math.ceil((end-Date.now())/1000));$('asSend').disabled=busy||left>0||!statusLoaded||done;
 $('asSend').textContent=busy&&stage==='sending'?'正在发送…':left>0?left+' 秒后重发':'发送验证码';
 ['asIdentityForm','asBindForm','asPasswordForm'].forEach(id=>$(id).querySelectorAll('input,button[type=submit]').forEach(n=>{n.disabled=busy||done;}));
 $('asPwdSubmit').textContent=busy&&stage==='password-submit'?'正在验证…':'确认修改密码';
 $('asBindSubmit').textContent=busy&&stage==='bind-submit'?'正在验证…':bound?'确认更换':'确认绑定';
 const identityButton=$('asIdentityForm').querySelector('button[type=submit]');identityButton.textContent=busy&&stage==='identity-submit'?'正在验证…':'验证身份';
 $('asRebind').disabled=busy||done;$('asRetry').disabled=busy||done;
}
setInterval(()=>{if(openState&&end)tick();},1000);
function limit(r){const ms=Number(r&&r.retryAfterMs);end=Math.max(end,Date.now()+(Number.isFinite(ms)&&ms>0?Math.min(Math.max(ms,60000),86400000):60000));tick();}
function phase(value){stage=value;flag('asRebind',statusLoaded&&bound&&value==='idle');flag('asRebindSteps',!!bound&&['identity','bind','identity-submit','sending','bind-submit'].includes(value));flag('asIdentityForm',value==='identity'||value==='identity-submit');flag('asBindForm',value==='bind'||value==='sending'||value==='bind-submit');
 $('asStep1').dataset.current=String(value==='identity'||value==='identity-submit');$('asStep2').dataset.current=String(['bind','sending','bind-submit'].includes(value));flag('asBindCancel',!!bound);$('asEmailLabel').textContent=bound?'新邮箱地址':'邮箱地址';tick();}
function showBound(v,text){bound=v;mask=text||'';statusLoaded=true;$('asEmailMasked').textContent=v?(mask||'已绑定邮箱'):'尚未绑定邮箱';$('asBoundBadge').textContent=v?'已绑定':'未绑定';$('asBoundBadge').dataset.bound=String(v);flag('asRetry',false);phase(v?'idle':'bind');}
function tab(which,focus=false){if(busy||done)return;mode=which==='password'?'password':'email';flag('asEmailPanel',mode==='email');flag('asPasswordPanel',mode==='password');for(const [id,v] of [['asEmailTab','email'],['asPasswordTab','password']]){$(id).setAttribute('aria-selected',String(mode===v));$(id).tabIndex=mode===v?0:-1;}if(focus)$(mode==='email'?'asEmailTab':'asPasswordTab').focus();}
function fail(r,area){
 const code=r&&r.code,text=msg[code]||msg.SERVER_ERROR;
 if(['UNAUTHORIZED','SESSION_REVOKED','USER_DISABLED'].includes(code)){status(area,text,'error');return;}
 let f=null;
 if(['EMAIL_TAKEN','EMAIL_ALREADY_BOUND','INVALID_EMAIL'].includes(code))f='asNewEmail';
 else if(['INVALID_CODE','CODE_MISMATCH','CODE_EXPIRED','NO_PENDING_CODE'].includes(code))f='asCode';
 else if(code==='REBIND_PASSWORD_MISMATCH')f='asIdentityPwd';
 else if(code==='PWD_OLD_MISMATCH')f='asOldPwd';
 else if(['PWD_SAME_AS_OLD','WEAK_PASSWORD'].includes(code))f='asNewPwd';
 if(f)err(f,text);
 if(['RESEND_TOO_SOON','RATE_LIMITED','EMAIL_DAILY_LIMIT'].includes(code))limit(r);
 if(code==='REBIND_IDENTITY_REQUIRED'&&bound){grant='';grantUntil=0;requestId='';sentEmail='';$('asCode').value='';$('asNewEmail').value='';phase('identity');}
 status(area,text,'error');
}
async function loadEmail(){
 if(busy||done)return;const s=active();if(!s){status('asEmailStatus',msg.UNAUTHORIZED,'error');flag('asRetry',true);return;}
 const gen=epoch;busy=true;statusLoaded=false;phase('idle');$('asEmailMasked').textContent='正在读取…';$('asBoundBadge').textContent='读取中';
 try{const r=await callSieleAuth({action:'getMyEmail',sessionToken:s.sessionToken});if(gen!==epoch)return;
 if(r&&r.ok===true&&r.code==='MY_EMAIL'){showBound(r.bound===true,r.emailMasked);status('asEmailStatus','');}else{fail(r,'asEmailStatus');$('asEmailMasked').textContent='读取失败';$('asBoundBadge').textContent='待确认';flag('asRetry',true);}
 }catch(e){if(gen===epoch){$('asEmailMasked').textContent='读取失败';$('asBoundBadge').textContent='待确认';flag('asRetry',true);status('asEmailStatus','网络连接失败，请重试。','error');}}
 finally{if(gen===epoch){busy=false;tick();}}
}
function beginRebind(){if(busy||!bound)return;grant='';grantUntil=0;requestId='';sentEmail='';$('asIdentityPwd').value='';$('asNewEmail').value='';$('asCode').value='';status('asEmailStatus','');phase('identity');$('asIdentityPwd').focus();}
async function prove(e){e.preventDefault();if(busy||!bound||stage!=='identity')return;const s=active(),pwd=$('asIdentityPwd').value;if(!s){status('asEmailStatus',msg.UNAUTHORIZED,'error');return;}
 if(!err('asIdentityPwd',pwd?'':'请输入当前密码。')){focusError('asIdentityForm');return;}
 const gen=epoch;busy=true;phase('identity-submit');status('asEmailStatus','正在验证身份…');
 try{const r=await callSieleAuth({action:'startEmailRebind',sessionToken:s.sessionToken,oldPassword:pwd});if(gen!==epoch)return;
 if(r&&r.ok===true&&r.code==='REBIND_IDENTITY_VERIFIED'&&typeof r.rebindGrant==='string'&&r.rebindGrant){grant=r.rebindGrant;grantUntil=Date.now()+Math.min(600,Number(r.expiresIn)||600)*1000;$('asIdentityPwd').value='';phase('bind');status('asEmailStatus','身份已确认，请输入新邮箱。','success');}else{phase('identity');fail(r,'asEmailStatus');}
 }catch(e){if(gen===epoch){phase('identity');status('asEmailStatus','连接失败，请稍后重试。','error');}}
 finally{if(gen===epoch){busy=false;tick();if(stage==='bind')$('asNewEmail').focus();else focusError('asIdentityForm');}}
}
async function send(){
 if(busy||done||stage!=='bind'||Date.now()<end)return;const s=active(),email=$('asNewEmail').value.trim().toLowerCase();if(!s){status('asEmailStatus',msg.UNAUTHORIZED,'error');return;}
 if(bound&&(!grant||grantUntil<=Date.now())){fail({code:'REBIND_IDENTITY_REQUIRED'},'asEmailStatus');return;}
 if(!err('asNewEmail',emailValid(email)?'':msg.INVALID_EMAIL)){focusError('asBindForm');return;}
 const gen=epoch;busy=true;phase('sending');status('asEmailStatus','正在请求验证码…');
 try{const r=await callSieleAuth({action:'requestEmailBindCode',sessionToken:s.sessionToken,email,...(bound?{rebindGrant:grant}:{})});if(gen!==epoch)return;
 phase('bind');
 if(r&&r.ok===true&&r.code==='EMAIL_CODE_SENT'&&typeof r.requestId==='string'&&r.requestId){requestId=r.requestId;sentEmail=email;limit(r);status('asEmailStatus','验证码发送请求已受理，请检查收件箱及垃圾邮件。','success');}
 else fail(r,'asEmailStatus');
 }catch(e){if(gen===epoch){phase('bind');limit();status('asEmailStatus','发送结果未知，请先检查邮箱，60秒后再试。','error');}}
 finally{if(gen===epoch){busy=false;tick();if(requestId)$('asCode').focus();else focusError('asBindForm');}}
}
function success(kind,masked,expected){
 done=true;clearAll();flag('asLayout',false);flag('asSuccess',true);$('asSuccessTitle').textContent=kind==='rebind'?'邮箱换绑成功':'登录密码修改成功';flag('asSuccessEmail',!!masked);$('asSuccessEmail').textContent=masked||'';$('asSuccessTitle').focus({preventScroll:true});window.scrollTo(0,0);tick();
 if(window.parent!==window)window.parent.postMessage({type:'siele-account-security-revoke',identity:expected,preserve:true},location.origin);
 else{try{doLogout({silent:true});$('authView').style.display='none';view.classList.remove('hide');}catch(e){}}
}
async function confirm(e){
 e.preventDefault();if(busy||done||stage!=='bind')return;const s=active(),email=$('asNewEmail').value.trim().toLowerCase(),code=$('asCode').value.trim();
 if(!s){status('asEmailStatus',msg.UNAUTHORIZED,'error');return;}
 let ok=err('asNewEmail',emailValid(email)?'':msg.INVALID_EMAIL);
 ok=err('asCode',/^\d{6}$/.test(code)?'':msg.INVALID_CODE)&&ok;
 if(!ok){focusError('asBindForm');return;}
 if(!requestId||email!==sentEmail){err('asCode','请先向此邮箱发送验证码。');focusError('asBindForm');return;}
 const gen=epoch,expected=identity;busy=true;phase('bind-submit');status('asEmailStatus','正在验码与绑定…');
 try{const r=await callSieleAuth({action:'confirmEmailBind',sessionToken:s.sessionToken,requestId,code,...(bound?{rebindGrant:grant}:{})});
  if(r&&r.ok===true&&r.code==='EMAIL_REBOUND'&&r.requiresRelogin===true){if(gen===epoch)success('rebind',r.emailMasked,expected);else if(window.parent!==window)window.parent.postMessage({type:'siele-account-security-revoke',identity:expected,preserve:false},location.origin);return;}
  if(gen!==epoch)return;phase('bind');
  if(r&&r.ok===true&&r.code==='EMAIL_BOUND'&&r.bound===true&&r.emailMasked){clearAll();showBound(true,r.emailMasked);status('asEmailStatus','邮箱绑定成功。当前会话继续有效。','success');}
  else fail(r,'asEmailStatus');
 }catch(e){if(gen===epoch){phase('bind');status('asEmailStatus','连接中断，结果未知。请重新读取绑定状态后再操作。','error');flag('asRetry',true);}}
 finally{if(gen===epoch){busy=false;tick();if(!done){focusError('asBindForm');if(bound&&stage==='idle')$('asRebind').focus();}}}
}
async function password(e){
 e.preventDefault();if(busy||done)return;const s=active(),old=$('asOldPwd').value,n=$('asNewPwd').value,c=$('asConfirmPwd').value;if(!s){status('asPwdStatus',msg.UNAUTHORIZED,'error');return;}
 let ok=err('asOldPwd',old?'':'请输入原密码。');ok=err('asNewPwd',!strong(n)?msg.WEAK_PASSWORD:old===n?msg.PWD_SAME_AS_OLD:'')&&ok;ok=err('asConfirmPwd',n===c&&n?'':'两次输入的密码不一致。')&&ok;if(!ok){focusError('asPasswordForm');return;}
 const gen=epoch,expected=identity;busy=true;stage='password-submit';tick();status('asPwdStatus','正在验证原密码并修改…');
 try{const r=await callSieleAuth({action:'changePasswordWithOld',sessionToken:s.sessionToken,oldPassword:old,newPassword:n});
 if(r&&r.ok===true&&r.code==='PASSWORD_CHANGED'&&r.requiresRelogin===true){if(gen===epoch)success('password','',expected);else if(window.parent!==window)window.parent.postMessage({type:'siele-account-security-revoke',identity:expected,preserve:false},location.origin);}
 else if(gen===epoch)fail(r,'asPwdStatus');
 }catch(e){if(gen===epoch)status('asPwdStatus','连接中断，改密结果未知。请先尝试使用新密码登录。','error');}
 finally{if(gen===epoch){busy=false;if(!done){stage=bound?'idle':'bind';tick();focusError('asPasswordForm');}}}
}
function close(){epoch++;openState=false;busy=false;done=false;identity=null;statusLoaded=false;bound=null;clearAll();view.classList.add('hide');flag('asLayout',true);flag('asSuccess',false);status('asEmailStatus','');status('asPwdStatus','');}
function open(which='email'){
 if(openState&&!done&&ident(ses())===identity){tab(which);return;}
 close();const x=ses();identity=ident(x);openState=true;view.classList.remove('hide');$('authView').style.display='none';$('appView').classList.remove('on');$('mtop').style.display='none';$('authPasswdView').classList.add('hide');tab(which);$('asTitle').focus({preventScroll:true});window.scrollTo(0,0);
 if(!x){status('asEmailStatus',msg.UNAUTHORIZED,'error');status('asPwdStatus',msg.UNAUTHORIZED,'error');flag('asRetry',true);phase('idle');return;}loadEmail();
}
function back(relogin){close();if(window.parent!==window){window.parent.postMessage({type:'siele-account-security-return',relogin:!!relogin},location.origin);}else if(relogin||!ses()){$('authView').style.display='';if($('loginUser'))$('loginUser').focus();}else{$('appView').classList.add('on');$('mtop').style.display='';go('dash');}}
$('asBack').onclick=()=>back(done);$('asRelogin').onclick=()=>back(true);$('asEmailTab').onclick=()=>tab('email');$('asPasswordTab').onclick=()=>tab('password');
view.querySelector('[role=tablist]').onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();tab(e.key==='Home'?'email':e.key==='End'?'password':mode==='email'?'password':'email',true);}};
$('asRetry').onclick=loadEmail;$('asRebind').onclick=beginRebind;$('asIdentityForm').onsubmit=prove;$('asSend').onclick=send;$('asBindForm').onsubmit=confirm;$('asPasswordForm').onsubmit=password;
view.querySelectorAll('[data-as-cancel]').forEach(b=>b.onclick=()=>{if(busy)return;grant='';requestId='';sentEmail='';$('asIdentityPwd').value='';$('asNewEmail').value='';$('asCode').value='';phase('idle');status('asEmailStatus','');$('asRebind').focus();});
$('asAltReset').onclick=()=>{close();if(window.AnimoEmailReset)window.AnimoEmailReset.open(true);};
$('asNewEmail').oninput=()=>{err('asNewEmail','');$('asCode').value='';err('asCode','');requestId='';sentEmail='';};
Object.keys(errors).filter(k=>k!=='asNewEmail').forEach(k=>{$(k).addEventListener('input',()=>err(k,''));});
$('asNewPwd').addEventListener('input',()=>{meter();err('asConfirmPwd','');});
view.querySelectorAll('[data-as-eye]').forEach(b=>b.addEventListener('click',()=>{const n=$(b.dataset.asEye),on=n.type==='password';n.type=on?'text':'password';b.textContent=on?'隐藏':'显示';b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'隐藏':'显示')+(view.querySelector('label[for="'+n.id+'"]')?.textContent||'密码'));}));
window.addEventListener('pagehide',clearAll);window.AnimoAccountSecurity={open,close};
})();
