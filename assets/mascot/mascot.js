/* Ánimo companions • original, articulated vector illustrations. No dependencies, calls, storage or account reads. */
(()=>{'use strict';
const variants={
 toro:{group:'cow',label:'红领小牛',name:'Tomás',cn:'Q版牛',person:'勇气派',greet:'¡Ánimo!',translation:'¡Ánimo! · 给自己一点勇气',say:['¡Tú puedes!','¡Muy bien!','¡Olé!'],hue:'#D18B55'},
 gato:{group:'cat',label:'阅读猫',name:'Luna',cn:'小猫',person:'专注派',greet:'¡Hola!',translation:'¡Hola! · 今天也读一点',say:['¡Qué bien!','¡Vamos!','¡Genial!'],hue:'#9A91C2'},
 conejo:{group:'rabbit',label:'跳跳兔',name:'Pipo',cn:'小兔',person:'活力派',greet:'¡Vamos!',translation:'¡Vamos! · 一小步也是进步',say:['¡Sigue así!','¡Bravo!','¡Eso es!'],hue:'#91B4C6'},
 llama:{group:'llama',label:'旅行羊驼',name:'Lola',cn:'羊驼',person:'探索派',greet:'¡Buen viaje!',translation:'¡Buen viaje! · 一起探索世界',say:['¡Adelante!','¡Qué bonito!','¡Genial!'],hue:'#C79069'},
 loro:{group:'parrot',label:'青羽鹦鹉',name:'Paco',cn:'鹦鹉',person:'口语派',greet:'¡Habla!',translation:'¡Habla! · 大胆说出来',say:['¡Hola, amigo!','¡Muy bien!','¡Otra vez!'],hue:'#5C9E82'},
 toro2:{group:'cow',label:'云朵奶牛',name:'Nube',cn:'奶牛',person:'温柔派',greet:'¡Tranquilo!',translation:'¡Tranquilo! · 慢慢学就好',say:['¡Qué bien!','¡Sin prisa!','¡Muy bien!']},
 toro3:{group:'cow',label:'橘棕山牛',name:'Bruno',cn:'山牛',person:'坚定派',greet:'¡Adelante!',translation:'¡Adelante! · 不怕困难',say:['¡Puedes!','¡Vamos!','¡Bravo!']},
 loro2:{group:'parrot',label:'红金金刚',name:'Sol',cn:'金刚鹦鹉',person:'热情派',greet:'¡Hola, mundo!',translation:'¡Hola, mundo! · 勇敢打招呼',say:['¡Olé!','¡Excelente!','¡Otra vez!']},
 loro3:{group:'parrot',label:'柠檬玄凤',name:'Milo',cn:'玄凤鹦鹉',person:'好奇派',greet:'¡Escucha!',translation:'¡Escucha! · 听见新的世界',say:['¡Qué bien!','¡Repite!','¡Genial!']},
 gaviota:{group:'gull',label:'海风小鸥',name:'Brisa',cn:'海鸥',person:'自由派',greet:'¡Buen viaje!',translation:'¡Buen viaje! · 随风探索',say:['¡Vuela!','¡Vamos!','¡Qué bien!']},
 gaviota2:{group:'gull',label:'港口水手',name:'Mar',cn:'海鸥',person:'机灵派',greet:'¡Hola, capitán!',translation:'¡Hola, capitán! · 出发吧',say:['¡A bordo!','¡Muy bien!','¡Olé!']},
 gaviota3:{group:'gull',label:'展开翅膀',name:'Nerea',cn:'海鸥',person:'勇敢派',greet:'¡A volar!',translation:'¡A volar! · 向目标起飞',say:['¡Adelante!','¡Bravo!','¡Tú puedes!']}

};
const query=new URLSearchParams(location.search).get('mascot');
if(query!=='on'&&!Object.hasOwn(variants,query))return;
let chosen=query==='on'?'toro':query;
const groups={cow:'牛',parrot:'鹦鹉',gull:'海鸥',cat:'猫',rabbit:'兔',llama:'羊驼'};
const groupChoices=g=>Object.entries(variants).filter(([k,v])=>v.group===g);
const remembered={};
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
Object.assign(art,{
 toro2:()=>[
 '<g class="am-tail">'+path('M119 132Q148 136 143 112L148 111Q159 137 123 143Z','#B6ACBA')+oval(146,111,6,9,'#717181',outline)+'</g>',
 path('M60 103Q44 128 58 149Q75 162 94 154Q111 163 126 148Q134 127 117 104Z','#F9F6ED'),oval(67,151,15,8,'#7F7985',outline),oval(116,151,15,8,'#7F7985',outline),
 path('M50 52Q29 37 20 52Q17 67 47 77L65 64Z','#F9F6ED'),path('M127 52Q153 38 161 52Q165 69 135 76L118 64Z','#F9F6ED'),
 oval(40,57,13,7,'#E9B6BA'),oval(140,57,13,7,'#E9B6BA'),
 path('M64 42Q53 29 65 17Q67 29 79 35Z','#E9C78E'),path('M116 42Q127 29 115 17Q113 29 101 35Z','#E9C78E'),
 path('M43 76Q39 50 62 41Q84 29 111 36Q137 42 139 69L138 100Q136 121 110 127Q81 135 55 120Q40 108 43 76Z','#FAF8F1'),
 path('M46 63Q56 37 78 40Q89 47 78 58Q78 73 62 78Q50 81 46 63Z','#797482',''),
 path('M117 43Q134 48 139 65Q127 72 115 60Z','#797482',''),
 eyes(70,80,110,80)+cheeks(57,94,124,94),
 oval(91,108,34,18,'#EFB7B9',outline)+oval(80,106,3.5,4.5,'#93676D')+oval(103,106,3.5,4.5,'#93676D')+line('M85 114Q91 119 97 114'),
 path('M84 126L64 120Q57 125 62 138L84 134Z','#8FA8C6')+path('M96 126L117 120Q124 125 119 138L96 134Z','#8FA8C6')+oval(90,130,7,6,'#E9B34D',outline)
 ].join(''),
 toro3:()=>[
 '<g class="am-tail">'+path('M123 124Q145 121 141 98L147 96Q155 126 129 135Z','#9C6746')+path('M141 103Q136 92 147 90Q151 97 146 105Z','#644539')+'</g>',
 path('M51 105Q43 121 50 143Q59 163 82 153L95 151Q120 161 131 141Q139 120 121 104Z','#AA6745'),
 path('M52 141L52 155L72 158L80 149Z','#795143')+path('M105 147L112 158L132 154L129 140Z','#795143'),
 path('M49 54Q27 20 17 40Q13 64 38 70L60 65Z','#E6B37E')+path('M131 54Q153 20 163 40Q167 64 142 70L120 65Z','#E6B37E'),
 path('M59 49Q24 37 30 12Q39 32 74 31Z','#F0D6A8')+path('M123 49Q157 37 150 12Q141 32 107 31Z','#F0D6A8'),
 path('M43 73Q40 51 60 43Q61 34 74 39Q85 25 96 38Q110 30 120 42Q137 46 138 70L142 94Q141 120 118 128Q89 138 61 125Q40 116 43 73Z','#C88455'),
 path('M62 45Q72 31 87 43Q98 31 118 43L111 54Q96 50 91 64Q84 50 72 56Z','#8D523B',''),
 eyes(69,80,112,80)+line('M61 70L77 68M103 68L120 70','#694439',2.2)+cheeks(58,95,124,95),
 oval(90,108,35,20,'#E3AE8C',outline)+oval(79,107,4,5,'#8F604A')+oval(103,107,4,5,'#8F604A')+line('M83 116Q90 120 97 116'),
 path('M64 126L81 145L91 138L100 145L118 126L112 137L91 152L68 138Z','#6F8C8B')+oval(91,139,8,8,'#E7B354',outline)+mark(91,143)
 ].join(''),
 loro2:()=>[
 '<g class="am-tail">'+path('M63 103L24 154L54 145L84 112Z','#426FAD')+path('M80 112L45 167L83 148L97 116Z','#E8AD45')+'</g>',
 path('M59 84Q42 111 60 138Q83 154 108 139Q136 122 127 91Z','#DC7054'),
 path('M64 85Q42 103 55 125Q63 141 83 134Q103 118 98 97Z','#E7B24C')+path('M52 111Q45 132 65 142Q79 142 89 131L70 122Z','#457CAD'),
 path('M63 50Q72 30 100 34Q125 35 135 60Q147 79 129 97Q111 113 87 104Q58 96 58 73Z','#D85D4D'),
 path('M78 50Q90 42 105 50Q119 44 129 58Q137 75 123 88Q103 96 83 84Q69 70 78 50Z','#FFF4DE',''),
 eyes(91,64,119,64)+cheeks(82,77,128,77),
 path('M109 75Q137 64 140 82Q140 95 126 103L116 98L124 86L108 86Z','#D7BF8D')+path('M124 86Q135 85 140 82Q139 96 126 103L120 98Z','#66504B'),
 line('M75 140L74 150L63 153M74 150L82 153M111 139L116 150L106 154M116 150L125 152','#805A38',3),
 path('M96 112L120 109L120 131L107 139L96 131Z','#3D78A4')+mark(108,128)
 ].join(''),
 loro3:()=>[
 '<g class="am-tail">'+path('M68 111L47 165L69 148L87 117Z','#A5A5AD')+path('M86 115L72 165L94 149L104 118Z','#E4D472')+'</g>',
 path('M55 86Q43 109 58 138Q77 154 104 143Q127 137 128 111L118 88Z','#D6D3CF'),
 path('M60 95Q45 115 60 136Q73 145 91 128L89 104Z','#A9A9B4')+path('M65 114Q73 126 84 120L85 131Q70 144 61 132Z','#F3F0DC',''),
 path('M83 46Q65 12 91 5Q95 24 103 36Q108 10 121 12Q126 30 113 45Z','#E8CF70'),
 path('M57 60Q67 38 95 38Q125 38 135 62Q144 90 121 104Q92 116 66 99Q47 83 57 60Z','#F7E6A2'),
 eyes(76,75,113,75)+oval(64,88,10,8,'#E68F59')+oval(126,88,10,8,'#E68F59'),
 path('M91 82Q105 75 111 86L99 99L91 92Z','#C9B48E')+line('M98 92L107 87','#8D785C',1.7),
 line('M73 142L73 152L65 155M73 152L82 155M111 143L114 152L104 155M114 152L122 155','#92775F',3),
 path('M108 117L124 114L124 130L115 135L108 129Z','#98A47A')+mark(116,128)
 ].join(''),
 gaviota:()=>[
 '<g class="am-tail">'+path('M64 111L32 129L46 138L72 132Z','#A1A8B1')+'</g>',
 path('M54 83Q45 103 51 125Q61 145 91 146Q122 148 134 124Q139 102 122 86Z','#FAFAF7'),
 path('M64 99Q42 99 35 119Q52 142 84 132L101 113Q79 104 64 99Z','#ACB6C0')+path('M41 121L35 119Q52 142 66 136L58 127Z','#59606C'),
 path('M60 54Q70 33 96 36Q126 35 137 61Q149 85 129 99Q111 111 84 104Q58 96 55 76Z','#FCFAF2'),
 eyes(83,72,116,72)+cheeks(72,87,128,87),
 path('M103 81Q120 77 153 84L149 93L117 94L105 89Z','#EDB34D')+line('M108 88L149 89','#A36F39',1.8)+oval(145,87,2,1.4,'#9B673E'),
 path('M83 143L81 151L65 156Q79 160 92 155L93 145Z','#E6B266')+path('M109 144L111 152L126 157Q112 161 100 156L99 145Z','#E6B266'),
 path('M74 105Q94 114 116 104L111 116L94 123L79 116Z','#7AA3B2')+mark(95,116)
 ].join(''),
 gaviota2:()=>[
 '<g class="am-tail">'+path('M64 110L28 129L44 139L70 132Z','#879DAE')+'</g>',
 path('M52 86Q39 105 50 130Q66 151 93 148Q124 148 135 125Q142 103 123 88Z','#F8F7F0'),
 path('M62 98Q38 107 37 122Q53 143 87 133L105 113Z','#9EABB9')+path('M39 124Q53 141 66 138L56 129Z','#5F6575'),
 path('M56 57Q65 36 94 34Q124 33 137 57Q150 86 128 100Q108 108 84 104Q55 95 53 72Z','#F9F6EE'),
 path('M62 53L58 37Q77 13 101 19Q128 20 140 38L133 54Z','#E3EAF0')+path('M58 41Q96 31 140 41L135 53Q96 46 61 54Z','#325E83')+oval(100,35,10,8,'#D4A74E',outline)+line('M100 29V40M95 34H105','#FFF7E4',1.6),
 eyes(80,72,116,72)+cheeks(68,88,129,88),
 path('M102 81Q127 77 156 84L150 94L117 95L105 89Z','#DDA754')+line('M108 88L151 89','#9C713E',1.8),
 path('M80 143L78 152L62 158Q76 161 90 156L92 145Z','#DDAA76')+path('M108 143L110 152L127 157Q113 161 100 156L99 145Z','#DDAA76'),
 path('M71 104L94 119L119 103L115 121L94 131L76 121Z','#345E82')+line('M76 106L94 123L115 107','#FAE8C9',2.1)+mark(94,128)
 ].join(''),
 gaviota3:()=>[
 '<g class="am-tail">'+path('M72 122L54 156L81 148L98 122Z','#A6B1BC')+'</g>',
 path('M64 85Q42 112 63 140Q81 152 110 144Q135 131 127 102Z','#FAF8ED'),
 path('M68 100Q45 93 18 64Q13 57 7 64Q4 76 15 92Q28 115 58 125L84 115Z','#C0CAD1')+path('M7 64Q1 79 15 94L25 102L22 87Z','#6A727C')+line('M19 79Q39 107 66 112','#F9F9F7',2),
 path('M113 101Q138 91 161 62Q169 56 174 64Q179 79 165 94Q149 115 121 126L103 114Z','#C0CAD1')+path('M173 63Q180 78 165 95L155 103L159 87Z','#6A727C')+line('M161 79Q144 107 120 113','#F9F9F7',2),
 path('M56 57Q68 34 96 34Q128 35 139 60Q149 85 128 101Q108 112 83 105Q51 97 54 72Z','#F8F6EC'),
 path('M74 45Q96 33 121 44L113 51L98 44L84 51Z','#E3DFD2',''),
 eyes(78,74,116,74)+cheeks(67,89,129,89),
 path('M101 83Q124 79 153 85L148 95L115 96L104 90Z','#F0BC56')+line('M109 90L149 90','#9F703D',1.8),
 path('M80 142L78 152L62 157Q76 161 90 156L92 145Z','#E0AD62')+path('M108 144L110 153L125 158Q112 161 100 156L99 146Z','#E0AD62'),
 path('M78 109Q97 116 115 108L110 127L95 132L81 124Z','#D57867')+mark(96,124)
 ].join('')
});
/* Each illustration uses local, unique radial paint servers, not raster stickers. */
let serial=0;
function graphic(id){
 const uid='amg'+(++serial)+'-';const paints=new Map();
 const mix=(hex,to,f)=>'#'+hex.slice(1).match(/../g).map((n,i)=>Math.round(parseInt(n,16)*(1-f)+to[i]*f).toString(16).padStart(2,'0')).join('');
 const raw=art[id]().replace(/fill="(#[A-Fa-f0-9]{6})"/g,(m,c)=>{
  if(['#392B2C','#FFF9E8'].includes(c))return m;
  if(!paints.has(c))paints.set(c,uid+paints.size);
  return 'fill="url(#'+paints.get(c)+')"';
 });
 const defs=[...paints].map(([c,k])=>'<radialGradient id="'+k+'" cx="34%" cy="23%" r="82%" fx="29%" fy="19%"><stop stop-color="'+mix(c,[255,255,255],.56)+'" offset="0"/><stop stop-color="'+mix(c,[255,249,235],.15)+'" offset=".41"/><stop stop-color="'+c+'" offset=".69"/><stop stop-color="'+mix(c,[66,38,32],.27)+'" offset="1"/></radialGradient>').join('');
 return '<svg viewBox="0 0 180 174" aria-hidden="true" focusable="false"><defs>'+defs+'</defs><g class="am-idle">'+raw+'</g></svg>';
}
const messages=['太棒啦！','继续加油！','做得好！'];
class Companion extends HTMLElement{
 connectedCallback(){
  if(this._ready)return;this._ready=true;
  this.innerHTML='<section class="am-card" aria-label="Ánimo 学习伙伴候选" data-state="idle"><div class="am-stage"><button class="am-button" type="button"><span class="am-shadow"></span><span class="am-sprite"></span><span class="am-spark" aria-hidden="true">✦ <span>✧</span></span></button></div><div class="am-copy"><div class="am-kicker">TU COMPAÑERO · 伙伴试选</div><div class="am-name"><b></b><small></small></div><div class="am-phrase" role="status" aria-live="polite" aria-atomic="true"><strong></strong><span></span></div><div class="am-controls"><div class="am-groupbox" role="group" aria-label="选择动物">'+Object.entries(groups).map(([k,v])=>'<button type="button" class="am-choice" data-group="'+k+'" aria-pressed="false">'+v+'</button>').join('')+'</div><div class="am-choicebox" role="group" aria-label="选择同种动物造型"></div></div><div class="am-hint">轻点伙伴 · 点击、触摸或 Enter / 空格</div></div></section>';
  this.card=this.querySelector('.am-card');this.sprite=this.querySelector('.am-sprite');this.jumpButton=this.querySelector('.am-button');
  this.choicebox=this.querySelector('.am-choicebox');this.groupbox=this.querySelector('.am-groupbox');this.motion=matchMedia('(prefers-reduced-motion: reduce)');this.pending=0;this.count=0;
  this.motionChanged=()=>{this.stop();this.card.dataset.state='idle'};this.motion.addEventListener?.('change',this.motionChanged);
  this.jumpButton.addEventListener('click',()=>this.enqueue());
  this.choicebox.addEventListener('click',e=>{const b=e.target.closest('button[data-variant]');if(b){chosen=b.dataset.variant;remembered[variants[chosen].group]=chosen;document.querySelectorAll('animo-mascot').forEach(el=>el._ready&&el.select(chosen));this.choicebox.querySelector('[data-variant="'+chosen+'"]')?.focus({preventScroll:true});}});
  this.groupbox.addEventListener('click',e=>{const b=e.target.closest('button[data-group]');if(b){const g=b.dataset.group;chosen=remembered[g]||groupChoices(g)[0][0];document.querySelectorAll('animo-mascot').forEach(el=>el._ready&&el.select(chosen));}});
  this.select(chosen);
 }
 disconnectedCallback(){queueMicrotask(()=>{if(this.isConnected)return;this.stop();this.motion?.removeEventListener?.('change',this.motionChanged);this._ready=false;});}
 stop(){clearTimeout(this.feedbackTimer);clearTimeout(this.landTimer);this.pending=0;this.active=false;if(this.anim){this.anim.onfinish=null;this.anim.cancel();this.anim=null;}this.card&&(this.card.dataset.state='idle');}
 select(id){
  this.stop();this.id=id;this.count=0;const v=variants[id];
  this.sprite.innerHTML=graphic(id);this.card.dataset.variant=id;this.card.dataset.jumps='0';
  this.querySelector('.am-name b').textContent=v.name;this.querySelector('.am-name small').textContent=v.cn+' · '+v.person;
  this.querySelector('.am-phrase strong').textContent=v.greet;this.querySelector('.am-phrase span').textContent=v.translation.split(' · ')[1];
  this.jumpButton.setAttribute('aria-label','让'+v.name+' '+v.cn+'跳一下');
  this.groupbox.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===v.group)));
  if(this.choicebox.dataset.group!==v.group){this.choicebox.dataset.group=v.group;this.choicebox.innerHTML=groupChoices(v.group).map(([k,o])=>'<button type="button" class="am-choice" data-variant="'+k+'" aria-pressed="false">'+o.label+'</button>').join('');}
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
