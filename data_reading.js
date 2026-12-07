/* data_reading.js — 阅读文章与长文（WP8 外链，自 index.html v98.81 内嵌段拆出，内容逐字未改）
   含 READING_ARTICLES/READING_LONGFORM/READING_LONGFORM_EXTENSIONS 及合并组装语句。
   进入阅读页时由 ensureIndexData('reading') 按需加载（与 data_daily.js 同组）。 */

// ===== READING ARTICLES DATA (外刊阅读精选文章) =====
const READING_ARTICLES = [
  // ---- A1 ----
  {id:'a1-1', level:'A1', date:'2026-07-27', source:'BBC Mundo', title:'Mi familia y yo', cat:'社会',
   paragraphs:[
     {zh:'我叫安娜，今年二十岁。我住在马德里，和我的家人在一起。我家有五口人：爸爸、妈妈、两个哥哥和我。',
      es:'Me llamo Ana y tengo veinte años. Vivo en Madrid con mi familia. En mi familia somos cinco: mi padre, mi madre, mis dos hermanos mayores y yo.',
      vocab:[{w:'vivir',m:'居住'},{w:'hermano mayor',m:'哥哥'},{w:'somos cinco',m:'我们有五口人'}],
      grammar:'tener + 年龄：西语用 tener 表达年龄，不 用 ser。例：Tengo veinte años (我20岁)。'},
     {zh:'我爸爸是老师，在一所学校工作。我妈妈是医生，在医院工作。我的两个哥哥是大学生。',
      es:'Mi padre es profesor y trabaja en una escuela. Mi madre es médica y trabaja en un hospital. Mis dos hermanos mayores son estudiantes universitarios.',
      vocab:[{w:'profesor',m:'老师(男)'},{w:'médica',m:'医生(女)'},{w:'universitario',m:'大学的'}],
      grammar:'trabajar en + 地点：在某个地方工作。例：Trabajo en un hospital。'},
     {zh:'周末我们一家人一起吃午饭。妈妈做饭，爸爸帮忙。我们很喜欢一起聊天。',
      es:'Los fines de semana, mi familia y yo almorzamos juntos. Mi madre cocina y mi padre ayuda. Nos gusta mucho charlar juntos.',
      vocab:[{w:'fin de semana',m:'周末'},{w:'almorzar',m:'吃午饭'},{w:'charlar',m:'聊天'},{w:'juntos',m:'一起'}],
      grammar:'nos gusta + 动词原形/名词：我们喜欢...。gusta 不随主语变复数。'}
   ]},
  {id:'a1-2', level:'A1', date:'2026-07-26', source:'El País', title:'En la cafetería',
   paragraphs:[
     {zh:'每天早上我去咖啡馆喝咖啡。咖啡馆在学校旁边，很小但很漂亮。',
      es:'Todas las mañanas voy a la cafetería para tomar café. La cafetería está al lado de la escuela. Es pequeña pero muy bonita.',
      vocab:[{w:'cafetería',m:'咖啡馆'},{w:'al lado de',m:'在...旁边'},{w:'pequeño/a',m:'小的'}],
      grammar:'ir a + 地点：去某地。例：Voy a la escuela (我去学校)。'},
     {zh:'我通常喝一杯牛奶咖啡，吃一个面包。服务员认识我，总是微笑着跟我打招呼。',
      es:'Normalmente pido un café con leche y como un pan. El camarero me conoce y siempre me saluda con una sonrisa.',
      vocab:[{w:'café con leche',m:'牛奶咖啡'},{w:'camarero',m:'服务员'},{w:'sonrisa',m:'微笑'},{w:'pedir',m:'点(餐)'}],
      grammar:'正常现在时表示日常习惯：Normalmente pido... (我通常点...)。频率副词放在动词前。'},
     {zh:'咖啡馆里有很多学生。他们聊天、看书、写作业。氛围很好。',
      es:'En la cafetería hay muchos estudiantes. Charlan, leen libros y hacen los deberes. El ambiente es muy bueno.',
      vocab:[{w:'hay',m:'有(存在)'},{w:'deberes',m:'作业'},{w:'ambiente',m:'氛围'}],
      grammar:'hay + 名词：表示存在。不随数量变化，永远是 hay。例：Hay muchos estudiantes。'}
   ]},
  // ---- A2 ----
  {id:'a2-1', level:'A2', date:'2026-07-27', source:'El Mundo', title:'Un día en Madrid',
   paragraphs:[
     {zh:'马德里是一座充满活力的城市。每天早上，地铁里挤满了去上班的人。街道上有很多咖啡店和面包店。',
      es:'Madrid es una ciudad llena de vida. Cada mañana, el metro está lleno de gente que va a trabajar. En las calles hay muchas cafeterías y panaderías.',
      vocab:[{w:'lleno de',m:'充满...的'},{w:'metro',m:'地铁'},{w:'panadería',m:'面包店'},{w:'gente',m:'人们(集合)'}],
      grammar:'estar lleno de：被...充满。estar + 形容词表示状态。例：El metro está lleno。'},
     {zh:'中午，马德里人喜欢去公园散步。丽池公园是最受欢迎的公园之一，很多人在那里跑步、晒太阳。',
      es:'Al mediodia, a los madrilenos les gusta pasear por los parques. El Parque del Retiro es uno de los más populares. Mucha gente corre o toma el sol allí.',
      vocab:[{w:'pasear',m:'散步'},{w:'parque',m:'公园'},{w:'tomar el sol',m:'晒太阳'},{w:'popular',m:'受欢迎的'}],
      grammar:'a alguien le gusta：某人喜欢。le gusta 用第三人称，不受主语数量影响。例：A los madrilenos les gusta pasear。'},
     {zh:'晚上，市中心的广场总是很热闹。人们在露台喝啤酒、吃tapas，一直持续到深夜。',
      es:'Por la noche, las plazas del centro siempre están muy animadas. La gente toma cervezas y come tapas en las terrazas hasta la madrugada.',
      vocab:[{w:'plaza',m:'广场'},{w:'animado/a',m:'热闹的'},{w:'terraza',m:'露台'},{w:'madrugada',m:'凌晨/深夜'},{w:'tapas',m:'西班牙小吃'}],
      grammar:'hasta + 时间：直到...。例：hasta la madrugada (直到深夜)。表示持续的时间终点。'},
     {zh:'如果你来马德里，一定要尝尝油条配热巧克力，这是最经典的早餐之一。',
      es:'Si vienes a Madrid, tienes que probar los churros con chocolate. Es uno de los desayunos más classicos.',
      vocab:[{w:'churros',m:'油条'},{w:'chocolate',m:'巧克力'},{w:'clasico/a',m:'经典的'},{w:'probar',m:'尝试'}],
      grammar:'si + 现在时 + 命令式：条件句。Si vienes (条件)，tienes que probar (结果/建议)。'}
   ]},
  {id:'a2-2', level:'A2', date:'2026-07-25', source:'BBC Mundo', title:'Mi viaje a Barcelona',
   paragraphs:[
     {zh:'去年夏天我去了巴塞罗那旅行。那是我第一次去那座城市，一切都让我印象深刻。',
      es:'El verano pasado hice un viaje a Barcelona. Era mi primera vez en esa ciudad y todo me impresiono mucho.',
      vocab:[{w:'verano pasado',m:'去年夏天'},{w:'impresionar',m:'给...留下深刻印象'},{w:'viaje',m:'旅行'}],
      grammar:' indefinido vs imperfecto：hice (简单过去时，完成的动作) vs era (未完成过去时，背景描述)。'},
     {zh:'圣家族大教堂太壮观了。高迪的设计独一无二，每面墙都讲述着不同的故事。',
      es:'La Sagrada Familia fue espectacular. El diseno de Gaudi es único. Cada fachada cuenta una historia diferente.',
      vocab:[{w:'espectacular',m:'壮观的'},{w:'diseno',m:'设计'},{w:'único/a',m:'独一无二的'},{w:'fachada',m:'外墙/立面'}],
      grammar:'ser + 形容词表示本质特征：es único (是独一无二的)。本质属性用 ser，不用 estar。'},
     {zh:'我在兰布拉大街走了很久，街边有各种表演者和画家。日落时分的海港特别美。',
      es:'Pase mucho rato por Las Ramblas. En la calle había varios artistas callejeros y pintores. El puerto al atardecer era especialmente hermoso.',
      vocab:[{w:'Las Ramblas',m:'兰布拉大街'},{w:'artista callejero',m:'街头艺人'},{w:'puerto',m:'海港'},{w:'atardecer',m:'日落'}],
      grammar:'había (imperfecto de haber)：表示过去存在的状态。例：había varios artistas (有各种艺人)。'}
   ]},
  // ---- B1 ----
  {id:'b1-1', level:'B1', date:'2026-07-27', source:'El País', title:'El teletrabajo: ventajas y desafios',
   paragraphs:[
     {zh:'近年来，远程办公已经成为许多公司的常态。疫情加速了这一趋势，但远程办公的利弊仍在讨论之中。',
      es:'En los ultimos años, el teletrabajo se ha convertido en la norma para muchas empresas. La pandemia acelero esta tendencia, aunque las ventajas y desventajas del trabajo desde casa siguen debatiendose.',
      vocab:[{w:'teletrabajo',m:'远程办公'},{w:'convertirse en',m:'变成'},{w:'pandemia',m:'疫情'},{w:'acelerar',m:'加速'},{w:'debatir',m:'辩论/讨论'}],
      grammar:'presente perfecto: se ha convertido (现在完成时) - 连接过去与现在的结果。se + 被动：siguen debatiendose (仍在被讨论)。'},
     {zh:'远程办公的最大好处之一是灵活性。员工可以自由安排时间，节省通勤时间，从而有更多时间陪伴家人。',
      es:'Una de las mayores ventajas del teletrabajo es la flexibilidad. Los empleados pueden organizar su tiempo libremente, ahorran tiempo de desplazamiento y, por lo tanto, tienen más tiempo para estar con sus familias.',
      vocab:[{w:'flexibilidad',m:'灵活性'},{w:'empleado',m:'员工'},{w:'desplazamiento',m:'通勤/出行'},{w:'por lo tanto',m:'因此'}],
      grammar:'poder + infinitivo：可以/能够做某事。pueden organizar (可以安排)。连接词 por lo tanto 引导结果。'},
     {zh:'然而，远程办公也带来了挑战。许多人感到孤独，缺少与同事面对面的交流。此外，工作与生活的界限变得模糊。',
      es:'Sin embargo, el teletrabajo también plantea desafios. Muchas personas se sienten solas y extran la interaccion presencial con sus compañeros. Además, la frontera entre la vida laboral y personal se vuelve borrosa.',
      vocab:[{w:'plantear',m:'提出/带来'},{w:'interaccion presencial',m:'面对面交流'},{w:'borroso/a',m:'模糊的'},{w:'extranar',m:'想念/怀念'}],
      grammar:'sentirse + 形容词：感到...。se sienten solas (感到孤独)。volverse + 形容词：变得(se vuelve borrosa)。'},
     {zh:'专家建议采用混合模式：部分时间在家办公，部分时间到公司。这样既保留灵活性，又维持社交联系。',
      es:'Los expertos sugieren adoptar un modelo hibrido: trabajar desde casa algunos días y acudir a la oficina otros. De este modo, se mantiene la flexibilidad sin perder el contacto social.',
      vocab:[{w:'modelo hibrido',m:'混合模式'},{w:'acudir',m:'前往'},{w:'de este modo',m:'这样/如此'},{w:'mantener',m:'保持'}],
      grammar:'sugerir + infinitivo：建议做某事。注意 sugerir 是 e>ie 词根变化动词。sin + infinitivo：在不...的情况下。'}
   ]},
  {id:'b1-2', level:'B1', date:'2026-07-26', source:'El Mundo', title:'La importancia del desayuno',
   paragraphs:[
     {zh:'营养学家一致认为，早餐是一天中最重要的一餐。然而，越来越多人因为赶时间而选择不吃早餐。',
      es:'Los nutricionistas coinciden en que el desayuno es la comida más importante del día. Sin embargo, cada vez más personas optan por saltarse el desayuno por falta de tiempo.',
      vocab:[{w:'nutricionista',m:'营养学家'},{w:'coincidir en',m:'在...上达成一致'},{w:'saltarse',m:'跳过/省略'},{w:'falta de tiempo',m:'时间不够'}],
      grammar:'coincidir en que + 虚拟式：在...方面达成一致。cada vez más + 形容词/名词：越来越...。'},
     {zh:'研究表明，不吃早餐会影响注意力和记忆力。学生如果吃营养均衡的早餐，在课堂上的表现明显更好。',
      es:'Los estudios indican que no desayunar afecta la concentracion y la memoria. Los estudiantes que desayunan de forma equilibrada rinden significativamente mejor en clase.',
      vocab:[{w:'concentracion',m:'注意力/专注'},{w:'equilibrado/a',m:'均衡的'},{w:'rendir',m:'表现/发挥'},{w:'significativamente',m:'显著地'}],
      grammar:'que 定语从句：Los estudiantes que desayunan (吃早餐的学生)。afectar + 名词：影响...。'},
     {zh:'理想的早餐应该包含蛋白质、碳水化合物和水果。一杯牛奶、一片全麦面包和一个香蕉就是不错的选择。',
      es:'Un desayuno ideal deberia incluir proteinas, carbohidratos y fruta. Un vaso de leche, una rebanada de pan integral y un platano constituyen una buena opción.',
      vocab:[{w:'proteina',m:'蛋白质'},{w:'carbohidrato',m:'碳水化合物'},{w:'pan integral',m:'全麦面包'},{w:'rebanada',m:'片'}],
      grammar:'deberia + infinitivo：应该(条件式，表示建议)。constituir(构成) - 注意 u>uy 词根变化。'}
   ]},
  // ---- B2 ----
  {id:'b2-1', level:'B2', date:'2026-07-27', source:'El País', title:'El cambio climatico y sus consecuencias',
   paragraphs:[
     {zh:'气候变化是当今人类面临的最严峻挑战之一。全球气温持续上升，极端天气事件日益频繁，生态系统正遭受不可逆转的破坏。',
      es:'El cambio climatico constituye uno de los retos más acuciantes a los que se enfrenta la humanidad en la actualidad. Las temperaturas globales siguen ascendiendo, los fenomenos meteorologicos extremos son cada vez más frecuentes y los ecosistemas sufren danos irreversibles.',
      vocab:[{w:'acuciante',m:'紧迫的'},{w:'ascender',m:'上升'},{w:'fenomeno meteorologico',m:'气象现象'},{w:'irreversible',m:'不可逆的'},{w:'ecosistema',m:'生态系统'}],
      grammar:'a los que：关系代词，指代 retos。se enfrenta a (面对) + que。seguir + gerundio：持续做某事(siguen ascendiendo)。'},
     {zh:'科学家警告说，如果不能在未来十年内大幅减少碳排放，全球平均气温升幅将突破1.5摄氏度的临界点。',
      es:'Los cientificos advierten de que, si no se logra reducir drasticamente las emisiones de carbono en la próxima decada, el aumento de la temperatura media global superara el umbral de 1,5 grados centigrados.',
      vocab:[{w:'advertir',m:'警告'},{w:'emisiones',m:'排放'},{w:'decada',m:'十年'},{w:'umbral',m:'门槛/临界值'},{w:'drasticamente',m:'大幅地'}],
      grammar:'si + presente + futuro：第一类条件句。si no se logra(条件)，superara(结果)。被动语态 se logra reducir (被实现减少)。'},
     {zh:'政府和企业必须承担更大的责任。向可再生能源转型、提高能源效率、推广绿色交通，这些都是刻不容缓的举措。',
      es:'Los gobiernos y las empresas deben asumir una mayor responsabilidad. La transicion hacia las energias renovables, la mejora de la eficiencia energetica y la promocion del transporte verde son medidas impostergables.',
      vocab:[{w:'asumir responsabilidad',m:'承担责任'},{w:'transicion',m:'转型'},{w:'energía renovable',m:'可再生能源'},{w:'eficiencia energetica',m:'能源效率'},{w:'impostergable',m:'刻不容缓的'}],
      grammar:'deber + infinitivo：必须。名词化：La transicion, la mejora, la promocion - 用冠词+名词表示动作概念，是高级西语写作技巧。'},
     {zh:'作为个人，我们同样可以做出贡献：减少一次性塑料的使用、选择公共交通、节约用水用电。每一个微小的行动都在改变世界。',
      es:'A nivel individual, también podemos contribuir: reducir el uso de plastico de un solo uso, optar por el transporte público y ahorrar agua y electricidad. Cada pequeña acción está cambiando el mundo.',
      vocab:[{w:'contribuir',m:'贡献'},{w:'un solo uso',m:'一次性的'},{w:'ahorrar',m:'节约'},{w:'a nivel individual',m:'在个人层面'}],
      grammar:'estar + gerundio：正在进行时(está cambiando)。reducir/optar/ahorrar - 不定式并列，表示目的和方式。'}
   ]},
  {id:'b2-2', level:'B2', date:'2026-07-26', source:'BBC Mundo', title:'La educación online: el futuro del aprendizaje',
   paragraphs:[
     {zh:'在线教育在短短几年内经历了前所未有的变革。从最初的辅助工具，它如今已经成为数百万学生的主要学习方式。',
      es:'La educación en linea ha experimentado una transformacion sin precedentes en apenas unos años. De ser una herramienta complementaria, ha pasado a convertirse en el principal medio de aprendizaje para millones de estudiantes.',
      vocab:[{w:'sin precedentes',m:'前所未有的'},{w:'apenas',m:'仅仅/才'},{w:'complementario/a',m:'补充的'},{w:'convertirse en',m:'变成'}],
      grammar:'ha experimentado/ha pasado (现在完成时) - 连接过去动作与当前状态。de + infinitivo + a + infinitivo：从...到...的过渡。'},
     {zh:'在线教育的优势显而易见：它打破了地理限制，让偏远地区的学生也能获得优质教育资源。此外，学习节奏可以灵活调整。',
      es:'Las ventajas de la educación online son evidentes: elimina las barreras geograficas y permite que estudiantes de zonas remotas accedan a recursos educativos de calidad. Además, el ritmo de aprendizaje se puede adaptar con flexibilidad.',
      vocab:[{w:'evidente',m:'显而易见的'},{w:'barrera geografica',m:'地理障碍'},{w:'remoto/a',m:'偏远的'},{w:'ritmo',m:'节奏'},{w:'adaptar',m:'调整/适应'}],
      grammar:'permitir que + 虚拟式：允许...做(permita que accedan)。被动语态 se puede adaptar (可以被调整)。'},
     {zh:'然而，批评者指出，线上学习缺乏面对面的互动，可能导致学习动力下降和社交技能发展不足。',
      es:'No obstante, los criticos senalan que el aprendizaje virtual carece de interaccion presencial, lo que puede provocar una disminucion de la motivacion y un desarrollo insuficiente de las habilidades sociales.',
      vocab:[{w:'crítico/a',m:'批评者'},{w:'carecer de',m:'缺乏'},{w:'motivacion',m:'动力'},{w:'habilidades sociales',m:'社交技能'},{w:'senalar',m:'指出'}],
      grammar:'lo que：中性关系代词，指代前面整个句子(carece de interaccion)。carecer de + 名词：缺少...。provocar + 名词：导致...。'},
     {zh:'未来的教育很可能是线上线下融合的混合模式。关键不在于选择哪种方式，而在于如何最大化每种方式的优势。',
      es:'El futuro de la educación probablemente sea un modelo hibrido que combine lo presencial y lo virtual. La clave no radica en elegir un formato u otro, sino en maximizar las fortalezas de cada uno.',
      vocab:[{w:'radicar en',m:'在于'},{w:'formato',m:'形式/格式'},{w:'fortaleza',m:'优势/强项'},{w:'maximizar',m:'最大化'}],
      grammar:'no...sino...：不是...而是...(高级句型)。combine (虚拟式) - 在关系从句中表示可能性。radicar en：关键在于。'}
   ]},
  // ---- B2 ----
  {id:'b2-1', level:'B2', date:'2026-07-30', source:'El País', title:'El impacto de la inteligencia artificial en el trabajo', cat:'科技',
   paragraphs:[
     {zh:'人工智能正以前所未有的速度改变着劳动市场。根据世界经济论坛的最新报告，到2030年，全球约有8500万个工作岗位将被AI取代，但同时也会创造9700万个新的就业机会。',
      es:'La inteligencia artificial está transformando el mercado laboral a un ritmo sin precedentes. Según el último informe del Foro Económico Mundial, para 2030 alrededor de 85 millones de puestos de trabajo serán reemplazados por la IA, aunque también se crearan 97 millones de nuevas oportunidades laborales.',
      vocab:[{w:'sin precedentes',m:'前所未有的'},{w:'informe',m:'报告'},{w:'puesto de trabajo',m:'工作岗位'},{w:'reemplazar',m:'取代'},{w:'oportunidades laborales',m:'就业机会'}],
      grammar:'futuro imperfecto (serán, crearan)：表示对未来的预测。aunque + indicativo：虽然(表达事实)。ritmo：速度。'},
     {zh:'专家们强调，关键在于"适应"而非"恐慌"。那些能够掌握数据分析、AI工具应用和创造性思维的人将从这场变革中获益最多。教育系统需要彻底改革以培养新型人才。',
      es:'Los expertos subrayan que la clave reside en la "adaptacion" más que en el "panico". Aquellos que sean capaces de dominar el analisis de datos, el uso de herramientas de IA y el pensamiento creativo serán los más beneficiados. El sistema educativo necesita reformarse radicalmente para formar nuevos talentos.',
      vocab:[{w:'subrayar',m:'强调'},{w:'panico',m:'恐慌'},{w:'dominar',m:'掌握'},{w:'herramientas',m:'工具'},{w:'radicalmente',m:'彻底地'},{w:'beneficiado',m:'受益者'}],
      grammar:'aquellos que + subjuntivo (sean capaces)：限定性从句表"那些能够...的人"。más que：而不是(表达对比)。residir en：在于。'},
     {zh:'然而，人工智能也带来了伦理挑战。数据隐私、算法偏见和就业不平等等问题亟待解决。全球各国正在竞相制定相关法律法规以规范AI的发展。',
      es:'Sin embargo, la IA también plantea desafios eticos. Problemas como la privacidad de datos, los sesgos algoritmicos y la desigualdad laboral requieren soluciones urgentes. Gobiernos de todo el mundo están elaborando marcos legales para regular el desarrollo de la IA.',
      vocab:[{w:'plantear',m:'提出'},{w:'sesgos',m:'偏见'},{w:'desigualdad',m:'不平等'},{w:'marcos legales',m:'法律框架'},{w:'urgente',m:'紧急的'}],
      grammar:'plantear + nombre：提出(问题/挑战)。estar + gerundio (elaborando)：表示正在进行。sin embargo：然而(转折连接词)。'}
   ]},
  {id:'b2-2', level:'B2', date:'2026-07-29', source:'BBC Mundo', title:'Cambio climatico: soluciones desde América Latina', cat:'社会',
   paragraphs:[
     {zh:'拉丁美洲仅贡献全球温室气体排放的8%，却是受气候变化影响最严重的地区之一。极端天气事件——从亚马逊的干旱到加勒比海的飓风——正变得越来越频繁和强烈。',
      es:'América Latina contribuye solo con el 8% de las emisiones globales de gases de efecto invernadero, y sin embargo es una de las regiones más afectadas por el cambio climatico. Los fenomenos meteorologicos extremos —desde sequias en el Amazonas hasta huracanes en el Caribe— son cada vez más frecuentes e intensos.',
      vocab:[{w:'emisiones',m:'排放'},{w:'gases de efecto invernadero',m:'温室气体'},{w:'sequia',m:'干旱'},{w:'huracan',m:'飓风'},{w:'sin embargo',m:'然而'}],
      grammar:'contribuir con：贡献...。cada vez más + adj.：越来越...。y sin embargo：然而(与主语倒装的强调句式)。'},
     {zh:'但是，该地区也在成为解决方案的一部分。哥斯达黎加99%的电力来自可再生能源，哥伦比亚正在大规模恢复安第斯森林，智利则率先发展绿色氢能技术。',
      es:'No obstante, la región también se está convirtiendo en parte de la solución. Costa Rica genera el 99% de su electricidad a partir de energias renovables. Colombia está restaurando a gran escala los bosques andinos, mientras que Chile lidera el desarrollo de la tecnología del hidrogeno verde.',
      vocab:[{w:'no obstante',m:'然而/不过'},{w:'energias renovables',m:'可再生能源'},{w:'a gran escala',m:'大规模地'},{w:'bosques',m:'森林'},{w:'liderar',m:'领导/引领'}],
      grammar:'no obstante = sin embargo (然而)。a partir de = basado en (基于/来自)。mientras que：而(对比两个主语的动作)。'},
     {zh:'这些举措不仅有助于应对气候变化，还创造了绿色就业机会并促进了技术创新。拉丁美洲的经验证明，经济发展与环境保护并非对立。',
      es:'Estas iniciativas no solo contribuyen a combatir el cambio climatico, sino que además generan empleos verdes e impulsan la innovacion tecnologica. La experiencia latinoamericana demuestra que el desarrollo económico y la proteccion del medio ambiente no son incompatibles.',
      vocab:[{w:'iniciativas',m:'举措/倡议'},{w:'combatir',m:'抗击'},{w:'impulsar',m:'推动'},{w:'medio ambiente',m:'环境'},{w:'incompatible',m:'不相容的/对立的'}],
      grammar:'no solo...sino que además：不仅...而且(高级递进句型)。demostrar que + indicativo：证明...(事实)。ser incompatible con：与...不相容。'}
   ]},
  {id:'a1-3', level:'A1', date:'2026-07-28', source:'El Mundo', title:'Mi día en la playa', cat:'旅游',
   paragraphs:[
     {zh:'上周末我和朋友们去了海滩。天气很好——阳光灿烂，海水温暖。我们带了很多食物和饮料。',
      es:'El fin de semana pasado fui a la playa con mis amigos. Hacía buen tiempo —hacía sol y el agua estaba caliente. Llevamos mucha comida y bebida.',
      vocab:[{w:'fin de semana pasado',m:'上周末'},{w:'hacía sol',m:'阳光灿烂(过去)'},{w:'agua',m:'水'},{w:'llevar',m:'携带'}],
      grammar:'hacer buen/mal tiempo：表达天气。用第三人称单数。过去时：hacía sol (阳光灿烂-背景)。'},
     {zh:'我们在沙滩上踢足球、游泳、堆沙堡。海水是蓝绿色的，非常清澈。我能看到小鱼在水里游来游去。',
      es:'Jugamos al fútbol en la arena, nadamos en el mar y construimos castillos de arena. El agua era de color azul verdoso y estaba muy clara. Pude ver los peces pequeños nadando en el agua.',
      vocab:[{w:'arena',m:'沙子/沙滩'},{w:'nadar',m:'游泳'},{w:'castillo',m:'城堡'},{w:'claro/a',m:'清澈的'},{w:'peces',m:'鱼(复数)'}],
      grammar:'jugar al + deporte：玩...运动。era vs estaba：era (本质颜色) vs estaba (状态清澈)。poder + infinitivo (过去)：pude ver (我能看到-已完成)。'},
     {zh:'日落时分，天空变成了橙色和粉色。我们坐在沙滩上一边吃零食一边看日落。真是美好的一天！',
      es:'Al atardecer, el cielo se volvio naranja y rosa. Nos sentamos en la arena y comimos unos aperitivos mientras mirabamos la puesta de sol. Fue un día maravilloso.',
      vocab:[{w:'atardecer',m:'日落'},{w:'ponerse/volverse',m:'变成'},{w:'aperitivo',m:'零食/开胃菜'},{w:'puesta de sol',m:'日落'},{w:'maravilloso/a',m:'美妙的'}],
      grammar:'volverse + color：变成某种颜色(状态变化)。mientras + imperfecto：当...的时候(同时进行)。fue un día：那真是(评价-简单过去时)。'}
   ]},
  {id:'a2-3', level:'A2', date:'2026-07-28', source:'BBC Mundo', title:'Los beneficios de leer todos los días', cat:'教育',
   paragraphs:[
     {zh:'每天阅读有很多好处。研究表明，每天阅读30分钟可以提高记忆力、词汇量和专注力。当你阅读时，你的大脑就像在做运动。',
      es:'Leer todos los días tiene muchos beneficios. Los estudios muestran que leer 30 minutos al día puede mejorar la memoria, el vocabulario y la concentracion. Cuando lees, tu cerebro hace como ejercicio.',
      vocab:[{w:'beneficio',m:'好处'},{w:'estudio',m:'研究'},{w:'mejorar',m:'提高/改善'},{w:'memoria',m:'记忆力'},{w:'cerebro',m:'大脑'}],
      grammar:'al día = cada día (每天) - 频率表达。cuando + presente：当...的时候(现在时条件句)。como：像(比喻)。'},
     {zh:'此外，阅读还能减轻压力。一本好书可以带你进入另一个世界，忘记日常的烦恼。很多人喜欢在睡前看书，因为这帮助他们入睡。',
      es:'Además, la lectura puede reducir el estrés. Un buen libro te puede llevar a otro mundo y hacerte olvidar las preocupaciones diarias. A mucha gente le gusta leer antes de dormir porque les ayuda a conciliar el sueño.',
      vocab:[{w:'estrés',m:'压力'},{w:'preocupaciones',m:'烦恼/忧虑'},{w:'antes de dormir',m:'睡前'},{w:'conciliar el sueño',m:'入睡'}],
      grammar:'además：此外(补充连接词)。reducir：减少(不规则动词 - reduzco)。ayudar a + infinitivo：帮助做某事。'},
     {zh:'如果你想开始养成阅读习惯，从小目标开始。每天只读10页，一个月后你就会惊讶于自己的进步。试试看吧！',
      es:'Si quieres empezar a crear el habito de lectura, empieza con metas pequeñas. Lee solo 10 paginas al día y dentro de un mes te sorprenderas de tu progreso. Pruebalo.',
      vocab:[{w:'habito',m:'习惯'},{w:'meta',m:'目标'},{w:'pagina',m:'页'},{w:'dentro de',m:'在...之内'},{w:'sorprenderse',m:'感到惊讶'}],
      grammar:'si + presente + imperativo：如果你想...就做...(条件建议句)。empezar a + infinitivo：开始做某事。probar：尝试(o→ue变位)。'}
   ]},
  {id:'b1-3', level:'B1', date:'2026-07-28', source:'El Mundo', title:'Como comer de manera saludable en España', cat:'生活',
   paragraphs:[
     {zh:'地中海饮食被公认为世界上最健康的饮食模式之一。它以橄榄油、新鲜蔬果、鱼类和全谷物为基础。西班牙作为地中海国家，拥有丰富的健康美食传统。',
      es:'La dieta mediterranea está reconocida como uno de los patrones alimentarios más saludables del mundo. Se basa en el aceite de oliva, las frutas y verduras frescas, el pescado y los cereales integrales. España, como país mediterraneo, cuenta con una rica tradicion gastronomica saludable.',
      vocab:[{w:'dieta mediterranea',m:'地中海饮食'},{w:'patron alimentario',m:'饮食模式'},{w:'aceite de oliva',m:'橄榄油'},{w:'cereales integrales',m:'全谷物'},{w:'contar con',m:'拥有'}],
      grammar:'estar + participio (reconocida)：被公认为(被动语态)。basarse en：基于。como = en calidad de (作为)。'},
     {zh:'然而，现代生活节奏正威胁着这一传统。快餐和加工食品越来越普遍，尤其是在年轻人中。专家建议每天至少吃五份水果和蔬菜。',
      es:'Sin embargo, el ritmo de vida moderno amenaza esta tradicion. La comida rápida y los alimentos procesados son cada vez más habituales, sobre todo entre los jóvenes. Los expertos recomiendan comer al menos cinco raciones de fruta y verdura al día.',
      vocab:[{w:'amenazar',m:'威胁'},{w:'alimentos procesados',m:'加工食品'},{w:'habitual',m:'常见的/普通的'},{w:'sobre todo',m:'尤其是'},{w:'racion',m:'份量'}],
      grammar:'cada vez más + adj.：越来越...。sobre todo = especialmente。al menos：至少。cinco raciones (注意racion为阴性名词)。'},
     {zh:'一个简单的方法是去当地市场购物。在那里你可以买到最新鲜的食材，而且价格通常比超市更实惠。此外，逛市场本身就是一种愉快的体验。',
      es:'Una manera sencilla es comprar en los mercados locales. Allí puedes conseguir los ingredientes más frescos y, generalmente, a precios más asequibles que en los supermercados. Además, pasear por el mercado es en sí mismo una experiencia agradable.',
      vocab:[{w:'sencillo/a',m:'简单的'},{w:'ingrediente',m:'食材/原料'},{w:'asequible',m:'实惠的'},{w:'en sí mismo',m:'本身'},{w:'agradable',m:'愉快的'}],
      grammar:'más...que：比较级。en sí mismo：本身(强调)。a precios：以...价格(前置词a与价格搭配)。pasear por：在...散步。'}
   ]},
  {id:'b1-4', level:'B1', date:'2026-07-26', source:'BBC Mundo', title:'La cultura del café en Latinoamérica', cat:'文化',
   paragraphs:[
     {zh:'咖啡不仅仅是饮品——在拉丁美洲，它是一种文化、一种社交仪式。从哥伦比亚的高山种植园到布宜诺斯艾利斯的百年咖啡馆，咖啡连接着这片土地的历史与人民。',
      es:'El café no es solo una bebida —en Latinoamérica, es una cultura, un ritual social. Desde las plantaciones de alta montana en Colombia hasta los cafes centenarios de Buenos Aires, el café conecta la historia y la gente de esta tierra.',
      vocab:[{w:'bebida',m:'饮品'},{w:'ritual social',m:'社交仪式'},{w:'plantacion',m:'种植园'},{w:'centenario/a',m:'百年的'},{w:'conectar',m:'连接'}],
      grammar:'no es solo...es：不仅仅是...而是(递进强调)。desde...hasta：从...到...。conectar con：与...连接。'},
     {zh:'在许多拉美国家，邀请某人喝咖啡是友谊和信任的象征。"我们喝杯咖啡吧"这句话往往意味着一次至少持续一小时的深度对话。',
      es:'En muchos países latinoamericanos, invitar a alguien a tomar un café es un simbolo de amistad y confianza. La frase "vamos a tomar un café" suele implicar una conversacion profunda que dura al menos una hora.',
      vocab:[{w:'invitar',m:'邀请'},{w:'simbolo',m:'象征'},{w:'amistad',m:'友谊'},{w:'confianza',m:'信任'},{w:'implicar',m:'意味着'}],
      grammar:'invitar a + inf.：邀请做某事。soler + inf.：通常做某事(o→ue变位)。al menos：至少。durar：持续(规则动词)。'},
     {zh:'每个国家都有自己的咖啡传统：哥伦比亚人偏爱淡咖啡(tinto)，古巴人喜欢浓烈的浓缩咖啡，而墨西哥人则发明了咖啡加肉桂的"café de olla"。',
      es:'Cada país tiene su propia tradicion cafetera: los colombianos prefieren el tinto (café suave), a los cubanos les encanta el café expreso fuerte, y los mexicanos inventaron el "café de olla" con canela.',
      vocab:[{w:'propio/a',m:'自己的'},{w:'tinto',m:'黑咖啡(哥伦比亚用语)'},{w:'suave',m:'柔和的/淡的'},{w:'canela',m:'肉桂'},{w:'inventar',m:'发明'}],
      grammar:'cada + singular：每个(单数名词)。preferir：偏好(e→ie变位)。gustar结构：a alguien le gusta(n)。'}
   ]}
];
// 各等级的主阅读材料：按真实外刊的篇章逻辑编写，B2 为 BBC Future 7-8 分钟精读体裁。
// 联网 RSS 只作为“实时短讯 + 原文入口”，不再将 200 字摘要冒充成长文。
const READING_LONGFORM = [
 {id:'lf-a1-ciudad',level:'A1',date:'2026-08-01',source:'BBC Mundo · Lectura graduada',cat:'生活',longForm:true,readingMinutes:4,title:'Una ciudad que aprende a caminar',url:'https://www.bbc.com/mundo/articles/caminar-ciudades-saludables',
  paragraphs:[
   {zh:'在许多城市，人们每天都开车、坐公交或骑摩托车。但最近，越来越多的居民也开始步行。他们不只是为了到达目的地，也希望在路上观察自己的街区。',es:'En muchas ciudades, la gente usa el coche, el autobús o la moto todos los días. Sin embargo, cada vez más vecinos también deciden caminar. No solo quieren llegar a un lugar: quieren mirar su barrio mientras avanzan.',vocab:[{w:'vecino',m:'邻居；居民'},{w:'avanzar',m:'前进'}],grammar:'cada vez más + sustantivo/verbo：表示“越来越多”。'},
   {zh:'市政府在学校、市场和地铁站附近增加了宽阔的人行道和树木。这样，老人、儿童和推婴儿车的人都能更安全地移动。',es:'El ayuntamiento ha ampliado las aceras cerca de escuelas, mercados y estaciones de metro. Así, las personas mayores, los niños y quienes llevan un carrito pueden desplazarse con más seguridad.',vocab:[{w:'acera',m:'人行道'},{w:'desplazarse',m:'移动；出行'}],grammar:'ha + participio：现在完成时，描述与现在有关的改变。'},
   {zh:'一些商店一开始担心顾客会减少。但几个月后，他们发现步行的人更容易停下来买一杯咖啡、一本书或水果。',es:'Al principio, algunos comercios temían perder clientes. Unos meses después, descubrieron que las personas que caminan se detienen con más facilidad para comprar un café, un libro o fruta.',vocab:[{w:'temer',m:'担心；害怕'},{w:'detenerse',m:'停下来'}],grammar:'Al principio / después：用来组织时间顺序。'},
   {zh:'步行并不能解决所有交通问题，但它让街道变得更安静，也让居民彼此认识。这个城市正在学习：有时慢一点，反而能看到更多。',es:'Caminar no resuelve todos los problemas del tráfico, pero hace las calles más tranquilas y ayuda a que los vecinos se conozcan. La ciudad está aprendiendo que, a veces, ir más despacio permite ver más cosas.',vocab:[{w:'tranquilo/a',m:'安静的；平和的'},{w:'permitir',m:'允许；使能够'}],grammar:'estar + gerundio：表示正在发生的变化。'}]},
 {id:'lf-a2-energía',level:'A2',date:'2026-08-01',source:'BBC Mundo · Lectura graduada',cat:'社会',longForm:true,readingMinutes:5,title:'Cuando la energía llega al barrio',url:'https://www.bbc.com/mundo/articles/energía-solar-comunitaria',
  paragraphs:[
   {zh:'过去，圣卢西亚社区经常停电。冰箱里的食物坏掉，学生无法在晚上学习，小商店也不得不提早关门。居民们长期认为这是无法改变的现实。',es:'Durante años, el barrio de Santa Lucía sufrió cortes de electricidad frecuentes. La comida se estropeaba en los frigoríficos, los estudiantes no podían estudiar por la noche y las pequeñas tiendas tenían que cerrar antes. Muchos vecinos pensaban que era una realidad imposible de cambiar.',vocab:[{w:'corte de electricidad',m:'停电'},{w:'estropearse',m:'变坏；损坏'}],grammar:'imperfecto（sufrió / podían / tenían）：用于描述过去的背景与习惯。'},
   {zh:'后来，一个由工程师、教师和居民组成的小组开始研究屋顶。他们发现学校、体育馆和市场都有足够的空间安装太阳能板。',es:'Después, un grupo formado por ingenieros, profesores y residentes empezó a estudiar los tejados. Descubrieron que la escuela, el polideportivo y el mercado tenían espacio suficiente para instalar paneles solares.',vocab:[{w:'tejado',m:'屋顶'},{w:'suficiente',m:'足够的'}],grammar:'empezar a + infinitivo：开始做某事；formado por：由……组成。'},
   {zh:'项目没有马上成功。首先，他们需要获得许可；之后，必须解释每一笔费用。为了让更多人参与，团队每周举行一次公开会议。',es:'El proyecto no funcionó de inmediato. Primero necesitaban conseguir permisos y, después, tenían que explicar cada gasto. Para que participara más gente, el equipo organizaba una reunión abierta cada semana.',vocab:[{w:'permiso',m:'许可'},{w:'gasto',m:'开支'}],grammar:'para que + subjuntivo（participara）：表达目的。'},
   {zh:'一年后，社区生产的电力已经能覆盖白天大部分公共需求。节省下来的钱被用于图书馆和儿童活动。',es:'Un año más tarde, la electricidad producida por el barrio ya cubría gran parte de las necesidades públicas durante el día. El dinero ahorrado se destinó a la biblioteca y a actividades para niños.',vocab:[{w:'cubrir',m:'覆盖；满足'},{w:'destinar',m:'用于；拨给'}],grammar:'ya：强调“已经”；被动式 se destinó 表示资金被分配。'},
   {zh:'居民并不认为太阳能是唯一的答案。不过，这个项目让他们明白，技术只有在社区共同参与时才真正发挥作用。',es:'Los vecinos no creen que la energía solar sea la única respuesta. No obstante, el proyecto les ha enseñado que la tecnología solo funciona de verdad cuando una comunidad participa y toma decisiones juntas.',vocab:[{w:'no obstante',m:'不过；然而'},{w:'tomar decisiones',m:'作决定'}],grammar:'solo cuando：强调条件；ha enseñado：现在完成时。'}]},
 {id:'lf-b1-algoritmos',level:'B1',date:'2026-08-01',source:'BBC Mundo · Análisis',cat:'科技',longForm:true,readingMinutes:7,title:'La vida cotidiana bajo la recomendación automática',url:'https://www.bbc.com/mundo/articles/algoritmos-recomendacion-vida-diaria',
  paragraphs:[
   {zh:'从我们早上打开音乐应用开始，算法就已经参与到日常生活中。它们为我们推荐新闻、路线、电影和商品。便利无疑存在，但研究人员提醒：便利不等于中立。',es:'Desde el momento en que abrimos una aplicación de música por la mañana, los algoritmos ya participan en la vida cotidiana. Nos recomiendan noticias, rutas, películas y productos. La comodidad es indudable, pero los investigadores recuerdan que la comodidad no equivale a neutralidad.',vocab:[{w:'equivaler a',m:'等同于'},{w:'indudable',m:'毋庸置疑的'}],grammar:'Desde el momento en que + presente：表达起点；no equivale a：不等于。'},
   {zh:'推荐系统会从过去的点击、搜索和停留时间中学习。因此，它往往会展示与用户已知内容相似的信息，而不是有挑战性的观点。',es:'Los sistemas de recomendación aprenden de los clics, las búsquedas y el tiempo que una persona pasa mirando una pantalla. Por eso tienden a mostrar información parecida a la que el usuario ya conoce, en lugar de presentar perspectivas que le resulten incómodas o desafiantes.',vocab:[{w:'tender a',m:'倾向于'},{w:'perspectiva',m:'观点；视角'}],grammar:'tender a + infinitivo：倾向于做某事；en lugar de + infinitivo：而不是。'},
   {zh:'问题并不在于机器做出所有决定，而在于我们很少看到它们依据什么做选择。如果一个平台优先展示愤怒内容，是因为它更重要，还是因为它更容易获得互动？',es:'El problema no consiste en que las máquinas tomen todas las decisiones, sino en que rara vez vemos con qué criterios eligen. Si una plataforma da prioridad a contenidos que provocan enfado, ¿es porque son más importantes o porque generan más interacción?',vocab:[{w:'criterio',m:'标准；依据'},{w:'dar prioridad a',m:'优先考虑'}],grammar:'no consiste en... sino en...：不是……而是……；疑问句用于提出论证问题。'},
   {zh:'一些城市正在要求平台解释自动化决定，尤其是在招聘、信贷或公共服务中。这并不意味着拒绝技术，而是要求当技术影响人的机会时，必须有人能够质疑它。',es:'Algunas ciudades empiezan a exigir que las plataformas expliquen sus decisiones automatizadas, sobre todo cuando afectan al empleo, al crédito o a los servicios públicos. No se trata de rechazar la tecnología, sino de exigir que alguien pueda cuestionarla cuando influye en las oportunidades de una persona.',vocab:[{w:'exigir',m:'要求'},{w:'cuestionar',m:'质疑'}],grammar:'cuando + presente：一般条件；no se trata de：并非在于。'},
   {zh:'对个人而言，最简单的做法也许不是放弃所有应用，而是偶尔主动搜索不同来源、关闭自动播放，并问自己：我选择了这些内容，还是它们选择了我？',es:'Para cada persona, la medida más sencilla quizá no sea abandonar todas las aplicaciones, sino buscar de vez en cuando fuentes distintas, desactivar la reproducción automática y preguntarse: ¿he elegido estos contenidos o los han elegido por mí?',vocab:[{w:'desactivar',m:'关闭；停用'},{w:'de vez en cuando',m:'偶尔'}],grammar:'quizá + subjuntivo（sea）：表达不确定性；被动意义 han elegido por mí。'}]},
 {id:'lf-b2-tecnología-cuerpo',level:'B2',date:'2026-08-01',source:'BBC Future · Adaptación pedagógica',cat:'科技',longForm:true,readingMinutes:8,title:'El cuerpo conectado: qué sabemos y qué no sabemos sobre la vida digital',url:'https://www.bbc.com/mundo/articles/cuerpo-conectado-vida-digital',
  paragraphs:[
   {zh:'关于屏幕的讨论常常集中于注意力或焦虑，但数字设备也重塑了身体习惯。关键并非断言“手机会伤害身体”，而是区分已知证据、合理假设和缺乏验证的担忧。',es:'El debate sobre las pantallas suele concentrarse en la atención o la ansiedad, pero los dispositivos digitales también están modificando hábitos corporales. La cuestión no consiste en afirmar sin matices que el teléfono daña el cuerpo, sino en distinguir entre evidencia consolidada, hipótesis plausibles y temores todavía insuficientemente verificados.',vocab:[{w:'sin matices',m:'不加限定地'},{w:'evidencia consolidada',m:'确立的证据'},{w:'insuficientemente',m:'不足地'}],grammar:'no consiste en... sino en...：用于界定论点；todavía + participio/adverbio 强调未完成状态。'},
   {zh:'以颈部姿势为例。低头看屏幕并不是新的医学诊断，但长时间维持头部前伸会增加肌肉和关节负担，这一点符合人体力学。真正困难的是区分短暂不适与长期风险。',es:'Tomemos la postura del cuello. Mirar una pantalla con la cabeza inclinada no constituye por sí mismo un diagnóstico médico nuevo, pero mantener durante horas una posición adelantada puede aumentar la carga sobre músculos y articulaciones, algo compatible con los principios de la biomecánica. La dificultad real reside en separar una molestia pasajera de un riesgo sostenido.',vocab:[{w:'por sí mismo',m:'本身'},{w:'carga',m:'负荷'},{w:'pasajero/a',m:'短暂的'}],grammar:'por sí mismo：本身；residir en + infinitivo：关键在于。'},
   {zh:'专家通常避免把复杂问题归因于单一设备。久坐、缺乏运动、工作压力、睡眠不足和办公环境都可能同时起作用。把所有责任推给手机，也许很容易，但很难科学地证明。',es:'Los especialistas suelen evitar atribuir problemas complejos a un único dispositivo. El sedentarismo, la falta de actividad física, el estrés laboral, el sueño insuficiente y el entorno de trabajo pueden actuar al mismo tiempo. Culpar exclusivamente al móvil resulta intuitivo, pero demostrarlo de manera concluyente es mucho más difícil.',vocab:[{w:'atribuir a',m:'归因于'},{w:'sedentarismo',m:'久坐生活方式'},{w:'concluyente',m:'确凿的'}],grammar:'suelen + infinitivo：通常；gerundio 作主语 Culpar... resulta...。'},
   {zh:'视力问题也说明了这种复杂性。近视率上升与更多室内生活同时出现，并不意味着每一分钟近距离阅读都会直接造成近视。部分研究提示，户外光照和活动时间可能具有保护作用。',es:'Los problemas visuales ilustran la misma complejidad. Que el aumento de la miopía coincida con una vida más interior no significa que cada minuto de lectura a corta distancia provoque miopía de forma directa. Diversas investigaciones sugieren que la luz exterior y el tiempo al aire libre podrían ejercer un efecto protector.',vocab:[{w:'coincidir con',m:'与……同时发生'},{w:'a corta distancia',m:'近距离'},{w:'ejercer',m:'发挥；施加'}],grammar:'Que + subjuntivo/indicativo 可作主语；podrían 表示谨慎推断。'},
   {zh:'另一个常被忽略的问题是手部。触摸屏训练的是点击、滑动和短暂反应，而不是握力或复杂精细动作。两者之间不能简单互换：某种能力提高，并不自动意味着整体运动技能也更强。',es:'Otra cuestión menos visible concierne a las manos. Las pantallas táctiles entrenan el clic, el deslizamiento y la reacción breve, no necesariamente la fuerza de agarre ni movimientos finos complejos. Ambas capacidades no son intercambiables: que una destreza mejore no implica automáticamente que la competencia motora global sea mayor.',vocab:[{w:'atañer a',m:'涉及；关乎'},{w:'destreza',m:'技能；灵巧'},{w:'implicar',m:'意味着'}],grammar:'no necesariamente：不一定；que + subjuntivo 作主语表达抽象命题。'},
   {zh:'当研究结果还不充分时，市场往往先给出答案：颈部贴片、专用支架或宣称能修复“科技损伤”的产品。谨慎的做法不是否定所有建议，而是询问证据来自哪里、样本有多大、效果是否被独立重复。',es:'Cuando los resultados científicos aún son incompletos, el mercado suele adelantarse con respuestas: parches para el cuello, soportes especializados o productos que afirman reparar supuestos daños tecnológicos. La actitud prudente no consiste en rechazar toda recomendación, sino en preguntar de dónde procede la evidencia, cuán amplia fue la muestra y si el efecto se ha replicado de forma independiente.',vocab:[{w:'adelantarse',m:'抢先；先行'},{w:'supuesto/a',m:'所谓的；假定的'},{w:'replicar',m:'重复验证'}],grammar:'cuán + adj.：多么；se ha replicado：现在完成时被动意义。'},
   {zh:'这并不意味着个人无能为力。把屏幕抬高、安排短暂的活动间隙、在户外步行、改变握持方式，这些措施成本低，且对整体健康有合理益处。它们不必被宣传为万能解决方案。',es:'Nada de esto significa que las personas carezcan de margen de acción. Elevar la pantalla, programar pausas breves de movimiento, caminar al aire libre y variar la forma de sujetar un dispositivo son medidas de bajo coste con beneficios razonables para la salud general. No es necesario presentarlas como soluciones universales para que resulten útiles.',vocab:[{w:'margen de acción',m:'行动空间'},{w:'de bajo coste',m:'低成本的'},{w:'universal',m:'普遍适用的'}],grammar:'No es necesario + infinitivo：不必；para que + subjuntivo 表目的/结果。'},
   {zh:'也许最重要的结论是，数字生活需要的不是恐慌，而是更好的习惯和更精确的问题。我们应当既避免把设备当成唯一罪魁，也避免因为缺乏绝对确定性就什么都不改变。',es:'Quizá la conclusión más útil sea que la vida digital no exige pánico, sino mejores hábitos y preguntas más precisas. Conviene evitar tanto convertir los dispositivos en el único culpable como dejar de cambiar nada porque no exista una certeza absoluta.',vocab:[{w:'culpable',m:'罪魁；责任方'},{w:'certeza',m:'确定性'},{w:'conviene',m:'最好；有必要'}],grammar:'Quizá + subjuntivo：不确定判断；tanto... como...：两个极端都应避免。'}],
  quiz:[
   {type:'Idea principal',ans:1,q:'¿Cuál resume mejor la tesis del artículo?',opts:['Los teléfonos son la causa demostrada de todas las enfermedades modernas.','Los efectos físicos de la vida digital deben analizarse con evidencia y sin explicaciones simplistas.','La única forma de proteger la salud es abandonar por completo los dispositivos.','Los productos comerciales para el cuello solucionan los riesgos tecnológicos.'],exp:'El texto defiende una lectura crítica: distingue evidencia, hipótesis y temores; no presenta al teléfono como causa única.',exp_es:'El artículo propone una lectura crítica: distinguir evidencia, hipótesis y temores, sin presentar el teléfono como una causa única.'},
   {type:'Inferencia',ans:2,q:'¿Qué se puede inferir sobre la miopía según el texto?',opts:['Toda lectura en pantalla provoca miopía de manera inmediata.','La tecnología no tiene ninguna relación posible con la visión.','La asociación entre vida interior y miopía requiere matices; el tiempo al aire libre puede ser protector.','Los estudios ya han eliminado cualquier duda sobre la causa de la miopía.'],exp:'“Coincidir” no equivale a “causar”. El artículo subraya que la correlación no basta para establecer una causalidad directa.',exp_es:'Coincidir no equivale a causar. El texto recalca que una correlación no basta para demostrar causalidad directa.'},
   {type:'Vocabulario en contexto',ans:0,q:'En el sexto párrafo, ¿qué significa que un efecto se haya “replicado de forma independiente”?',opts:['Que otros equipos hayan obtenido resultados comparables sin depender del estudio inicial.','Que una empresa haya vendido el mismo producto en varios países.','Que el experimento se haya publicado únicamente en una red social.','Que los participantes hayan repetido el cuestionario el mismo día.'],exp:'La replicación independiente aumenta la confianza en un resultado científico porque reduce la posibilidad de que dependa de un único equipo o muestra.',exp_es:'La replicación independiente aumenta la confianza en un hallazgo científico porque reduce la dependencia de un solo equipo o muestra.'},
   {type:'Organización textual',ans:3,q:'¿Qué función cumple el último párrafo?',opts:['Presentar una nueva enfermedad causada por el móvil.','Negar que existan hábitos saludables relacionados con las pantallas.','Recomendar comprar dispositivos de protección especializados.','Cerrar el argumento rechazando dos extremos: el pánico y la inacción.'],exp:'El cierre sintetiza la posición del texto: ni alarmismo absoluto ni pasividad ante hábitos modificables.',exp_es:'El cierre sintetiza la postura del texto: ni alarmismo absoluto ni pasividad ante hábitos modificables.'}]}
];

