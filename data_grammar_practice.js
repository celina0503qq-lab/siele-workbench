/* data_grammar_practice.js — 语法配套练习题（WP8 外链，自 index.html v98.81 内嵌段拆出，内容逐字未改）
   含 GRAMMAR_PRACTICE 本体与 7 组追加题赋值。进入语法页时由 ensureIndexData('grammar') 按需加载。 */

// ===== GRAMMAR PRACTICE QUESTIONS (语法配套练习) =====
const GRAMMAR_PRACTICE = {
  'Ser vs. Estar': [
    {q:'Yo ___ estudiante de español.', opts:['soy','estoy','es','estar'], ans:0, fb:'表身份用ser: soy estudiante'},
    {q:'Ella ___ muy cansada hoy.', opts:['es','está','ser','estar'], ans:1, fb:'表暂时状态用estar: está cansada'},
    {q:'La fiesta ___ en mi casa.', opts:['es','está','ser','estar'], ans:0, fb:'事件地点用ser: es en mi casa'},
    {q:'¿___ usted de Madrid?', opts:['Es','Está','Ser','Estar'], ans:0, fb:'问出处用ser: ¿Es de Madrid?'},
    {q:'La sopa ___ fría.', opts:['es','está','ser','estar'], ans:1, fb:'食物温度状态用estar: está fría'},
  ],
  'Presente de indicativo': [
    {q:'Nosotros ___ en Barcelona.', opts:['vivo','vives','vivimos','viven'], ans:2, fb:'nosotros→vivimos'},
    {q:'¿___ tú español?', opts:['Hablas','Habla','Hablan','Hablar'], ans:0, fb:'tú→hablas'},
    {q:'Mis padres ___ mucho.', opts:['trabaja','trabajas','trabajan','trabajar'], ans:2, fb:'ellos→trabajan'},
    {q:'Yo ___ café por la mañana.', opts:['bebo','bebes','bebe','beben'], ans:0, fb:'yo→bebo'},
  ],
  'Pretérito indefinido': [
    {q:'Ayer ___ al cine.', opts:['voy','fui','iba','iré'], ans:1, fb:'ayer + 完成动作→fui (简单过去时)'},
    {q:'El año pasado ___ a España.', opts:['viajo','viajé','viajaba','viajaré'], ans:1, fb:'el año pasado→viajé'},
    {q:'¿___ tú la película anoche?', opts:['Ves','Viste','Veías','Verás'], ans:1, fb:'anoche→viste'},
  ],
  'Pretérito imperfecto': [
    {q:'Cuando ___ niño, jugaba en el parque.', opts:['soy','fui','era','seré'], ans:2, fb:'过去背景描述→era (过去未完成时)'},
    {q:'Todos los días ___ al colegio.', opts:['fui','iba','voy','iré'], ans:1, fb:'过去习惯→iba'},
    {q:'Hacía sol y ___ buen tiempo.', opts:['hizo','hacía','hace','hará'], ans:1, fb:'过去状态描述→hacía'},
  ],
  'Por vs. Para': [
    {q:'Compro un regalo ___ ti.', opts:['por','para','a','de'], ans:1, fb:'接收者→para'},
    {q:'Viajo ___ trabajo.', opts:['por','para','a','de'], ans:0, fb:'原因→por'},
    {q:'Estudio ___ aprobar el examen.', opts:['por','para','a','de'], ans:1, fb:'目的→para'},
    {q:'El libro es ___ Juan.', opts:['por','para','a','de'], ans:1, fb:'给某人→para'},
  ],
  'Futuro simple': [
    {q:'Mañana ___ al dentista.', opts:['voy','fui','iré','iba'], ans:2, fb:'mañana→iré (将来时)'},
    {q:'¿Qué ___ a hacer este fin de semana?', opts:['vas','viste','irás','ibas'], ans:2, fb:'询问未来计划→irás'},
  ],
  'Gustar y similares': [
    {q:'Me ___ los libros.', opts:['gusta','gustan','gustas','gusto'], ans:1, fb:'复数主语→gustan'},
    {q:'A ella le ___ el café.', opts:['gusta','gustan','gustas','gusto'], ans:0, fb:'单数主语→gusta'},
    {q:'Me ___ las pelícias de terror.', opts:['encanta','encantan','encantas','encanto'], ans:1, fb:'复数→encantan'},
  ],
  'Indefinido vs. Imperfecto': [
    {q:'___ llovía cuando salí de casa.', opts:['Ayer','Cuando','Mientras','Entonces'], ans:1, fb:'背景用imperfecto, 动作用indefinido: Cuando llovía...salí'},
    {q:'Mientras yo ___, mi hermano leía.', opts:['cocino','cociné','cocinaba','cocinaré'], ans:2, fb:'mientras + 同时进行→cocinaba (imperfecto)'},
  ],
  'Subjuntivo presente': [
    {q:'Es importante que ___ español.', opts:['estudias','estudie','estudiar','estudiabas'], ans:1, fb:'es importante que + 虚拟式: estudie'},
    {q:'Quiero que ___ a mi fiesta.', opts:['vienes','venga','vendrás','venías'], ans:1, fb:'querer que + 虚拟式: venga'},
    {q:'Ojalá ___ buen tiempo mañana.', opts:['hace','haga','hará','hacía'], ans:1, fb:'ojalá + 虚拟式: haga'},
  ],
  'Condicional simple': [
    {q:'Si tuviera dinero, ___ un coche.', opts:['compro','compré','compraría','compraba'], ans:2, fb:'条件式→compraría'},
    {q:'Me ___ ir de vacaciones.', opts:['gustaría','gusta','gustó','gustaba'], ans:0, fb:'me gustaría (条件式: 我想要)'},
  ],
  "Números cardinales": [{q:"Tengo ___ libro.", opts:["un", "una", "uno", "unos"], ans:0, fb:"阳性单数名词前 uno→un"},{q:"El libro cuesta ___ euros.", opts:["cien", "ciento", "cienes", "cientas"], ans:0, fb:"名词前 100 用 cien"},{q:"Hay ___ casas.", opts:["doscientos", "doscientas", "doscientos de", "doscientes"], ans:1, fb:"阴性复数 doscientas casas"}],
  "La hora y las fechas": [{q:"___ las tres de la tarde.", opts:["Es", "Son", "Está", "Están"], ans:1, fb:"复数时间用 Son las"},{q:"Es ___ una de la noche.", opts:["las", "la", "los", "el"], ans:1, fb:"一点用 Es la una"},{q:"Hoy es ___ 14 de agosto.", opts:["el", "la", "los", "las"], ans:0, fb:"日期格式 el + 数词"}],
  "Verbos de cambio": [{q:"Se ___ nervioso antes del examen.", opts:["puso", "hizo", "volvió", "llegó"], ans:0, fb:"暂时情绪变化用 ponerse"},{q:"Se ___ rico con su negocio.", opts:["puso", "hizo", "volvió", "llegó"], ans:1, fb:"努力达成用 hacerse"},{q:"Se ___ loco de alegría.", opts:["puso", "hizo", "volvió", "llegó"], ans:2, fb:"重大变化用 volverse"}],
  "Por qué / porque / porqué / por que": [{q:"¿___ no viniste ayer?", opts:["Porque", "Por qué", "Porqué", "Por que"], ans:1, fb:"疑问\"为什么\"用 Por qué"},{q:"No vine ___ estaba enfermo.", opts:["porque", "por qué", "porqué", "por que"], ans:0, fb:"回答\"因为\"用 porque"},{q:"No entiendo el ___ de tu decisión.", opts:["porque", "por qué", "porqué", "por que"], ans:2, fb:"名词\"原因\"用 porqué"}],
  "Se accidental": [{q:"Se me ___ el vaso.", opts:["cayó", "cayeron", "caí", "cae"], ans:0, fb:"主语单数 el vaso→cayó"},{q:"Se me ___ las llaves.", opts:["cayó", "cayeron", "caí", "cae"], ans:1, fb:"主语复数 las llaves→cayeron"},{q:"Se le ___ el móvil.", opts:["rompió", "rompieron", "rompí", "rompe"], ans:0, fb:"主语单数 el móvil→rompió"}],
  "Lo neutro": [{q:"___ importante es estudiar.", opts:["Lo", "El", "La", "Los"], ans:0, fb:"中性抽象用 Lo + 形容词"},{q:"Me gusta ___ bueno de la vida.", opts:["lo", "el", "la", "los"], ans:0, fb:"lo bueno 抽象名词化"},{q:"___ difícil es empezar.", opts:["Lo", "El", "La", "Los"], ans:0, fb:"Lo difícil 抽象概念"}],
  "Verbos con preposición": [{q:"El éxito depende ___ esfuerzo.", opts:["del", "en", "con", "a"], ans:0, fb:"depender de→del"},{q:"El plan consiste ___ dos fases.", opts:["en", "de", "con", "a"], ans:0, fb:"consistir en"},{q:"Insistió ___ venir con nosotros.", opts:["en", "de", "con", "a"], ans:0, fb:"insistir en"}],
  "Perífrasis de gerundio avanzadas": [{q:"Llevo tres años ___ español.", opts:["estudiando", "estudio", "estudié", "estudiar"], ans:0, fb:"llevar + tiempo + gerundio"},{q:"Sigue ___ en la misma empresa.", opts:["trabajando", "trabaja", "trabajó", "trabajar"], ans:0, fb:"seguir + gerundio"},{q:"Anda ___ trabajo por toda la ciudad.", opts:["buscando", "busca", "buscó", "buscar"], ans:0, fb:"andar + gerundio 反复寻找"}],

};
// Additional practice questions for expanded grammar topics
/* v94.18 G1-G4：①修 9 处缺重音（compraría/tendré/tenía/harás/había×4/saldré/más/intentaré/tú）
   ②Pluscuamperfecto 两组 habia×2 重复选项去重 ③全部手写题补 lv（等级徽章）+exp（详解），
   渲染器对齐题库测验样式 */
