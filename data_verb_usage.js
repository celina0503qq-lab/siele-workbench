/* data_verb_usage.js — 动词用法详解与易混词对比组（WP8 外链，自 index.html v98.81 内嵌段拆出，内容逐字未改）
   含 VERB_USAGE/VERB_USAGE_GROUPS。进入词汇页时由 ensureIndexData('verb') 按需加载（与 verbconj.js 同组）。 */

// ===== VERB USAGE DETAILS (动词用法详解) =====
const VERB_USAGE = {
  'ser': {
    zh:'是/存在', discrimination:'ser vs estar: ser表本质、身份、固有属性、时间；estar表状态、位置、情绪(暂时性)。例：Ella es guapa(她天生漂亮) vs Ella está guapa(她今天打扮得漂亮)。',
    collocations:['ser de (来自/材质)','ser para (用于/给)','ser que (是...的)','lo que es (就...而言)','es decir (也就是说)'],
    commonErrors:'❌ Estoy estudiante → ✅ Soy estudiante (身份用ser)。',
    phrases:['o sea (也就是说)','a ser verdad (如果是真的)','sea como sea (不管怎样)','es más (而且)']
  },
  'estar': {
    zh:'在/处于...状态', discrimination:'estar vs ser: estar表暂时状态、位置、进行时(estar+gerundio)。ser表永久特征。例：El café está frío(咖啡凉了-暂时) vs El hielo es frío(冰是冷的-本质)。',
    collocations:['estar de (担任)','estar por (将要/支持)','estar en (在于)','estar con (和...一起)','estar sin (还没有)'],
    commonErrors:'❌ Es en casa → ✅ Está en casa (位置用estar)。',
    phrases:['estar de acuerdo (同意)','estar de broma (开玩笑)','estar al tanto (知情)','estar de más (多余)']
  },
  'haber': {
    zh:'有/存在(无人称)', discrimination:'haber vs tener: haber表客观存在(无人称,只用第三单数hay)；tener表拥有。例：Hay un libro(有一本书) vs Tengo un libro(我有一本书)。',
    collocations:['hay (有)','había (过去有)','habrá (将有)','ha habido (已有)','que hay (有的)'],
    commonErrors:'❌ Hay muchos problemas → ✅ Hay mucho problema (注意：hay后的名词视为单数/无人称，但在口语中复数也常见，语法上haber只用于单数)。',
    phrases:['hay que (必须)','haber de (必须/将要)','no hay de qué (不用谢)']
  },
  'tener': {
    zh:'有/拥有', discrimination:'tener vs haber: tener表拥有、年龄、义务；haber表存在。例：Tengo 20 años(我20岁) vs Hay 20 personas(有20人)。',
    collocations:['tener que (必须)','tener ganas de (想做)','tener lugar (举行)','tener cuidado (小心)','tener razón (有道理)'],
    commonErrors:'❌ Soy 20 años → ✅ Tengo 20 años (年龄用tener)。',
    phrases:['tener en cuenta (考虑)','tener éxito (成功)','tener hambre (饿)','tener sueño (困)','tener prisa (赶时间)']
  },
  'por': {
    zh:'因为/通过/为了', discrimination:'por vs para: por表原因、途径、交换、持续时间；para表目的、接收者、方向。例：Viajo por trabajo(因为工作) vs Compro para ti(为你买)。',
    collocations:['por eso (因此)','por favor (请)','por lo tanto (因此)','por lo menos (至少)','por ahora (暂时)'],
    commonErrors:'❌ Estudio español para conseguir un trabajo → ✅ Estudio español para conseguir un trabajo (目的用para正确)。常见混淆：por表示原因而非目的。',
    phrases:['por si acaso (以防万一)','por cierto (顺便说)','por desgracia (不幸地)','por supuesto (当然)']
  },
  'para': {
    zh:'为了/给/前往', discrimination:'para vs por: para表目的、接收者、截止时间、方向(前往)；por表原因、途径、交换。例：Es para ti(给你的) vs Es por ti(因为你)。',
    collocations:['para que (为了...+虚拟式)','para empezar (首先)','para siempre (永远)','para con (对待)'],
    commonErrors:'❌ Lo hago por ti (我为你做-表原因) vs Lo hago para ti (我做给你-表接收)。两者意思不同，需根据语境选择。',
    phrases:['para qué (为了什么)','no para de (不停地)','para variar (换个花样)']
  },
  'saber': {
    zh:'知道/会', discrimination:'saber vs conocer: saber表知识、技能(知道某事/会做某事)；conocer表认识、熟悉(认识某人/某地)。例：Sé nadar(我会游泳) vs Conozco Madrid(我熟悉马德里)。',
    collocations:['saber a (尝起来像)','saber de (了解/懂)','saber que (知道...)','hacer saber (通知)'],
    commonErrors:'❌ Conozco nadar → ✅ Sé nadar (技能用saber)。',
    phrases:['a saber (即/就是)','que yo sepa (据我所知)','saberse de memoria (背下来)']
  },
  'conocer': {
    zh:'认识/了解', discrimination:'conocer vs saber: conocer表认识人、熟悉地方；saber表知道事实、掌握技能。例：Conozco a María(我认识María) vs Sé la respuesta(我知道答案)。',
    collocations:['conocer a alguien (认识某人)','conocer un lugar (了解某地)','darse a conocer (出名)','dar a conocer (公布)'],
    commonErrors:'❌ Sé a María → ✅ Conozco a María (认识人用conocer+a)。',
    phrases:['conocer de vista (面熟)','conocido por (以...闻名)']
  },
  'pedir': {
    zh:'请求/点餐', discrimination:'pedir vs preguntar: pedir表请求、索要、点餐；preguntar表提问、询问。例：Pido una cerveza(我要一杯啤酒) vs Pregunto la hora(我问时间)。',
    collocations:['pedir perdón (道歉)','pedir la mano (求婚)','pedir prestado (借入)','pedir ayuda (求助)'],
    commonErrors:'❌ Pregunto un café → ✅ Pido un café (点餐用pedir)。',
    phrases:['pedir cuentas (算账)','pedir peras al olmo (缘木求鱼)']
  },
  'preguntar': {
    zh:'问/询问', discrimination:'preguntar vs pedir: preguntar表提问信息；pedir表请求物品/服务。例：Pregunto por Juan(我打听Juan) vs Pido un favor(我请人帮忙)。',
    collocations:['preguntar por (打听)','preguntarse (自问)','preguntar a (问某人)'],
    commonErrors:'❌ Pido por Juan → ✅ Pregunto por Juan (打听用preguntar)。',
    phrases:['no preguntar (不挑剔/很好)','es preguntar (用不着说)']
  },
  'llevar': {
    zh:'带/穿/花费', discrimination:'llevar vs traer: llevar表带走(从说话者处离开)；traer表带来(向说话者来)。例：Llevo el libro a casa(把书带回家) vs Traigo el libro(把书带来)。',
    collocations:['llevarse (带走/相处)','llevar a cabo (执行)','llevar tiempo (花费时间)','llevar puesto (穿着)'],
    commonErrors:'❌ Traigo el paraguas a casa → ✅ Llevo el paraguas a casa (带离用llevar)。',
    phrases:['llevarse bien (相处好)','llevar la delantera (领先)','llevar la razón (有道理)']
  },
  'traer': {
    zh:'带来', discrimination:'traer vs llevar: traer表向说话者方向带来；llevar表从说话者处带走。例：Tráeme el libro(把书给我带来) vs Llévate el libro(把书带走)。',
    collocations:['traer a la memoria (回忆)','traer consecuencias (带来后果)','traer encima (面临)'],
    commonErrors:'❌ Llévame un café → ✅ Tráeme un café (让人带来用traer)。',
    phrases:['traer en puntas (令人担忧)','traer por la calle de la amargura (使受折磨)']
  },
  'quedar': {
    zh:'约见/剩下/位于', discrimination:'quedar vs quedarse: quedar表约见、剩下、位于(及物)；quedarse表留在、保持某种状态(代词式)。例：Quedamos a las ocho(约八点) vs Me quedo en casa(我待在家)。',
    collocations:['quedar con (与...约见)','quedar en (约好)','quedarse con (留下/记住)','quedarse sin (没有了)'],
    commonErrors:'❌ Quedo en casa → ✅ Me quedo en casa (待在某处用quedarse代词式)。',
    phrases:['quedar bien/mal (留下好/坏印象)','quedar claro (明确)','quedarse de piedra (惊呆)']
  },
  'jugar': {
    zh:'玩/比赛', discrimination:'jugar vs tocar: jugar表玩(游戏/运动)，搭配a；tocar表弹奏(乐器)、轮到。例：Juego al fútbol(踢足球) vs Toco el piano(弹钢琴)。',
    collocations:['jugar a (玩...)','jugar con (玩弄)','jugar un papel (起作用)','jugar limpio/sucio (公平/不公平)'],
    commonErrors:'❌ Juego el fútbol → ✅ Juego al fútbol (运动用jugar a)。',
    phrases:['jugar con fuego (玩火)','jugar a dos manos (脚踩两只船)','jugársela (冒险)']
  },
  'volver': {
    zh:'返回/再次', discrimination:'volver vs devolver: volver表返回、再次做(volver a + inf.)；devolver表归还物品。例：Vuelvo a casa(回家) vs Devuelvo el libro(还书)。',
    collocations:['volver a + inf. (再次做)','volver en sí (恢复意识)','volver loco (使发疯)'],
    commonErrors:'❌ Devuelvo a casa → ✅ Vuelvo a casa (返回用volver)。',
    phrases:['volver las espaldas (背弃)','volver a empezar (从头开始)','volver a la carga (再次进攻)']
  },
  'parecer': {
    zh:'似乎/看起来', discrimination:'parecer vs parecerse: parecer表似乎、看起来(及物)；parecerse表相似(代词式+a)。例：Parece cansado(他看起来累) vs Se parece a su padre(他像他父亲)。',
    collocations:['parecer bien/mal (觉得好/不好)','parecerse a (与...相似)','a mi parecer (在我看来)'],
    commonErrors:'❌ Se parece cansado → ✅ Parece cansado (看起来用parecer及物)。',
    phrases:['parecer mentira (难以置信)','parecer un sueño (像做梦)','parecer indiferente (显得无所谓)']
  },
  'deber': {
    zh:'应该/欠', discrimination:'deber vs deber de: deber + inf.表义务(应该)；deber de + inf.表推测(一定)。例：Debes estudiar(你应该学习) vs Debe de estar en casa(他一定在家)。',
    collocations:['deber + inf. (应该)','deber de + inf. (推测)','deber dinero (欠钱)','deber la vida a (欠...命)'],
    commonErrors:'❌ Debo de hacer la tarea (义务) → ✅ Debo hacer la tarea (义务用deber, 推测用deber de)。',
    phrases:['deberes (作业/责任)','deber sagrado (神圣职责)']
  },
  'pasar': {
    zh:'经过/度过/发生', discrimination:'pasar的多义性: pasar表经过(物理)、度过(时间)、发生(事件)。例：Pasé por el parque(经过公园) vs Pasé un buen rato(度过好时光) vs ¿Qué pasa?(怎么了)。',
    collocations:['pasar de (无视/超过)','pasar por (经过)','pasárselo bien (玩得开心)','pasar a (转到)'],
    commonErrors:'❌ Qué pasó? (过去) vs Qué pasa? (现在) - 时态不同含义不同。',
    phrases:['pasar de largo (过站不停)','pasar la mano por la cara (无视)','pasar a la historia (载入史册)']
  },
  'dejar': {
    zh:'放下/离开/让', discrimination:'dejar vs salir: dejar表留下、放下、允许(及物)；salir表离开(不及物)。例：Dejo el libro en la mesa(把书放桌上) vs Salgo de casa(离开家)。',
    collocations:['dejar de + inf. (停止做)','dejar solo (让独自)','dejar dicho (嘱咐)','dejar plantado (放鸽子)'],
    commonErrors:'❌ Salgo el libro en la mesa → ✅ Dejo el libro en la mesa (放下用dejar)。',
    phrases:['dejar correr (顺其自然)','dejar en paz (别打扰)','no dejar piedra sin mover (竭尽全力)']
  },
  'ir': {
    zh:"去 / 来（运动方向）", discrimination:"ir vs venir：ir=从说话者处去往别处（离开）；venir=从别处来到说话者处（靠近）。【不可互换】方向相反。【语境差异】取决于说话者位置视角（指示 deixis）：同一动作，说话者在目的地用 venir，在出发地用 ir。例：Voy a tu casa（我去你家）vs Ven a mi casa（你来我家）。",
    collocations:["ir a (去某地)", "ir a + inf. (将要做)", "venir de (来自)", "venir a (来到)"],
    commonErrors:"❌ Ven a la escuela (说话者不在学校时) → ✅ Voy a la escuela（离开说话者用 ir）。",
    phrases:["ir de compras (去购物)", "venir bien (合适)", "ir al grano (开门见山)"],
    ref:"https://dle.rae.es/ir"
  },
  'mirar': {
    zh:"看 / 看见", discrimination:"mirar vs ver：mirar=有意识地看（主动动作）；ver=看见（感知结果）。【不可互换】ver 强调\"看到\"结果，mirar 强调\"看\"动作。【可替换】口语偶可互换，但侧重不同：Miro la tele（我看电视-动作）vs Veo la tele（也可用）。",
    collocations:["mirar por la ventana (看窗外)", "ver la televisión (看电视)", "ver a alguien (看见某人)"],
    commonErrors:"❌ Veo la pizarra con atención → ✅ Miro la pizarra con atención（有意识看用 mirar）。",
    phrases:["mirar de reojo (斜眼看)", "ver las cosas claras (看清)", "echar un vistazo (瞥一眼)"],
    ref:"https://dle.rae.es/mirar"
  },
  'oír': {
    zh:"听见 / 倾听", discrimination:"oír vs escuchar：oír=被动听见（无需刻意）；escuchar=主动倾听（有意注意）。【不可互换】oír 无意，escuchar 有意。【可替换】口语常混用，但规范应区分。",
    collocations:["oír un ruido (听见声响)", "oír hablar de (听说)", "escuchar música (听音乐)", "escuchar a alguien (听某人说)"],
    commonErrors:"❌ Escucho un ruido raro → ✅ Oigo un ruido raro（听见用 oír）。",
    phrases:["oír campanas (道听途说)", "escuchar con atención (认真听)", "hacer oídos sordos (装聋作哑)"],
    ref:"https://dle.rae.es/o%C3%ADr"
  },
  'decir': {
    zh:"说 / 讲话 / 讲述", discrimination:"decir vs hablar vs contar：decir=说出具体内容（及物带宾语/从句）；hablar=说话、讲语言；contar=讲述故事。【不可互换】decir 带内容，hablar 讲语言，contar 讲叙事。【可替换】\"说\"的泛义下 decir/hablar 偶可互换，但宾语结构不同。",
    collocations:["decir que (说…)", "decir la verdad (说实话)", "hablar español (讲西语)", "hablar con alguien (与某人谈)", "contar una historia (讲故事)"],
    commonErrors:"❌ Hablo que estoy cansado → ✅ Digo que estoy cansado（带从句用 decir）。",
    phrases:["decir entre dientes (嘟囔)", "hablar por los codos (喋喋不休)", "contar con alguien (指望)"],
    ref:"https://dle.rae.es/decir"
  },
  'probar': {
    zh:"尝试 / 试图 / 品尝", discrimination:"probar vs intentar vs tratar de：probar=品尝/试穿/试验；intentar=试图（+inf.）；tratar de=试图（+inf.）。【不可互换】probar 表\"体验/品尝\"，intentar/tratar de 表\"努力尝试\"。【可替换】intentar 与 tratar de 常可互换。",
    collocations:["probar la comida (尝食物)", "probarse la ropa (试穿)", "intentar + inf. (试图)", "tratar de + inf. (设法)"],
    commonErrors:"❌ Pruebo de abrir la puerta → ✅ Intento/Trato de abrir la puerta（\"试图\"用 intentar/tratar de）。",
    phrases:["probar suerte (碰运气)", "intentarlo de nuevo (再试)", "tratar de tú (以你相称)"],
    ref:"https://dle.rae.es/probar"
  },
  'acordarse': {
    zh:"记得 / 想起", discrimination:"acordarse de vs recordar：acordarse de=记得（代词式须接 de）；recordar=记得（及物）。【不可互换】结构不同：acordarse de algo = recordar algo。【可替换】语义几乎完全可替换。【语境差异】recordar 还可表\"使想起/纪念\"，acordarse 无此义。",
    collocations:["acordarse de algo (记得)", "recordar algo (记得)", "recordar a alguien (想起某人)", "si mal no recuerdo (若没记错)"],
    commonErrors:"❌ Me acuerdo el día → ✅ Me acuerdo del día / Recuerdo el día（acordarse 须接 de）。",
    phrases:["acordarse de alguien (想起某人)", "recordar con cariño (怀念)", "hacer memoria (回忆)"],
    ref:"https://dle.rae.es/acordar"
  },
  'lograr': {
    zh:"达成 / 获得", discrimination:"lograr vs conseguir：lograr=经过努力达成目标；conseguir=得到、获得。【可替换】多数语境可互换。【不可互换】lograr 侧重\"实现目标\"，conseguir 侧重\"获取某物\"，强调\"努力终于做到\"用 lograr。",
    collocations:["lograr un objetivo (达成目标)", "lograr + inf. (成功做到)", "conseguir un trabajo (找到工作)", "conseguir + inf. (设法做到)"],
    commonErrors:"❌ Logro un regalo（单纯得到）→ ✅ Consigo un regalo（\"得到某物\"用 conseguir）。",
    phrases:["lograr la meta (实现目标)", "conseguir lo que quiere (得到想要的)", "alcanzar un sueño (实现梦想)"],
    ref:"https://dle.rae.es/lograr"
  },
  'creer': {
    zh:"认为 / 想 / 发表观点", discrimination:"creer vs pensar vs opinar：creer=相信/认为；pensar=想/思考；opinar=发表观点（正式）。【可替换】表\"认为\"时 creer/pensar 常可互换。【不可互换】creer en 表\"信仰\"（creer en Dios），pensar en 表\"想念\"（pienso en ti），opinar 更正式。",
    collocations:["creer que (认为)", "creer en (信仰)", "pensar que (认为)", "pensar en (想念/考虑)", "opinar sobre (就…发表意见)"],
    commonErrors:"❌ Creo en que tienes razón → ✅ Creo que tienes razón（\"认为\"用 creer que；creer en 是\"信仰\"）。",
    phrases:["creer a pies juntillas (深信不疑)", "pensar en voz alta (自言自语)", "en mi opinión (依我看)"],
    ref:"https://dle.rae.es/creer"
  },
  'mudarse': {
    zh:"搬家 / 改变", discrimination:"mudarse vs cambiar：mudarse=搬家/换住所（代词式）；cambiar=改变/更换（泛化）。【不可互换】mudarse 仅指换住处。【语境差异】cambiar de casa 也可表\"换房子\"，但 mudarse 是\"搬家\"最自然表达。",
    collocations:["mudarse de casa (搬家)", "mudarse a (搬到)", "cambiar de opinión (改变主意)", "cambiar algo (更换某物)", "cambiarse de ropa (换衣服)"],
    commonErrors:"❌ Me cambio de casa（想表搬家）→ ✅ Me mudo de casa（搬家用 mudarse，cambiarse 是换衣服）。",
    phrases:["mudarse de aires (换环境)", "cambiar de tema (换话题)", "cambiar de idea (改想法)"],
    ref:"https://dle.rae.es/mudar"
  },
  'prestar': {
    zh:"借出 / 借入", discrimination:"prestar vs pedir prestado：prestar=借出（借给别人）；pedir prestado=借入（向别人借）。【不可互换】方向相反。【语境差异】中文\"借\"双向，西语须区分：¿Me prestas el coche?（你借车给我=借出视角）vs ¿Me dejas el coche?（dejar 更口语）。",
    collocations:["prestar algo a alguien (借出给某人)", "pedir prestado (借入)", "prestar atención (注意)", "devolver (归还)"],
    commonErrors:"❌ 混淆方向。注意：¿Me prestas tu libro? = 你借书给我（对方借出，正确）；借入可说 ¿Me dejas tu libro?。",
    phrases:["prestar ayuda (提供帮助)", "pedir prestado dinero (借钱)", "tomar prestado (借用)"],
    ref:"https://dle.rae.es/prestar"
  }
,
  'venir': {
    zh:"来 / 到达",
    discrimination:"venir vs llegar：venir=从别处来到说话者处（朝说话者移动）；llegar=到达某个目的地（强调结果/终点）。【不可互换】venir 强调来源方向，llegar 强调到达动作。例：Viene de Madrid（他从马德里来）vs Llega a Madrid（他到达马德里）。",
    collocations:["venir de (来自)", "venir a (来做)", "venir con (和…一起来)", "venir bien (合适/派上用场)"],
    commonErrors:"❌ Llego de Madrid → ✅ Vengo de Madrid（表示\"来自\"用 venir）。",
    phrases:["venir de camino (顺路来)", "venir a cuento (来得正是时候)", "venir al caso (切题)"],
    ref:"https://dle.rae.es/venir"
  },
  'coger': {
    zh:"拿 / 取 / 抓",
    discrimination:"coger vs tomar：coger=拿、抓、取（西班牙常用）；tomar=拿、喝、吃、乘坐（拉美及正式场合常用）。【地域差异】coger 在拉美部分国家有粗俗含义，正式/拉美语境优先 tomar。【可替换】表\"拿取\"时多数语境可互换。例：Cogió el libro / Tomó el libro。",
    collocations:["coger el autobús (乘车)", "coger un resfriado (感冒)", "coger el teléfono (接电话)"],
    commonErrors:"⚠️ 拉美语境慎用 coger（有性暗示歧义），建议用 tomar/agarrar 替代。",
    phrases:["coger el punto (领会要点)", "coger por sorpresa (使措手不及)"],
    ref:"https://dle.rae.es/coger"
  },
  'elegir': {
    zh:"选择 / 挑选",
    discrimination:"elegir vs escoger：elegir=从多个选项中选出（正式、郑重）；escoger=挑选、甄别（更日常、侧重筛选过程）。【可替换】多数语境可互换。【语境差异】选举、正式决定用 elegir；日常挑选用 escoger。",
    collocations:["elegir entre (在…中选择)", "elegir a alguien (选中某人)", "elegir como (选为)"],
    commonErrors:"❌ Elegí entre tres opciones 与 Escogí entre tres opciones 均可，但\"选举总统\"用 elegir（Eligieron al presidente）。",
    phrases:["a elegir (任选)", "elegir por mayoría (多数选出)"],
    ref:"https://dle.rae.es/elegir"
  },
  'comprender': {
    zh:"理解 / 明白",
    discrimination:"comprender vs entender：comprender=深入理解、领会（正式、程度深）；entender=听懂、明白（日常、程度浅）。【可替换】表\"懂\"时口语可互换。【语境差异】学术/抽象理解用 comprender，日常听懂用 entender。",
    collocations:["comprender el significado (理解含义)", "comprender la importancia (领会重要性)"],
    commonErrors:"❌ No entiendo 与 No comprendo 均可，但\"我理解你的感受\"用 Te comprendo（情感层面）。",
    phrases:["hacerse comprender (让人听懂)", "dar a entender (暗示)"],
    ref:"https://dle.rae.es/comprender"
  },
  'realizar': {
    zh:"实施 / 实现 / 进行",
    discrimination:"realizar vs hacer：realizar=实施、实现（正式、书面）；hacer=做（万能、口语）。【可替换】表\"做某事\"时 realizar 更正式。【语境差异】实现梦想用 realizar（realizar un sueño），日常动作用 hacer。",
    collocations:["realizar un proyecto (实施项目)", "realizar un sueño (实现梦想)", "realizar un estudio (进行研究)"],
    commonErrors:"❌ Hago un sueño → ✅ Realizo un sueño（实现梦想用 realizar）。",
    phrases:["realizar una gestión (办理手续)", "realizarse como persona (实现自我)"],
    ref:"https://dle.rae.es/realizar"
  },
  'permitir': {
    zh:"允许 / 让",
    discrimination:"permitir vs dejar：permitir=允许、准许（正式、书面）；dejar=让、允许（口语、日常）。【可替换】表\"允许\"时可互换，dejar 更口语。【结构差异】dejar + inf. 口语常见（Déjame pasar），permitir + inf./que+subj.。",
    collocations:["permitir hacer (允许做)", "permitir que (允许…(从句))", "permitirse (容许自己)"],
    commonErrors:"⚠️ dejar 表\"允许\"时也表\"留下\"，需语境区分：Déjalo aquí（留在这里）vs Déjame ir（让我走）。",
    phrases:["si el tiempo lo permite (如果时间允许)", "permitirse un lujo (奢侈一回)"],
    ref:"https://dle.rae.es/permitir"
  },
  'contestar': {
    zh:"回答 / 回应",
    discrimination:"contestar vs responder：contestar=回答（问题、电话，侧重回应内容）；responder=回应、答复（侧重对刺激/责任的反应）。【可替换】表\"回答问题\"时可互换。【语境差异】responder a 表\"符合/响应\"（responder a las necesidades），contestar 无此义。",
    collocations:["contestar una pregunta (回答问题)", "contestar el teléfono (接电话)", "contestar a (答复)"],
    commonErrors:"❌ Respondo la pregunta 与 Contesto la pregunta 均可，但\"响应需求\"用 responder a（responder a las necesidades）。",
    phrases:["contestar de mal humor (没好气地回答)", "sin contestar (未答复)"],
    ref:"https://dle.rae.es/contestar"
  },
  'gastar': {
    zh:"花费 / 消耗",
    discrimination:"gastar vs pagar：gastar=花费、消耗（钱/时间/精力，强调支出）；pagar=付款、支付（强调交易结算）。【不可互换】gastar 侧重\"花出去\"，pagar 侧重\"付钱给某人\"。例：Gasté 100 euros（我花了100欧）vs Pagué 100 euros（我付了100欧）。",
    collocations:["gastar dinero (花钱)", "gastar tiempo (花时间)", "gastar bromas (开玩笑)"],
    commonErrors:"❌ Pagué mucho tiempo → ✅ Gasté mucho tiempo（花时间用 gastar，不用 pagar）。",
    phrases:["gastar una broma (开玩笑)", "gastar saliva (白费口舌)"],
    ref:"https://dle.rae.es/gastar"
  },
  'poner': {
    zh:"放置 / 穿上·变得",
    discrimination:"poner vs ponerse：poner=放置、安放（及物）；ponerse=穿上（衣物）、变得（状态变化，代词式）。【不可互换】poner 强调\"放\"的动作，ponerse 强调\"穿戴\"或\"自身状态改变\"。例：Pon el libro en la mesa（把书放桌上）vs Se pone el abrigo（他穿上大衣）vs Se puso nervioso（他变得紧张）。",
    collocations:["poner la mesa (摆餐具)", "poner atención (注意)", "ponerse la ropa (穿衣服)", "ponerse + adjetivo (变得…)"],
    commonErrors:"❌ Pongo el abrigo（想表\"穿大衣\"）→ ✅ Me pongo el abrigo（穿戴用 ponerse 代词式）。",
    phrases:["ponerse de acuerdo (达成一致)", "ponerse en marcha (启动)", "poner en práctica (付诸实践)"],
    ref:"https://dle.rae.es/poner"
  },
  'levantar': {
    zh:"抬起 / 起床·站起",
    discrimination:"levantar vs levantarse：levantar=抬起、举起、建造（及物）；levantarse=起床、站起、起身（代词式）。【不可互换】levantar 抬\"别的东西\"，levantarse 指\"自己起来\"。例：Levanta la mano（举手）vs Me levanto a las siete（我七点起床）。",
    collocations:["levantar la mano (举手)", "levantar un edificio (建楼)", "levantarse temprano (早起)", "levantarse de la silla (从椅子站起)"],
    commonErrors:"❌ Levanto a las siete（想表\"我七点起床\"）→ ✅ Me levanto a las siete（起床用 levantarse）。",
    phrases:["levantar el ánimo (振奋精神)", "levantar la voz (提高嗓门)", "levantarse con el pie izquierdo (心情不好)"],
    ref:"https://dle.rae.es/levantar"
  },
  'llamar': {
    zh:"叫 / 名叫",
    discrimination:"llamar vs llamarse：llamar=叫、呼唤、打电话（及物）；llamarse=名叫、叫做（代词式，表姓名）。【不可互换】llamar 是\"叫某人/打电话\"，llamarse 是\"自己叫什么名字\"。例：Llama a María（打电话给 María）vs Me llamo Ana（我叫 Ana）。",
    collocations:["llamar por teléfono (打电话)", "llamar la atención (引起注意)", "llamarse + nombre (名叫…)", "¿Cómo te llamas? (你叫什么)"],
    commonErrors:"❌ Me llamo a Ana → ✅ Me llamo Ana（llamarse 后直接接名字，不加 a）。",
    phrases:["llamar a la puerta (敲门)", "llamarse a engaño (感觉受骗)", "llamar las cosas por su nombre (直言不讳)"],
    ref:"https://dle.rae.es/llamar"
  },
  'sentir': {
    zh:"感觉 / 感到自身状态",
    discrimination:"sentir vs sentirse：sentir=感觉、感到、遗憾（及物，带宾语）；sentirse=感到自身状态（代词式 + 形容词/副词）。【可替换】表\"感到情绪/状态\"时 sentirse 更常用。【不可互换】sentir + 名词（Siento frío 我冷），sentirse + 形容词（Me siento cansado 我感到累）。",
    collocations:["sentir frío/calor (感到冷/热)", "sentir dolor (感到疼)", "sentirse bien/mal (感觉好/差)", "sentirse + adjetivo (感到…)"],
    commonErrors:"❌ Siento cansado → ✅ Me siento cansado（自身状态用 sentirse + 形容词）。",
    phrases:["sentir lástima (感到惋惜)", "sentirse como en casa (宾至如归)", "sentir vergüenza (感到羞愧)"],
    ref:"https://dle.rae.es/sentir"
  },
  'encontrar': {
    zh:"找到 / 位于·感到",
    discrimination:"encontrar vs encontrarse：encontrar=找到、发现（及物）；encontrarse=位于（地点）、感到（状态，代词式）。【不可互换】encontrar 强调\"找到某物\"，encontrarse 强调\"处于某地/某状态\"。例：Encontré las llaves（我找到钥匙）vs Me encuentro en Madrid（我在马德里）vs Me encuentro mal（我不舒服）。",
    collocations:["encontrar trabajo (找工作)", "encontrar una solución (找到解决办法)", "encontrarse bien/mal (身体好/差)", "encontrarse en un lugar (位于某地)"],
    commonErrors:"❌ Encuentro en casa → ✅ Me encuentro en casa（\"我在家\"用 encontrarse 代词式）。",
    phrases:["encontrarse con alguien (偶遇某人)", "encontrar la horma de su zapato (棋逢对手)"],
    ref:"https://dle.rae.es/encontrar"
  },
  'acabar': {
    zh:"结束 / 刚刚",
    discrimination:"acabar vs acabar de：acabar=结束、完成（及物/不及物）；acabar de + inf. = 刚刚做完某事。【不可互换】acabar 表\"结束\"（动作终结），acabar de 表\"刚刚\"（动作刚完成）。例：La película acabó a las diez（电影十点结束）vs Acabo de llegar（我刚到）。",
    collocations:["acabar la tarea (完成任务)", "acabar de + infinitivo (刚刚做)", "acabar con (结束/消灭)", "acabar por + infinitivo (最终…)"],
    commonErrors:"❌ Acabo llegar → ✅ Acabo de llegar（\"刚刚\"必须用 acabar de + inf.）。",
    phrases:["acabar de una vez (一次做完)", "acabar mal (结局不好)", "acabarse el tiempo (时间用完)"],
    ref:"https://dle.rae.es/acabar"
  },
  'fijar': {
    zh:"固定 / 注意",
    discrimination:"fijar vs fijarse en：fijar=固定、确定、钉住（及物）；fijarse en=注意、察觉、留意（代词式 + en）。【不可互换】fijar 是\"固定某物/确定\"，fijarse en 是\"自己注意到\"。例：Fija el cartel en la pared（把海报钉墙上）vs Fíjate en los detalles（注意细节）。",
    collocations:["fijar una fecha (确定日期)", "fijar los precios (定价)", "fijarse en algo (注意某事)", "fijarse en alguien (注意到某人)"],
    commonErrors:"❌ Fijo en los detalles → ✅ Me fijo en los detalles（\"注意\"用 fijarse en，代词式 + en）。",
    phrases:["fijar la mirada (凝视)", "fijarse una meta (给自己定目标)"],
    ref:"https://dle.rae.es/fijar"
  },
  'negar': {
    zh:"否认 / 拒绝",
    discrimination:"negar vs negarse a：negar=否认、否定（及物）；negarse a + inf. = 拒绝做某事（代词式 + a）。【不可互换】negar 是\"否认事实\"，negarse a 是\"拒绝做\"。例：Negó la acusación（他否认指控）vs Se negó a firmar（他拒绝签字）。",
    collocations:["negar un hecho (否认事实)", "negar la verdad (否认真相)", "negarse a hacer algo (拒绝做某事)", "negarse a firmar (拒绝签字)"],
    commonErrors:"❌ Negó a firmar → ✅ Se negó a firmar（\"拒绝做\"用 negarse a + inf.）。",
    phrases:["negar con la cabeza (摇头否认)", "negarse en redondo (断然拒绝)"],
    ref:"https://dle.rae.es/negar"
  },
  'dormir': {
    zh:"睡觉 / 入睡",
    discrimination:"dormir vs dormirse：dormir=睡觉（动作持续，及物/不及物）；dormirse=入睡、睡着（代词式，强调\"进入睡眠\"）。【不可互换】dormir 指\"睡\"的状态/动作，dormirse 指\"不知不觉睡着\"。例：Dormí ocho horas（我睡了八小时）vs Me dormí en el sofá（我在沙发上睡着了）。【注意】dormir 及物还可表\"使睡不着/供宿\"：Esta cama duerme dos（这床能睡两人）。",
    collocations:["dormir bien (睡得好)", "dormir la siesta (睡午觉)", "dormirse en clase (上课睡着)", "dormirse viendo la tele (看电视睡着了)"],
    commonErrors:"❌ Anoche dormí en el sofá sin darme cuenta（想表\"不知不觉睡着\"）→ ✅ Anoche me dormí en el sofá（\"睡着/入睡\"用 dormirse）。",
    phrases:["dormir como un tronco (睡得很沉)", "dormir a pierna suelta (睡个够)", "dormirse de aburrimiento (无聊到睡着)", "no pegar ojo (没合眼)"],
    ref:"https://dle.rae.es/dormir"
  },
  'despertar': {
    zh:"叫醒 / 醒来",
    discrimination:"despertar vs despertarse：despertar=叫醒、唤醒（及物，叫醒别人）；despertarse=醒来（代词式，自己醒来）。【不可互换】despertar 的宾语是\"别人\"，despertarse 是\"自己\"。例：Despierto a mi hijo a las siete（我七点叫醒儿子）vs Me despierto a las siete（我七点醒来）。【注意】despertar 也可不及物表\"苏醒/觉醒\"：El país despertó（国家觉醒了）。",
    collocations:["despertar a alguien (叫醒某人)", "despertar el interés (引起兴趣)", "despertarse temprano (醒得早)", "despertarse de golpe (猛然惊醒)"],
    commonErrors:"❌ Despierto a las siete（想表\"我自己醒来\"）→ ✅ Me despierto a las siete（\"自己醒来\"用 despertarse）。",
    phrases:["despertar sospechas (引起怀疑)", "despertarse de mal humor (醒来心情差)", "despertarse como nuevo (醒来神清气爽)"],
    ref:"https://dle.rae.es/despertar"
  },
  'vestir': {
    zh:"给…穿衣 / 自己穿衣",
    discrimination:"vestir vs vestirse：vestir=给某人穿衣、打扮（及物，宾语是别人）；vestirse=自己穿衣服（代词式）。【不可互换】vestir 的宾语是\"别人/为孩子穿衣\"，vestirse 是\"给自己穿\"。例：Visto a mi bebé（我给宝宝穿衣服）vs Me visto en dos minutos（我两分钟穿好衣服）。【注意】vestir de + 颜色=常穿某色：Viste de negro（他常穿黑色）。",
    collocations:["vestir a alguien (给某人穿衣)", "vestir de gala (穿礼服)", "vestirse de deporte (穿运动服)", "vestirse para una fiesta (为派对着装)"],
    commonErrors:"❌ Visto rápido por la mañana（想表\"我很快穿好衣服\"）→ ✅ Me visto rápido por la mañana（\"自己穿衣\"用 vestirse）。",
    phrases:["vestir al pie de la letra (严格照办)", "vestirse de pies a cabeza (从头到脚精心打扮)", "la moda viste (时尚装扮)"],
    ref:"https://dle.rae.es/vestir"
  },
  'sentar': {
    zh:"安放 / 坐下",
    discrimination:"sentar vs sentarse：sentar=使坐下、安放（及物，让/使别人坐）；sentarse=坐下（代词式，自己坐）。【不可互换】sentar 的宾语是\"别人\"，sentarse 是\"自己坐下\"。例：Sienta al niño en la silla（他让孩子坐到椅子上）vs Me siento en la silla（我坐到椅子上）。【固定短语】dar por sentado=视为理所当然；sentar bien/mal a=适合/不适合某人：Ese color te sienta bien（这颜色适合你）。",
    collocations:["sentar a alguien (让某人坐下)", "sentar la mesa (摆好餐具)", "sentarse a la mesa (入座)", "sentarse a + inf. (坐下来做…)"],
    commonErrors:"❌ Siento en la primera fila（想表\"我坐第一排\"）→ ✅ Me siento en la primera fila（\"自己坐下\"用 sentarse）。",
    phrases:["dar por sentado (视为理所当然)", "sentarse a la sombra (坐在阴凉处)", "sentar las bases (奠定基础)", "sentar la cabeza (安定下来)"],
    ref:"https://dle.rae.es/sentar"
  },
  'olvidar': {
    zh:"忘记",
    discrimination:"olvidar vs olvidarse de：olvidar=忘记（及物，直接接宾语）；olvidarse de=忘记（代词式 + de）。【可替换】语义基本相同：Olvidé las llaves = Me olvidé de las llaves。【不可互换】\"忘掉某事这件事本身做主语\"时用无人称：Se me olvidó（我忘了，字面\"它从我这里溜走了\"）。【注意】olvidársele a alguien 是最地道的\"不小心忘了\"：Se me olvidó llamarle（我忘了给他打电话）。",
    collocations:["olvidar algo (忘记某事)", "olvidarse de + inf. (忘记做)", "olvidar el pasado (忘掉过去)", "no lo olvides (你别忘了)"],
    commonErrors:"❌ Me olvidé las llaves（口语能懂但不规范）→ ✅ Me olvidé de las llaves / Olvidé las llaves / Se me olvidaron las llaves（olvidarse 须接 de）。",
    phrases:["olvidar y perdonar (不计前嫌)", "olvidárselo todo (全忘了)", "sin olvidar (更不用说)"],
    ref:"https://dle.rae.es/olvidar"
  },
  'casarse': {
    zh:"结婚",
    discrimination:"casarse（代词式）=结婚、嫁给/娶某人，必须用代词式 + con：Casarse con alguien。【不可互换】❌ Caso con Ana 不成立，必须 Me caso con Ana（我和 Ana 结婚）。【相关表达】estar casado con=已婚状态（已结完）；casarse por la Iglesia/por lo civil=教堂婚礼/民事登记；volver a casarse=再婚。【易混】casarse 强调\"结婚这个动作/事件\"，estar casado 强调\"已婚状态\"：Me casé en 2020（我2020年结的婚）vs Estoy casado（我已婚）。",
    collocations:["casarse con alguien (与某人结婚)", "casarse por lo civil (登记结婚)", "casarse joven (早婚)", "casarse en secreto (秘密结婚)"],
    commonErrors:"❌ Caso con Ana → ✅ Me caso con Ana（\"结婚\"必须代词式 casarse con）；\"已婚\"状态说 Estoy casado（接 con 指配偶：estoy casado con Ana）。",
    phrases:["casarse de penalti (奉子成婚)", "casarse a la fuerza (被迫结婚)", "mal de muchos... casarse pronto (调侃:早婚)"],
    ref:"https://dle.rae.es/casar"
  },
  'quejarse': {
    zh:"抱怨",
    discrimination:"quejarse de（代词式）=抱怨、发牢骚，固定搭配 quejarse de algo/alguien。【不可互换】现代西语基本只用代词式 quejarse，裸用 quejar 极罕见。【相关表达】quejarse de que + 虚拟式（抱怨某事）；quejarse a alguien（向某人抱怨）。【易混】quejarse de（抱怨内容）vs quejarse a（抱怨对象）：Me quejo del ruido a mi vecino（我向邻居抱怨噪音）。【近义】lamentar/ protestar por 更正式。",
    collocations:["quejarse de algo (抱怨某事)", "quejarse de que + subj. (抱怨…)", "quejarse del dolor (喊疼)", "quejarse sin motivo (无端抱怨)"],
    commonErrors:"❌ Quejo del servicio → ✅ Me quejo del servicio（必须代词式 quejarse de）。",
    phrases:["no tener de qué quejarse (没什么可抱怨的)", "quejarse de vicio (习惯性抱怨)", "quien se queja, sana (谚:说出来就好受)"],
    ref:"https://dle.rae.es/quejar"
  },
  'arrepentirse': {
    zh:"后悔",
    discrimination:"arrepentirse de（代词式）=后悔、懊悔，固定搭配 arrepentirse de algo/de + inf.。【不可互换】必须代词式；裸用 arrepentir 已不用。【变位注意】e→ie 且第一人称单数不规则：me arrepiento, te arrepientes, se arrepiente。【经典句式】Me arrepiento de haber dicho eso（我后悔说了那话，de + haber + 分词表\"后悔已做的事\"）。【俗语】Más vale malo conocido... 未及后悔：Antes de arrepentirse, piénsalo（三思而后行免后悔）。",
    collocations:["arrepentirse de algo (后悔某事)", "arrepentirse de + inf. (后悔做…)", "arrepentirse a tiempo (及时悔悟)", "arrepentirse de corazón (真心悔悟)"],
    commonErrors:"❌ Arrepiento de mi decisión → ✅ Me arrepiento de mi decisión（必须代词式 arrepentirse de）。",
    phrases:["más vale arrepentirse de lo hecho (谚)", "arrepentirse en el último minuto (最后一刻反悔)", "no arrepentirse de nada (无怨无悔)"],
    ref:"https://dle.rae.es/arrepentirse"
  },
  'esforzarse': {
    zh:"努力",
    discrimination:"esforzarse por（代词式）=努力、尽力，固定搭配 esforzarse por/para + inf.。【不可互换】裸用 esforzar 及物=加强、加固（esforzar la vigilancia 加强警戒），表\"努力\"必须代词式。【变位注意】o→ue：me esfuerzo, te esfuerzas, se esfuerza。【易混】esforzarse por（努力做）vs esforzarse en（在某方面下功夫）：Me esfuerzo por aprobar（我努力及格）vs Me esfuerzo en la pronunciación（我在发音上下功夫）。",
    collocations:["esforzarse por + inf. (努力做…)", "esforzarse al máximo (全力以赴)", "esforzarse más (更加努力)", "esforzarse en el trabajo (在工作中努力)"],
    commonErrors:"❌ Esfuerzo por aprobar（想表\"努力及格\"）→ ✅ Me esfuerzo por aprobar（\"努力\"用代词式 esforzarse por）。",
    phrases:["esforzarse hasta el límite (拼尽全力)", "quien se esfuerza, lo consigue (谚:努力必有回报)", "sin esforzarse (毫不费力)"],
    ref:"https://dle.rae.es/esforzar"
  },
  'enterarse': {
    zh:"得知 / 获悉",
    discrimination:"enterarse de（代词式）=得知、听说，固定搭配 enterarse de algo。【不可互换】裸用 enterar 及物=告知（别人）（Le entraron la noticia 误，应为 Le enteraron de la noticia，罕用），日常\"得知\"只用 enterarse。【时态高频】Acabo de enterarme de que...（我刚得知…）。【易混】enterarse de（自己得知）vs informarse sobre（主动查询了解）：Me enteré del accidente（我听说了事故）vs Me informé sobre el tema（我查阅了解了这个话题）。",
    collocations:["enterarse de algo (得知某事)", "enterarse de que + ind. (得知…)", "enterarse por la noticias (从新闻得知)", "enterarse tarde (知道晚了)"],
    commonErrors:"❌ Entero del resultado（想表\"我得知结果\"）→ ✅ Me entero del resultado（\"得知\"用 enterarse de）。",
    phrases:["¡no me lo puedo creer, me acabo de enterar! (我刚知道！)", "enterarse de todo (消息灵通)", "cuando me enteré, ya era tarde (我知道时已晚)"],
    ref:"https://dle.rae.es/enterar"
  },
  'equivocarse': {
    zh:"弄错 / 搞错",
    discrimination:"equivocarse（代词式）=搞错、弄错，搭配 equivocarse de + 名词（认错/拿错对象）或 equivocarse en（在某处出错）。【不可互换】裸用 equivocar 及物=使混淆、弄错（别人/某物）（Equivocó la dirección 他搞错了方向-较书面），日常说自己出错用代词式。【易混】equivocarse de（认错对象：me equivoqué de casa 我走错门）vs equivocarse en（弄错内容：me equivoqué en el cálculo 我算错了）vs estar equivocado（想法错了：estás equivocado 你错了）。",
    collocations:["equivocarse de dirección (走错方向)", "equivocarse de puerta (走错门)", "equivocarse en el examen (考试出错)", "equivocarse al + inf. (做…时出错)"],
    commonErrors:"❌ Equivoco（想表\"我错了\"）→ ✅ Me equivoco / Me he equivocado（\"自己出错\"用 equivocarse）；❌ Me equivoqué en casa（走错门）→ ✅ Me equivoqué de casa（认错对象用 de）。",
    phrases:["equivocarse es humano (谚:人皆出错)", "si no te equivocas, no aprendes (谚)", "equivocarse de persona (认错人)"],
    ref:"https://dle.rae.es/equivocar"
  }};
