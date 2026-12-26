/* Ánimo companions • original, articulated vector illustrations. No dependencies, calls, storage or account reads. */
(()=>{'use strict';
const variants={
 toro:{name:'Tomás',cn:'小牛',person:'勇气派',greet:'¡Ánimo!',translation:'¡Ánimo! · 给自己一点勇气',say:['¡Tú puedes!','¡Muy bien!','¡Olé!'],hue:'#D18B55'},
 gato:{name:'Luna',cn:'小猫',person:'专注派',greet:'¡Hola!',translation:'¡Hola! · 今天也读一点',say:['¡Qué bien!','¡Vamos!','¡Genial!'],hue:'#9A91C2'},
 conejo:{name:'Pipo',cn:'小兔',person:'活力派',greet:'¡Vamos!',translation:'¡Vamos! · 一小步也是进步',say:['¡Sigue así!','¡Bravo!','¡Eso es!'],hue:'#91B4C6'},
 llama:{name:'Lola',cn:'羊驼',person:'探索派',greet:'¡Buen viaje!',translation:'¡Buen viaje! · 一起探索世界',say:['¡Adelante!','¡Qué bonito!','¡Genial!'],hue:'#C79069'},
 loro:{name:'Paco',cn:'鹦鹉',person:'口语派',greet:'¡Habla!',translation:'¡Habla! · 大胆说出来',say:['¡Hola, amigo!','¡Muy bien!','¡Otra vez!'],hue:'#5C9E82'}
};
const query=new URLSearchParams(location.search).get('mascot');
if(query!=='on'&&!Object.hasOwn(variants,query))return;
let chosen=query==='on'?'toro':query;
const outline='stroke="#694439" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"';
const path=(d,f,s=outline)=>'<path d="'+d+'" fill="'+f+'" '+s+'/>';
const oval=(x,y,rx,ry,f,s='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" '+s+'/>';
const line=(d,c='#694439',w=2.3)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
const eyes=(x,y,x2,y2)=>'<g class="am-eyes">'+oval(x,y,3.8,5.4,'#392B2C')+oval(x2,y2,3.8,5.4,'#392B2C')+oval(x-1,y-2,1.2,1.5,'#FFF')+oval(x2-1,y2-2,1.2,1.5,'#FFF')+'</g>';
const cheeks=(x,y,x2,y2)=>oval(x,y,6.8,3.5,'#E9A49B')+oval(x2,y2,6.8,3.5,'#E9A49B');
const mark=(x,y)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Georgia,serif" font-size="11" font-weight="bold" fill="#FFF9E8">Ñ</text>';
const book=(x,y,fill)=>'<g transform="translate('+x+' '+y+')">'+path('M0 1Q12 -3 24 3Q36 -3 48 1V25Q36 22 24 28Q12 22 0 25Z',fill)+line('M24 3V28','#694439',1.6)+line('M5 8L17 10M5 14L17 16M31 10L43 8M31 16L43 14','#FFF9E8',1.4)+'</g>';
const art={
 toro:()=>[
  '<g class="am-tail">'+path('M119 125Q145 123 142 100L146 98Q153 119 137 131L118 133Z','#AC714D')+path('M143 102Q134 93 145 88Q154 91 146 103Z','#6F4638')+'</g>',
  path('M60 104Q48 121 55 146Q60 160 81 155L88 150Q105 162 120 150Q129 132 117 109Z','#E4B07C'),
  path('M57 141Q54 152 61 158L78 157L81 146Z','#755042')+path('M99 145L102 158L119 158Q124 151 121 142Z','#755042'),
  path('M51 48Q28 28 26 53Q23 67 48 71L62 60Z','#C88C5E')+path('M126 48Q151 28 153 53Q156 67 133 71L119 60Z','#C88C5E'),
  oval(42,53,10,6,'#F2B6A3')+oval(138,53,10,6,'#F2B6A3'),
  path('M64 44Q47 26 59 12Q59 30 76 33Z','#FFE6B5')+path('M116 44Q134 26 122 12Q121 30 104 33Z','#FFE6B5'),
  path('M51 53Q56 31 89 32Q123 31 132 55L136 88Q139 112 113 120Q86 130 59 115Q42 106 44 80Z','#F8D7A3'),
  path('M65 38Q50 46 50 66Q61 76 70 65Q76 54 91 34Z','#B77E56','')+path('M120 42Q134 50 133 70Q118 75 114 59Z','#B77E56',''),
  eyes(70,74,110,74)+cheeks(59,88,121,88),
  oval(90,100,32,19,'#F5B6AC',outline)+oval(80,99,3,4,'#9B6B5D')+oval(100,99,3,4,'#9B6B5D')+line('M84 107Q90 112 96 107'),
  path('M61 117Q88 128 119 116L109 133L91 144L75 132Z','#C94F3B')+line('M66 119Q90 133 113 119','#F4BF55',3)+mark(91,133)
 ].join(''),
 gato:()=>[
  '<g class="am-tail">'+path('M120 135Q154 146 155 117Q155 98 141 104Q140 114 146 117Q146 128 124 124Z','#A39AC7')+'</g>',
  path('M64 101Q52 123 60 146Q70 159 90 154Q109 159 124 147Q132 126 116 102Z','#C9C1DE'),
  oval(70,151,14,7,'#AA9AC7',outline)+oval(112,151,14,7,'#AA9AC7',outline),
  path('M50 66L47 26Q47 21 53 25L78 45Q91 39 104 45L132 25Q137 21 136 29L133 65Q142 81 135 99Q127 119 91 119Q55 119 47 99Q40 81 50 66Z','#CCC2DE'),
  path('M54 34L69 48L55 59Z','#E5AFAF','')+path('M128 34L112 48L129 59Z','#E5AFAF',''),
  path('M79 45Q90 52 91 66Q98 52 104 46Z','#9A91C2',''),
  oval(71,78,19,17,'#E9DFEF',outline)+oval(111,78,19,17,'#E9DFEF',outline)+line('M90 77Q91 75 92 77'),
  eyes(71,78,111,78)+cheeks(59,96,124,96),
  path('M85 94Q91 91 97 94L91 100Z','#A15D63','')+line('M91 100Q86 106 82 102M91 100Q96 106 100 102'),
  line('M49 91L34 86M48 98L32 99M134 91L148 86M134 98L150 99','#8A687C',1.5),
  book(67,124,'#775F9D')+oval(62,139,7,11,'#C9C1DE',outline)+oval(120,139,7,11,'#C9C1DE',outline)
 ].join(''),
 conejo:()=>[
  oval(128,139,13,13,'#F9F1E7',outline),
  path('M60 109Q50 127 57 146Q70 163 91 151Q110 162 124 147Q132 126 115 106Z','#F8F0E3'),
  oval(70,151,16,8,'#E6D7C9',outline)+oval(112,151,16,8,'#E6D7C9',outline),
  path('M63 62Q39 39 45 12Q49 0 59 10Q75 26 79 58Z','#F8F0E3')+path('M107 58Q107 31 123 13Q132 3 137 18Q140 45 121 65Z','#F8F0E3'),
  path('M59 20Q50 13 53 31Q54 47 68 55Z','#E8ACA9','')+path('M127 20Q135 17 129 36Q125 50 117 56Z','#E8ACA9',''),
  path('M48 76Q52 57 90 56Q126 57 134 77Q144 105 119 118Q89 129 62 117Q39 106 48 76Z','#F8F0E3'),
  eyes(72,86,109,86)+cheeks(58,99,124,99)+path('M86 101L96 101L91 106Z','#AA6F73','')+line('M91 106Q88 111 84 108M91 106Q96 111 99 108'),
  path('M59 118Q90 129 124 118L121 130Q92 140 61 130Z','#89ADBF')+path('M109 130L127 146L114 152L103 135Z','#89ADBF')+mark(91,132),
  path('M53 139L42 113L47 109L62 135Z','#E8B239')+path('M42 113L39 105L47 109Z','#694439')+oval(61,138,8,10,'#F8F0E3',outline)
 ].join(''),
 llama:()=>[
  '<g class="am-tail">'+path('M55 121Q35 106 30 119Q27 132 47 132Z','#EAD9BB')+'</g>',
  path('M54 114Q53 103 70 101L104 101Q125 107 126 128Q124 146 109 149L62 147Q45 143 45 128Z','#EAD9BB'),
  path('M59 142V157H70L74 143Z','#D0AA83')+path('M101 143L105 157H116L117 143Z','#D0AA83'),
  path('M94 112L92 56Q93 43 107 43Q123 42 127 60L121 123Z','#EAD9BB'),
  path('M98 46Q82 21 89 8Q96 1 103 17L110 44Z','#EAD9BB')+path('M116 45Q122 17 134 14Q143 16 137 30L128 50Z','#EAD9BB'),
  path('M95 15L103 39L99 41Q90 24 95 15Z','#D9A28D','')+path('M132 21L126 43L122 42Q124 29 132 21Z','#D9A28D',''),
  path('M89 48Q80 43 87 37Q86 26 99 31Q108 23 116 33Q128 27 133 38Q144 39 139 50Q148 58 142 71Q142 86 128 88Q118 99 107 90Q94 91 89 81Q75 77 80 65Q74 55 89 48Z','#F5E8CD'),
  eyes(101,62,125,62)+cheeks(92,74,134,74)+oval(116,79,14,10,'#C7A181',outline)+line('M111 78L115 80L120 78M115 80L115 84'),
  path('M49 116Q72 110 91 115L89 137Q70 143 48 134Z','#B74F3D')+path('M50 122L89 122V130L50 130Z','#EAB34D','')+line('M55 135V141M64 136V142M73 136V142M82 135V141','#A0533C',2)+mark(70,130),
  line('M97 98L121 99','#B74F3D',3)
 ].join(''),
 loro:()=>[
  '<g class="am-tail">'+path('M67 112L45 158L70 146L84 120Z','#3B7C6C')+path('M83 119L67 162L92 147L99 122Z','#E1AA45')+'</g>',
  path('M60 83Q41 108 57 136Q71 153 103 143Q125 134 129 105L118 78Z','#68A98B'),
  path('M61 90Q43 111 56 133Q67 141 86 128Q93 111 81 93Z','#3F8F7A')+line('M59 119L78 111M62 128L80 119','#A5C9B0',2.1),
  path('M97 93Q123 90 128 118Q124 133 107 139Q96 126 97 93Z','#F0C55F'),
  path('M67 49Q66 31 78 15Q90 20 88 38Q103 18 112 27L110 45Z','#C94F3B'),
  path('M61 57Q70 39 96 40Q124 41 134 64Q141 81 127 98Q111 109 88 101Q63 96 59 82Z','#77B29A'),
  path('M82 55Q98 46 111 56Q127 52 130 68Q136 82 121 93Q104 98 91 90Q73 86 74 71Q75 61 82 55Z','#FFF1D0',''),
  eyes(91,69,115,69)+cheeks(82,81,125,81),
  path('M103 78Q118 76 124 84Q123 98 109 100L100 94L107 89L96 85Z','#E8AE41')+line('M107 89L118 87','#9D6A37',1.8),
  line('M80 143L77 151L68 154M77 151L85 155M110 143L111 151L102 155M111 151L119 154','#805A38',3),
  path('M94 120Q108 115 121 118L118 135L106 140L96 132Z','#C94F3B')+mark(108,132)
 ].join('')
};
const graphic=id=>'<svg viewBox="0 0 180 174" aria-hidden="true" focusable="false"><g class="am-idle">'+art[id]()+'</g></svg>';
const messages=['太棒啦！','继续加油！','做得好！'];
class Companion extends HTMLElement{
 connectedCallback(){
  if(this._ready)return;this._ready=true;
  this.innerHTML='<section class="am-card" aria-label="Ánimo 学习伙伴候选" data-state="idle"><div class="am-stage"><button class="am-button" type="button"><span class="am-shadow"></span><span class="am-sprite"></span><span class="am-spark" aria-hidden="true">✦ <span>✧</span></span></button></div><div class="am-copy"><div class="am-kicker">TU COMPAÑERO · 伙伴试选</div><div class="am-name"><b></b><small></small></div><div class="am-phrase" role="status" aria-live="polite" aria-atomic="true"><strong></strong><span></span></div><div class="am-choicebox" role="group" aria-label="选择吉祥物">'+Object.entries(variants).map(([k,v])=>'<button type="button" class="am-choice" data-variant="'+k+'" aria-pressed="false">'+v.cn+'</button>').join('')+'</div><div class="am-hint">轻点伙伴 · 点击、触摸或 Enter / 空格</div></div></section>';
  this.card=this.querySelector('.am-card');this.sprite=this.querySelector('.am-sprite');this.jumpButton=this.querySelector('.am-button');
  this.choicebox=this.querySelector('.am-choicebox');this.motion=matchMedia('(prefers-reduced-motion: reduce)');this.pending=0;this.count=0;
  this.motionChanged=()=>{this.stop();this.card.dataset.state='idle'};this.motion.addEventListener?.('change',this.motionChanged);
  this.jumpButton.addEventListener('click',()=>this.enqueue());
  this.choicebox.addEventListener('click',e=>{const button=e.target.closest('button[data-variant]');if(button){chosen=button.dataset.variant;document.querySelectorAll('animo-mascot').forEach(el=>el._ready&&el.select(chosen));}});
  this.select(chosen);
 }
 disconnectedCallback(){this.stop();this.motion?.removeEventListener?.('change',this.motionChanged);this._ready=false;}
 stop(){clearTimeout(this.feedbackTimer);clearTimeout(this.landTimer);this.pending=0;this.active=false;if(this.anim){this.anim.onfinish=null;this.anim.cancel();this.anim=null;}this.card&&(this.card.dataset.state='idle');}
 select(id){
  this.stop();this.id=id;this.count=0;const v=variants[id];
  this.sprite.innerHTML=graphic(id);this.card.dataset.variant=id;this.card.dataset.jumps='0';
  this.querySelector('.am-name b').textContent=v.name;this.querySelector('.am-name small').textContent=v.cn+' · '+v.person;
  this.querySelector('.am-phrase strong').textContent=v.greet;this.querySelector('.am-phrase span').textContent=v.translation.split(' · ')[1];
  this.jumpButton.setAttribute('aria-label','让'+v.name+' '+v.cn+'跳一下');
  this.choicebox.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.variant===id)));
 }
 feedback(){const v=variants[this.id],i=(this.count-1)%v.say.length;this.querySelector('.am-phrase strong').textContent=v.say[i];this.querySelector('.am-phrase span').textContent=messages[i];clearTimeout(this.feedbackTimer);this.feedbackTimer=setTimeout(()=>{this.querySelector('.am-phrase strong').textContent=v.greet;this.querySelector('.am-phrase span').textContent=v.translation.split(' · ')[1];},2200);}
 enqueue(){
  if(this.motion.matches||typeof this.sprite.animate!=='function'){this.count++;this.card.dataset.jumps=String(this.count);this.feedback();this.card.dataset.state='land';clearTimeout(this.landTimer);this.landTimer=setTimeout(()=>this.card.dataset.state='idle',300);return;}
  // Queue at most two extra jumps; no animation restart mid-air, no unbounded spam.
  if(this.active){this.pending=Math.min(2,this.pending+1);return;}this.jump();
 }
 jump(){
  this.active=true;this.count++;this.card.dataset.jumps=String(this.count);this.feedback();this.card.dataset.state='jump';
  const anim=this.sprite.animate([
    {transform:'translateY(0) scale(1,1)',offset:0},
    {transform:'translateY(2px) scale(1.09,.91)',offset:.12},
    {transform:'translateY(-32px) scale(.94,1.06)',offset:.43},
    {transform:'translateY(-25px) scale(.97,1.03)',offset:.60},
    {transform:'translateY(0) scale(1.1,.9)',offset:.88},
    {transform:'translateY(0) scale(1,1)',offset:1}
   ],{duration:580,easing:'ease-in-out',fill:'none'});
  this.anim=anim;anim.onfinish=()=>{if(this.anim!==anim)return;this.anim=null;this.card.dataset.state='land';this.landTimer=setTimeout(()=>{this.card.dataset.state='idle';this.active=false;if(this.pending>0){this.pending--;this.jump();}},110);};
 }
}
customElements.define('animo-mascot',Companion);
window.__animoMascotMarkup=()=>'<animo-mascot></animo-mascot>';
})();