GRAMMAR_PRACTICE['Verbos irregulares -o→ue'] = [
  {q:'Yo ___ hablar español.', opts:['puedo','podo','pudo','pueda'], ans:0, lv:'A2', fb:'poder: o→ue, yo→puedo',
   exp:'poder 是 o→ue 词干变化动词：重读音节的 o 变 ue（poder→puedo）。「会做某事」用 poder + 动词原形：Puedo hablar español. 注意 podo/pueda 都不存在（pueda 是虚拟式，此处用陈述式）。'},
  {q:'Ella ___ ocho horas cada noche.', opts:['duerme','dorme','durme','dormía siempre'], ans:0, lv:'A2', fb:'dormir: o→ue, ella→duerme',
   exp:'dormir 同为 o→ue 动词：duermo/duermes/duerme…（nosotros 变位不变形：dormimos）。每晚的习惯动作用陈述式现在时 duerme。'},
];
GRAMMAR_PRACTICE['Pretérito perfecto irregular'] = [
  {q:'He ___ la puerta.', opts:['abrido','abierto','abertado','abrado'], ans:1, lv:'A2', fb:'abrir→abierto (不规则过去分词)',
   exp:'abrir 的过去分词不规则：abierto（不是 abrido）。现在完成时结构 = he/has/ha… + 分词：He abierto la puerta. 同族：cubrir→cubierto, escribir→escrito, ver→visto, decir→dicho。'},
  {q:'¿Qué has ___ hoy?', opts:['hacido','hecho','haechado','hecido'], ans:1, lv:'A2', fb:'hacer→hecho (不规则过去分词)',
   exp:'hacer 的过去分词为 hecho（不是 hacido）。Has hecho hoy? = 你今天做了什么？同族高频：hacer→hecho、poner→puesto、ver→visto、volver→vuelto。'},
];
GRAMMAR_PRACTICE['Gerundio'] = [
  {q:'Estoy ___ ahora.', opts:['comer','comiendo','comerando','comido'], ans:1, lv:'A2', fb:'comer→comiendo (-er→-iendo)',
   exp:'estar + 副动词表正在进行：-er 动词去词尾加 -iendo（comer→comiendo）。注意不是 comerando，也不是用分词 comido（comido 表已完成状态）。'},
  {q:'Ella está ___ un libro.', opts:['leyendo','leiendo','leyendo mucho','leído'], ans:0, lv:'A2', fb:'leer→leyendo (i→y在元音后)',
   exp:'leer 的副动词：leer→le-iendo，元音间的 i 变 y → leyendo（正字法规则）。同理 creer→creyendo、oír→oyendo。'},
];
GRAMMAR_PRACTICE['Pluscuamperfecto'] = [
  {q:'Cuando llegue, ya ___ comido.', opts:['he','había','hube','habría'], ans:1, lv:'B1', fb:'过去完成时→había comido',
   exp:'过去完成时（pluscuamperfecto）= había + 过去分词，表「过去的过去」：到（将来某个时点）之前已经吃完 → 用 había comido。hube 是简单过去完成时（书面叙事专用），habría 是条件式，都不合语境。'},
  {q:'Ella ___ terminado antes de que yo llegara.', opts:['ha','había','hubo','habrá'], ans:1, lv:'B1', fb:'había terminado (过去完成时)',
   exp:'antes de que yo llegara（在我到达之前）锚定了「过去的过去」，所以用 había terminado。ha terminado（现在完成时）与 llegara（过去）时态冲突。'},
];
GRAMMAR_PRACTICE['Subjuntivo pasado'] = [
  {q:'Si ___ dinero, compraría un coche.', opts:['tengo','tuviera','tendré','tenía'], ans:1, lv:'B2', fb:'虚拟式过去时→tuviera (si + 虚拟式过去 + 条件式)',
   exp:'假设句黄金结构：Si + 虚拟式过去时（tuviera），主句 + 条件式（compraría，注意重音符号）。= 与现在事实相反的假设「如果我有钱的话，我就会买辆车」。主句千万不能再用 tendré/tenía。'},
  {q:'Quería que lo ___ tú.', opts:['haces','hicieras','harás','hacías'], ans:1, lv:'B2', fb:'虚拟式过去时→hicieras',
   exp:'querer 过去时（quería）+ que → 从句用虚拟式过去时：hicieras（hacer 的 tú 虚拟式过去）。主句过去 + 从句未完成/同时的意愿，虚拟式必须退一步用过去时。'},
];
GRAMMAR_PRACTICE['Oraciones concesivas'] = [
  {q:'___ llueva, saldré de todas formas.', opts:['Aunque','Por','Para','Cuando'], ans:0, lv:'B2', fb:'aunque + 虚拟式(将来不确定): Aunque llueva',
   exp:'aunque + 虚拟式 = 让步且事实未知（「就算下雨」）；aunque + 陈述式 = 承认已知事实。主句 saldré 是将来计划，从句是否下雨未知 → llueva。saldré 需要重音符号。'},
  {q:'Por más que ___, no lo consigo.', opts:['intento','intente','intentaré','intentaba siempre'], ans:1, lv:'B2', fb:'por más que + 虚拟式: intente',
   exp:'por más que（无论怎么…）后接虚拟式表达「尚未实现的努力」：Por más que intente, no lo consigo. 若表述过去的重复事实才用陈述式 intentaba。另外 por más 的 más 必须带重音。'},
];
GRAMMAR_PRACTICE['Pasiva y pasiva refleja'] = [
  {q:'El Quijote fue ___ por Cervantes.', opts:['escrito','escribido','escribiendo','escribir'], ans:0, lv:'B2', fb:'ser + 过去分词: fue escrito (被动语态)',
   exp:'被动语态 = ser + 过去分词（性数一致）+ por 施动者：fue escrito por Cervantes。escribir 的分词是 escrito（不规则），不存在 escribido。'},
  {q:'___ español en España.', opts:['Hablan','Se habla','Se hablan','Es hablado'], ans:1, lv:'B2', fb:'se + 动词: Se habla (被动反身形式)',
   exp:'被动反身（pasiva refleja）= se + 第三单/复数动词，动词与受事单复数一致：Se habla español（说西语）。受事 español 是单数 → habla。日常/新闻里比 ser+分词更常用。'},
];