// ===== 易混词对比组映射（表头并列显示对比组所有词）=====
const VERB_USAGE_GROUPS = {
  'ser': ['ser','estar'],
  'estar': ['ser','estar'],
  'haber': ['haber','tener'],
  'tener': ['haber','tener'],
  'por': ['por','para'],
  'para': ['por','para'],
  'saber': ['saber','conocer'],
  'conocer': ['saber','conocer'],
  'pedir': ['pedir','preguntar'],
  'preguntar': ['pedir','preguntar'],
  'llevar': ['llevar','traer'],
  'traer': ['llevar','traer'],
  'quedar': ['quedar','quedarse'],
  'jugar': ['jugar','tocar'],
  'volver': ['volver','devolver'],
  'parecer': ['parecer','parecerse'],
  'deber': ['deber','deber de'],
  'pasar': ['pasar'],
  'dejar': ['dejar','salir'],
  'ir': ['ir','venir'],
  'mirar': ['mirar','ver'],
  'oír': ['oír','escuchar'],
  'decir': ['decir','hablar','contar'],
  'probar': ['probar','intentar','tratar de'],
  'acordarse': ['acordarse','recordar'],
  'lograr': ['lograr','conseguir'],
  'creer': ['creer','pensar','opinar'],
  'mudarse': ['mudarse','cambiar'],
  'prestar': ['prestar','pedir prestado'],
  'venir': ['venir','llegar'],
  'coger': ['coger','tomar'],
  'elegir': ['elegir','escoger'],
  'comprender': ['comprender','entender'],
  'realizar': ['realizar','hacer'],
  'permitir': ['permitir','dejar'],
  'contestar': ['contestar','responder'],
  'gastar': ['gastar','pagar']
,
  'poner': ["poner", "ponerse"],
  'levantar': ["levantar", "levantarse"],
  'llamar': ["llamar", "llamarse"],
  'sentir': ["sentir", "sentirse"],
  'encontrar': ["encontrar", "encontrarse"],
  'acabar': ["acabar", "acabar de"],
  'fijar': ["fijar", "fijarse en"],
  'negar': ["negar", "negarse a"],
  'dormir': ["dormir", "dormirse"],
  'despertar': ["despertar", "despertarse"],
  'vestir': ["vestir", "vestirse"],
  'sentar': ["sentar", "sentarse"],
  'olvidar': ["olvidar", "olvidarse de"],
  'casarse': ["casarse", "casarse con"],
  'quejarse': ["quejarse", "quejarse de"],
  'arrepentirse': ["arrepentirse", "arrepentirse de"],
  'esforzarse': ["esforzarse", "esforzarse por"],
  'enterarse': ["enterarse", "enterarse de"],
  'equivocarse': ["equivocarse", "equivocarse de"]};