// 统一补足篇幅：A1≈350+、A2≈550+、B1≈800+、B2≈1200+ 西语词，形成可感知的难度阶梯。
var READING_LONGFORM_EXTENSIONS = {
 'lf-a1-ciudad':[
  {zh:'市政人员说，步行并不需要很昂贵的计划。有时，只要把过马路的时间加长、在路口放一张长椅，就能帮助更多人出门。',es:'Los responsables municipales explican que caminar no siempre exige planes caros. A veces basta con dar más tiempo para cruzar la calle o colocar un banco cerca de un cruce para que más personas se animen a salir.',vocab:[{w:'cruce',m:'十字路口'},{w:'animarse a',m:'鼓起勇气做某事'}],grammar:'bastar con + infinitivo：只需做某事。'},
  {zh:'年轻人还用手机地图找安静的路线。他们会把没有树荫、车很多或人行道太窄的路标记出来。地图因此成为改善街道的小工具。',es:'Los jóvenes también usan mapas en el teléfono para buscar rutas tranquilas. Marcan las calles sin sombra, con demasiados coches o con aceras estrechas. De este modo, el mapa se convierte en una pequeña herramienta para mejorar el barrio.',vocab:[{w:'sombra',m:'阴凉；树荫'},{w:'estrecho/a',m:'狭窄的'}],grammar:'convertirse en：变成；con + sustantivo 描述特征。'},
  {zh:'当然，有的人仍然需要开车或坐公交。步行的目标不是让所有人做同一件事，而是让每种出行方式都更安全、更方便。',es:'Claro que algunas personas siguen necesitando el coche o el autobús. El objetivo de caminar no es obligar a todos a hacer lo mismo, sino conseguir que cada forma de moverse sea más segura y más cómoda.',vocab:[{w:'obligar a',m:'强迫'},{w:'forma de moverse',m:'出行方式'}],grammar:'no es... sino...：不是……而是……。'}],
 'lf-a2-energía':[
  {zh:'安装完成后，学校的科学课也发生了变化。学生不再只在书中看到能源图表，而是每周查看屋顶实际生产了多少电。',es:'Cuando terminó la instalación, las clases de ciencias de la escuela también cambiaron. Los alumnos ya no veían gráficos de energía solo en los libros: cada semana comprobaban cuánta electricidad producían de verdad los paneles del tejado.',vocab:[{w:'instalación',m:'安装'},{w:'comprobar',m:'检查；核实'}],grammar:'ya no：不再；cuánta + 名词：多少。'},
  {zh:'雨天或冬天，产电量会下降。因此社区仍然需要公共电网。项目负责人强调，太阳能不是魔法，它必须与储能、节约和其他能源一起使用。',es:'En los días de lluvia o durante el invierno, la producción baja. Por eso el barrio todavía necesita la red pública. La coordinadora del proyecto insiste en que la energía solar no es magia: debe combinarse con almacenamiento, ahorro y otras fuentes.',vocab:[{w:'red pública',m:'公共电网'},{w:'almacenamiento',m:'储能'}],grammar:'por eso：因此；deber + infinitivo：应当。'},
  {zh:'也有人担心最初的投资太高。对此，团队公开所有合同，并解释长期节省如何回到社区。透明并没有消除每个争议，却让讨论更具体。',es:'Algunas personas también temían que la inversión inicial fuera demasiado alta. Ante esa duda, el equipo publicó todos los contratos y explicó cómo el ahorro de los próximos años volvería al barrio. La transparencia no eliminó todas las discusiones, pero las hizo más concretas.',vocab:[{w:'inversión inicial',m:'初始投资'},{w:'transparencia',m:'透明度'}],grammar:'temer que + subjuntivo（fuera）：担心某事。'},
  {zh:'如今，其他社区来参观这个项目。最重要的不是复制同样的屋顶，而是学会提出同样的问题：谁受益、谁参与、谁可以监督？',es:'Ahora otros barrios visitan el proyecto. Lo más importante no es copiar exactamente los mismos tejados, sino aprender a formular las mismas preguntas: quién se beneficia, quién participa y quién puede supervisar las decisiones.',vocab:[{w:'supervisar',m:'监督'},{w:'beneficiarse',m:'受益'}],grammar:'lo más importante es：最重要的是；疑问词引导的名词从句。'}],
 'lf-b1-algoritmos':[
  {zh:'这种不透明性会带来实际后果。如果求职平台不断向一个人展示低薪岗位，他可能以为市场只有这些机会；如果新闻应用不断重复同类观点，用户也可能误以为没有其他解释。',es:'Esta falta de transparencia puede tener consecuencias prácticas. Si una plataforma de empleo muestra una y otra vez ofertas mal pagadas a una persona, esa persona puede pensar que el mercado solo ofrece esas oportunidades. Si una aplicación de noticias repite siempre puntos de vista semejantes, el usuario también puede creer que no existen otras explicaciones.',vocab:[{w:'una y otra vez',m:'一再地'},{w:'semejante',m:'类似的'}],grammar:'Si + presente, presente：表达一般可能结果。'},
  {zh:'平台公司常说，推荐只是帮助用户节省时间。这并不完全错误。面对海量内容，没有筛选几乎无法选择。但筛选方式本身包含价值判断：什么被认为相关，什么被藏起来？',es:'Las empresas de plataformas suelen decir que las recomendaciones solo ayudan a ahorrar tiempo. No es una afirmación completamente falsa. Ante una cantidad enorme de contenidos, elegir sin filtros sería casi imposible. Sin embargo, el propio modo de filtrar contiene decisiones de valor: qué se considera relevante y qué queda oculto.',vocab:[{w:'filtro',m:'筛选器；过滤'},{w:'quedar oculto',m:'被隐藏'}],grammar:'Ante + sustantivo：面对；qué 引导间接疑问。'},
  {zh:'一些研究者建议用户定期查看推荐设置，也建议学校教授基本的数字素养。数字素养并不是学会每个软件按钮，而是知道何时该问：这条信息为什么现在出现在我面前？',es:'Algunos investigadores proponen que los usuarios revisen periódicamente sus ajustes de recomendación y que las escuelas enseñen alfabetización digital básica. Esta alfabetización no consiste en memorizar cada botón de un programa, sino en saber cuándo conviene preguntar: ¿por qué esta información aparece ahora delante de mí?',vocab:[{w:'periódicamente',m:'定期地'},{w:'alfabetización digital',m:'数字素养'}],grammar:'proponer que + subjuntivo：建议；cuándo conviene + infinitivo。'},
  {zh:'监管也面临困难。规则太严格可能限制创新，规则太弱又可能让不公平的模式持续很久。因而，透明度、独立审计和申诉渠道常被看作较平衡的起点。',es:'La regulación también afronta dificultades. Unas reglas demasiado estrictas pueden limitar la innovación, mientras que unas reglas demasiado débiles pueden permitir que los patrones injustos continúen durante mucho tiempo. Por eso la transparencia, las auditorías independientes y los canales de reclamación se consideran puntos de partida más equilibrados.',vocab:[{w:'auditoría',m:'审计'},{w:'reclamación',m:'申诉；投诉'}],grammar:'mientras que：而；se consideran：被认为。'},
  {zh:'最终，问题不是人类能否完全控制算法，而是能否保留理解、选择和反对的能力。技术越融入生活，这三种能力就越重要。',es:'En último término, la cuestión no es si los seres humanos pueden controlar por completo los algoritmos, sino si pueden conservar la capacidad de entenderlos, elegir entre alternativas y oponerse cuando sea necesario. Cuanto más integradas estén las tecnologías en la vida diaria, más importantes serán esas tres capacidades.',vocab:[{w:'oponerse',m:'反对'},{w:'cuanto más..., más...',m:'越……越……'}],grammar:'cuanto más + subjuntivo, más + futuro：渐进关系。'}],
 'lf-b2-tecnología-cuerpo':[
  {zh:'为了理解风险，有必要区分三个层面。第一，是某种姿势或习惯是否会带来即时不适；第二，是这种不适是否会在长期演变成疾病；第三，是设备本身是否比其他生活方式因素更重要。公众讨论经常把这三件事混为一谈。',es:'Para comprender el riesgo conviene diferenciar tres planos. El primero es si una postura o un hábito produce una molestia inmediata; el segundo, si esa molestia puede transformarse en una enfermedad a largo plazo; el tercero, si el dispositivo en sí pesa más que otros factores del modo de vida. En el debate público, estas tres cuestiones se confunden con frecuencia.',vocab:[{w:'plano',m:'层面'},{w:'a largo plazo',m:'长期来看'}],grammar:'conviene + infinitivo：最好；si 引导间接问题。'},
  {zh:'这一区分不仅是学术细节。若把所有头痛都归因于屏幕，人们可能忽视睡眠、焦虑、照明或未矫正视力等更可干预的原因。相反，如果完全否认姿势的作用，也会失去改善工作环境的机会。',es:'La distinción no es un detalle académico. Si se atribuye todo dolor de cabeza a la pantalla, pueden pasarse por alto causas más modificables, como el sueño, la ansiedad, la iluminación o una alteración visual no corregida. A la inversa, negar por completo el papel de la postura también puede hacer perder oportunidades para mejorar el entorno de trabajo.',vocab:[{w:'pasar por alto',m:'忽视'},{w:'modificable',m:'可改变的'}],grammar:'Si + presente, pueden + infinitivo；a la inversa：反过来。'},
  {zh:'在科学交流中，措辞也很重要。“可能相关”“与……一致”或“需要更多研究”并不意味着专家什么都不知道；它们常常意味着专家知道现有证据的边界。对不确定性的诚实，比过早的确定性更有价值。',es:'En la comunicación científica, las palabras importan. Decir que algo “podría estar relacionado”, que es “compatible con” una hipótesis o que “hacen falta más estudios” no significa que los expertos no sepan nada; a menudo significa que conocen los límites de la evidencia disponible. La honestidad sobre la incertidumbre vale más que una certeza prematura.',vocab:[{w:'evidencia disponible',m:'现有证据'},{w:'prematuro/a',m:'过早的'}],grammar:'no significa que + subjuntivo；a menudo：经常。'},
  {zh:'这种原则尤其适用于儿童和青少年。由于他们仍在成长，他们的运动、睡眠和社交习惯会互相影响。研究人员因此倾向于研究整个日常环境，而不是把屏幕时间当作唯一数字。',es:'Este principio es especialmente relevante para niños y adolescentes. Como todavía están creciendo, sus hábitos de movimiento, sueño y vida social se influyen mutuamente. Por ello, los investigadores tienden a estudiar el entorno cotidiano completo, en vez de tratar el tiempo de pantalla como una única cifra aislada.',vocab:[{w:'mutuamente',m:'相互地'},{w:'cifra aislada',m:'孤立数字'}],grammar:'como + indicativo：由于；en vez de + infinitivo：而不是。'},
  {zh:'工作场所同样不能依靠个人意志解决一切。一个员工可以调整椅子、站起来或 mirar lejos unos segundos, pero这些建议若与高强度任务、没有休息和糟糕的空间设计相冲突，就很难长期坚持。健康往往既是组织问题，也是个人问题。',es:'Los lugares de trabajo tampoco pueden confiarlo todo a la voluntad individual. Una persona puede ajustar la silla, levantarse o mirar a lo lejos durante unos segundos, pero esas recomendaciones son difíciles de mantener si chocan con tareas intensas, falta de pausas y un diseño deficiente del espacio. La salud suele ser una cuestión organizativa además de personal.',vocab:[{w:'confiar algo a',m:'把某事交给'},{w:'chocar con',m:'与……冲突'}],grammar:'si + presente：真实条件；además de：除了。'},
  {zh:'因此，最有用的建议往往不是最戏剧化的。改变一次设备高度、每小时短暂起身或把一次视频会议改成电话会议，看起来微不足道；不过，重复的小调整比偶尔的大决心更容易形成习惯。',es:'Por eso, los consejos más útiles no suelen ser los más dramáticos. Cambiar una vez la altura de un dispositivo, levantarse brevemente cada hora o convertir una videollamada en una llamada de audio puede parecer insignificante; sin embargo, los pequeños ajustes repetidos se transforman con más facilidad en hábitos que las grandes resoluciones ocasionales.',vocab:[{w:'insignificante',m:'微不足道的'},{w:'resolución',m:'决心；决定'}],grammar:'puede parecer + adjetivo；con más facilidad：更容易地。'},
  {zh:'对于读者来说，真正的挑战是把信息转化为可检验的问题：今天我坐了多久？我是否在户外活动？我的工作流程允许休息吗？这些问题不会提供一键式答案，却能让改变以可观察的方式开始。',es:'Para quien lee, el reto real consiste en convertir la información en preguntas verificables: ¿cuánto tiempo he permanecido sentado hoy?, ¿he estado al aire libre?, ¿mi forma de trabajar permite hacer pausas? Estas preguntas no ofrecen una respuesta de un solo clic, pero permiten iniciar cambios de una manera observable.',vocab:[{w:'verificable',m:'可验证的'},{w:'de un solo clic',m:'一键式的'}],grammar:'consistir en + infinitivo；preguntas directas como objeto discursivo。'},
  {zh:'这也是高质量阅读的目标。读者不应只记住一个令人恐惧的结论，而要学会识别证据、限定条件、反例和建议之间的关系。阅读科技与健康报道时，这种能力和知道一个术语一样重要。',es:'Ese es también el objetivo de una lectura rigurosa. El lector no debería limitarse a recordar una conclusión alarmante, sino aprender a reconocer las relaciones entre evidencia, condiciones, contraejemplos y recomendaciones. Al leer información sobre tecnología y salud, esa capacidad es tan importante como conocer un término especializado.',vocab:[{w:'riguroso/a',m:'严谨的'},{w:'contraejemplo',m:'反例'}],grammar:'no debería limitarse a... sino...：不应只……而应……。'}]
};
READING_LONGFORM.forEach(function(article){
  var extra=READING_LONGFORM_EXTENSIONS[article.id];
  if(extra) article.paragraphs=article.paragraphs.concat(extra);
});
