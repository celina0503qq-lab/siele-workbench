/* data_writing.js — 写作题库与范文（WP8 外链，自 index.html v98.81 内嵌段拆出，内容逐字未改）
   含 WRITING_TASKS/WRITING_EXTRA/SIELE_WRITING_BANK/SIELE_WRITING_TPL_GUIDES 及其组装语句、
   SIELE_WRITING_ESSAYS/WRITING_TASK_ESSAYS。进入写作页时由 ensureIndexData('writing') 按需加载。 */

const WRITING_TASKS = [
  {lvl:'A1', task:'写一封简短的自我介绍邮件（50-80词）。介绍你的名字、国籍、职业和爱好。', tips:'使用ser, tener, gustar等基础动词。注意名词与形容词的性数一致。'},
  {lvl:'A1', task:'描述你的一天（60-80词）。从早到晚写你的日常活动。', tips:'使用陈述式现在时。使用primero, después, luego, finalmente等连接词。'},
  {lvl:'A2', task:'写一封信给朋友，讲述你上周末做了什么（80-100词）。', tips:'使用简单过去时(pretérito indefinido)。注意时间表达：el sábado pasado, el fin de semana。'},
  {lvl:'A2', task:'描述你的家乡或居住的城市（80-100词）。包括地理位置、气候、特色。', tips:'使用hay, estar, tener。使用形容词描述特征。'},
  {lvl:'B1', task:'写一篇关于环保的议论文（120-150词）。讨论你日常生活中如何减少塑料使用。', tips:'使用条件式和虚拟式。使用por un lado, por otro lado, en conclusión等连接词。'},
  {lvl:'B1', task:'写一封正式投诉信（120-150词）。你在网上购物遇到了问题，要求退款。', tips:'使用正式语气(estimado/a, atentamente)。使用条件式表达礼貌。'},
  {lvl:'B2', task:'写一篇关于远程工作利弊的议论文（150-200词）。', tips:'使用虚拟式、条件式和连接词。使用además, sin embargo, por el contrario等。注意段落结构：引言、正文、结论。'},
  {lvl:'B2', task:'写一篇书评或影评（150-200词），推荐或不推荐一部你最近看过的作品。', tips:'使用评价性语言。使用no solo...sino también, a pesar de, aunque等结构。'},
];

// Additional SIELE writing tasks
const WRITING_EXTRA = [
  {lvl:'A2', task:'SIELE Tarea 1: 写一封邮件给语言学校，询问西语课程信息（60-100词）。', tips:'正式邮件格式。使用me gustaría saber, ¿podrían informarme sobre...?等礼貌句型。'},
  {lvl:'B1', task:'SIELE Tarea 2: 写一篇博客文章，分享你的西语学习经验（130-170词）。', tips:'非正式文体。使用primero, después, finalmente组织。分享个人感受和建议。'},
  {lvl:'B1', task:'SIELE Tarea 1: 写一封投诉邮件给酒店，描述入住期间的问题（60-100词）。', tips:'正式语气。使用estimado/a, atentamente。描述问题和要求解决方案。'},
  {lvl:'B2', task:'SIELE Tarea 2: 写一篇议论文讨论远程教育与传统教育的优劣（130-170词）。', tips:'SIELE写作Tarea2。使用además, sin embargo, en conclusión。段落清晰。'},
  {lvl:'B2', task:'SIELE Tarea 2: 就"是否应该限制社交媒体使用"写一篇观点文章（150-200词）。', tips:'议论文结构。引用数据：según un estudio...。用条件式和虚拟式。'},
  {lvl:'B2', task:'SIELE Tarea 1: 写一封正式邮件申请一个国际交流项目（80-120词）。', tips:'正式申请信。强调个人优势和动机。用me gustaría participar, considero que soy adecuado/a。'},
];

WRITING_TASKS.push(...WRITING_EXTRA);
// ===== v94.4: SIELE 写作题库 72 题（纯追加，不动现有 14 题下标）+ T2 passage + 模版指南 =====
const SIELE_WRITING_BANK = [
 {
  "id": "wt1_01",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 111,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 101 a 151 palabras a un amigo/a sobre: cómo pasaste las vacaciones de verano. Usa un registro informal y cubre los puntos del tema.",
  "title": "假期是怎么度过的",
  "model": "Querida Ana:\n\n¿Cómo has estado últimamente? Espero que estés bien. Hace una semana, mis amigos y yo fuimos a Valencia, una ciudad mucho más bonita que la mía, y pasamos allí cinco días.\n\nNos alojamos en un hotel con servicios muy buenos. Valencia se ha convertido en mi ciudad favorita porque me fascinan su cultura y sus paisajes. Durante esos días, estuvimos casi todo el tiempo en la playa: no solo tomamos el sol, sino que también probamos platos típicos, especialmente la paella.\n\nEl viaje estuvo lleno de momentos increíbles. ¿Te interesa conocer más detalles? Si te parece bien, podemos cenar juntas el viernes y te cuento todo.\n\nUn abrazo\nPaulina",
  "src": "pdf",
  "tips": "题目要点：假期是怎么度过的。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_02",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 125,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 150 palabras a un amigo/a sobre: un viaje que hiciste el año pasado. Usa un registro informal y cubre los puntos del tema.",
  "title": "一次旅游经历",
  "model": "Querida Ana:\n\n¿Qué tal? ¡Cuánto tiempo sin escribirnos! Te cuento que el verano pasado hice uno de los mejores viajes de mi vida: pasé dos semanas en Valencia con unos amigos.\n\nLa ciudad me encantó. Nos alojamos en un hotel pequeñito cerca de la playa, así que cada mañana íbamos a tomar el sol y bañarnos. Por las tardes paseábamos por el casco antiguo: la Catedral y el Mercado Central son impresionantes.\n\nLo mejor, sin duda, fue la comida. Probé la auténtica paella y ahora no paro de recomendársela a todo el mundo. Además, coincidimos con las fiestas locales, una mezcla genial de tradición y modernidad.\n\n¿Y tú? ¿Qué planes tienes para este verano? Me encantaría organizar algo juntas. Escríbeme pronto.\n\nUn abrazo fuerte,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：一次旅游经历。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_03",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 127,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 137 palabras a un amigo/a sobre: invitar a un amigo/a al cine. Usa un registro informal y cubre los puntos del tema.",
  "title": "邀请朋友看电影",
  "model": "Querida Ana:\n\n¿Qué tal llevas la semana? Te escribo para invitarte al cine el próximo fin de semana, si no tienes planes y te apetece salir un rato. Esta semana tengo varias citas de estudio con un compañero de clase, así que no puedo quedar antes.\n\nIríamos al cine Sango, que está muy cerca de tu casa. Quiero ver *Encanto*, la película de Disney que se estrenó el 10 de enero y me han dicho que es buenísima. Cuenta la historia de Mirabel, la única chica sin poderes mágicos de una familia donde todos tienen talentos especiales, y es la última esperanza para salvar la magia de su familia.\n\n¿Ya la has visto? Espero tu respuesta pronto para reservar las entradas si te apetece.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：邀请朋友看电影。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_04",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 128,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 118 a 168 palabras a un amigo/a sobre: a un amigo/a que no pudo venir a tu boda. Usa un registro informal y cubre los puntos del tema.",
  "title": "给一个想来参加你婚礼但没能来的朋友写信",
  "model": "Hola, Ana:\n\nLamento que no hayas podido venir a mi boda; te cuento cómo salió todo y cómo es nuestra nueva vida de casados.\n\nMe hace muchísima ilusión estar casada con Juan. Gracias al esfuerzo de mi familia y amigos, la boda fue incluso mejor de lo que imaginaba. Fue una celebración grande con muchos invitados, porque queríamos compartir nuestra alegría con todos, y preparamos comida y bebida de sobra para que nadie se quedara con hambre.\n\nEn cuanto a nuestra vida juntos, soy muy feliz. Al día siguiente de la boda adoptamos un perro llamado Coco, muy listo y cariñoso, y hacemos juntos deporte, lectura y cine en casa.\n\nMe gustaría invitarte a comer a nuestra casa nueva pronto. ¿Qué te parece la idea?\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：给一个想来参加你婚礼但没能来的朋友写信。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_05",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 118,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 108 a 158 palabras a un amigo/a sobre: tu curso de cocina (responde a un amigo/a). Usa un registro informal y cubre los puntos del tema.",
  "title": "朋友问你的厨艺课如何",
  "model": "Hola Ana, ¿qué tal?\n\nYa ves, por fin te cuento cómo van mis clases de cocina: todo marcha genial. He aprendido un montón y ya preparo varios platos sin mirar la receta. Mi profesor explica los contenidos muy bien, siempre pone ejemplos prácticos para que entendamos todo, y mis compañeros son súper amables, me ayudan cuando me trabo con algún paso. Eso sí, no todo es perfecto: a veces se pone de mal humor y tiene poca paciencia si nos equivocamos, así que practico bastante en casa para no fallar.\n\nTe echo mucho de menos, en cuanto nos veamos te cocino tu plato favorito para que lo pruebes. Cuéntame qué tal te va a ti.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "zh": "你最近好吗？我很高兴收到您的消息，我写信告诉您我的烹饪课程。\n一切都很顺利。我学到了很多，现在我知道怎么做一道菜了。\n另外，我很喜欢老师的教育方式。因为他把内容和问题都给我讲得很清楚，所以他总是举很\n多例子让我理解。另外，同学们也很友善，帮了我很多，让我听懂了老师说的话。\n非一切都是美好的。他是一个脾气暴躁的人，没有多少耐心。因此，我必须努力学习，以免\n出错。\n我想念你，希望很快能见到你。如果我们有机会，我会给你做一道最喜欢的菜。我等待你的\n答复。\n然而，并",
  "tips": "题目要点：朋友问你的厨艺课如何。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_06",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 111,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 108 a 158 palabras a un amigo/a sobre: rechazar la petición de cuidar a su gato. Usa un registro informal y cubre los puntos del tema.",
  "title": "拒绝帮朋友照顾猫",
  "model": "Querida Ana,\n\n¡Me hace muchísima ilusión que te vayas a estudiar al extranjero! Sobre el favor de cuidar a tu gato, siento mucho decirte que no puedo ayudarte.\n\nAcabo de mudarme a un piso compartido con tres personas más, y una de ellas tiene mucho miedo a los gatos, así que no puedo traerlo. Además, tengo un examen muy importante la semana que viene y necesito dedicar casi todo mi tiempo libre a estudiar para aprobarlo, no tendría tiempo de cuidarlo como se merece.\n\nEso sí, puedo hablar con mi tía, a ella le encantan los animales y seguro que acepta encantada. ¿Te parece bien? Dime algo pronto.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "zh": "我收到了你发给我的信息，我很高兴你要出国留学。\n关于你需要的帮助。恐怕我帮不了你。首先，我刚搬了公寓，现在我不再一个人住了，\n我和另外三个人合住，其中一个人害怕猫。另外，我下周要考试，我必须花更多的时间学习\n才能通过考试并取得好成绩，所以我没有足够的时间来照顾你的猫。\n不过，如果你同意，我可以和我阿姨谈谈。我相信她会接受的。因为他喜欢动物。为此，\n我要和她谈谈，等待我的答复。好吗？我很快就在等你的消息。",
  "tips": "题目要点：拒绝帮朋友照顾猫。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_07",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 114,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 107 a 157 palabras a un amigo/a sobre: tu mudanza a un piso nuevo. Usa un registro informal y cubre los puntos del tema.",
  "title": "你搬家到新的公寓",
  "model": "Hola Ana,\n\n¡Qué alegría saber de ti! Te quería contar que el mes pasado me mudé a un piso nuevo en el centro de la ciudad y me encanta.\n\nEs súper práctico: tengo supermercados, restaurantes y un hospital muy cerca, y mi habitación es mucho más grande y soleada que la anterior. Además, hay una parada de autobús justo debajo de casa, así que solo tardo diez minutos en llegar a la facultad. Ahora comparto piso con tres compañeros muy amables, y al dividir los gastos puedo ahorrar bastante dinero cada mes.\n\nLa semana que viene me gustaría invitarte a cenar aquí para que lo conozcas. ¿Qué te parece el plan?\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：你搬家到新的公寓。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_08",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 122,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 141 palabras a un amigo/a sobre: aceptar la invitación a cocinar en su casa. Usa un registro informal y cubre los puntos del tema.",
  "title": "朋友邀请你，去他家做菜",
  "model": "Hola Ana,\n\n¡Me ha hecho muchísima ilusión recibir tu invitación para cocinar en tu casa! Por supuesto que acepto, me parece un plan estupendo para pasar la mañana juntas.\n\nQuiero preparar un plato típico de mi país, muy famoso en China: huevos con tomate. Es una receta súper fácil y rápida, y queda perfecta para acompañar con arroz blanco. Para hacerla necesito medio kilo de tomates frescos, tres huevos, un poco de aceite y sal; si te gusta, puedo añadirle un poquito de azúcar para darle un toque dulce muy rico.\n\nMejor quedamos a las once de la mañana en tu casa, así podemos ir al supermercado juntas y preparar la comida con calma. ¿Te parece bien esta hora?\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：朋友邀请你，去他家做菜。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_09",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 129,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 139 palabras a un amigo/a sobre: no puedes alojar a tu amigo/a; recomienda otro alojamiento. Usa un registro informal y cubre los puntos del tema.",
  "title": "你不能接待朋友，推荐住宿",
  "model": "Querida Ana:\n\n¡Qué alegría saber que vendrás a Valencia! Es una ciudad preciosa y seguro que te encanta, pero siento mucho decirte que no podré alojarte. La semana que viene tengo un examen importante y debo dedicar casi todo el tiempo a estudiar para aprobar y sacar buena nota; además, mi piso es muy pequeño y no hay una cama cómoda para invitados, así que no estarías tranquila.\n\nTe recomiendo el Hotel Ángel, que tiene muy buenos servicios y precios razonables. Está en el centro, así que está muy bien comunicado, y alrededor hay muchos restaurantes y tiendas, ideal para moverte sin complicaciones. Puedes reservar por internet fácilmente y, si quieres, quedamos un día para tomar un café y pasear.\n\nEspero que disfrutes muchísimo del viaje.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：你不能接待朋友，推荐住宿。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_10",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 139,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 129 a 179 palabras a un amigo/a sobre: tu nuevo trabajo y la experiencia de la entrevista. Usa un registro informal y cubre los puntos del tema.",
  "title": "找到新工作，分享面试的经验",
  "model": "Querida Ana:\n\n¿Qué tal? Te escribo para contarte que hoy es mi primer día en el nuevo trabajo y todo va genial: mis compañeros son súper amables y me ayudan mucho a adaptarme a la empresa y mis tareas, que de momento no son complicadas y me gustan un montón.\n\nSobre la entrevista, te cuento mi experiencia por si te sirve. Estaba nerviosa al principio, pero la entrevistadora fue muy cercana y me preguntó por mis prácticas y puntos fuertes. Lo importante es tener confianza en ti misma: no estés nerviosa ni tímida, explica tus ideas de forma clara y segura, y prepara antes ejemplos de tus trabajos anteriores; te saldrá mucho mejor.\n\nOye, Celia hará una fiesta la semana que viene con los compañeros de clase. ¿Te apuntas conmigo? Cuéntame qué tal te va todo.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：找到新工作，分享面试的经验。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_11",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 118,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 144 palabras a un amigo/a sobre: invitarle a tu graduación y a celebrar juntos después. Usa un registro informal y cubre los puntos del tema.",
  "title": "让他参加你的毕业典礼，结束后一起玩",
  "model": "Querida Ana:\n\n¿Cómo van tus clases y el nuevo trabajo? Hace semanas que no nos vemos, así que te escribo para invitarte a mi ceremonia de graduación de la universidad, que será el sábado 15 de junio por la mañana. Estoy súper contenta y me encantaría que estuvieras conmigo en un día tan importante para mí.\n\nDespués de la ceremonia haré una pequeña fiesta con mis compañeros en el jardín de mi casa: cantaremos, bailaremos y probaremos una tarta riquísima. Cuando termine todo, me gustaría que viajaras conmigo a Valencia unos días. Es una ciudad con mucho encanto, playas tranquilas y una paella deliciosa, seguro que disfrutamos un montón.\n\n¿Te animas? Escríbeme pronto para confirmar.\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：让他参加你的毕业典礼，结束后一起玩。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_12",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 117,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 140 palabras a un amigo/a sobre: tu vida después del nacimiento de tu hijo/a. Usa un registro informal y cubre los puntos del tema.",
  "title": "有孩子之后的生活",
  "model": "Querida Ana:\n\n¿Qué tal? Me hizo muchísima ilusión tu mensaje, te quiero contar cómo es mi vida desde que nació mi hijo.\n\nEstoy bien de salud, aunque he engordado un poco y por eso he decidido hacer ejercicio para volver a mi peso anterior. Desde el parto nuestra vida está mucho más ocupada: además de trabajar, tenemos que cuidar al bebé todo el rato, y hay días que apenas tenemos tiempo libre. Pero cada vez que veo su carita, me olvido de todo el cansancio y soy súper feliz.\n\nMe alegro un montón de que vengas a Madrid. ¿Te parece venir a cenar a nuestra casa nueva un día? Nos haría muchísima ilusión verte.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：有孩子之后的生活。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_13",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "formal",
  "lvl": "B1",
  "words": 125,
  "task": "SIELE Tarea 1 — Escribe un email formal de 103 a 153 palabras sobre: a una inmobiliaria para pedir información sobre un alquiler. Usa un registro formal (estimado/a..., atentamente) y cubre los puntos del tema.",
  "title": "给房产中介写邮件寻租",
  "model": "Estimado señor:\n\nSoy Paulina, una estudiante china que vivirá en Madrid desde julio durante seis meses. Me dirijo a usted para solicitar información sobre el alquiler de un apartamento cerca de mi escuela.\n\nNecesito una vivienda pequeña, porque viviré sola: un salón, un dormitorio, una cocina y un baño serían suficientes. Prefiero que esté bien comunicada, cerca de paradas de autobús y, si es posible, de una estación de metro. Mi presupuesto máximo es de 800 euros al mes, incluidos los gastos de comunidad.\n\n¿Podría enviarme opciones que cumplan estas condiciones? Si hay alguna disponible, me gustaría visitarla este fin de semana, pues llego a Madrid el jueves por la tarde.\n\nQuedo a la espera de su respuesta. Muchas gracias por su ayuda.\n\nAtentamente,\nPaulina",
  "src": "pdf",
  "zh": "你好，早上好。我是 Paulina，一名来自中国的学生。我来找你是想\n请\n你帮我租一套公寓的忙。\n从今年 7 月开始，我将去西班牙学习，并在马德里呆了 6 个月。这就 是为什么我想在学\n校旁边租一套公寓。另外，最好的是交通便利，靠 近公交车站。不需要很大，因为我想一\n个人住。因此，只有一个客厅、 一间卧室、一间厨房和一间浴室对我来说就足够了。另外，\n价格便宜 一点更好。",
  "tips": "题目要点：给房产中介写邮件寻租。公函（formal）：Estimado/a... 开头，Atentamente / Un saludo cordial 结尾。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_14",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 128,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 145 palabras a un amigo/a sobre: a tu primo/a para quedar y ver una película. Usa un registro informal y cubre los puntos del tema.",
  "title": "给表妹回信，预定看电影的时间",
  "model": "Querida Ana:\n\n¿Qué tal llevas la semana? Hace días que quedamos en ir al cine, así que te escribo para cerrar el plan.\n\nMi idea es vernos el sábado por la tarde, ya que el viernes tengo un examen y necesito repasar. Podemos encontrarnos a las 17:00 en la entrada del cine Santiago, que está al lado de mi casa, y después tomar un café. ¿Te viene bien esa hora?\n\nSobre la película, vi Coco el mes pasado. Es una película animada sobre Miguel, un niño mexicano que sueña con ser músico, y durante el Día de los Muertos descubre la historia de su familia en la Tierra de los Muertos. ¿La has visto o prefieres otra comedia?\n\nDime tu opinión y confirmamos el horario.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "zh": "你最近好吗？我很高兴收到你的信息，我写信邀请你和我一起看电影。\n如果你觉得可以的话，下周末我们可以去我家附近的圣地亚哥电影院，因为这周五我有考试，\n我必须花更多的时间学习才能通过考试并取得好成绩。\n关于我看的最后一部电影是上个月和我男朋友一起看的，它叫《可可》。是一部关于米格尔\n的动画电影，他是一个梦想成为墨西哥音乐家的年轻人。在亡灵节，他发现了自己的过去，\n并开始了在亡灵之地的冒险。",
  "tips": "题目要点：给表妹回信，预定看电影的时间。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_15",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 138,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 121 a 171 palabras a un amigo/a sobre: recomendar un museo a tu amigo/a que va a visitar tu ciudad. Usa un registro informal y cubre los puntos del tema.",
  "title": "你的朋友要来家乡，推荐博物馆",
  "model": "Querida Ana:\n\n¡Bienvenida a Pekín! Me alegro mucho de que vengas a visitar mi ciudad y quiero recomendarte un museo que no te puedes perder: el Museo del Palacio, en la Ciudad Prohibida.\n\nEs uno de los museos más famosos de China, y con razón. En mi última visita quedé impresionada por la riqueza de su historia y por la colección de objetos imperiales que conserva. Recorrer sus patios y salas te ayudará a entender mejor la cultura china, además de ofrecer vistas preciosas. Te aconsejo reservar la entrada con antelación y dedicarle al menos tres horas.\n\nLamentablemente, no podré acompañarte: tengo un examen la semana que viene y debo concentrarme en estudiar. Cuando termine, podemos organizar otra salida juntas.\n\nEspero que disfrutes mucho de la visita. Escríbeme y me cuentas qué te ha parecido.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：你的朋友要来家乡，推荐博物馆。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_16",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "formal",
  "lvl": "B1",
  "words": 125,
  "task": "SIELE Tarea 1 — Escribe un email formal de 100 a 147 palabras sobre: pedir permiso a tu profesor/a (se casa tu mejor amigo/a). Usa un registro formal (estimado/a..., atentamente) y cubre los puntos del tema.",
  "title": "写给老师请假，自己最好的朋友要结婚",
  "model": "Estimada profesora:\n\nSoy Paulina, de la clase B. Me dirijo a usted para pedirle permiso para faltar a su clase este viernes. Ese día se casa mi mejor amiga y la ceremonia se celebra fuera de la ciudad, por lo que debo asistir y no podré estar en el aula.\n\nSoy consciente de que sus clases son muy importantes. Por eso, en cuanto regrese, estudiaré los contenidos por mi cuenta y pediré a mis compañeros que me expliquen las actividades y los apuntes de ese día. También haré las tareas correspondientes para no retrasarme.\n\nEspero que pueda comprender esta situación y autorizar mi ausencia, ya que la boda es un momento muy importante para ella y para mí.\n\nMuchas gracias por su atención.\n\nAtentamente,\nPaulina",
  "src": "pdf",
  "zh": "我是 B 班的 Paulina。我写信给你请求缺席本周五的课。因为那天我最好的朋友\n要庆祝她的婚礼，我必须去祝贺她，所以那天我恐怕不能去听她的课了。\n同时，我明白你所教的课上的知识是相当重要的，所以婚礼结束后我会尽力自学\n课文，并请同学给我讲解课程内容。\n我希望你能允许我缺席，因为这对我来说是一个非常重要的事件。我感谢你的理解。",
  "tips": "题目要点：写给老师请假，自己最好的朋友要结婚。公函（formal）：Estimado/a... 开头，Atentamente / Un saludo cordial 结尾。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_17",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "formal",
  "lvl": "B1",
  "words": 121,
  "task": "SIELE Tarea 1 — Escribe un email formal de 100 a 124 palabras sobre: al director/a del centro para preguntar por el horario de clases. Usa un registro formal (estimado/a..., atentamente) y cubre los puntos del tema.",
  "title": "写信给校长询问课表",
  "model": "Estimado señor director:\n\nSoy Paulina, una estudiante de la Facultad de Español de nuestra universidad. Me dirijo a usted para preguntarle por el horario de clases de este semestre.\n\nHasta ahora, los estudiantes de mi curso no hemos recibido ningún horario definitivo. Hemos consultado a varios profesores, pero tampoco ellos conocen la información oficial. Como mañana empieza el nuevo semestre, si no recibimos el horario pronto, no podremos asistir a las clases a tiempo ni saber a qué aula debemos ir, por lo que podríamos perder las primeras sesiones o llegar tarde a las asignaturas obligatorias. Por eso, ¿podría enviarme el nuevo horario lo antes posible?\n\nLe agradezco mucho su atención y quedo a la espera de su respuesta.\n\nAtentamente,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：写信给校长询问课表。公函（formal）：Estimado/a... 开头，Atentamente / Un saludo cordial 结尾。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_18",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 123,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 105 a 155 palabras a un amigo/a sobre: quieres adoptar un gatito. Usa un registro informal y cubre los puntos del tema.",
  "title": "想要养小猫",
  "model": "Querida amiga:\n\n¡Hola! Me alegro mucho de leer tu mensaje sobre el gatito para el que buscas un hogar. Me gustaría mucho adoptarlo.\n\nYa tengo experiencia cuidando animales: ahora vivo con Coco, un gato de cinco años, y Juan, un perro que acaba de cumplir dos años. Los dos son muy tranquilos y estoy segura de que se llevarán genial con el nuevo gatito, ya que ambos están acostumbrados a convivir con otras mascotas.\n\nMi casa tiene tres plantas, dos habitaciones libres y un jardín grande, así que tendrá mucho espacio para jugar, descansar y pasear. Además, trabajo desde casa, así que puedo acompañarlo y cuidarlo todo el día, incluso llevarlo al veterinario cuando haga falta.\n\nEspero tu respuesta pronto. Un abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：想要养小猫。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_19",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 111,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 143 palabras a un amigo/a sobre: una web de intercambio de idiomas. Usa un registro informal y cubre los puntos del tema.",
  "title": "语言交换的网站",
  "model": "Querida Lucía:\n\n¡Hola! He visto tu perfil en la web de intercambio de idiomas y me gustaría mucho practicar español contigo. Soy Paulina, vengo de China y llevo un año aprendiendo este idioma.\n\nMe encanta la música española y su cultura, por eso quiero mejorar mi expresión oral y la comprensión auditiva. Yo puedo ayudarte con el chino: ya participé en varios intercambios en mi universidad, así que sé cómo explicar cosas básicas de forma sencilla.\n\nSi te viene bien, podemos quedar el fin de semana en el parque central para hablar un rato. También podemos usar la plataforma si prefieres no salir. ¿Qué te parece la idea?\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：语言交换的网站。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_20",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 139,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 129 palabras a un amigo/a sobre: tu plato favorito. Usa un registro informal y cubre los puntos del tema.",
  "title": "最喜欢的一道菜",
  "model": "Querida Ana:\n\n¡Hola! ¿Cómo estás? Hoy quiero contarte cuál es mi plato favorito. Soy de Sichuan, una provincia de China famosa por su comida picante, pero mi plato preferido es el bocadillo de calamares, que probé el año pasado en Madrid.\n\nSe prepara con una barra de pan crujiente rellena de calamares frescos rebozados con harina y fritos hasta quedar dorados. No lleva salsas complicadas, pero es muy sencillo y delicioso. Para mí es una comida perfecta para un almuerzo rápido, y cada vez que lo como recuerdo mi viaje por España. Lo suelo pedir los sábados, cuando salgo a pasear por el centro con mis compañeros.\n\n¿Y tú? ¿Has probado este plato? Si quieres, la próxima semana podemos ir juntas a un bar cercano para que lo pruebes. Cuéntame cuál es tu comida favorita cuando puedas.\n\nBesos,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：最喜欢的一道菜。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_21",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 129,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 106 a 156 palabras a un amigo/a sobre: tu cantante o grupo favorito. Usa un registro informal y cubre los puntos del tema.",
  "title": "喜欢的歌手",
  "model": "Querida Lucía:\n\n¿Qué tal? Quiero hablarte de mi grupo favorito, Siloé, una banda de Valladolid. Sus canciones han tenido un impacto muy profundo en mí y siempre me animan cuando estoy cansada.\n\nMi canción preferida se llama «Todos los besos». Es muy rítmica y está llena de fuerza. Habla de esperar a alguien especial, incluso cuando nadie cree en esa persona. Me encanta su ambiente y, sobre todo, el coro final en los conciertos, cuando todo el público canta con el grupo.\n\nAdemás, su música me motiva y llena mis días de ilusión. Adoro la forma en que cantan con pasión en el escenario; su energía y su calidez siempre me conmueven.\n\n¿Y tú? ¿Cuál es tu cantante o grupo favorito? Cuéntame en tu próximo mensaje.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：喜欢的歌手。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_22",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 135,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 103 a 153 palabras a un amigo/a sobre: un pódcast de viajes que escuchas. Usa un registro informal y cubre los puntos del tema.",
  "title": "旅行播客",
  "model": "Querida Marta:\n\n¿Cómo estás? Quiero recomendarte un pódcast de viajes que escucho casi todas las semanas: se llama «Rutas con alma». Lo presentan dos jóvenes que visitan ciudades y pueblos de España y explican su historia, su comida y los lugares menos turísticos.\n\nMe gusta mucho porque sus explicaciones son claras y muy amenas. El episodio que más he disfrutado trata de Valencia: hablan de la Ciudad de las Artes, del Mercado Central y de la horchata con fartons. Gracias a él, he tomado muchas notas para mi próximo viaje.\n\nTambién dan consejos prácticos: cómo moverse en transporte público, dónde comer bien sin gastar mucho y qué hacer si solo tienes un día para visitar una ciudad.\n\nCreo que te gustará, porque a ti también te encanta viajar. ¿Conoces algún pódcast parecido?\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：旅行播客。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_23",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 142,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 141 palabras a un amigo/a sobre: una fiesta a la que fuiste (para tu blog). Usa un registro informal y cubre los puntos del tema.",
  "title": "分享 fiesta 的经历，在 blog 上",
  "model": "Hola a todos:\n\nQuiero compartir en el blog mi experiencia en una fiesta muy especial: el cumpleaños de mi mejor amiga, Ana. Fue en el jardín de su casa y, para mí, resultó inolvidable.\n\nAna invitó a sus familiares, compañeros de clase y amigos cercanos. Sus padres prepararon mucha comida casera y bebida fresca, además de una tarta de fresa enorme decorada con velas de colores. Después de cenar, bailamos y cantamos con la música a todo volumen. Todavía recuerdo las luces cálidas del jardín y el ritmo de las canciones; todos estábamos muy relajados y felices.\n\nLo que más me gustó fue el ambiente acogedor y poder pasar tiempo con personas que quiero. Por eso, esta fiesta sigue siendo uno de mis mejores recuerdos.\n\n¿Y vosotros? ¿Habéis vivido alguna fiesta parecida? Me encantaría leer vuestras historias en los comentarios.\n\nBesos,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：分享 fiesta 的经历，在 blog 上。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_24",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 130,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 110 a 160 palabras a un amigo/a sobre: tu novela favorita. Usa un registro informal y cubre los puntos del tema.",
  "title": "最喜欢的一本小说",
  "model": "Querida Ana:\n\n¡Cuánto me alegro de que te hayas animado a leer más novelas este semestre! Mi favorita, sin duda, es «La sombra del viento», de Carlos Ruiz Zafón. La descubrí hace tres años en una librería pequeña del centro, acompañada de mi prima Lucía, y me atrapó desde la primera página por su mezcla de misterio, amistad y secretos familiares en la Barcelona de posguerra.\n\nLa he releído ya tres veces, y siempre encuentro detalles nuevos que se me habían escapado antes; su atmósfera casi mágica me hace olvidar el ruido del mundo al leer. Creo que te encantaría, porque te gustan las historias con personajes muy humanos y escenarios que parecen vivos. Si quieres, te la presto la próxima semana cuando quedemos para tomar café.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：最喜欢的一本小说。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_25",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 137,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 137 a 187 palabras a un amigo/a sobre: una película que te impresionó. Usa un registro informal y cubre los puntos del tema.",
  "title": "电影",
  "model": "Querida Lucía:\n\n¿Cómo estás? Hace días que quería escribirte para hablarte de una película que me impresionó muchísimo: Coco. Es una cinta animada sobre Miguel, un joven mexicano que sueña con ser músico. Durante el Día de los Muertos, descubre parte de su pasado y vive una aventura en la Tierra de los Muertos.\n\nNo solo trata emociones universales, sino que integra con gran sensibilidad la tradición mexicana y el valor de la familia. La música es encantadora y encaja perfectamente con la historia. Al terminarla, sentí una emoción muy profunda, porque me ofreció una mirada nueva sobre la memoria, los seres queridos y el sentido de la vida. Además, ha recibido premios muy importantes en el cine internacional.\n\nCreo que te encantará. Cuéntame qué te parece si la ves este fin de semana.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "zh": "我是 24 岁的 Paulina，今天我想和大家分享我最令人印象深刻的电影。这部电影叫可可。\n这是一部关于米格尔的动画电影，他是一个梦想成为墨西哥音乐家的年轻人。在亡灵节，他\n发现了自己的过去，投入到亡灵之地的冒险中。我想人们会很喜欢这部电影的。\n影片不仅关注人类情感，还将墨西哥传统的家庭文化主题融入剧情。电影音乐很吸引人，完美融入剧情。\n电影中的歌曲《记住我》也成为了一首非常受欢迎的歌曲。\n我希望你也喜欢。你最喜欢的书是什么？我想看看你的评论",
  "tips": "题目要点：电影。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_26",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 134,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 116 a 166 palabras a un amigo/a sobre: la boda de un amigo/a y su vida de casado/a. Usa un registro informal y cubre los puntos del tema.",
  "title": "给朋友讲述婚礼及婚后生活",
  "model": "Querida Lola:\n\nLamento mucho que no pudieras asistir a mi boda, así que te escribo para contarte cómo fue la celebración y cómo es nuestra nueva vida de casados.\n\nMe siento feliz de haberme casado con Juan. Gracias al esfuerzo de mi familia y de varios amigos, la boda resultó más bonita de lo que había imaginado. Fue una celebración grande, porque queríamos compartir nuestra alegría con las personas importantes para nosotros. También preparamos mucha comida y bebida para todos los invitados.\n\nEn cuanto a nuestra vida juntos, al día siguiente adoptamos un perro llamado Coco, muy inteligente y adorable, que nos hace mucha compañía. Además, Juan y yo solemos hacer deporte, leer y ver películas juntos.\n\nMe gustaría invitarte a comer en nuestra nueva casa. ¿Qué día te vendría bien?\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：给朋友讲述婚礼及婚后生活。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_27",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 121,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 126 palabras a un amigo/a sobre: tu nuevo trabajo, la entrevista y la próxima reunión de antiguos alumnos. Usa un registro informal y cubre los puntos del tema.",
  "title": "找到新工作，分享面试的经验，邀请参加同学会",
  "model": "Querida Ana:\n\n¿Cómo estás? Me alegré mucho al recibir tu mensaje y te escribo para hablarte de mi nuevo trabajo. Hoy es mi primer día y todo va muy bien. Mis compañeros son amables y me ayudan a conocer la empresa y las tareas que tengo que realizar.\n\nSobre la entrevista, creo que lo más importante es tener confianza. No hay que estar tímida; cuando te hagan preguntas, intenta explicar tus ideas con claridad y seguridad. También conviene escuchar con atención y responder de forma sencilla.\n\nPor último, ayer Celia me dijo que organizará una fiesta la próxima semana con los compañeros de nuestra clase. ¿Te gustaría ir conmigo? Sería una buena oportunidad para vernos.\n\nEspero tu respuesta.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：找到新工作，分享面试的经验，邀请参加同学会。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_28",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 117,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 103 a 153 palabras a un amigo/a sobre: tu profesor/a favorito/a. Usa un registro informal y cubre los puntos del tema.",
  "title": "介绍自己喜欢的老师",
  "model": "Querida Marta:\n\n¿Qué tal? Hoy quiero hablarte de mi profesora favorita. Tiene unos cuarenta años, es guapa, lleva el pelo largo y es muy paciente. Cuando estudiaba en la universidad, nos enseñaba Español Básico y Cultura de los Países Hispanohablantes, y en sus clases aprendí mucho.\n\nAunque era bastante seria con los estudios y los trabajos, también nos contaba muchos cuentos propios para ayudarnos a adaptarnos a la vida universitaria. Todavía recuerdo que una vez le hice una pregunta y ella no solo me la resolvió con paciencia, sino que me dio varios ejemplos para que la entendiera mejor. Esa experiencia me impresionó mucho.\n\n¿Y tú? ¿Cómo era tu profesor favorito? Cuéntamelo cuando puedas.\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：介绍自己喜欢的老师。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_29",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "formal",
  "lvl": "B1",
  "words": 116,
  "task": "SIELE Tarea 1 — Escribe un email formal de 100 a 133 palabras sobre: un cargo que no reconoces en tu tarjeta de crédito (al banco). Usa un registro formal (estimado/a..., atentamente) y cubre los puntos del tema.",
  "title": "信用卡多了一笔消费，向银行提出诉求",
  "model": "Estimado señor o señora:\n\nMe llamo Paulina, soy clienta de su banco desde hace cinco años. Recientemente, descubrí un cargo extraño en mi tarjeta de crédito, por lo que le escribo para informarle de este problema.\n\nRecibí un mensaje sobre esta compra de 200 euros este lunes. Sin embargo, ese día no compré nada, no pagué ningún servicio ni presté mi tarjeta a nadie. Ahora, esta situación me produce mucha inseguridad y afecta mi vida cotidiana.\n\nPor ello, le pido que bloquee mi tarjeta ya, investigue este cargo y me responda antes del próximo viernes con una solución útil. Le doy las gracias por su atención y quedo a la espera de su respuesta.\n\nAtentamente,\nPaulina",
  "src": "pdf",
  "zh": "我叫 Paulina，是你们银行 5 年的客户。最近，我发现了一次异常的信用卡消费。因此，\n我写信给你是为了让你知道这个问题。\n本周一给我发了一条关于购买 200 欧元的消息。但事实上，那天我没有买任何东西，\n也 没有付任何服务费，也没有把卡借给任何人。\n现在，这给了我很多不安全感，影响了我的日常生活。无论如何，我希望你能尽快调查\n这个问题，并给我一个有用的解决方案。",
  "tips": "题目要点：信用卡多了一笔消费，向银行提出诉求。公函（formal）：Estimado/a... 开头，Atentamente / Un saludo cordial 结尾。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_30",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 120,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 103 a 153 palabras a un amigo/a sobre: tu vida durante las últimas vacaciones. Usa un registro informal y cubre los puntos del tema.",
  "title": "描述假期生活",
  "model": "Hola, Inés:\n\n¿Qué tal estás? Como te dije, pasé todas mis vacaciones en Girona con mi familia y lo pasé genial estos días.\n\nEl primer día visité la catedral del centro de la ciudad. Es tan grande y bonita que me hice una foto delante de ella. Al día siguiente, fui a la Universidad de Girona, donde estudia mi sobrina. Su campus está rodeado de árboles verdes y frondosos. Además, probé la comida de la cafetería universitaria y estaba muy rica. Durante mi estancia, alquilé un piso para poder pasear por las calles todos los días. ¡En fin, todo fue fantástico!\n\n¿Y tú? ¿Cómo fue tu viaje a Francia? Cuéntame todos los detalles cuando puedas. Escríbeme pronto.\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：描述假期生活。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_31",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 142,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 130 a 180 palabras a un amigo/a sobre: el curso de cocina que estás haciendo. Usa un registro informal y cubre los puntos del tema.",
  "title": "厨艺课",
  "model": "Querida Ana:\n\n¿Cómo estás? Me alegra recibir tu mensaje; te escribo para contarte cómo van mis clases de cocina.\n\nTodo va muy bien. He aprendido mucho y ya sé preparar varios platos. Además, me gusta el método de enseñanza de mi profesor: explica los contenidos y resuelve dudas con claridad, y siempre pone ejemplos para que entendamos todo. Aun así, no todo es perfecto. Es una persona de mal humor y con poca paciencia, así que tengo que practicar mucho para no cometer errores. Los compañeros son muy amables y me ayudan a seguir las explicaciones del tutor.\n\nEl único problema es que, cuando terminamos de usar las máquinas, nadie las limpia por voluntad propia y siempre termino ordenándolas yo. Te echo de menos y espero verte pronto; si tenemos ocasión, te cocinaré tu plato favorito. Espero tu respuesta.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "zh": "你最近好吗？我很高兴收到您的消息，我写信告诉您我的烹饪课程。\n一切都很顺利。我学到了很多，现在我知道怎么做一道菜了。\n另外，我真的很喜欢老师的教育方式。因为他把内容和问题解释得很清楚，而且总是给我很\n多例子让我理解，反过来，也不是一切都是美好的，他是一个脾气不好，没有太多耐心的人，\n所以，我必须努力学习，以免出错。此外，同学们也很友善，帮助我理解导师所说的话。\n但是也有我觉得不太好的地方，比如我们用完料理机，都没有人主动清理，最后还是我点的。\n我想念你，希望很快能见到你。如果我们有机会，我会给你做一道最喜欢的菜。我等待你的\n答复。",
  "tips": "题目要点：厨艺课。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_32",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 123,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 151 a 200 palabras a un amigo/a sobre: pedir alojamiento para las vacaciones. Usa un registro informal y cubre los puntos del tema.",
  "title": "请求住宿",
  "model": "Hola Lucía:\n\n¿Qué tal va todo por Ciudad de México? Hace semanas que no hablamos, y ahora te escribo para pedirte un gran favor.\n\nComo te comenté, pienso viajar allí del 12 al 20 de octubre para asistir a un congreso de arquitectura y conocer la ciudad. Los hoteles céntricos son muy caros para mi presupuesto, y me preguntaba si podría quedarme en tu piso esos días. Dormiré en el sofá sin ningún problema y no te causaré molestias, ya que pasaré casi todo el día fuera.\n\nA cambio, puedo llevarte los libros de edición española que querías, ayudarte con los gastos de comida y limpiar toda la casa antes de irme. ¿Crees que sería posible? Muchas gracias de antemano.\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：请求住宿。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_33",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 119,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 147 palabras a un amigo/a sobre: responder al saludo de un compañero/a que se interesa por tu salud. Usa un registro informal y cubre los puntos del tema.",
  "title": "同事问候生病的你",
  "model": "Querida Ana:\n\nMe alegro mucho de recibir tu mensaje. Te escribo para contarte cómo estoy de salud: ahora me siento mucho mejor.\n\nHace tres días me dolía el estómago, así que fui al hospital con mi madre y me hicieron una prueba. Por suerte, el problema no era grave. Solo tuve que ponerme una inyección y tomar unos medicamentos. Ahora estoy algo cansada y creo que necesito descansar en cama un par de días más; además, quiero volver al trabajo el próximo lunes. ¿Podrías ayudarme a decírselo a los otros compañeros?\n\nQuiero darte las gracias por preocuparte por mí. Si tienes tiempo, ¿te apetece cenar conmigo después del trabajo el lunes? Estoy deseando recibir tu respuesta.\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：同事问候生病的你。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_34",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 134,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 112 a 162 palabras a un amigo/a sobre: recomendar una escuela de idiomas. Usa un registro informal y cubre los puntos del tema.",
  "title": "语言学校的推荐",
  "model": "Hola, Luis:\n\nSoy Paulina, una estudiante de la escuela de idiomas ELE. Me alegro muchísimo de recibir tu mensaje y me gustaría compartir mi experiencia, por si te ayuda a elegir centro.\n\nPor un lado, los profesores son muy amables y pacientes, así que las clases son muy divertidas: no solo aprendes conocimientos del idioma, sino también aspectos de la historia de España. Por otro lado, los compañeros vienen de distintos países y todos son muy simpáticos; me ayudaron mucho con mis estudios. Además, el instituto ofrece servicios completos y el personal está disponible en todo momento. Sin embargo, no todo es perfecto: lo que menos me gusta es que su precio es más alto que el de otras escuelas.\n\nEspero que encuentres una buena escuela y puedas estudiar a gusto.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：语言学校的推荐。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_35",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 145,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 136 a 186 palabras a un amigo/a sobre: un libro que te gusta. Usa un registro informal y cubre los puntos del tema.",
  "title": "介绍喜欢的书",
  "model": "Hola, Carmen:\n\nSoy Paulina. Hoy me gustaría hablarte de mi libro favorito, que se titula Heidi.\n\nEste clásico es una historia muy acogedora y conmovedora. La obra sigue la vida de una niña llamada Heidi, que vive con su abuelo en las montañas. Es una mezcla de aventuras, amistad y amor familiar, y muestra cómo Heidi influye positivamente en la vida de quienes la rodean, incluido su abuelo, que al principio parece tener mal genio.\n\nHeidi se ha ganado el corazón de lectores de todas las edades. Me gusta mucho porque me ofrece una visión optimista del mundo y me recuerda que la felicidad suele estar en las relaciones y en el contacto con la naturaleza. Lo he leído varias veces y nunca me canso de su mensaje de esperanza y amor.\n\nEspero que también te guste. ¿Cuál es tu libro favorito?\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：介绍喜欢的书。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_36",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 118,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 127 palabras a un amigo/a sobre: tu opinión sobre el deporte. Usa un registro informal y cubre los puntos del tema.",
  "title": "对运动的看法",
  "model": "Querida Ana:\n\nMe alegro mucho de recibir tu mensaje y te escribo para compartir mi nueva afición.\n\nHace tres meses empecé a correr dos veces por semana en el parque de mi pueblo, y corro dos horas cada vez. Decidí empezar para tener un estilo de vida más saludable. Durante este tiempo, he descubierto que me he vuelto más sana y fuerte. Hasta ahora, correr no solo me ha ayudado a adelgazar, sino también a dormir mejor. Por otro lado, he conocido a mucha gente con la misma afición gracias a correr, y me siento muy feliz cuando salgo a entrenar.\n\n¿Y tú? ¿Cómo estás últimamente? ¿Qué has hecho estos días? Estoy esperando tu respuesta.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "zh": "我很高兴收到您的消息，我写信给您分享我的新爱好。\n三个月前，我开始每周在镇上的公园跑步两次。每次我跑两个小时。我决定开始\n拥有更健康的生活方式。\n在那段时间里，我发现它让我变得更健康、更强壮。到目前为止，跑步不仅帮助\n我减肥，还帮助我睡了一个好觉。\n另一方面，我通过跑步认识了很多有相同爱好的人。跑的时候还挺开心的\n你呢，最近怎么样？这些天你都干了些什么？我在等你的答复。",
  "tips": "题目要点：对运动的看法。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_37",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B2",
  "words": 133,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 111 a 161 palabras a un amigo/a sobre: tu mudanza a un piso nuevo. Usa un registro informal y cubre los puntos del tema.",
  "title": "搬家到新的公寓",
  "model": "Querida Ana:\n\nMe hizo mucha ilusión recibir tu mensaje, así que te cuento cómo va mi mudanza al piso nuevo.\n\nMe mudé hace una semana a un apartamento en el centro. A su alrededor hay restaurantes y tiendas de todo tipo, y está muy bien comunicado: tengo una estación de metro a cinco minutos y en diez llego a la escuela. Además, mi habitación es bastante soleada durante el día.\n\nMi compañera de piso se llama Lucía, tiene unos veinte años y es una chica tranquila, limpia y paciente. Aunque es muy activa, nunca hace ruido. El fin de semana pasado vinieron sus amigos, cenamos juntos y jugamos a juegos de mesa; la próxima semana volverán a visitarnos.\n\n¿Te apetece venir a comer con nosotros ese día? Espero tu respuesta.\n\nUn beso,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：搬家到新的公寓。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_38",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 135,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 144 palabras a un amigo/a sobre: los deportes al aire libre. Usa un registro informal y cubre los puntos del tema.",
  "title": "户外运动",
  "model": "Hola, Lucía:\n\nQuiero contarte mi nueva afición: hacer deporte al aire libre. A ver si te animas a probarla conmigo.\n\nHace un mes empecé a correr dos veces por semana en el parque que está cerca de mi casa. Antes pasaba todo el día en la oficina, y esa vida sedentaria me dejaba cansada y con dolor de cabeza a menudo. Por eso decidí moverme un poco más y respirar aire fresco.\n\nLa verdad es que ha sido un gran cambio. Ahora tengo más energía, estoy de mejor humor y casi no siento esas molestias. También me gusta ver los árboles y encontrarme con gente mientras corro.\n\n¿Sueles hacer deporte fuera de casa? Podríamos quedar un sábado para correr o dar una vuelta en bici. Espero que me cuentes qué te parece.\n\nUn abrazo,\nPaulina",
  "src": "pdf",
  "zh": "我是 Paulina，24 岁。今天我想告诉大家我的新爱好：户外运动。\n一个月前，我决定开始每周在离家很近的公园跑步两次。我决定开始做户外运动，以便有一\n个更健康的生活。因为以前我一直在我的办公室。这不仅使我疲惫不堪，还使我头痛。\n相反，现在，有了户外活动，我的心情更好了，我已经有了更多的精力。同时，我感觉不到\n疼痛。\n而你，你喜欢做户外运动吗？你可以在这个网站上发表评论。",
  "tips": "题目要点：户外运动。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt1_39",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T1",
  "type": "informal",
  "lvl": "B1",
  "words": 126,
  "task": "SIELE Tarea 1 — Escribe un mensaje/email informal de 100 a 129 palabras a un amigo/a sobre: cocinar un plato chino a tus amigos/as. Usa un registro informal y cubre los puntos del tema.",
  "title": "给朋友做中国菜",
  "model": "Querida Ana:\n\nGracias por tu mensaje. Claro que acepto tu invitación y me encanta la idea de cocinar juntas para los amigos.\n\nQuiero preparar un plato típico de China: huevos revueltos con tomate. Es muy conocido, sencillo y rápido de hacer, y combina perfectamente con arroz. Para cocinarlo necesito medio kilo de tomates frescos, tres huevos, un poco de aceite y sal. Si quieres, también puedo añadir una pizca de azúcar para que el sabor sea más suave.\n\nCreo que lo mejor es vernos en tu casa a las once de la mañana. Así tendremos tiempo de cortar los ingredientes con calma y preparar la comida antes de que lleguen los demás.\n\n¿Te parece bien? Escríbeme si necesitas que lleve algo más.\n\nUn gran abrazo,\nPaulina",
  "src": "pdf",
  "tips": "题目要点：给朋友做中国菜。私函（informal）：称呼亲切（Hola / Querido/a...），结尾用 Besos / Un abrazo。开头寒暄一句 + 正文覆盖要点 + 结尾期待回复。"
 },
 {
  "id": "wt2_01",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 256,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "市中心酒吧扰民，当局无所作为",
  "model": "Estimado señor director:\n\nSoy una vecina de este barrio céntrico y lectora habitual de su periódico. Escribo a propósito del ruido de los bares del centro, un problema que sufrimos cada noche y ante el cual las autoridades apenas han actuado. Por ello, me gustaría exponer mi experiencia, respaldar la queja con argumentos y proponer medidas concretas.\n\nEs cierto que estos locales generan empleo y dinamizan la economía local, y no pido que desaparezcan. Ahora bien, su actividad no puede ir en contra del descanso de quienes vivimos cerca. El ruido nocturno, unido a las voces en las terrazas, impide conciliar el sueño; con el tiempo, puede favorecer ansiedad, hipertensión e irritabilidad, sobre todo en niños y personas mayores. Además, si la situación continúa sin control, es probable que el valor de las viviendas disminuya y que muchas familias se sientan obligadas a marcharse, con lo que el barrio perderá también vecinos y comercio de proximidad.\n\nPara equilibrar ocio y convivencia, sería conveniente que el Ayuntamiento limitara el horario de cierre y controlara de forma especial las terrazas. Los locales deberían instalar sistemas de aislamiento acústico y mantener las puertas cerradas durante la noche. Asimismo, sería útil crear un canal de quejas rápido, que diera lugar a inspecciones y multas cuando se superen los límites permitidos. Si se informara a los hosteleros con antelación, estas medidas resultarían más justas y fáciles de cumplir.\n\nAgradezco que su periódico difunda esta realidad, para que las autoridades den una respuesta clara antes de que el problema empeore.\n\nAtentamente,\nPaulina",
  "passage": "Las quejas por el ruido nocturno no dejan de crecer en las grandes ciudades españolas. Solo en Barcelona, el teléfono de emergencias 112 recibió más de doce mil llamadas durante el último año por música alta y terrazas ruidosas en los barrios con ambiente nocturno. En Madrid, varios barrios han sido declarados zonas de protección acústica especial, donde los bares deben cerrar las terrazas antes de medianoche y bajar el volumen de la música. Los vecinos aseguran que no pueden dormir y que sus hijos no rinden en clase, mientras que los hosteleros advierten que nuevas restricciones destruirían miles de puestos de trabajo. El ayuntamiento anuncia ahora mediciones con sensores y multas más altas, pero las asociaciones de vecinos consideran insuficiente la respuesta oficial.",
  "fuente": "Adaptado de El País / El Periódico (2025): quejas de ruido en Barcelona y Madrid",
  "src": "pdf",
  "zh": "接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非\n常重要的问题。首先，我深知市中心的酒吧是我们城市经济发展的重要来源。不过，我必须指出，\n这些酒吧所产生的噪音，已经对居民的生活造成严重滋扰。\n一方面，噪声影响居民夜间休息，降低睡眠质量。另一方面，噪音会导致身心健康问题，如高血\n压、焦虑和抑郁。此外，如果市中心的噪音问题得不到解决，可能会导致房价下跌，从而影响居\n民的投资。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。\n一方面，解决方案之一可能是政府限制营业时间，尤其是在夜间。另一方面，食肆亦可加强隔音\n设施，尽量减少对附近居民的影响。最后，政府亦应为居民建立投诉渠道，以更好地解决问题。\n小红书：西语小透明",
  "tips": "题目要点：市中心酒吧扰民，当局无所作为。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_02",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 267,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "将公园改建为购物中心，失去活动场地",
  "model": "Estimado señor director:\n\nComo vecina de este barrio y lectora de este periódico, quiero manifestar mi preocupación por la posible sustitución del parque central por un centro comercial. Entiendo que el proyecto busca atraer inversión y crear empleo, pero perder ese espacio público afectaría gravemente la vida cotidiana del barrio y reduciría la calidad de vida de muchas familias.\n\nEn primer lugar, el parque es el único lugar cercano donde las familias salen a pasear, los mayores descansan y los niños juegan al aire libre. Si desapareciera, perderíamos un sitio gratuito para reducir el estrés y encontrarnos con los vecinos. En segundo lugar, al eliminarse una zona verde, disminuirían la sombra y la capacidad de filtrar el aire, lo que empeoraría las temperaturas y la calidad ambiental en una zona ya muy edificada. A ello se sumarían el ruido, el polvo y las molestias de una obra larga junto a las viviendas, además de un aumento del tráfico cuando el centro comercial estuviera en funcionamiento.\n\nA mi juicio, la mejor alternativa es conservar el parque y mejorar sus instalaciones, con bancos, zonas infantiles y más árboles. Si el comercio es necesario, sería preferible ubicarlo en otra zona menos residencial y mejor comunicada. En caso de que el proyecto continúe, las autoridades deberían mantener un área comunitaria abierta, incorporar techos verdes, paneles solares y sistemas de ahorro de agua, y limitar los horarios de construcción para no perturbar el descanso.\n\nConfío en que esta carta contribuya a un debate más equilibrado y en que las autoridades escuchen a los residentes antes de adoptar una decisión definitiva.\n\nAtentamente,\nPaulina",
  "passage": "El ayuntamiento ha presentado un plan para construir un centro comercial en el terreno del parque central, el único espacio verde grande del barrio. La noticia ha sorprendido a los vecinos, porque el consistorio firmó hace poco un contrato de casi setenta millones de euros para mantener más de tres mil zonas verdes de la ciudad. Las asociaciones recuerdan que el parque acoge desde conciertos hasta clases al aire libre y mercados de agricultores, y que en verano sus árboles rebajan la temperatura de las calles. Los comerciantes del barrio, en cambio, apoyan el proyecto porque promete cuatrocientos puestos de trabajo. El ayuntamiento asegura que habrá audiencia pública antes de aprobar el plan, pero no ha confirmado si el parque desaparecerá por completo.",
  "fuente": "Adaptado de El País (2025): contratos de mantenimiento de zonas verdes en Madrid",
  "src": "pdf",
  "zh": "作为附近居民提出其他不满和解决方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的\n问题。首先，我深刻理解政府采取这一措施的原因，特别是为了鼓励我们城市的经济发展。不过，我必须\n指出，政府的这个决定可能会给我们带来无穷无尽的麻烦。\n首先，如果公园被撤走，附近居民将失去一个休闲场所，工作压力将难以释放。其次，将公园改造成购物\n中心将意味着这片绿地的消失，导致空气质量下降，对环境产生负面影响。最后，我认为建造购物中心是\n一项长期工程，除了靠近住宅区外，还可能产生相当大的噪音污染。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。首先，\n解决方案之一可能是将社区活动中心保留在购物中心。另一方面，当局可以采用可持续设计，如安装太阳\n能电池板和雨水收集系统，以节约能源和水，从而减少因绿地损失而产生的负面影响。最后，一个更好的\n解决方案是适当地规划施工时间表，以避免造成不便。\n总之，如果你能公布我的建议，以便当局考虑我们对此事的意见，我将不胜感激。与此同时，鉴\n于这种情况，我们期待地方当局立即作出反应。\n小红书：西语小透明",
  "tips": "题目要点：将公园改建为购物中心，失去活动场地。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_03",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 266,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "国际马拉松比赛，主办方临时改期",
  "model": "Estimado señor director:\n\nMe dirijo a usted como corredora inscrita en el maratón internacional y lectora de este periódico para mostrar mi desacuerdo con el adelanto de la prueba en un mes. Muchos participantes hemos organizado nuestra vida deportiva y personal en torno a la fecha anunciada, por lo que este cambio repentino nos coloca en una situación muy difícil, apenas unas semanas antes de la competición.\n\nEl principal problema es que un maratón exige una preparación progresiva. Modificar el calendario de entrenamientos en tan poco tiempo obliga a aumentar cargas o reducir las fases de recuperación, lo que incrementa de forma clara el riesgo de lesiones. Tampoco puede ignorarse el aspecto económico: numerosos corredores ya habíamos reservado vuelos, hoteles o permisos laborales para la fecha original, y un cambio puede generar gastos adicionales que no deberíamos asumir, además de afectar a quienes viajan acompañados.\n\nPor ello, la medida más razonable sería mantener la fecha inicial. Si la organización tuviera razones de fuerza mayor, debería ofrecer alternativas claras: inscripción gratuita para la siguiente edición, reembolso de los gastos justificados o cambio de sede con aviso suficiente. Asimismo, sería necesario que comunicara la información directamente a cada atleta y habilitara un servicio de atención para resolver dudas, sin limitarse a un comunicado breve en internet.\n\nConfío en que esta carta contribuya a que el comité escuche a los participantes y actúe con responsabilidad, pues una prueba internacional debe cuidar también la confianza de quienes la hacen posible. Agradezco la difusión de estas propuestas para que nuestras preocupaciones sean atendidas antes de tomar una decisión definitiva.\n\nAtentamente,\nPaulina",
  "passage": "La organización del maratón internacional de la ciudad ha anunciado un cambio de fecha a solo tres semanas de la prueba, lo que ha provocado el malestar de miles de corredores. El evento, que cada año reúne a más de veinte mil participantes de cincuenta países, se trasladará por la previsión de lluvias torrenciales y el riesgo de inundaciones activado por las autoridades meteorológicas. Muchos corredores ya habían pagado hoteles y viajes, y exigen la devolución de la inscripción o un cambio de título gratuito. La organización ha comunicó que no devolverá el importe, pero ofrecerá descuentos para la edición del año próximo y mantiene el mismo recorrido. Los ayuntamientos de la zona apoyan el aplazamiento por seguridad y recuerdan que en ediciones anteriores las autoridades suspendieron eventos similares ante alertas rojas.",
  "fuente": "Adaptado de mariskalrock.com / hellovalencia.es (2024-2025): aplazamientos y cancelaciones de eventos por alertas meteorológicas",
  "src": "pdf",
  "zh": "接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的\n问题。作为一名参加国际马拉松比赛的选手，我谨表示坚决反对将比赛日期提前一个月的决定。这一意想\n不到的变化给我们为原定日期做准备的跑步者带来了几个问题。\n首先，我们将不得不在很大程度上重新调整我们的训练并适应新的赛程，这可能会带来更大的受伤风险。\n其次，一些跑步者可能已经在预定的马拉松日期之前安排了旅行和住宿。更改日期可能会导致额外费用，\n这将对我们参加比赛产生负面影响。\n根据我们的分析，我认为当务之急是采取措施防止出现问题。一方面，可以取消提前比赛的决定，按照原\n定日期举行比赛。另一方面，赛事组委会应为参赛者提供灵活的选择，例如更改比赛场地。此外，组委会\n应积极与受影响的运动员沟通，提供指导和支持，这将大有裨益。\n总之，如果你能公布我的建议，以便委员会考虑我们对此事的意见，我将不胜感激。与此同时，面对这种\n情况，我们期待着立即作出反应。\n小红书：西语小透明",
  "tips": "题目要点：国际马拉松比赛，主办方临时改期。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_04",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 262,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "所在地区受灾严重，要求增加安全相关的基础设施建设",
  "model": "Estimado señor director:\n\nSoy una vecina de este barrio y lectora habitual de su periódico. Le escribo a propósito de los desastres naturales que afectan con frecuencia a nuestra región, como terremotos, inundaciones y huracanes. En los últimos años, varias familias han sufrido daños graves, y considero que urge aumentar la infraestructura de seguridad, ya que estos fenómenos ponen en peligro la vida y el patrimonio de miles de residentes.\n\nSi las medidas no se refuerzan a tiempo, las consecuencias serán más graves. Primero, durante una emergencia, los vecinos carecen de refugios suficientes y de equipos de rescate adecuados, por lo que su riesgo aumenta, sobre todo en zonas con población de mayor edad y difícil acceso. Segundo, la falta de infraestructuras protectoras deja viviendas, colegios y locales comerciales más expuestos, con pérdidas materiales muy costosas. A largo plazo, esos daños también frenan la actividad económica, interrumpen servicios básicos y retrasan la recuperación de la zona.\n\nPara reducir esa vulnerabilidad, sería conveniente que el ayuntamiento reforzara las normas de construcción, exigiendo que las edificaciones nuevas cumplan criterios antisísmicos y resistentes a inundaciones. Además, deberían habilitarse refugios en puntos estratégicos, bien señalizados y con agua, asistencia médica y vías de evacuación claras. También sería útil realizar simulacros periódicos y revisar puentes, alcantarillado y edificios públicos para detectar riesgos antes de que ocurra otro desastre.\n\nEspero que estas propuestas contribuyan a que las autoridades locales den prioridad a la prevención y asignen recursos concretos. Agradecería que esta carta se publicara para que más vecinos conozcan el problema y participen en las soluciones.\n\nAtentamente,\nPaulina",
  "passage": "Tras las últimas inundaciones, los vecinos de la zona piden infraestructuras de protección urgentes. Las aguas anegaron bajos y garajes, cortaron la luz durante días y arrasaron la avenida principal. Las administraciones ya trabajan en planes de choque: la región ha anunciado un plan de inversión de más de dos mil millones de euros para modernizar la red hídrica, con nuevos tanques de tormentas, ampliación de las estaciones de tratamiento de agua potable y quinientos millones de euros destinados a mejorar los sistemas de drenaje frente a sequías e inundaciones. Los expertos recuerdan que el cambio climático multiplica la frecuencia de lluvias extremas y que cada euro invertido en prevención evita varios en reparaciones. Los vecinos exigen que las obras lleguen a su barrio y no solo al centro de la ciudad.",
  "fuente": "Adaptado de Libertad Digital / Cadena SER (2025): plan estratégico del Canal de Isabel II",
  "src": "pdf",
  "zh": "接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的\n问题。我们地区经常面临自然灾害的威胁，包括地震、洪水和飓风。这些灾害有可能对我们的社区造成重\n大破坏，影响成千上万居民的生命和财产。这使我们得出这样的结论：如果不及时增加安全措施，将会产\n生各种更加严重的负面影响。\n首先，由于缺乏足够的避难所和紧急救援设施，我们社区的居民在灾难性事件中将面临更大的生命风险。\n其次，缺乏基本的安全基础设施会增加财产的脆弱性，造成重大的物质损失。此外，社区的商业和经济活\n动将遭受重大影响，因为长期灾害可能使经济发展停滞。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，\n解决方案之一可能是加强建筑法规，以确保所有新建筑符合最新的抗震和防洪建筑法规，从而提高其抗灾\n能力。另一方面，可以在战略地点建立适当的避难所，以便在紧急情况下为居民提供安全保障。\n总之，如果你能公布我的建议，以便当局考虑我们对此事的意见，我将不胜感激。与此同时，鉴于这种情\n况，我们期待地方当局立即作出反应。\n小红书：西语小透明",
  "tips": "题目要点：所在地区受灾严重，要求增加安全相关的基础设施建设。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_05",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 267,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "圣诞期间因而修路封锁市中心",
  "model": "Estimado señor director:\n\nComo vecina de este barrio y lectora habitual de este periódico, quisiera expresar mi opinión sobre el cierre del centro de la ciudad por las obras de reparación de calles durante la Navidad. Entiendo que varias vías necesitan mejoras urgentes para garantizar la seguridad vial, pero me parece que la fecha elegida puede ocasionar más perjuicios que beneficios a los vecinos y comerciantes de la zona.\n\nEl centro vive en estas fechas uno de sus momentos comerciales más importantes. Si se bloquean calles y accesos principales, muchas familias decidirán no acudir a las tiendas, restaurantes y mercados navideños, y las ventas bajarán de forma notable. Esta situación afecta sobre todo a pequeños comerciantes, que dependen de esa campaña para equilibrar sus cuentas anuales. Además, la administración no avisó con tiempo suficiente, así que los negocios no pudieron organizar repartos, horarios especiales ni rutas alternativas. Tampoco se ha ofrecido ayuda económica para compensar esas pérdidas.\n\nA mi juicio, sería preferible que las obras se trasladaran a una temporada baja o, si algunas son imprescindibles, que se ejecutaran por tramos y preferiblemente por la noche. De ese modo se mantendría el acceso peatonal y el transporte público. Asimismo, las autoridades deberían informar con varios meses de antelación y ofrecer ayudas temporales, como reducciones del alquiler de locales municipales, exenciones fiscales o líneas de crédito preferentes para los comercios afectados.\n\nConfío en que el municipio revise esta planificación y dialogue con los comerciantes antes de adoptar decisiones similares. Le agradezco la difusión de esta carta para que la voz del barrio sea tenida en cuenta.\n\nAtentamente,\nPaulina",
  "passage": "Las obras de remodelación del centro histórico provocarán cortes de tráfico durante la campaña navideña. El ayuntamiento ha anunciado que desde el próximo mes se cerrarán al tráfico las calles principales para renovar el alcantarillado y peatonalizar el eje comercial, unas obras con un presupuesto de ocho millones de euros y un plazo previsto de cuatro meses. Los comerciantes están divididos: algunos apoyan el proyecto porque el nuevo paseo atraerá visitantes, pero otros temen caídas de ventas del veinte por ciento en la mejor época del año y piden aplazar los trabajos hasta enero. Los vecinos, por su parte, se quejan de que no sabrán dónde aparcar durante las fiestas. El concejal promete pasillos peatonales provisorios, transporte gratuito y campañas de promoción para compensar las molestias.",
  "fuente": "Elaborado a partir de anuncios de obras navideñas en ayuntamientos españoles (2024-2025)",
  "src": "pdf",
  "zh": "作为商家，生意受损，提出不满以及解决方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我非常\n理解政府采取这项措施的原因，目的是修复道路，为市民提供优质的道路环境。不过，我必须指出，政府这项决定可能会为我\n们带来无数问题。\n首先，我认为在节日期间封锁市中心的选择是不合适的。对于商家来说，这是一年中最重要的时间之一，封锁可能会导致销售\n额下降。第二，政府没有提供足够的预先通知，让商户在面对封锁市中心带来的不便时采取行动。最后，政府没有向贸易商提\n供额外的财政支持，这使得他们很难度过这段困难时期。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，其中一个解决办法\n可能是政府可以考虑在淡季或较宽松的时段进行道路建设工程，以减少对商户的干扰。另一方面，当局或许可以提供一些临时\n支援措施，协助受影响的商户，例如提供租金减免或经济援助等。\n小红书：西语小透明",
  "tips": "题目要点：圣诞期间因而修路封锁市中心。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_06",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 256,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "夏天政府为保护海滩限制人流量",
  "model": "Estimado señor director:\n\nSoy una ciudadana de este barrio y lectora habitual de su periódico. Le escribo sobre la limitación de acceso a las playas que el gobierno ha aplicado durante el verano. Comprendo que la medida busca proteger un entorno ecológico frágil, pero creo que, si se aplica sin alternativas, puede crear problemas importantes para residentes, visitantes y empresas locales.\n\nEn primer lugar, muchos vecinos utilizan la playa para descansar, hacer deporte o refrescarse después del trabajo; si el aforo se reduce sin un sistema claro, se les niega un espacio público de uso cotidiano. En segundo lugar, la playa es también un lugar de encuentro familiar y comunitario, por lo que restricciones mal diseñadas debilitan la vida social del barrio. Finalmente, el turismo depende en gran medida de este recurso. Si los visitantes encuentran playas cerradas o no pueden entrar con facilidad, quizá elijan otros destinos y disminuyan los ingresos de hoteles, restaurantes y comercios.\n\nNo propongo eliminar la protección, sino gestionarla mejor. Sería conveniente que las autoridades implantaran una reserva en línea gratuita, con horarios y un cupo reservado para residentes. Así se evitarían aglomeraciones sin impedir el acceso. También sería útil ampliar la vigilancia y la información ambiental, colocar papeleras, delimitar dunas protegidas y promover el transporte público hasta la costa. De este modo, los usuarios conocerían las normas y podrían contribuir a mantener la playa limpia y segura.\n\nEspero que el gobierno combine protección ecológica y acceso responsable. Agradecería que esta carta ayudara a abrir un debate más equilibrado.\n\nAtentamente,\nPaulina",
  "passage": "El ayuntamiento ha anunciado limitaciones de aforo en las playas urbanas durante el verano para proteger el litoral. La medida, que incluye accesos controlados y cierre temporal de las calas más pequeñas cuando se alcance el máximo de visitantes, busca reducir la presión sobre un entorno que cada año recibe millones de turistas. La ciudad presume de banderas azules: la costa de la región concentra más de cien de estos reconocimientos, y el país es el primero del mundo en playas galardonadas. Los hoteleros temen pérdidas en la temporada alta y piden más servicios y vigilancia en lugar de restricciones. Los ecologistas apoyan el aforo y recuerdan los episodios de contaminación que cerraron playas en la costa el verano pasado. La ordenanza se aplicará de forma experimental durante los meses de julio y agosto.",
  "fuente": "Adaptado de thespanisheye.com / pk.headtopics.com (2025): banderas azules y gestión de playas en la Costa del Sol",
  "src": "pdf",
  "zh": "作为常去海滩的附近居民提出抗议和解决方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我深切\n了解政府采取这项措施的原因，特别是为了保护泳滩的生态环境。不过，我必须指出，政府的这个决定可能会给我们带来无穷\n无尽的麻烦。\n首先，我觉得这项措施对当地居民，特别是那些在海滩享受休闲时光的居民造成不便，限制了他们的便利。其次，海滩是人们\n聚集的地方，限制人流会减少社交和社区活动的机会，影响社会生活的质素。最后，这项措施还将损害该地区的旅游业，因为\n游客的主要吸引力之一是享受美丽的海滩。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可能\n是考虑引入预订系统，让居民和游客提前计划他们的海滩之旅，以确保适度的人流。另一方面，当局或许可以改善泳滩的管理，\n确保人们在使用泳滩时遵守标准，例如保持泳滩清洁和遵守安全指引。这有助于保持和提高海滩的质量。\n小红书：西语小透明",
  "tips": "题目要点：夏天政府为保护海滩限制人流量。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_07",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 261,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "政府将建铁路穿过国家公园，影响动物迁徙",
  "model": "Estimado señor director:\n\nSoy una vecina de este barrio y una lectora habitual de su periódico. Le escribo a propósito del proyecto ferroviario que atravesará el parque nacional, una obra que puede mejorar las comunicaciones, reducir el transporte por carretera y fomentar la economía regional, pero que también pone en riesgo un espacio natural protegido.\n\nA mi modo de ver, el trazado previsto tiene consecuencias muy serias. En primer lugar, la construcción destruirá parte del hábitat de muchas especies, dividirá sus territorios y dificultará su reproducción, lo que amenazaría la biodiversidad local. Además, el parque es una ruta clave para la migración animal: si las vías lo interrumpen, algunos animales no podrán llegar a las zonas con agua y alimento, y sus desplazamientos podrían fracasar. A ello se suman el ruido y las emisiones durante la explotación del tren, que perturbarían aún más el ecosistema.\n\nPor eso, sería conveniente que el gobierno y el departamento de medio ambiente buscaran juntos un trazado alternativo que evitara las zonas de mayor valor ecológico. Si la línea fuese inevitable, deberían construirse pasos elevados o inferiores para la fauna, con vegetación y señales que orienten a los animales, y limitarse la circulación en las temporadas de migración. También sería necesario que se realizara un monitoreo ambiental continuo, con informes públicos, para detectar daños a tiempo y corregirlos.\n\nConfío en que esta carta contribuya a un debate más informado y en que las autoridades no antepongan el beneficio económico a la protección del parque. Espero que evalúen estas propuestas antes de iniciar las obras.\n\nAtentamente,\nPaulina",
  "passage": "El proyecto de una nueva línea ferroviaria que atravesará el parque nacional ha movilizado a ecologistas y científicos. El trazado, que reducirá el tiempo de viaje entre las dos principales ciudades en cuarenta minutos, cruzará una de las zonas de mayor valor ecológico del país, hábitat de especies protegidas y punto de paso de aves migratorias. La administración asegura que la vía discurrirá en túnel en los tramos más sensibles y que se crearán pasos de fauna, medidas que según el ministerio convertirán el proyecto en un ejemplo de integración ambiental. Los colectivos opuestos recuerdan episodios anteriores, como los incendios vinculados a infraestructuras previas, y piden estudiar alternativas por corredores ya degradados. El proceso de información pública, que permite presentar alegaciones durante dos meses, será decisivo para el futuro del parque.",
  "fuente": "Elaborado a partir del debate sobre infraestructuras ferroviarias en parques nacionales (Doñana) publicado en prensa (2024-2025)",
  "src": "pdf",
  "zh": "作为生态学家，表达不满，提出方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我深刻\n理解铁路连接不同地区的重要性，特别是在促进经济发展方面。然而，我必须指出，政府的这一决定可能会给动物带来无尽的\n麻烦。\n首先，铁路的建设必然会破坏动物的栖息地，影响它们的生存和繁殖，这可能会威胁到生物多样性。其次，国家公园通常是动\n物迁徙的重要路线。铁路的存在可能会阻碍动物的正常迁徙，使它们无法获得食物和水资源，甚至导致迁徙失败。此外，列车\n运行过程中产生的污染物排放也可能对周围的生态系统和动物群产生负面影响。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可能\n是政府与环境部合作，设计避免影响动物栖息地的铁路路线。另一方面，当局可以限制铁路的运营时间，特别是在动物迁徙季\n节，以减少对动物迁徙的干扰。最后，较佳的解决办法是进行持续的环境监察，以便及时发现和处理因铁路运作而可能出现的\n环境问题。\n小红书：西语小透明",
  "tips": "题目要点：政府将建铁路穿过国家公园，影响动物迁徙。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_08",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 273,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "政府减少预算，公园卫生环境急剧变差，管理缺失",
  "model": "Estimado señor director:\n\nComo vecina de este barrio y lectora asidua de su periódico, quiero expresar mi preocupación por el recorte presupuestario que ha deteriorado la limpieza y la gestión de nuestro parque. Entiendo que la administración intenta reducir gastos, pero esta medida está afectando directamente un espacio público que usamos a diario para pasear, hacer deporte y dejar jugar a los niños.\n\nLa situación sanitaria es, a mi juicio, el problema más urgente. La acumulación de basura y la falta de limpieza de las zonas verdes crean un entorno poco agradable y, sobre todo, favorecen la presencia de mosquitos y roedores, con el consiguiente riesgo de enfermedades para niños, personas mayores y mascotas. A esto se une la ausencia de vigilancia: han aumentado los actos de vandalismo y las fiestas nocturnas con música muy alta, que perturban el descanso de los residentes y dejan además más residuos.\n\nConsidero que es necesario actuar sin demora. Por una parte, el gobierno debería restablecer una partida suficiente para contratar personal de limpieza y colocar papeleras con recogida regular. Al mismo tiempo, sería útil organizar campañas sencillas para recordar a los visitantes que deben depositar la basura en su lugar y cuidar el mobiliario. Por otra parte, las autoridades podrían aprobar normas claras sobre el horario y el volumen de las reuniones, e imponer multas a quienes las incumplan o causen daños.\n\nEl parque no debe convertirse en un espacio abandonado. Si las autoridades combinaran recursos, educación y normas claras, este espacio volvería a ser seguro y agradable para todas las familias. Espero que la administración local escuche a los vecinos y actúe pronto.\n\nAtentamente,\nPaulina",
  "passage": "Durante los últimos meses, el parque municipal ha empeorado de forma visible. El ayuntamiento redujo el presupuesto de mantenimiento por la crisis económica y los servicios de limpieza pasan cada vez menos veces por la zona. Ahora hay papeleras rotas, bancos pintados con grafitis, césped seco y focos de basura junto a las zonas infantiles. Los vecinos han reunido más de dos mil firmas pidiendo una solución. El concejal de parques admite las dificultades y recuerda que en otras ciudades se han firmado contratos de millones de euros para recuperar espacios verdes, pero asegura que ahora mismo el dinero no llega. La oposición pide un plan urgente y critica que el parque sea, además, un lugar inseguro por la falta de luz por la noche.",
  "fuente": "Adaptado de El País (2025): recortes y mantenimiento de parques municipales",
  "src": "pdf",
  "zh": "作为居民，提出对生活造成的负面影响，并提供解决方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我非常\n理解政府采取这一措施的原因，目的是缓解财政压力。不过，我必须指出，政府这项决定可能会为我们带来无数问题。\n首先，公园卫生条件的恶化是一个严重的问题，因为它影响了我们的生活质量。垃圾和排泄物的存在不仅会影响公园的美观，\n还会对健康造成危害。例如，由蚊子或啮齿动物传播的疾病。其次，公园缺乏适当的管理导致了各种问题，包括破坏行为和夜\n间聚会造成的滋扰。这严重影响了居民的安宁。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，其中一个解决办法\n可能是政府增加清洁人员，投放更多资源确保公园清洁。此外，推广公众教育，鼓励游人保持公园清洁。另一方面，当局有可\n能制定更严格的规定，限制假期的时间和数量，以及建立制裁机制，对违反规定的人处以适当的经济罚款。\n小红书：西语小透明",
  "tips": "题目要点：政府减少预算，公园卫生环境急剧变差，管理缺失。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_09",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 256,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "学校学费在短期内的上涨问题",
  "model": "Estimado señor director:\n\nSoy una estudiante de este barrio y una lectora habitual de su periódico. Le escribo sobre el aumento repentino de las matrículas escolares. Comprendo que el centro desee mejorar la calidad de la enseñanza, pero una subida tan rápida traslada un esfuerzo económico excesivo a las familias y al alumnado.\n\nEn mi caso, el nuevo precio ha elevado mucho los gastos de educación. Además de la matrícula, debo comprar libros, materiales y costear el transporte, por lo que mi familia y yo hemos tenido que recurrir a préstamos estudiantiles para no abandonar el curso. Esta presión no solo afecta nuestro presupuesto diario, sino también nuestras decisiones académicas: me veo obligada a considerar la posibilidad de reducir asignaturas para trabajar más horas, lo que retrasaría mis estudios y limitaría mis oportunidades profesionales. Una situación similar la viven otros compañeros de familias con menos recursos, que podrían quedar excluidos de la educación superior.\n\nA mi modo de ver, sería conveniente que las autoridades revisaran esta medida. Primero, deberían ampliarse las becas y las ayudas directas para estudiantes con dificultades económicas, de modo que la subida no impida continuar los estudios. Segundo, el gobierno podría aumentar la inversión pública en educación y establecer límites claros a los incrementos de matrícula. Finalmente, el centro podría ofrecer planes de pago fraccionado y descuentos por buen rendimiento.\n\nLa educación es un derecho, no un privilegio. Espero que la administración tenga en cuenta estas propuestas antes de que más estudiantes se vean obligados a renunciar a su formación.\n\nAtentamente,\nPaulina",
  "passage": "El precio de la matrícula universitaria vuelve a estar en el centro del debate. Según el Ministerio de Ciencia, el precio medio del crédito en las universidades públicas es el más bajo de la serie histórica, un 25 por ciento menos que hace diez años, y las comunidades más baratas son Galicia, Asturias y Andalucía. Sin embargo, en otras regiones un crédito de grado cuesta casi diecinueve euros, y repetir una asignatura puede costar más del doble. Los estudiantes denuncian que las tasas de segunda matrícula y las cuotas de apertura de expediente pesan mucho en las familias. Las universidades responden que necesitan financiación para mantener la calidad docente. El ministerio anuncia nuevas becas, pero las asociaciones piden una rebaja generalizada y progresiva de las tasas.",
  "fuente": "Adaptado de thursdaydailybulletin.es / Eurydice (2025): estadísticas de precios públicos universitarios",
  "src": "pdf",
  "zh": "作为学生，表达不满，给出方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我深刻\n理解学校采取这一措施的原因，特别是为了提高我们机构的教学质量。不过，我必须指出，学费的增加给我带来了很多困难。\n首先，学费的上涨增加了我和我的家庭的经济负担。这导致难以支付与教育有关的费用，如书籍和材料。此外，这也产生了更\n大的经济压力，因为我不得不申请政府提供的学生贷款来支付学费。其次，学费的上涨也对我继续接受高等教育的决定产生了\n负面影响。我被迫重新评估我是否能负担得起额外的学费，因此我可能会考虑减轻我的学业负担，这对我的职业前景和个人发\n展构成了威胁。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，其中一个解决办法\n可能是政府考虑实施政策，减轻学生的经济负担，特别是那些资源贫乏的学生。这可能包括提供更多的奖学金、助学金和财政\n援助，以帮助支付学费。另一方面，政府有可能在高等教育方面投入更多资金，以降低学费，确保更多人有机会接受高等教育。\n小红书：西语小透明",
  "tips": "题目要点：学校学费在短期内的上涨问题。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_10",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 267,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "因建高尔夫球场破坏了农场",
  "model": "Estimado señor director:\n\nSoy Paulina, vecina de este barrio y lectora habitual de su periódico. Escribo en relación con el proyecto de construir un campo de golf cerca de una finca agrícola de la zona. Aunque comprendo que se busque dinamizar la economía local, no considero que esta infraestructura sea la opción más adecuada.\n\nEn primer lugar, se trata de una obra de gran envergadura que podría alterar de forma irreversible el terreno, destruir tierras de cultivo y fragmentar el ecosistema natural. Como consecuencia, la agricultura cercana perdería suelo productivo y podría ver reducidos tanto la cantidad como la calidad de sus productos. Según datos de la cooperativa local, casi un tercio de las hortalizas que consumimos procede de esas parcelas. Además, el mantenimiento del césped exige un consumo muy elevado de agua, un recurso especialmente sensible en nuestra región, donde los embalses han bajado este verano. Si el riego se gestionara sin control, podría ponerse en riesgo el suministro para los vecinos y para las explotaciones agrícolas.\n\nPara evitar estos perjuicios, es necesario que el Gobierno y el departamento de medio ambiente realicen una evaluación ambiental completa antes de aprobar cualquier ubicación, de modo que se descarten las zonas de valor agrícola o ecológico. También conviene implantar un plan de gestión sostenible del agua que limite el riego, emplee agua regenerada cuando sea posible y garantice que el campo no compita con el consumo doméstico.\n\nLe agradecería que publicara esta carta para que las autoridades conozcan la opinión de los residentes y busquen alternativas menos dañinas, como el turismo rural o la agricultura ecológica. Atentamente,\nPaulina",
  "passage": "La construcción de un campo de golf en el valle ha provocado el conflicto entre promotores y agricultores. El proyecto, impulsado junto a un complejo turístico, ocupa terrenos de secano que durante generaciones abastecieron de cereales y hortalizas a la comarca. Los agricultores denuncian que el riego intensivo del golf agotará los acuíferos de una zona declarada hace años en situación de sequía estructural, y que muchos propietarios alquilaron sus parcelas por unos ingresos que no compensan la pérdida de suelo agrícola. La promotora responde que el complejo creará trescientos empleos y que usará agua regenerada. Las asociaciones ecologistas exigen un estudio hidrológico independiente y recuerdan que otras comunidades han paralizado proyectos similares. El ayuntamiento, que aprobó el plan urbanístico, promete abrir un periodo de alegaciones.",
  "fuente": "Elaborado a partir de conflictos por campos de golf y agua en zonas de sequía publicados en prensa española (2024-2025)",
  "src": "pdf",
  "zh": "作为居民，表达不满，给出方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我深刻\n理解庄园附近地区的经济目前需要改善，但我认为建造高尔夫球场不是一个好的选择。\n首先，高尔夫球场的建设是一项大规模的工程，可能会对地形造成破坏，包括破坏农田和自然生态系统。这可能对附近的农业\n产生不可逆转的影响，降低农产品的数量和质量。其次，高尔夫球场通常需要大量的水资源来保持草坪的绿色。这可能导致水\n资源的过度使用，并危及周边地区的供水。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，其中一个解决方案\n可能是政府和环境部门合作，对高尔夫球场的选址进行环境评估，以避免对农场的生态系统造成破坏。另一方面，可以推动水\n资源的可持续管理，确保高尔夫球场用水不会对周边地区的供水构成威胁。\n小红书：西语小透明",
  "tips": "题目要点：因建高尔夫球场破坏了农场。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_11",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 263,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "所在地区受灾[自然]严重，要求增加安全相关的基础设施建设",
  "model": "Estimado señor director:\n\nMe llamo Paulina, resido en esta región y sigo con preocupación las noticias sobre desastres naturales. Escribo para pedir más inversión en infraestructuras de seguridad, ya que terremotos, inundaciones y huracanes afectan con demasiada frecuencia a nuestra comunidad.\n\nConsidero que actuar ahora es una necesidad, no un lujo. Por un lado, la falta de refugios suficientes y de equipos de rescate bien distribuidos aumenta el riesgo para la vida de miles de personas durante una emergencia. El año pasado, durante las lluvias torrenciales, varias familias esperaron más de seis horas en tejados y balcones. Por otro lado, muchas viviendas y locales todavía no están preparados para resistir fenómenos intensos, lo que provoca daños materiales cuantiosos y obliga a las familias a costear reparaciones durante meses. Además, estos sucesos interrumpen carreteras, comercios y servicios básicos, frenando la recuperación económica de toda la zona.\n\nPara reducir esa vulnerabilidad, propongo, en primer lugar, reforzar las normativas de construcción y supervisar su cumplimiento, para que las edificaciones nuevas, e incluso las antiguas cuando se reformen, incorporen criterios antisísmicos y resistencia frente a inundaciones. En segundo lugar, las autoridades deberían construir y equipar refugios en puntos estratégicos, con acceso para personas mayores o con movilidad reducida, rutas de evacuación claras y suministros básicos. También es preciso instalar alarmas tempranas y realizar simulacros periódicos en barrios, escuelas y centros de trabajo.\n\nLe agradecería que difundiera estas propuestas, con el fin de que el Gobierno local elabore un plan realista y cuente con la participación de los vecinos. Una respuesta inmediata puede evitar pérdidas irreparables. Atentamente,\nPaulina",
  "passage": "La zona donde vivo ha sufrido en los últimos años varios episodios de lluvias torrenciales que provocaron inundaciones en bajos, garajes y la estación de tren. Los vecinos llevamos tiempo pidiendo infraestructuras de protección, y por fin la administración regional ha anunciado un plan de inversiones de más de dos mil millones de euros en infraestructuras hídricas: nuevos tanques de tormentas, contadores inteligentes en todos los hogares y quinientos millones de euros para mejorar el drenaje urbano y hacer frente a sequías e inundaciones. Las asociaciones vecinales valoran el anuncio pero exigen un calendario público y prioridad para los barrios más castigados, que hasta ahora solo recibieron parches. Los expertos insisten en que la prevención es la mejor inversión: evitar daños cuesta mucho menos que repararlos después de cada temporal.",
  "fuente": "Adaptado de Libertad Digital / Cadena SER (2025): plan estratégico del Canal de Isabel II",
  "src": "pdf",
  "zh": "作为市民，表达担忧，给出方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。我们地区经常\n面临自然灾害的威胁，包括地震、洪水和飓风。这些灾害有可能对我们的社区造成重大破坏，影响成千上万居民的生命和财产。\n近年来，我们经历了灾难性事件，破坏的规模使我们感到震惊。这使我们得出这样的结论：如果不及时增加安全措施，将会产\n生各种更加严重的负面影响。\n首先，由于缺乏足够的避难所和紧急救援设施，我们社区的居民在灾难性事件中将面临更大的生命风险。其次，缺乏基本的安\n全基础设施会增加财产的脆弱性，造成重大的物质损失。此外，社区的商业和经济活动将遭受重大影响，因为长期灾害可能使\n经济发展停滞。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可能\n是加强建筑法规，以确保所有新建筑符合最新的抗震和防洪建筑法规，从而提高其抗灾能力。另一方面，可以在战略地点建立\n适当的避难所，以便在紧急情况下为居民提供安全保障。\n小红书：西语小透明",
  "tips": "题目要点：所在地区受灾[自然]严重，要求增加安全相关的基础设施建设。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_12",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 281,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "投诉电费上涨问题",
  "model": "Estimado señor director:\n\nSoy Paulina, residente de esta ciudad y lectora de su periódico. Me dirijo a usted para expresar mi preocupación por el nuevo aumento de la tarifa eléctrica. Entiendo que el Gobierno busca apoyar la recuperación económica; sin embargo, esta medida puede generar consecuencias sociales muy graves si se aplica sin mecanismos de protección.\n\nEn primer lugar, la subida tiene un impacto directo en los hogares, porque encarece facturas esenciales y reduce la capacidad de las familias para cubrir alimentación, vivienda o transporte. Algunos recibos de invierno ya superan el diez por ciento de una pensión media. Esta presión es aún más injusta para los hogares de bajos ingresos, las personas mayores y las personas con discapacidad, cuyos recursos ya son limitados y no pueden absorber fácilmente un gasto adicional. Además, el aumento también perjudica a los pequeños comercios y a algunas industrias, cuyos costes de producción suben, lo que reduce su competitividad y, en casos extremos, podría incluso afectar al empleo.\n\nPara compatibilizar la recuperación con la equidad, es necesario que las autoridades implanten un sistema de tarifas escalonadas: el consumo básico debe tener un precio accesible, mientras que los consumos más elevados deberían pagar una tarifa más alta. Asimismo, deberían ofrecerse subsidios o descuentos específicos a familias vulnerables, pequeñas empresas y servicios esenciales, evitando ayudas generales que beneficien por igual a quien no las necesita. Convendría, además, auditar los cargos adicionales y publicar información clara sobre el cálculo de cada factura.\n\nLe agradecería que publicara esta carta para abrir un debate público antes de que la medida cause más daño. Espero que los responsables revisen la subida y den prioridad a quienes tienen menos recursos. Atentamente,\nPaulina",
  "passage": "Las facturas de los servicios básicos vuelven a subir en la región. El caso más llamativo es el de un municipio que ha aprobado un aumento del ochenta por ciento en la tarifa del agua, que según el ayuntamiento era inevitable tras una sentencia que obligó a cubrir un déficit de dos millones de euros, un contrato vencido desde 2017 y una red con solo un cuarenta y siete por ciento de rendimiento. Otros pueblos cercanos han aplicado subidas de más del veinte por ciento. Las asociaciones de consumidores califican los aumentos de desproporcionados y recuerdan que el agua es un bien básico: los ciudadanos no pueden pagar dos veces los errores de gestión. El consistorio responde que la congelación de tarifas durante años y los costes del ciclo del agua hacen imprescindible la actualización.",
  "fuente": "Adaptado de jumillatoday.com (2025): subidas de tarifas de agua en la Región de Murcia",
  "src": "pdf",
  "zh": "作为居民，表达不满，写出对个人和社会的影响，提供解决方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我非常\n理解政府采取这一措施的原因，目的是帮助经济复苏。不过，我必须指出，政府这项决定可能会为我们带来无数问题。\n首先，电费的大幅上涨对我家的经济产生了直接影响。这增加了我们的生活成本，增加了经济压力，使我们难以维持日常开支。\n第二，这一增长对社会中的弱势群体产生了不平等的影响。老年人、低收入家庭和残疾人等特殊群体更容易受到高电价的影响，\n因为他们的经济条件本就脆弱，无法轻易承受这一额外负担。此外，电费上涨也给小企业和工业部门带来压力。这可能导致企\n业经营成本上升，竞争力下降，甚至导致部分企业倒闭，对就业和经济稳定产生负面影响。\n根据我们的分析，我认为迫切需要采取措施解决问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可能\n是实施基于收入水平的阶梯电价制度，以促进社会公平。另一方面，政府可以提供补贴或电费折扣计划，帮助低收入家庭和弱\n势群体支付电费。\n小红书：西语小透明",
  "tips": "题目要点：投诉电费上涨问题。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_13",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 277,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "政府禁用打车软件",
  "model": "Estimado señor director:\n\nSoy Paulina, vecina de este barrio y lectora habitual de su periódico. Me dirijo a usted para expresar mi postura sobre la prohibición de las aplicaciones de transporte anunciada por el gobierno local. Aunque entiendo que la medida busca ordenar el sector, considero que una prohibición total no es la alternativa más adecuada.\n\nEn primer lugar, estas plataformas ofrecen una opción de desplazamiento cómoda y económica, muy utilizada por personas que no disponen de coche o que necesitan volver a casa de noche. Si desaparecen, muchos usuarios tendrán que depender de un taxi más caro o de un transporte público que no cubre bien todas las zonas. En segundo lugar, la prohibición dejaría sin ingresos a numerosos conductores que han encontrado en esta actividad una fuente de trabajo estable. Además, al reducir la oferta, podrían aumentar los tiempos de espera y los atascos en las horas de mayor demanda; de hecho, durante las lluvias del último mes, varios vecinos ya esperaron más de veinte minutos en paradas sin cobertura suficiente.\n\nPor ello, en lugar de prohibir, sería preferible que las autoridades regularan el servicio con normas claras. Una primera medida sería exigir a las plataformas requisitos de seguridad, seguro obligatorio y formación para los conductores. Una segunda solución sería crear una mesa de diálogo entre el gobierno, las empresas y los taxistas para acordar condiciones equitativas y evitar competencias desleales.\n\nLe agradecería que publicara esta carta, para que la administración compruebe que una regulación bien diseñada puede proteger a los usuarios sin eliminar un servicio útil. Quedo a la espera de que las autoridades reconsideren una medida que perjudicaría a tantas familias.\n\nAtentamente,\nPaulina",
  "passage": "El ayuntamiento ha anunciado nuevas restricciones para las aplicaciones de transporte de pasajeros. La medida obliga a estas empresas a limitar el número de licencias y a esperar hasta treinta minutos para recoger a un cliente en el centro de la ciudad, con el objetivo de proteger el servicio tradicional del taxi. Los taxistas celebran la decisión y recuerdan que ellos cumplen normas estrictas de tarifas y accesibilidad, mientras los conductores de aplicaciones trabajan sin control. Los usuarios, sin embargo, se quejan: por la noche, cuando el metro ya ha cerrado, el taxi escasea y las tarifas suben. Las plataformas advierten de que la medida perjudica sobre todo a los jóvenes y a los trabajadores de turnos, y estudian presentar recursos legales contra la ordenanza municipal.",
  "fuente": "Adaptado de la normativa estatal de ratio VTC 1:30 y ordenanzas municipales (2024)",
  "src": "pdf",
  "zh": "作为此类型软件主，表达反对，提出方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我深切\n了解政府采取这项措施的原因，目的是监管私营运输业。不过，我必须指出，政府这项决定可能会为我们带来无数问题。\n首先，市民将失去一个方便和经济的交通选择。禁令将导致交通选择减少，市民将面临更高的出行成本。其次，通过我们的应\n用程序，我们为许多司机提供了就业机会。如果这项禁令得以实施，将会出现大范围的失业，从而损害城市的经济发展。此外，\n我们的服务改善了城市的交通，有效地避免了高峰时段的交通堵塞。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可\n能是政府和运输署共同制定监管标准，确保服务质量和安全。另一方面，可以建立一个运输业协会，以规范运营并确保该部门\n的可持续发展。简而言之，与其禁止，不如让所有相关方合作并保持城市通勤的效率。\n小红书：西语小透明",
  "tips": "题目要点：政府禁用打车软件。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_14",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 280,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "政府经常修路造成断网",
  "model": "Estimado señor director:\n\nMe llamo Paulina, trabajo como diseñadora autónoma desde mi domicilio en este barrio y soy lectora asidua de su publicación. Le escribo a propósito de las frecuentes interrupciones del servicio de internet provocadas por las obras viarias que el gobierno municipal ejecuta sin una planificación adecuada.\n\nAunque la renovación de las calles es necesaria para mejorar la ciudad, estas desconexiones repetidas generan daños muy concretos. En primer lugar, al desarrollar toda mi actividad en línea, una caída de la red me impide asistir a reuniones virtuales o entregar proyectos en plazo, lo que reduce mi productividad de forma notable. La semana pasada, por ejemplo, perdí una presentación con un cliente porque el corte se produjo justo en el turno de preguntas. En segundo lugar, los retrasos reiterados pueden hacer que pierda clientes y reduzca mis ingresos mensuales, una situación especialmente grave para los trabajadores autónomos. Por último, la incertidumbre de no saber cuándo volverá el servicio genera estrés constante y termina afectando la convivencia familiar.\n\nPara mitigar estos perjuicios, propongo dos medidas concretas. Primero, es imprescindible que el área de obras notifique los cortes de servicio con al menos 48 horas de antelación, por correo electrónico y avisos en los portales, para que podamos organizar nuestras tareas o buscar espacios de trabajo alternativos. Segundo, el ayuntamiento debería habilitar un canal de atención inmediata para incidencias, de modo que las empresas de telecomunicaciones reparen la red en el menor tiempo posible.\n\nLe ruego que publique esta carta para que las autoridades tengan en cuenta el impacto de las obras en el teletrabajo y adopten medidas que compatibilicen la mejora viaria con los derechos de los vecinos.\n\nAtentamente,\nPaulina",
  "passage": "Los vecinos del distrito sufren cortes de internet repetidos debido a las obras públicas. En el último año, las compañías telefónicas han registrado decenas de averías causadas por excavaciones que dañan la fibra óptica, y cada reparación deja a cientos de familias sin conexión durante varios días. El problema afecta especialmente a quienes teletrabajan y a los estudiantes, que no pueden asistir a clases online ni entregar trabajos. Las operadoras piden al ayuntamiento un registro obligatorio de las obras y una coordinación real entre empresas constructoras y compañías de telecomunicaciones antes de excavar. El consistorio anuncia un mapa interactivo de obras en marcha y multas para las empresas que dañen redes sin avisar. Mientras tanto, los vecinos exigen compensaciones y una solución urgente.",
  "fuente": "Elaborado a partir de noticias sobre averías de fibra óptica por obras en municipios españoles (2024-2025)",
  "src": "pdf",
  "zh": "附近居民，提出不满，给出方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我非常\n理解政府采取这一措施的原因，目的是改善城市道路环境。不过，我必须指出，政府这项决定可能会为我们带来无数问题。\n首先，作为一名在线工作者，在家断开连接会直接影响我的工作效率，并可能导致任务未完成，从而延迟项目交付。其次，工\n作中断会导致我失去客户或收入，对我家的财务状况产生负面影响。最后，工作中频繁的脱节和中断会导致情绪不稳定，增加\n心理压力，影响家庭生活质量。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可\n能是政府提前通知居民道路建设计划，让他们有时间支持自己的工作，并采取措施减少工作中断的负面影响。另一方面，不妨\n设立一个方便居民的投诉渠道，使他们在互联网服务出现中断时，可以即时举报，尽快解决问题，从而减少其负面影响。\n总之，如果你能公布我的建议，以便当局考虑我们对此事的意见，我将不胜感激。与此同时，鉴于这种情况，我们期待地方当\n局立即作出反应。\n小红书：西语小透明",
  "tips": "题目要点：政府经常修路造成断网。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_15",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 268,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "建议大学图书馆改进",
  "model": "Estimado señor director:\n\nSoy Paulina, estudiante de último curso del grado de Periodismo de la universidad de la ciudad y lectora habitual de su periódico. Me dirijo a usted para trasladar la opinión de muchos compañeros sobre la necesidad de mejorar los servicios de la biblioteca universitaria, un espacio fundamental para nuestro estudio que presenta deficiencias importantes.\n\nAunque valoramos la amplitud de sus instalaciones, hay dos problemas que perjudican gravemente su utilidad. En primer lugar, la atención del personal no siempre es adecuada: en varias ocasiones he solicitado ayuda para localizar fondos o gestionar préstamos interbibliotecarios y he recibido respuestas desatentas o explicaciones poco claras. Esta actitud desanima a los estudiantes de primer curso, que aún no conocen el funcionamiento del centro. En segundo lugar, la colección bibliográfica está muy desactualizada, especialmente en áreas como comunicación digital y análisis de datos, por lo que muchas referencias que aparecen en los programas de asignaturas no están disponibles ni en formato físico ni electrónico.\n\nPara revertir esta situación, propongo dos medidas concretas. Por un lado, la dirección de la biblioteca debería organizar talleres de formación en atención al usuario para todo el personal, para que puedan orientar a los alumnos con eficacia y amabilidad. Por otro lado, es necesario que la universidad aumente el presupuesto anual de adquisiciones y elabore un plan de actualización de fondos acordado con los departamentos docentes, priorizando las materias con mayor demanda estudiantil.\n\nLe agradecería que difundiera estas propuestas, para que las autoridades académicas tengan en cuenta las necesidades de los alumnos y conviertan la biblioteca en un espacio de aprendizaje realmente útil.\n\nAtentamente,\nPaulina",
  "passage": "La biblioteca universitaria, uno de los servicios más utilizados del campus, necesita mejoras urgentes según los estudiantes. Durante los periodos de exámenes, las salas de estudio se llenan por completo y muchas personas tienen que esperar fuera para conseguir una mesa. Los horarios también generan quejas: la biblioteca cierra a las nueve de la noche y abre tarde los sábados, justo cuando más se estudia. Además, buena parte del fondo bibliográfico solo puede consultarse en papel y el sistema de reserva de libros online falla con frecuencia. La delegación de estudiantes ha entregado un informe con propuestas: ampliar el horario en época de exámenes, abrir nuevas salas de lectura silenciosa y digitalizar los materiales más solicitados. La dirección reconoce los problemas y anuncia inversiones para el próximo curso.",
  "fuente": "Elaborado a partir de datos de servicios bibliotecarios universitarios españoles (2025)",
  "src": "pdf",
  "zh": "我希望你一切都好。我写信给你们是为了讨论一个我认为对我们的校园教育非常重要的问题：大学图书馆提供的服务。尽管这\n是一个宝贵的资源，但我注意到一些需要注意的问题。\n首先，我想指出，图书馆工作人员的态度往往有很多不足之处。在很多情况下，我都经历过图书馆员缺乏善意和乐于助人的意\n愿。这不仅对学生的体验产生了负面影响，也阻碍了学生充分利用图书馆资源。\n其次，我注意到藏书缺乏更新。获取新书，尤其是新兴研究领域的新书，对于保持图书馆的相关性至关重要。在这方面，增加\n用于购买书籍的预算并使采购保持最新将是有益的。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可\n能是为图书馆工作人员提供在职培训，以提高他们的服务质量。另一方面，大学有可能增加购买书籍的预算，扩大目前不足的\n书目资源。这将改善学生的体验，并促进更丰富的学习环境。\n小红书：西语小透明",
  "tips": "题目要点：建议大学图书馆改进。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_16",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 281,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "地震后缺水，但三个月后仍没有水资源抵达",
  "model": "Estimado señor director:\n\nSoy Paulina, vecina de este barrio y lectora habitual de su periódico. Me dirijo a usted para mostrar mi preocupación por la grave escasez de agua que sufrimos tres meses después de los terremotos, pues el gobierno prometió restablecer el suministro y, hasta la fecha, no ha cumplido su compromiso. Considero que esta situación ya es insostenible y requiere una respuesta urgente.\n\nEn primer lugar, la falta de agua obliga a las familias a reducir de forma drástica su consumo diario, lo que afecta directamente a la higiene personal, la limpieza del hogar y la calidad de vida. Además, muchos vecinos deben comprar agua embotellada a precios elevados para cubrir sus necesidades básicas, una carga económica especialmente injusta para los hogares con menos recursos. En mi edificio, por ejemplo, algunos ancianos tienen que subir garrafas de cinco litros por las escaleras porque el ascensor también sigue averiado. Aunque algunas organizaciones reparten agua potable, su ayuda no basta para atender a toda la población afectada. Asimismo, la falta de agua en los centros educativos del barrio impide mantener unas condiciones sanitarias adecuadas y expone a los alumnos a riesgos evitables de salud.\n\nPor ello, propongo dos medidas concretas. Primero, es necesario que las autoridades reparen cuanto antes la infraestructura hidráulica dañada, con un calendario público de obras para que los vecinos conozcamos los plazos. Segundo, hasta que se restablezca el servicio, debería aumentarse el reparto gratuito de agua potable por zonas, con horarios fijos y puntos accesibles para todas las personas, incluidas las mayores y las familias con niños.\n\nLe agradecería que publicara esta carta para que la administración escuche nuestras demandas y actúe sin más demora.\n\nAtentamente,\nPaulina",
  "passage": "Tres meses después del terremoto que sacudió la región, varios municipios rurales siguen sin suministro normal de agua. La red quedó destrozada y los camiones cisterna llegan cada dos días, una cantidad insuficiente para familias, ganaderos y agricultores. Los vecinos denuncian que las promesas de reconstrucción se cumplen a un ritmo muy lento: aún no se ha adjudicado la obra del nuevo depósito ni la sustitución de los colectores dañados. Las administraciones se remiten unas a otras y nadie asume la responsabilidad final. Las asociaciones vecinales han convocado concentraciones y han pedido ayuda urgente a la delegación del gobierno, recordando que otros territorios afectados por desastres naturales recibieron planes de choque con inversiones de miles de millones de euros. Mientras tanto, los vecinos pagan sus facturas por un servicio que casi no reciben.",
  "fuente": "Elaborado a partir de noticias sobre reconstrucción tras desastres naturales en España (2024-2025)",
  "src": "pdf",
  "zh": "带来的不便，已采取的措施，提出解决方案\n我来这里是为了讨论一个我认为非常重要的问题。我对影响我们社区的严重缺水深感关切和不满。几个月前，在我们地区发生几次地震后，政府承\n诺确保向我们的家庭供水。然而，迄今为止，这一承诺尚未兑现，局势已变得不可持续。\n缺水的问题给我和我的邻居都造成了一系列的困难。首先，我们被迫大大限制我们的日常用水量，这对我们的卫生和生活质量产生了负面影响。另\n一方面，我们的邻国也受到了这种情况的影响。一些人被迫以高价购买水来满足其基本需求，这对低收入家庭来说是一个重大的经济负担。\n迄今为止，一些非政府组织一直定期向我们地区捐赠饮用水，但由于我们城市人口众多，这一措施不足以解决问题。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可能是政府和相关部门\n合作，共同努力，尽早修复被地震破坏的供水基础设施。另一方面，有可能在恢复供水之前，增加向受影响地区提供的饮用水数量，以确保居民能\n够满足基本生活需要。\n小红书：西语小透明",
  "tips": "题目要点：地震后缺水，但三个月后仍没有水资源抵达。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_17",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 280,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "儿童公园设施老旧缺乏维护不安全",
  "model": "Estimado señor director:\n\nSoy Paulina, madre de dos niños y vecina de este barrio, y le escribo como lectora de su periódico para denunciar el estado de abandono del parque infantil local. Considero que la falta de mantenimiento de sus instalaciones supone un riesgo evidente para los menores y requiere una intervención inmediata por parte de las autoridades municipales.\n\nEn primer lugar, los columpios, toboganes y demás juegos presentan un deterioro avanzado: hay piezas oxidadas, bordes afilados y suelos desgastados que podrían causar caídas o lesiones graves. La semana pasada, un niño de cuatro años se hirió una mano al tocar un tornillo sobresaliente en una estructura de madera, lo que confirma el peligro cotidiano del recinto. Además, la acumulación de basura y la falta de limpieza habitual convierten el espacio en un entorno insalubre, con riesgo de infecciones o plagas, especialmente para los niños pequeños que juegan en el suelo. Por último, al no contar con un lugar seguro donde jugar, muchos menores pasan menos tiempo al aire libre, lo que perjudica tanto su desarrollo físico como su relación con otros vecinos de su edad.\n\nAnte esta situación, propongo dos soluciones claras. Primero, es urgente que se realice una renovación integral de las instalaciones: se deben reparar o sustituir los equipos dañados e instalar superficies amortiguadoras en las zonas de juego para reducir el riesgo de lesiones. Segundo, debería aprobarse un plan de mantenimiento periódico, con personal especializado que revise las estructuras cada mes y limpie el parque varias veces por semana, además de colocar papeleras suficientes.\n\nLe agradecería que difundiera esta reclamación para que el municipio recupere un espacio seguro y saludable para todas las familias.\n\nAtentamente,\nPaulina",
  "passage": "Los vecinos del barrio han denunciado el estado de abandono del parque infantil. Los columpios están oxidados, el suelo de caucho está agrietado y varios tornillos sobresalen de los toboganes, un peligro real para los niños. Una vecina aseguró que su hijo se cayó la semana pasada y tuvo que recibir puntos en la rodilla. El ayuntamiento reconoce que el parque fue instalado hace más de veinte años y que el presupuesto de renovación se congeló durante la crisis. En otros municipios se han aprobado reformas integrales de parques con inversiones de más de un millón de euros, pero aquí la partida sigue pendiente. La asociación de padres exige una inspección técnica inmediata y el cierre temporal de las atracciones más peligrosas hasta su reparación.",
  "fuente": "Adaptado de El País (2025): remodelación de parques municipales y quejas vecinales",
  "src": "pdf",
  "zh": "作为家长，反映问题，给出方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。首先，我们注\n意到公园的设施呈现出明显的废弃状态。游戏和设备老化并显示出恶化的迹象，这对我们孩子的安全构成了重大风险。缺乏适\n当的维护导致了可能导致严重事故的危险情况。其次，公园缺乏清洁和维护，导致环境不卫生。垃圾的堆积和卫生的缺乏为在\n那里玩耍的孩子们创造了一个不吸引人和不健康的环境。这也对你的健康构成了风险。最后，公园的现状导致我们的孩子在户\n外度过的时间减少了。缺乏足够的玩耍空间限制了他们的身体发育和享受基本户外活动的能力。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可\n能是对公园设施进行全面翻新，包括修理或更换损坏的设备，以及在游戏区下方安装安全表面。另一方面，可以实施定期维护\n计划，以确保公园的安全和清洁，包括指派专门人员定期执行这些任务。\n总之，如果你能公布我的建议，以便当局考虑我们对此事的意见，我将不胜感激。与此同时，鉴于这种情况，我们期待地方当\n局立即作出反应。\n小红书：西语小透明",
  "tips": "题目要点：儿童公园设施老旧缺乏维护不安全。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_18",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 273,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "歌手在足球场演出，政府因安全问题不同意",
  "model": "Estimado señor director:\n\nSoy Paulina, vecina de este barrio y aficionada a la música, y le escribo como lectora habitual para mostrar mi desacuerdo con la reciente decisión del gobierno local de prohibir el concierto de un artista reconocido en el estadio de fútbol. Entiendo que la seguridad es una prioridad en cualquier evento multitudinario, pero creo que cancelar el espectáculo no es la única respuesta posible.\n\nEn primer lugar, la medida decepcionará a miles de seguidores que ya habían comprado sus entradas y organizado su asistencia, pues se trata de una oportunidad única para disfrutar de una propuesta cultural que fomenta la convivencia. Además, la cancelación tendrá un impacto negativo en la economía local: la llegada de visitantes habría beneficiado a restaurantes, tiendas, hoteles y servicios de transporte de la zona, que ahora sufrirán pérdidas importantes en un momento en que muchos negocios necesitan recuperarse. Cabe señalar que el estadio ya cuenta con experiencia en acoger eventos de gran tamaño, por lo que sus instalaciones pueden adaptarse con una planificación adecuada.\n\nPor ello, propongo dos alternativas antes de descartar el evento. Primero, es necesario que las autoridades colaboren con los organizadores para elaborar un plan de seguridad reforzado, que incluya más personal de control, accesos diferenciados, salidas de emergencia revisadas y una supervisión constante durante el espectáculo. Segundo, debería lanzarse una campaña de concienciación dirigida a los asistentes, con información clara sobre normas de acceso, comportamiento responsable y vías de evacuación, para reducir los riesgos de forma colectiva.\n\nLe agradecería que publicara esta carta para que la administración reconsidere su postura y busque un equilibrio entre seguridad y vida cultural.\n\nAtentamente,\nPaulina",
  "passage": "El concierto del cantante internacional previsto para el estadio municipal ha sido cancelado por el ayuntamiento por motivos de seguridad. El consistorio argumenta que el aforo del recinto no garantiza las evacuaciones exigidas y que los vecinos del entorno se quejan del ruido y del tráfico. La promotora había vendido más de treinta mil entradas y ahora enfrenta miles de reclamaciones; los compradores exigen reembolsos inmediatos y anuncian denuncias ante la agencia de consumo. No es un caso aislado: en otras ciudades, ayuntamientos han cancelado conciertos por condiciones meteorológicas adversas, por decisiones políticas o incluso por declaraciones polémicas de los artistas, con costes y sustituciones de cartel. La asociación de espectadores pide normas claras: plazos de comunicación, garantías de devolución y auditoría independiente de los criterios de seguridad.",
  "fuente": "Adaptado de freepress.ai / diaridetarragona.com (2025): cancelaciones de conciertos y reembolsos de entradas",
  "src": "pdf",
  "zh": "作为粉丝，提出不满，给出建议\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。我希望这封信\n对你有好处。我以音乐和文化的狂热崇拜者的身份向你们讲话。最近几天，我们收到了当地政府拒绝让一位才华横溢的艺术家\n在我们心爱的足球场举办音乐会的消息。我谨对这一决定深表关切和不同意，并呼吁进行反思。\n我明白安全是第一位的，任何公共活动都应该谨慎进行。然而，取消这场足球场音乐会可能会产生严重后果。首先，包括我在\n内的成千上万的球迷将会感到深深的失望和错失良机的感觉。音乐具有团结人们和带来欢乐的力量，这场音乐会有望成为一场\n难忘的活动。此外，取消活动可能会对当地经济产生负面影响。成千上万的游客来到体育场将促进周边地区的商业活动，使餐\n馆、商店和酒店受益。取消可能会给这些当地企业带来重大损失，这可能会影响许多企业的财务稳定。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可\n能是政府和有关部门合作制定一个更全面的计划，包括加强安全措施和更严格的监管。另一方面，政府可以开展广泛的宣传运\n动，提醒观众安全的重要性，这将有助于减少潜在的风险。\n小红书：西语小透明",
  "tips": "题目要点：歌手在足球场演出，政府因安全问题不同意。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_19",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 269,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "墨西哥国立大学是文化遗产",
  "model": "Estimado señor director:\n\nSoy Paulina, ciudadana de esta zona y lectora habitual de su periódico. Me dirijo a usted para referirme al proyecto de un nuevo edificio junto a la Universidad Nacional Autónoma de México, ya que su campus representa la historia del país y alberga el legado de académicos, artistas y pensadores, por lo que debe protegerse como patrimonio cultural.\n\nConsidero que la obra no debería alterar la imagen de este espacio. En primer lugar, su valor no se limita a la función docente: los murales, las áreas verdes y los edificios históricos forman un conjunto que ayuda a entender nuestra identidad. Además, la universidad atrae a visitantes nacionales y extranjeros; si la construcción obstruye las vistas o rompe la armonía del paisaje, también podría perjudicar al turismo cultural y a la economía local. Datos de la propia institución indican que recibe más de un millón de visitantes anuales, muchos de los cuales acuden específicamente a recorrer su patrimonio arquitectónico y artístico.\n\nPor ello, propongo dos medidas concretas. Primero, es necesario que las autoridades suspendan la licencia hasta revisar el proyecto y limiten la altura a 26 metros, tal como recomiendan los informes de protección patrimonial. Segundo, para que el resultado sea compatible con el campus, arquitectos especializados deberían intervenir en el diseño exterior y elegir materiales, volúmenes y colores que respeten el estilo del conjunto.\n\nLe agradecería que publicara esta carta, con el fin de que las autoridades escuchen a la ciudadanía antes de tomar una decisión irreversible. La universidad es un orgullo común y merece un desarrollo que no ponga en riesgo su legado.\n\nAtentamente,\nPaulina",
  "passage": "La ciudad universitaria histórica del país celebra el aniversario de su declaración como Patrimonio Mundial de la Unesco. El conjunto, construido en la primera mitad del siglo veinte, fue reconocido por su valor arquitectónico y por su contribución a la educación pública de Iberoamérica. Cada año lo visitan miles de turistas y recibe delegaciones de universidades extranjeras. Sin embargo, las asociaciones de exalumnos advierten de que algunos edificios necesitan restauración urgente: humedades, murales dañados y cubiertas deterioradas. La rectoría anuncia un plan de conservación con fondos propios y ayudas internacionales, pero los expertos piden reglas claras sobre los usos comerciales del recinto, porque la celebración de eventos masivos podría dañar los elementos protegidos. El debate sobre cómo financiar el mantenimiento sigue abierto.",
  "fuente": "Adaptado de la ficha Unesco de la Ciudad Universitaria de la UNAM (2007)",
  "src": "pdf",
  "zh": "表达抗议，并提出方案\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。我们的大学代\n表了墨西哥丰富的历史，拥有无数学者、艺术家和思想家的文化遗产。这是民族自豪感。然而，我担心这座新建筑可能会对我\n们美丽校园的欣赏产生负面影响的消息。其次，墨西哥国立自治大学也是吸引游客来墨西哥参观的重要因素。如果这座新建筑\n挡住了视线，可能会对墨西哥的旅游业产生负面影响。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可\n能是政府立即停止建造这座建筑，并将其高度限制在 26 米，同时实施损失控制措施，以防止负面影响恶化。另一方面，政府和\n建筑部门有可能合作干预这座在建建筑的外部设计，确保其外观和设计符合墨西哥国立自治大学校园的总体风格和特色，同时\n不损害景观的和谐。\n小红书：西语小透明",
  "tips": "题目要点：墨西哥国立大学是文化遗产。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_20",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 274,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "马拉加的共享单车系统存在问题",
  "model": "Estimado señor director:\n\nSoy Paulina, miembro de una organización vecinal de Málaga y lectora de su periódico. Le escribo a propósito del sistema de bicicletas compartidas, un servicio que puede mejorar la movilidad urbana, pero que actualmente presenta deficiencias que limitan su utilidad.\n\nEn mi opinión, este sistema merece ser fortalecido, no sustituido. Por un lado, ofrece una alternativa económica para desplazamientos cortos y reduce el gasto de las familias en combustible o aparcamiento. Por otro lado, favorece una ciudad más saludable y menos contaminada, al disminuir el uso del coche en el centro. Sin embargo, muchos usuarios encuentran bicicletas con frenos, marchas o ruedas en mal estado, lo que reduce la disponibilidad real y puede causar accidentes. En horario de mañana, cerca de la tercera parte de las unidades de las estaciones céntricas no pueden usarse por fallos mecánicos sin señalizar, según los registros de nuestra asociación. A ello se suma la escasez de estaciones en barrios periféricos, que dificulta recoger o devolver una bicicleta y excluye a quienes no viven cerca del centro.\n\nPara corregir estos problemas, propongo dos actuaciones. Primero, es imprescindible que el ayuntamiento exija a la empresa contratos de mantenimiento más estrictos, con revisiones periódicas, reparación en plazos breves y un registro público de incidencias. Segundo, la red de estaciones debería ampliarse hacia zonas residenciales, estaciones de tren y centros de estudio, para que el servicio llegue a más personas.\n\nAgradecería la publicación de esta carta para que las autoridades comprueben que la demanda existe, aunque requiere un servicio seguro y bien distribuido. Aunque mejorar el sistema exija inversión, sus beneficios sociales y ambientales justifican el esfuerzo.\n\nAtentamente,\nPaulina",
  "passage": "El sistema público de bicicletas compartidas de la ciudad, que celebra su décimo aniversario, acumula críticas de sus usuarios. Los vecinos denuncian que en los barrios periféricos apenas hay estaciones y que en el centro resulta difícil encontrar bicicletas disponibles en las horas punta. Además, una parte importante de las estaciones sufre averías frecuentes: anclajes que no liberan las bicicletas, terminales sin conexión y puntos de recarga vacíos. La empresa concesionaria reconoce los problemas y anuncia la ampliación de la flota y la renovación de la aplicación móvil, pero los colectivos ciclistas piden más: nueva red de carriles bici protegidos, tarifas reducidas para estudiantes y un contrato de mantenimiento con penalizaciones reales. El ayuntamiento estudia incorporar la nueva red al abono de transporte público.",
  "fuente": "Elaborado a partir de noticias sobre sistemas públicos de bicicletas en ciudades españolas (2024-2025)",
  "src": "pdf",
  "zh": "租赁效率低，体系不全，对解决污染和交通堵塞没有帮助\n接受我的亲切问候。我是东区的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。作为马拉加邻\n里组织的成员。我认为在马拉加实施共享自行车系统有几个好处。首先，共享单车是一种经济便捷的出行方式，降低了市民出\n行成本。其次，它们代表了城市中更环保、更健康的交通选择。然而，目前，共享单车系统面临一些问题，使这些好处无法充\n分发挥。\n首先，这些自行车的质量参差不齐，其中许多都有机械问题，这降低了它们的可用性，并可能导致危险的情况。其次，租赁站\n的分布有限，这使得自行车的租赁和归还过程变得困难，此外，缺乏足够的租赁站使得共享自行车系统无法覆盖更广泛的公众。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可\n能是提高共享单车的质量和维护标准，以确保它们处于良好状态并安全使用。另一方面，有可能扩大租赁站网络，以提高系统\n的可用性和便利性，从而使更多的人能够使用它。\n小红书：西语小透明",
  "tips": "题目要点：马拉加的共享单车系统存在问题。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_21",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 265,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "公共大学教育资源匮乏",
  "model": "Estimado señor director:\n\nSoy Paulina, estudiante de una universidad pública y lectora habitual de su periódico. Me dirijo a usted para abordar la escasez de recursos educativos, un problema que afecta de manera directa la formación de miles de jóvenes y la equidad en el acceso a la educación superior.\n\nConsidero que esta situación requiere atención urgente. En primer lugar, muchas aulas están anticuadas y abarrotadas, y faltan equipos informáticos, laboratorios suficientes y espacios adecuados para el estudio, lo que reduce la calidad de las clases y la eficiencia académica. En segundo lugar, la limitación de recursos de investigación impide que los estudiantes participen en proyectos actualizados o accedan a bibliografía especializada. Además, aunque las universidades sean públicas, los gastos en materiales, transporte y trámites siguen aumentando, por lo que las familias con menos recursos encuentran mayores dificultades para mantener los estudios.\n\nAnte este panorama, propongo dos medidas. Primero, la Secretaría de Educación debe aumentar el presupuesto destinado a las universidades públicas, priorizando la renovación de aulas, la compra de equipos modernos y la mejora de laboratorios y bibliotecas. Segundo, para que nadie abandone por motivos económicos, conviene ampliar las becas, los programas de ayuda alimentaria y los convenios de investigación que ofrezcan experiencia profesional a los alumnos, mediante una convocatoria semestral con criterios transparentes de selección.\n\nLe agradecería que publicara esta carta, con el objeto de que las autoridades conozcan la realidad de las aulas y actúen antes de que la brecha educativa se amplíe. Una universidad pública bien financiada es una inversión en movilidad social y en el futuro del país.\n\nAtentamente,\nPaulina",
  "passage": "Los recortes en la universidad pública preocupan cada vez más a la comunidad académica. España cuenta con cincuenta universidades públicas y más de un millón trescientos mil estudiantes de grado, pero los profesores denuncian que las aulas se han llenado mientras el personal administrativo y los presupuestos no aumentan al mismo ritmo. La normativa obliga a las universidades a destinar al menos el cinco por ciento de su presupuesto a investigación propia, lo que deja menos margen para mejorar las instalaciones docentes. En algunos campus faltan aulas para prácticas, los laboratorios están saturados y las tutorías se reducen a pocos minutos por estudiante. Los rectores piden un pacto de financiación estable, mientras los estudiantes reclaman menos alumnos por clase y más becas para garantizar la igualdad de oportunidades.",
  "fuente": "Adaptado de Eurydice España (2025): financiación de la educación superior",
  "src": "pdf",
  "zh": "作为学生，表达不满，提出建议\n接受我的亲切问候。我是公立大学的学生。也是他报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。公立大学教\n育资源的缺乏和学校设施的简陋给学生带来了许多困难和问题。\n首先，校园设施陈旧，课室拥挤，缺乏现代化设备，这对学生的学习体验产生了负面影响，妨碍了他们的学习效率。其次，教\n育质量和研究资源有限，阻碍了学生获得更高质量的教育和学术机会。此外，教育成本不断上升，加重了学生家庭的经济负担，\n甚至难以支付教育费用，影响教育公平。\n根据我们的分析，我认为迫切需要采取措施来预防问题，从这个意义上说，我想提出一些替代方案。一方面，解决方案之一可\n能是教育部可以提供更多的预算来支持公立大学，改善这种状况。例如，增加对校园设施的投资，包括建造新教室和提供现代\n化设备以改善学习环境。另一方面，可以提高教育质量，引入更多研究资源，并提供奖学金和援助计划，帮助经济困难的学生。\n小红书：西语小透明",
  "tips": "题目要点：公共大学教育资源匮乏。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_22",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 278,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "振兴乡村",
  "model": "Estimado señor director:\n\nSoy Paulina, vecina de este barrio y lectora habitual de su periódico. Me dirijo a usted para abordar el éxodo rural, un problema que condiciona el futuro de muchas comunidades y exige medidas de revitalización urgentes. En los últimos años, miles de personas han abandonado los pueblos hacia las ciudades en busca de oportunidades laborales y educativas, lo que ha provocado el abandono de servicios básicos y el envejecimiento de la población. Considero que esta tendencia puede revertirse con políticas bien planificadas.\n\nEn primer lugar, es imprescindible modernizar las infraestructuras rurales: extender la conexión a internet de alta velocidad, mejorar las carreteras y garantizar el suministro de agua potable y electricidad. Estas actuaciones atraerían inversiones y facilitarían la creación de pequeñas empresas, generando empleo estable para los jóvenes. En segundo lugar, la educación y la formación profesional deben adaptarse a las necesidades del entorno, con programas especializados en agricultura sostenible, gestión turística y nuevas tecnologías, para que los habitantes puedan desarrollar su carrera sin mudarse.\n\nAsimismo, conviene apoyar la agricultura familiar facilitando acceso a técnicas modernas y canales de comercialización locales, lo que aumentaría la resiliencia de las comunidades frente a las fluctuaciones de precios y los efectos del cambio climático. Por último, el turismo rural responsable, ligado a la conservación de la biodiversidad y la cultura local, puede convertirse en una fuente complementaria de ingresos.\n\nAgradecería que difundiera estas propuestas para que las administraciones integren estas medidas en sus planes de desarrollo a corto y medio plazo, contando siempre con la participación activa de los propios vecinos del municipio. Confío en que un esfuerzo coordinado permita recuperar la vitalidad de nuestros pueblos.\n\nAtentamente,\nPaulina",
  "passage": "El despoblamiento del medio rural sigue siendo uno de los grandes retos del país. Más de la mitad de los municipios españoles tienen menos de mil habitantes y en muchas comarcas la población media supera los sesenta años. Los jóvenes se marchan por la falta de empleo, de transporte público y de servicios básicos como médico o escuela. Ahora bien, hay motivos para el optimismo: el teletrabajo, los fondos europeos y programas de retorno han permitido que algunos pueblos recupere vecinos, especialmente familias extranjeras que abren talleres, cafeterías y alojamientos rurales. Las asociaciones piden internet de calidad en todos los núcleos, bonificaciones fiscales para quienes se instalen y una escuela rural estable. El gobierno prepara un plan específico de incentivos para repoblar las zonas más afectadas.",
  "fuente": "Elaborado a partir de datos de despoblación rural y noticias sobre retorno a pueblos (2024-2025)",
  "src": "pdf",
  "zh": "接受我的亲切问候。我是这里的市民，也是你们报纸的常客。我来这里是为了讨论一个我认为非常重要的问题。农村人口外流\n和振兴农村的问题现在是国家未来发展的关键问题。\n近年来，农村人口向城市流动的趋势令人担忧，他们寻求更好的经济和教育机会。这种现象使得许多农村社区被遗弃，对他们\n的发展和生存产生了负面影响。然而，我坚信存在可行的解决方案来扭转这一趋势，并促进农村地区的可持续发展。\n首先，必须改善农村地区的基础设施，包括高速互联网连接、道路改善和扩展基本服务，如水和电。这些改善将吸引投资，并\n促进中小企业的发展，创造就业机会，减少向城市的迁移。\n其次，教育是农村发展的关键。我们需要投资于学校和培训项目，为年轻人提供在不断增长的领域工作所需的技能，如可持续\n农业、乡村旅游和技术。这不仅会提高农村居民的生活质量，还会给他们提供为社区发展做出贡献的机会。\n此外，促进家庭农业和本地生产至关重要，通过现代技术支持农民并提供更广泛的市场准入。这将增加农村社区在面对气候变\n化和农产品价格波动时的自给自足能力和适应力。\n最后，乡村旅游可以成为农村地区的重要收入来源。我们可以促进生物多样性保护和本地文化的保存，同时发展有利于社区和\n促进环境保护的旅游活动。\n小红书：西语小透明",
  "tips": "题目要点：振兴乡村。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_23",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 277,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "人行道阻碍/被破坏",
  "model": "Estimado señor director:\n\nSoy Paulina, vecina del Centro Histórico y lectora asidua de su periódico. Me dirijo a usted para trasladar mi preocupación por el mal estado y la invasión de las aceras de la ciudad, un problema que pone en riesgo la seguridad de los peatones y perjudica la vida del barrio. En la actualidad, muchas aceras están ocupadas por bicicletas y motocicletas estacionadas, además de presentar baches y pavimento levantado sin reparar.\n\nPor un lado, la circulación de ciclistas por las zonas peatonales obliga a los viandantes a invadir la calzada para poder pasar, generando situaciones de peligro constante, especialmente para personas mayores y niños. Por otro lado, el pavimento dañado incrementa el riesgo de caídas, sobre todo en días de lluvia o durante la noche, cuando la visibilidad es reducida. A esto se suma que la acumulación de vehículos estrecha los pasos y deteriora la imagen urbana, lo que afecta negativamente al comercio local y a la experiencia de los turistas que visitan la zona.\n\nConsidero urgente que la Secretaría de Movilidad aumente la vigilancia, aplique sanciones a quienes ocupen las aceras con vehículos e instale bolardos o jardineras para delimitar de forma clara el espacio peatonal. Además, el Ayuntamiento debería ampliar el presupuesto de mantenimiento para reparar los tramos dañados, colocar señalética que recuerde la prohibición de circular o estacionar en estas zonas y establecer un calendario público de revisiones periódicas para detectar nuevas deficiencias antes de que supongan un riesgo mayor para los viandantes.\n\nConfío en que estas medidas se evalúen pronto para garantizar calles más seguras y accesibles. Agradezco la difusión de esta reclamación en su sección de cartas.\n\nAtentamente,\nPaulina",
  "passage": "Las aceras del barrio presentan un estado lamentable y los vecinos han decidido reclamar. En los últimos meses se han registrado varias caídas, sobre todo de personas mayores, por baldosas levantadas, bordillos rotos y obras mal rematadas que quedaron sin señalizar. Una vecina de setenta y seis años se fracturó la muñeca la semana pasada al tropezar en la calle principal, y la asociación de vecinos ya ha contabilizado más de cien puntos en mal estado mediante una aplicación de denuncia ciudadana. El ayuntamiento reconoce que el plan de pavimentación se retrasó por los recortes y anuncia una inspección exhaustiva con prioridad para las zonas con más usuarios vulnerables. Los vecinos exigen además que las empresas constructoras restituyan las aceras que rompen y las dejen en las mismas condiciones.",
  "fuente": "Elaborado a partir de campañas de denuncia ciudadana sobre aceras en municipios españoles (2024-2025)",
  "src": "pdf",
  "zh": "接受我的亲切问候。我是历史中心社区的邻居，也是你们报纸的常客。我写信给你是为了表达我对我们城\n市人行道现状的深切关注，除了坑洼和凸起的路面外，人行道还被停放的自行车和摩托车侵占。\n首先，骑自行车的人不断通过人行道，使步行区成为危险区域。在人行道上匆忙前行时，骑自行车的人赶\n走了行人，最终在潜在的危险环境中与车辆共用车道。其次，许多人行道的路面破损或隆起，这不仅影响\n了街区的美观，还会带来跌倒的风险，尤其是在雨天或光线不足的时候。此外，人行道上的车辆堆积阻碍\n了行人交通，恶化了城市形象，影响了旅游业和当地商业。\n根据我们的分析，我认为迫切需要采取措施防止未来的问题。一方面，解决方案可能是交通秘书处加强监\n控并制裁那些用车辆侵占人行道的人。可以安装更多的护柱或护栏，以清楚地划定行人空间。另一方面，\n市议会有可能分配更多预算用于基础设施维护，优先修复受损的人行道并安装清晰的标志，提醒人们禁止\n在人行道上行驶或停车。\n小红书：西语小透明",
  "tips": "题目要点：人行道阻碍/被破坏。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_24",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 290,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "应急救援不力，要求加强应急体系建设",
  "model": "Estimado director de Mundo Ñ:\n\nSoy Olivia, ciudadana de Zaragoza y lectora habitual de su periódico. Me dirijo a usted para expresar mi preocupación por las deficiencias del sistema de respuesta ante emergencias y desastres naturales de nuestra ciudad, una cuestión que puede tener consecuencias muy graves si no se corrige a tiempo.\n\nDurante los últimos episodios de emergencias, se ha hecho evidente la escasez de alimentos, agua y materiales básicos para atender a la población afectada. Esto demuestra que el sistema local no cuenta con capacidad operativa suficiente ni con la planificación necesaria para responder con rapidez. Una de las causas principales es la baja partida presupuestaria destinada a prevención y atención de catástrofes, que impide disponer de recursos suficientes. Si se produjera un terremoto o una inundación grave, la falta de preparación podría causar numerosas víctimas, pérdidas materiales muy elevadas e incluso el colapso temporal de los servicios básicos de la ciudad, como el suministro eléctrico, la red de transporte público y la atención sanitaria de urgencia en los centros de salud de los barrios.\n\nPara evitar esta situación, considero imprescindible que el Ayuntamiento aumente la partida presupuestaria destinada a protección civil y refuerce la plantilla de equipos de rescate, con formación periódica para actuar con eficacia. Además, sería conveniente crear almacenes municipales con reservas de agua potable, alimentos no perecederos y material de primeros auxilios, y organizar simulacros periódicos entre la población, incluyendo actividades adaptadas a escolares, personas mayores y residentes con movilidad reducida para que todos sepan cómo actuar en caso de alerta.\n\nConfío en que las administraciones atiendan estas propuestas antes de que ocurra una catástrofe. Agradezco que publique esta carta para dar visibilidad a una demanda que afecta a toda la ciudadanía.\n\nAtentamente,\nOlivia",
  "passage": "La respuesta de los servicios de emergencia durante los últimos episodios meteorológicos extremos ha abierto un debate sobre su preparación. Durante las inundaciones del pasado otoño, miles de personas aseguraron que las alertas llegaron demasiado tarde y que las llamadas al teléfono de emergencias quedaron sin respuesta durante horas. En otras zonas, sin embargo, los sistemas de coordinación municipal funcionaron: los centros de emergencias activaron avisos a la población, cerraron vías inundadas y coordinaron bomberos, protección civil y militares antes de la llegada de la DANA. Las asociaciones de afectados exigen ahora un sistema de alerta temprana unificado, simulacros regulares en colegios y más medios para la protección civil local. El gobierno regional anuncia una reforma del protocolo y nuevos centros de coordinación, pero los vecinos quieren compromisos con plazos concretos.",
  "fuente": "Adaptado de la cobertura de la DANA de octubre de 2024 en la Comunidad Valenciana",
  "src": "docx",
  "tips": "题目要点：应急救援不力，要求加强应急体系建设。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_25",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 257,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "城市自然公园面临开发威胁，呼吁保护其价值",
  "model": "Estimado director de Mundo Ñ:\n\nReciba un cordial saludo. Soy Olivia, especialista en ecosistemas y lectora asidua de su periódico. Me dirijo a usted para expresar mi profunda preocupación por el proyecto urbanístico que amenaza el parque natural de nuestra ciudad, verdadero pulmón verde de la zona sur.\n\nEn primer lugar, conviene recordar que este espacio juega un papel esencial en la protección de la fauna, sobre todo de las aves protegidas que allí nidifican. La construcción de viales y viviendas destruiría hábitats irremplazables y alteraría para siempre las rutas de migración de muchas especies. Una vez desaparecido este corredor natural, recuperarlo costaría décadas y cantidades de dinero enormes.\n\nPor otro lado, el parque recibe cientos de miles de visitas al año y constituye un motor económico y social: familias, colegios y deportistas lo disfrutan cada fin de semana, y su llegada sostiene el comercio y la hostelería del barrio, algo que conviene no olvidar en los tiempos que corren. Reducir su superficie significaría perder mucho más de lo que se ganaría.\n\nEs cierto que la ciudad necesita viviendas; no obstante, existen alternativas menos agresivas. En mi opinión, sería más razonable reutilizar parcelas ya urbanizadas o, al menos, limitar la intervención a la zona periférica, tal y como piden las asociaciones ecologistas.\n\nPor ello, solicito que publiquen esta carta y que las autoridades paralicen el proyecto hasta que se realice un estudio de impacto ambiental completo, se consulte a expertos independientes y se abra un verdadero proceso de participación ciudadana.\n\nAgradeciéndole su atención, se despide atentamente,\nOlivia",
  "passage": "El parque natural de la ciudad, con más de mil hectáreas de bosque mediterráneo, podría verse afectado por un nuevo proyecto de ampliación urbana. La administración regional ha anunciado que las obras ocuparán parte de la zona verde para construir viales y viviendas. Según los datos oficiales, la intervención afectará a varios miles de metros cuadrados de arbolado, y aunque la administración promete plantar nuevos árboles, las asociaciones ecologistas consideran las medidas insuficientes. El parque recibe cientos de miles de visitas al año y es el pulmón de la zona sur, además de hogar de aves protegidas. Los vecinos piden paralizar el proyecto hasta que se realice un estudio de impacto ambiental completo y se abra un verdadero proceso de participación ciudadana.",
  "fuente": "Adaptado de salirporbarcelona.com (2024): ampliación de infraestructuras que afecta a un parque urbano",
  "src": "docx",
  "tips": "题目要点：城市自然公园面临开发威胁，呼吁保护其价值。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_26",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 259,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "学校教学设施老旧，给校长写信反映",
  "model": "Estimado director de Mundo Ñ:\n\nMe dirijo a usted como estudiante de la Universidad de Barcelona para manifestar mi preocupación por el estado obsoleto de las instalaciones docentes de varios edificios del campus. Considero que esta situación afecta directamente la calidad de la enseñanza y merece una respuesta planificada por parte de la institución.\n\nEn primer lugar, muchas aulas conservan mesas y sillas deterioradas que se mueven al escribir y producen ruidos constantes. Estas molestias interrumpen las explicaciones y dificultan la concentración, especialmente durante los exámenes. Además, varios proyectores fallan con frecuencia o ofrecen una imagen deficiente, por lo que los profesores no pueden presentar materiales audiovisuales ni desarrollar sus clases con normalidad.\n\nContar con equipos adecuados no es un lujo, sino una condición básica para el aprendizaje actual. Una renovación bien organizada permitiría a los alumnos seguir las explicaciones con mayor claridad, favorecería métodos docentes más dinámicos y contribuiría a que el entorno universitario resultara más cómodo y motivador. Asimismo, unas instalaciones modernas mejorarían la imagen del centro y reforzarían su atractivo frente a futuros estudiantes.\n\nPara avanzar en esa línea, propongo que la universidad elabore un plan de inversión prioritario, sustituya primero el mobiliario y los proyectores más dañados y establezca un mantenimiento técnico periódico que evite averías repetidas. También conviene habilitar un canal sencillo para que los alumnos reporten incidencias y recibir respuesta en un plazo breve.\n\nConfío en que esta carta contribuya a abrir un debate serio sobre el asunto y en que las autoridades académicas adopten medidas concretas antes del próximo curso. Atentamente,\nOlivia",
  "passage": "El instituto donde estudian más de ochocientos alumnos arrastra problemas de instalaciones desde hace años. Las ventanas de varias aulas no cierran bien, la calefacción funciona de forma irregular en invierno y las filtraciones de agua han dañado el techo del gimnasio. Los profesores denuncian que en verano algunas aulas superan los treinta grados y que los ordenadores del laboratorio tienen más de diez años. El centro presentó hace dos años una solicitud de obras al consejo escolar, pero la respuesta fue que no había presupuesto. En municipios cercanos se han aprobado reformas integrales de centros con inversiones de más de un millón de euros. La asociación de madres y padres pide una visita técnica urgente y recuerda que las condiciones del edificio afectan directamente al rendimiento de los estudiantes.",
  "fuente": "Adaptado de El País (2025): inversión en reformas de centros educativos",
  "src": "docx",
  "tips": "题目要点：学校教学设施老旧，给校长写信反映。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_27",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 272,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": " neighborhood 咖啡店即将关闭，写信表达关切",
  "model": "Estimado director de Mundo Ñ:\n\nMe dirijo a usted como vecina del barrio y lectora habitual de su periódico para expresar mi preocupación por el anunciado cierre del café Olímpico, un establecimiento que forma parte de la memoria colectiva de nuestra ciudad desde su apertura en 1933.\n\nLos años treinta, época de su apertura, fueron especialmente relevantes para la educación y la difusión cultural, y el café se convirtió pronto en punto de encuentro de profesores, estudiantes, escritores y artistas. En sus mesas se organizaron iniciativas pedagógicas, se presentaron proyectos y se celebraron tertulias que contribuyeron a la vida cultural del barrio. Por ello, su desaparición no supondría únicamente la pérdida de un negocio, sino también la ruptura de un vínculo histórico difícil de sustituir.\n\nAdemás, para los vecinos el local representa un espacio de encuentro y descanso, mientras que para muchos visitantes es un reclamo patrimonial que ayuda a conocer la identidad de la zona. Si se cerrara, la ciudad perdería un activo cultural y también turístico, con efectos negativos para el comercio cercano.\n\nEntiendo que las autoridades busquen mejorar el entorno urbano, pero es necesario que las decisiones se tomen tras escuchar a la ciudadanía y evaluar alternativas. Una medida razonable sería ofrecer apoyo económico al propietario, mediante un préstamo en condiciones favorables o una subvención parcial, para que pueda acometer las reformas necesarias sin abandonar la actividad. Del mismo modo, el ayuntamiento podría reconocerlo oficialmente como espacio de interés cultural para proteger su continuidad a largo plazo.\n\nAgradecería que este periódico difundiera estas argumentaciones, de modo que el ayuntamiento reconsiderara una medida que tanto preocupa al barrio.\n\nAtentamente,\nOlivia",
  "passage": "La cafetería que abrió hace más de cuarenta años en la plaza del barrio anunciará su cierre a final de mes. Sus dueños, ya jubilados, aseguran que la subida del alquiler —un sesenta por ciento en los dos últimos años— y los costes de la energía hacen imposible continuar. El local era mucho más que un negocio: punto de encuentro de mayores, estudiantes y comerciantes, sede informal de las reuniones de la asociación de vecinos y escenario del festival de música gratuito de cada verano, que este año ya se suspendió por la decisión municipal. Los vecinos han recogido más de mil firmas para pedir al ayuntamiento que compre el local y lo gestione como equipamiento social, una fórmula que ya se aplicó en otros barrios con bibliotecas y centros cívicos gestionados por cooperativas.",
  "fuente": "Adaptado de thespanisheye.com (2025): cancelación del festival gratuito de Sabinillas y presión sobre el pequeño comercio",
  "src": "docx",
  "tips": "题目要点： neighborhood 咖啡店即将关闭，写信表达关切。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_28",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 283,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "自来水浑浊有颜色，写信给报社反映",
  "model": "Estimado director de Mundo Ñ:\n\nReciba un cordial saludo. Soy Olivia, ciudadana y lectora habitual de su periódico, y me dirijo a usted para trasladarle la preocupación que comparto con varios vecinos por la calidad del agua de nuestra zona.\n\nDesde hace aproximadamente un mes, el agua que llega a nuestras viviendas aparece turbia, con un ligero color amarillento y un olor desagradable. Por esa razón, muchas familias hemos dejado de utilizarla para beber o cocinar y nos vemos obligadas a comprar agua embotellada, un gasto adicional que pesa de forma notable en el presupuesto doméstico. En el supermercado más cercano, una familia de cuatro personas gasta cerca de doce euros semanales en garrafas y botellas de agua. Hace una semana presentamos una queja ante el ayuntamiento para que investigara el origen del problema y nos ofreciera una explicación clara, pero hasta el momento no hemos obtenido respuesta.\n\nSi la situación se prolonga, podría tener consecuencias importantes para la salud pública, especialmente en personas mayores o niños, y seguiría erosionando la confianza en el servicio municipal. Considero, por tanto, que las autoridades deberían intervenir de inmediato: analizar el agua, revisar las tuberías y renovar aquellas infraestructuras obsoletas que puedan estar causando la turbidez. También convendría publicar cada informe técnico en la página web municipal y ofrecer depósitos provisionales mientras dure la incidencia. Un teléfono de atención gratuito permitiría, además, resolver dudas y registrar avisos sin que los vecinos tengan que desplazarse. Solo así se garantizará un suministro seguro y transparente.\n\nAgradecería que difundiera este testimonio en su periódico para que la administración local atienda una demanda que afecta a numerosos hogares. Confiamos en recibir medidas concretas y comunicación oficial cuanto antes.\n\nAtentamente,\nOlivia",
  "passage": "Varios vecinos de la zona norte han denunciado que el agua del grifo sale turbia y con un color amarillento. Las quejas se repiten desde hace dos semanas, especialmente en los pisos más altos, y muchos familiares compran agua embotellada por precaución, aunque el consistorio asegura que el agua es potable. El ayuntamiento informó de que los análisis detectaron valores anómalos en algunos parámetros y ordenó cerrar el suministro durante un día; tras repetir las analíticas, la calidad del agua volvió a ser avalada y el servicio se restableció con todas las garantías. Además, se realizó una inspección completa de la red de saneamiento de la zona —colectores, estaciones de bombeo y conexiones— sin que se encontraran averías. Los vecinos exigen no solo soluciones técnicas, sino también información permanente y compensaciones.",
  "fuente": "Adaptado de Europa Press (2025): cierre y reapertura de suministro tras anomalías en el agua en Alicante",
  "src": "docx",
  "tips": "题目要点：自来水浑浊有颜色，写信给报社反映。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_29",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 281,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "政府拟改机场地铁线路，质疑重复建设",
  "model": "Estimado director de Mundo Ñ:\n\nReciba un saludo cordial. Soy Benita, ciudadana de Zaragoza y lectora habitual de su periódico. Le escribo para expresar mi preocupación por el proyecto de construir una nueva línea de transporte entre el centro de la ciudad y el aeropuerto, ya que considero que merece una revisión antes de aprobarse.\n\nEn la actualidad ya existe una línea que conecta ambos puntos de manera razonablemente rápida y eficaz. Por ello, no parece justificado crear una infraestructura paralela, sobre todo cuando supondría un uso innecesario de recursos públicos y un esfuerzo adicional para los contribuyentes. Además, una obra de estas características generaría emisiones, ruidos, ocupación del suelo y alteraciones en la vida de los barrios afectados, precisamente cuando la política municipal debería orientarse hacia una gestión más sostenible. Varias calles cercanas al trazado previsto soportarían cortes de tráfico durante meses, perjudicando a comercios locales y vecinos.\n\nEntiendo que el objetivo sea mejorar la movilidad y la imagen de la ciudad, pero creo que existen alternativas más responsables. En lugar de construir otra línea, el ayuntamiento podría modernizar las estaciones y el material actual, reforzar la frecuencia de los servicios y realizar revisiones periódicas que garanticen la seguridad. Asimismo, parte de ese presupuesto podría destinarse a reducir las tarifas, instalar paneles informativos en tiempo real y adaptar los vagones a personas con movilidad reducida, beneficiando tanto a residentes como a turistas. Una encuesta periódica entre los usuarios permitiría detectar incidencias y ajustar los horarios a la demanda real.\n\nLe agradecería que publicara estas reflexiones para fomentar un debate informado. Espero que las autoridades evalúen el proyecto con criterios económicos y ambientales antes de tomar una decisión irreversible.\n\nAtentamente,\nBenita",
  "passage": "La Generalitat y el ayuntamiento han confirmado el proyecto de ampliación de la línea de metro que conectará el aeropuerto con el centro. Las obras durarán aproximadamente dos años y medio e incluirán tres nuevas estaciones y cuatro kilómetros de túnel, con un presupuesto superior a los cuatrocientos millones de euros. Sin embargo, el proyecto no está exento de polémica: las obras ocuparán de forma gradual parte de un parque público y se talarán y replantarán más de cien árboles. Las asociaciones de vecinos consideran insuficientes las medidas de compensación y critican que se priorice el tráfico frente a las zonas verdes. La administración responde que la nueva línea, que espera un aumento de la demanda cercano al treinta por ciento, reducirá las emisiones de CO2 en casi tres mil toneladas al año.",
  "fuente": "Adaptado de salirporbarcelona.com (2024): ampliación de la línea 8 de metro de Barcelona",
  "src": "docx",
  "tips": "题目要点：政府拟改机场地铁线路，质疑重复建设。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_30",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 288,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "居民区公共区域停车收费新政，居民投诉",
  "model": "Estimado director de Mundo Ñ:\n\nReciba un cordial saludo. Soy Benita, residente en un barrio de Zaragoza y lectora habitual de su periódico. Me dirijo a usted para mostrar mi desacuerdo con la nueva medida que introduce un pago adicional por aparcar en las zonas públicas de nuestra comunidad, una decisión que está generando un profundo malestar entre los vecinos.\n\nNuestro barrio no cuenta con plazas de estacionamiento privado suficientes, de modo que muchas personas no tenemos más alternativa que dejar el vehículo en espacios públicos. Aplicar ahora una tarifa específica agrava una carencia estructural que corresponde al ayuntamiento resolver, y la presenta como si los residentes debiéramos pagar dos veces por una infraestructura inexistente. Algunos trabajadores con turnos de tarde o de noche deben dejar el coche cerca de casa porque el autobús no presta servicio a esas horas. Aunque comprendo que la medida pueda buscar ordenar la circulación y favorecer el transporte público, su impacto económico resulta injusto para familias con horarios laborales complicados o para quienes necesitan el coche por motivos de salud.\n\nConsidero que sería más adecuado que el consistorio amplíe la oferta de aparcamiento disuasorio, regule el uso de las plazas ya existentes y mejore las líneas de autobuses con frecuencias realmente útiles, así como una ruta nocturna para trabajadores de turnos. También podrían establecerse bonificaciones para residentes mientras no se ofrezca una alternativa equiparable. Antes de extender la medida, sería razonable abrir un periodo de información pública y reunirse con las asociaciones vecinales del distrito.\n\nAgradecería la difusión de esta carta para que la administración escuche a quienes sufrimos la medida a diario. Deseamos una negociación real y soluciones proporcionadas, no un cobro que penalice una falta de planificación municipal.\n\nAtentamente,\nBenita",
  "passage": "La nueva ordenanza de aparcamiento de pago en las calles residenciales ha desatado las protestas de los vecinos. Hasta ahora, los residentes podían estacionar gratis en su barrio con una tarjeta municipal; con la nueva norma, deberán pagar una cuota anual y el precio por hora en las zonas azules aumentará un treinta por ciento. El ayuntamiento justifica la medida por la saturación del tráfico y recuerda que el objetivo es disuadir a quienes vienen de otras zonas a dejar el coche todo el día. Los vecinos replican que el aparcamiento disuasorio más cercano está siempre completo y que muchas calles colindantes ya están colapsadas. Además, señalan que el transporte público de la zona es escaso: una sola línea de autobús, siempre abarrotada, tarda más de una hora en llegar al centro.",
  "fuente": "Adaptado de El País (2024): aparcamientos disuasorios y quejas en el barrio de Las Águilas, Madrid",
  "src": "docx",
  "tips": "题目要点：居民区公共区域停车收费新政，居民投诉。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_31",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 273,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "学校前新建建筑遮挡阳光，学生投诉",
  "model": "Estimado director:\n\nMe dirijo a usted como estudiante de la Universidad de Barcelona. Quiero exponer la preocupación que compartimos muchos alumnos ante el nuevo edificio construido frente a la facultad, ya que reduce de forma notable la luz natural que reciben nuestras aulas y la biblioteca.\n\nDurante meses, hemos percibido en nuestro día a día que sus dimensiones impiden que el sol entre en espacios de estudio fundamentales. Esta falta de iluminación no solo obliga a mantener las luces encendidas más horas, aumentando el gasto energético, sino que también hace que las jornadas de estudio resulten más agotadoras y dificulta la concentración. A este problema se suma el daño al patrimonio histórico: la Universidad cuenta con valiosos edificios antiguos de estilo armonioso, y el nuevo bloque, de líneas modernas y altura excesiva, rompe ese equilibrio y empobrece el entorno cultural que nos identifica como institución. Entiendo que la ampliación busca ofrecer más recursos de aprendizaje, pero su impacto debe analizarse también desde la perspectiva del alumnado.\n\nComo medida principal, proponemos reducir la altura del edificio o instalar sistemas que redistribuyan la luz hacia las aulas. Paralelamente, resulta conveniente destinar una subvención específica a rehabilitar los edificios históricos, para ampliar su capacidad sin renunciar a la luz ni a la identidad del campus. Antes de aprobar nuevas obras, sería además positivo organizar una consulta pública en la que estudiantes, profesores y vecinos puedan expresar sus observaciones sobre el entorno académico.\n\nConfío en que este periódico contribuya a difundir una reclamación razonable y en que la Universidad nos ofrezca una respuesta clara antes de que comience el próximo curso. Agradezco sinceramente su atención.\n\nAtentamente,\nBenita",
  "passage": "La construcción de un edificio de viviendas junto al colegio ha desatado las protestas de la comunidad educativa. El nuevo bloque, de ocho plantas, se levanta al sur del centro y bloquea la luz del sol durante gran parte de la mañana en el patio y en varias aulas de primaria. Los profesores aseguran que las clases se han vuelto oscuras y que ahora necesitan encender la luz eléctrica incluso al mediodía. El arquitecto del proyecto defiende que el edificio cumple todas las licencias y la normativa urbanística vigente. Sin embargo, el consejo escolar reclama una modificación del plan y pide al ayuntamiento que estudie medidas como reducir la altura del bloque o retirar las plantas superiores. Los vecinos recuerdan que el solar estaba reservado originalmente para un equipamiento público.",
  "fuente": "Elaborado a partir de conflictos urbanísticos publicados en prensa local española (2024-2025)",
  "src": "docx",
  "tips": "题目要点：学校前新建建筑遮挡阳光，学生投诉。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_32",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 278,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "青年夜生活 Movida 与居民矛盾，讨论应对",
  "model": "Estimado director de Mundo Ñ:\n\nMe dirijo a usted como ciudadana de Zaragoza y lectora habitual de su periódico para trasladarle la preocupación de varios vecinos ante el ruido generado por la actividad nocturna de los bares próximos a nuestras viviendas.\n\nDesde hace unos años, muchos residentes no podemos descansar adecuadamente porque los locales permanecen muy animados hasta altas horas de la madrugada. Como consecuencia, nos levantamos cansados y nos cuesta mantener el ritmo diario de trabajo. Si la situación continúa, podría afectar gravemente al estado de ánimo de las familias y aumentar los problemas de sueño, especialmente en personas mayores y niños. Hace algunos meses presentamos una queja ante el Ayuntamiento, pero todavía no hemos recibido ninguna contestación, lo que nos deja en una situación de evidente desprotección.\n\nReconozco que la movida nocturna forma parte de la cultura y de la economía de la ciudad, pero el derecho al ocio no debe anular el derecho al descanso. Por ello, considero imprescindible que el Ayuntamiento regule la actividad con criterios claros: debería limitarse el horario de cierre, establecerse controles de sonido y aplicarse sanciones cuando se superen los límites permitidos. También sería útil crear una línea directa para avisar de incidentes y fomentar acuerdos entre hosteleros y vecinos. Del mismo modo, convendría publicar informes periódicos con los resultados de las inspecciones, para que la población pueda comprobar que las normas se aplican por igual en todos los establecimientos.\n\nLe agradecería que publicara este testimonio para que las autoridades locales conozcan un problema real y adopten medidas equilibradas. Quedamos a la espera de una respuesta que permita compatibilizar el ocio con la calidad de vida del barrio.\n\nAtentamente,\nBenita",
  "passage": "La llamada movida nocturna vuelve al centro del debate vecinal. Durante los fines de semana, miles de jóvenes se concentran en las calles del casco histórico hasta altas horas de la madrugada, con música alta, botellonas y gritos que impiden dormir a los residentes. Las asociaciones de vecinos registran cientos de quejas por ruido cada mes y recuerdan que solo en Barcelona el 112 recibió más de doce mil llamadas de este tipo en un año, mientras Madrid ha declarado zonas de protección acústica especial donde las terrazas deben cerrar antes de medianoche. Los hosteleros y los jóvenes piden espacios habilitados y horarios ampliados, y advierten de que las prohibiciones solo trasladan el problema a otras calles. El ayuntamiento anuncia ahora más policía local, sensores de medición de ruido y multas más severas, pero pide también diálogo con todos los sectores implicados.",
  "fuente": "Adaptado de El País / El Periódico (2025): ruido nocturno y zonas de protección acústica",
  "src": "docx",
  "tips": "题目要点：青年夜生活 Movida 与居民矛盾，讨论应对。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_33",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "B2",
  "words": 279,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "海滩突然关闭，写信询问原因与影响",
  "model": "Estimado director de Mundo Ñ:\n\nMe dirijo a usted como ciudadana de Barcelona y lectora de su periódico para expresar mi inquietud por el cierre repentino de una playa que durante años ha sido un espacio público esencial para los vecinos.\n\nEsta playa no es solamente un lugar de baño: en ella hacemos ejercicio al aire libre, paseamos con nuestras mascotas y participamos en actividades familiares y culturales. Para muchas personas, además, está cargada de recuerdos y representa parte de la historia de la ciudad. Por eso, su cierre sin una explicación suficiente resulta especialmente preocupante. Si se mantiene, los residentes perderemos un acceso gratuito al litoral, mientras que los turistas verán reducido uno de los espacios más valorados de Barcelona, con el consiguiente perjuicio para la imagen y la economía locales.\n\nComprendo que las autoridades puedan actuar para proteger el medio ambiente o garantizar la seguridad, pero sería necesario que informaran con transparencia sobre las causas, la duración prevista y las alternativas disponibles. En lugar de un cierre prolongado, podrían ponerse en marcha campañas educativas sobre el uso responsable del litoral, ampliar el personal de limpieza y aumentar la partida presupuestaria destinada a la recogida de residuos y a la revisión del estado de la arena y el agua. Asimismo, sería conveniente habilitar otra zona de acceso público mientras duren las intervenciones, con transporte cercano e información actualizada en la página municipal.\n\nLe agradezco que difunda esta petición, pues los espacios públicos deben gestionarse con información y participación ciudadana. Por ello, espero que el Ayuntamiento ofrezca pronto una explicación detallada y opte por soluciones que no priven a la ciudadanía de un bien común tan valioso.\n\nAtentamente,\nBenita",
  "passage": "Las playas de la zona sur amanecieron ayer cerradas al baño por orden municipal, un día antes del inicio del puente turístico. La administración autonómica detectó valores anómalos de contaminación residual en los análisis de calidad del agua y el consistorio izó la bandera roja como medida preventiva. Las primeras muestras apuntan a un vertido de aguas residuales, aunque también se baraja la presencia de material desconocido llegado con la marea. Los comercios y hoteles temen un golpe durísimo en plena temporada, mientras los vecinos exigen información clara y rápida. No es un caso aislado: en los últimos años se han registrado decenas de cierres por contaminación en la costa. Las autoridades prometen nuevos análisis y, si los resultados avalan la calidad del agua, la playa podría reabrir al baño en veinticuatro horas.",
  "fuente": "Adaptado de Europa Press / CBS News / thespanisheye.com (2025): cierres temporales de playas por calidad del agua",
  "src": "docx",
  "tips": "题目要点：海滩突然关闭，写信询问原因与影响。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。"
 },
 {
  "id": "wt2_c1_01",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "C1",
  "words": 269,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "将公园改建为购物中心，失去活动场地",
  "model": "Estimado señor director:\n\nEl proyecto municipal de demoler nuestro parque para erigir un centro comercial pone en entredicho el derecho al esparcimiento vecinal. Se trata del principal pulmón verde del barrio, cuyo valor social supera con creces cualquier supuesto beneficio económico. Lejos de mejorar la calidad de vida, la iniciativa sacrifica el espacio común en detrimento de la cohesión comunitaria.\n\nNo en vano, las familias, los deportistas y los ancianos encuentran en este recinto un ámbito de convivencia insustituible y saludable. Se celebran allí mercados de trueque, talleres infantiles y entrenamientos que fortalecen los vínculos entre vecinos de distinta edad. Habida cuenta de que la zona carece de alternativas verdes, su desaparición agravaría el sedentarismo y el aislamiento social. Si el ayuntamiento hubiera consultado previamente a la población, habría constatado el rechazo unánime hacia semejante medida.\n\nPese a que se prometen nuevas fuentes de empleo, estas resultan precarias y no compensan la pérdida ecológica irreversible del entorno. A todas luces, el comercio de proximidad ya existente sufriría además la competencia desleal de las grandes cadenas. En consecuencia, convendría rehabilitar solares abandonados o naves industriales ociosas para ubicar la dotación comercial. De ahí que solicitemos paralizar el expediente y abrir un proceso participativo vinculante para decidir el futuro del parque.\n\nEn definitiva, el progreso urbanístico no debe construirse a expensas del bienestar colectivo ni del patrimonio común. En última instancia, proteger este espacio es garantizar un barrio más habitable, justo y resiliente para las próximas generaciones. Confío en que su periódico se haga eco de esta demanda y permita visibilizar un debate necesario.\n\nAtentamente,\nUn vecino comprometido con su barrio",
  "src": "c1-20261210",
  "tips": "题目要点：将公园改建为购物中心，失去活动场地。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_c1_02",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "C1",
  "words": 276,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "学校学费在短期内的上涨问题",
  "model": "Estimado señor director:\n\nEl brusco aumento de las tasas de matrícula en tiempo récord pone en entredicho la equidad del sistema educativo local. A todas luces, esta medida amenaza con excluir a hogares cuyos ingresos familiares no cubren tales costes sobrevenidos. Habida cuenta de que la educación es un derecho fundamental, el alza resulta injusta y mi postura es frontalmente contraria.\n\nNo en vano, se ha documentado que el treinta por ciento de las familias ya renuncia a plazas en centros sostenidos con fondos públicos. Si la administración hubiera auditado los costes reales, habría evitado cargas injustas a expensas de los sectores más vulnerables. Mientras que los centros privados retienen a su alumnado, la red pública sufre recortes en detrimento de la calidad docente. De ahí que las brechas sociales se amplíen, condenando a muchos estudiantes con talento al abandono escolar temprano.\n\nPese a que se alegue una crisis presupuestaria sobrevenida, lejos de justificarse, el gasto en consultoría externa sigue creciendo sin control. Si se priorizaran partidas estrictamente pedagógicas, no se transferirían los déficits a las familias con menos recursos económicos. Por consiguiente, la concesión no sostiene la medida, cuya motivación real parece meramente recaudatoria y carente de respaldo técnico. En consecuencia, la equidad se desvanece cuando el acceso depende del nivel adquisitivo del hogar de origen.\n\nPropongo una moratoria anual y un fondo de compensación financiado con impuestos progresivos de carácter local. Asimismo, exijo audiencias públicas donde se justifique cada euro aplicado a estas nuevas tasas de matrícula obligatoria. En definitiva, proteger la educación no es un favor, sino una garantía irrenunciable de cohesión social para todos.\n\nAtentamente,\nUn vecino comprometido con la equidad educativa",
  "src": "c1-20261210",
  "tips": "题目要点：学校学费在短期内的上涨问题。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_c1_03",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "C1",
  "words": 269,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "投诉电费上涨问题",
  "model": "Estimado señor director:\n\nLa subida reiterada de la factura eléctrica agrava la brecha social en detrimento de los hogares con menos recursos. Esta realidad, lejos de ser un desajuste coyuntural, se ha erigido en un factor estructural de exclusión doméstica. A todas luces, el modelo vigente antepone los beneficios empresariales a la garantía universal de un bien esencial.\n\nNo en vano, miles de familias dedican más del quince por ciento de sus ingresos a cubrir una demanda improrrogable. Se han documentado casos de hogares monoparentales que renuncian a calefacción para sufragar otros gastos básicos. Si las administraciones hubieran regulado el mercado con rigor, se habría atenuado este impacto desproporcionado sobre la población vulnerable. Habida cuenta de que la electricidad es un recurso fundamental, resulta inadmisible que su precio fluctúe sin control público.\n\nPese a que algunos defensores del sistema invocan la eficiencia del libre mercado, esta tesis se pone en entredicho con los datos oficiales. Mientras que los grupos energéticos registran beneficios récord, millones de personas sufren pobreza energética crónica. Por consiguiente, conviene implantar una tarifa progresiva, cuyo coste se ajusta estrictamente al nivel de renta familiar declarado. En consecuencia, deberían ampliarse las ayudas directas y financiarse la rehabilitación energética de viviendas antiguas.\n\nDe ahí que resulte urgente articular un pacto social que limite los abusos y proteja de modo efectivo a la ciudadanía. En última instancia, garantizar el acceso equitativo a la energía constituye un deber irrenunciable del Estado de bienestar. En definitiva, confío en que este periódico se haga eco de una demanda que afecta a la justicia social.\n\nAtentamente,\nUn vecino comprometido con la equidad energética",
  "src": "c1-20261210",
  "tips": "题目要点：投诉电费上涨问题。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_c1_04",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "C1",
  "words": 291,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "公共大学教育资源匮乏",
  "model": "Estimado señor director:\n\nMe dirijo a esta redacción para denunciar la crítica escasez de recursos que afecta a la universidad pública de nuestra región. Dicha situación no solo menoscaba la calidad formativa, sino que también pone en entredicho el principio de equidad educativa. No en vano, las aulas masificadas impiden un seguimiento personalizado cuyo beneficio debiera garantizarse a todo alumno.\n\nLos laboratorios obsoletos condenan a los estudiantes de ciencias a aprender sin instrumentos que reflejen la realidad profesional actual, en detrimento de su inserción laboral. La biblioteca, por su parte, carece de fondos actualizados y espacios suficientes, viéndose desbordada en cada periodo de exámenes. A esto se suma la precariedad del profesorado, cuyos contratos temporales merman la estabilidad de los equipos docentes e investigadores. Pese a que las autoridades conocen estos déficits, han postergado toda reforma sustancial durante más de una década.\n\nSi se hubiera invertido de forma sostenida en infraestructuras y personal, no se habría llegado a este estado de deterioro estructural. Habida cuenta de que la educación superior pública es un pilar del desarrollo social, su abandono constituye un error de consecuencias a largo plazo. Algunos sectores alegan que no hay margen presupuestario, argumento que se desmorona al comparar el gasto con otras partidas menos prioritarias. De ahí que resulte imprescindible reorientar los fondos públicos hacia un servicio que beneficia a toda la ciudadanía.\n\nPor consiguiente, propongo ampliar las plantillas docentes, renovar laboratorios y habilitar nuevas salas de lectura de manera inmediata. En definitiva, solo una apuesta decidida por la universidad pública permitirá restaurar unos estándares formativos que a todas luces han desaparecido. En última instancia, el futuro de nuestros jóvenes y de nuestra sociedad depende de que esta demanda se atienda sin demoras.\n\nAtentamente,\nUn docente universitario comprometido",
  "src": "c1-20261210",
  "tips": "题目要点：公共大学教育资源匮乏。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 },
 {
  "id": "wt2_c1_05",
  "bank": 1,
  "grp": "SIELE",
  "tarea": "T2",
  "type": "formal",
  "lvl": "C1",
  "words": 264,
  "task": "SIELE Tarea 2 — Has leído el siguiente texto en el periódico local. Escribe una carta al director (250-300 palabras) exponiendo tu opinión, aportando argumentos y proponiendo soluciones. Usa un registro formal.",
  "title": "振兴乡村",
  "model": "Estimado señor director:\n\nLa despoblación rural erosiona el tejido social de nuestros pueblos, en detrimento de una vertebración territorial equilibrada y sostenible. Esta hemorragia demográfica, lejos de ser un fenómeno natural, pone en entredicho el modelo de desarrollo vigente. No en vano, el envejecimiento progresivo amenaza con borrar identidades locales forjadas durante siglos de historia.\n\nA todas luces, la falta de empleo cualificado expulsa a los jóvenes, mientras que servicios básicos deficitarios agravan esta sangría silenciosa. Si se hubieran invertido recursos en conectividad digital, muchas zonas rurales habrían retenido talento joven con proyectos teletrabajables. Pese a que algunas voces defienden la concentración urbana, este argumento soslaya los costes ecológicos y sociales de la macrocefalia territorial. Habida cuenta de que los pueblos custodian el patrimonio agroalimentario, su desaparición implicaría perder soberanía alimentaria y diversidad paisajística.\n\nPor consiguiente, resulta perentorio implementar bonificaciones fiscales a empresas que se instalen en núcleos rurales despoblados. De ahí que las administraciones deban garantizar sanidad, educación y transporte público, cuyo acceso constituye un derecho innegociable. Asimismo, se han de promover redes de fibra óptica y centros de coworking que faciliten la inserción laboral remota. En consecuencia, el relevo generacional exige apoyar a emprendedores agroecológicos y a la dinamización turística sostenible.\n\nEn definitiva, revitalizar los pueblos no es un acto de nostalgia, sino una inversión estratégica para el conjunto del país. En última instancia, solo una acción coordinada entre administraciones y ciudadanía revertirá este declive estructural. Confío en que su periódico se haga eco de esta reivindicación tan justa como urgente para nuestra tierra.\n\nAtentamente,\nUn vecino comprometido con el medio rural",
  "src": "c1-20261210",
  "tips": "题目要点：振兴乡村。报刊信（formal）：Estimado/a señor/a director/a 开头，Atentamente 结尾；结构 = 表明身份来意 → 概括材料问题 → 表明立场并给 2-3 论据 → 提出建议 → 敬语收尾。 参考译文见范文对照。"
 }
];
SIELE_WRITING_BANK.forEach(function(t){ WRITING_TASKS.push(t); });
/* v94.4.3: WRITING_EXTRA 6 题与新题库重复 → 隐藏（保留对象占位，防云端 contentEdits.writing 按下标合并错位） */
WRITING_EXTRA.forEach(function(t){ t.hidden = 1; });
const SIELE_WRITING_TPL_GUIDES = [{"id": "tpl1", "name": "模版一 · 通用投诉/建议信", "use": "适用于绝大多数 T2：向报社/当局反映问题并提出诉求。", "points": ["称呼+身份+来意：Estimado/a señor/a director/a: Reciba un saludo cordial... Soy..., lector/a asiduo/a de su periódico.", "背景引入：Me dirijo a usted para expresar mi inconformidad con respecto a...", "论据展开：Ante todo... / Por otro lado... / Además...", "提出诉求：Por ello, solicito que... / Sería necesario que + 虚拟式", "收尾：Agradeciendo de antemano su atención, atentamente, [Nombre]"]}, {"id": "tpl2", "name": "模版二 · 现象描述+影响分析", "use": "适合 T2 材料为社会现象/新政（停车费、禁令、限流）。", "points": ["开头：Con motivo de la noticia publicada sobre..., quisiera compartir mi punto de vista.", "描述现状：En los últimos meses/tiempos, se ha observado que...", "影响两面：Por un lado..., por otro lado... / Esto conlleva que...", "建议：Propongo que se + 虚拟式 (estudie, limite, amplíe...)", "收尾：Espero que estas líneas contribuyan al debate. Atentamente."]}, {"id": "tpl3", "name": "模版三 · 观点论证型", "use": "适合 T2 需要表明立场（支持/反对）的题目。", "points": ["立场亮明：Soy de la opinión de que... / No comparto la decisión de...", "核心论据：En primer lugar... En segundo lugar... Además...", "让步反驳：Es cierto que..., sin embargo... / Aunque es verdad que..., no menos cierto es que...", "强化立场：Por lo tanto, considero imprescindible que + 虚拟式", "收尾：Quedo a su disposición para ampliar esta información. Un saludo atento."]}, {"id": "tplX", "name": "终极模版 · 万能骨架", "use": "背熟这一篇的 12 个骨架句，任何 T2 都能套。骨架句已标注高亮。", "points": ["Reciba un saludo cordial de mi parte.（万能开场）", "Me dirijo a usted para expresar mi... con respecto a...（万能来意）", "Ante todo / Por otro lado / Además（论据三连）", "Sería necesario que / Solicito que + 虚拟式（万能诉求）", "Agradeciendo de antemano su atención, se despide atentamente...（万能收尾）"]}];
// 给写作任务分配稳定 id（wt0~wtN），供管理员编辑与用户范文按 id 关联（增删任务后索引不变）
WRITING_TASKS.forEach(function(t, i){ if(!t.id) t.id = 'wt' + i; });
const SIELE_WRITING_ESSAYS = [
 {
  "id": "t1_informal_refuse",
  "lvl": "B1",
  "tarea": "Tarea 1 · 私人信件",
  "type": "informal",
  "topic": "拒绝朋友邀请：朋友的生日会",
  "words": 121,
  "text": "Hola Estela:\n¿Qué tal estás? Hace mucho que no te veo.\n\nEn primer lugar, ¡te deseo un feliz cumpleaños! Desgraciadamente, el sábado no puedo ir a tu casa. Es que mis padres celebrarán sus bodas de plata en mi ciudad natal y hace ya mucho tiempo que confirmé mi asistencia. De hecho, estoy muy triste por no poder ir a tu fiesta. Sin embargo, ayer compré un regalo para ti, quiero dártelo en persona además de felicitarte.\n\n¿Puedo pasar mañana por tu casa sobre las 15:00? Si no puedes este día, el domingo voy a volver de mi ciudad por la tarde, podemos quedar por la Plaza Mayor y me cuentas cómo fue tu fiesta de cumpleaños.\n\nUn beso grande,\nElena",
  "score_range": "100-150 字（评分范围 C1-A2 都能拿分）",
  "highlights": [
   "En primer lugar",
   "¡te deseo un feliz cumpleaños!",
   "Desgraciadamente",
   "Es que",
   "De hecho",
   "Sin embargo",
   "Si no puedes este día"
  ],
  "common_problems": [
   "口语化表达 ✓ 自然",
   "需要表达「遗憾」时不能只说 lo siento —— 用 estoy muy triste por... 或 desgraciadamente 更自然",
   "道歉 + 解释原因 + 提出补偿方案 是三段式关键",
   "私人信件不需要先生/女士，但要保持亲切感，可加 Un beso / Un abrazo 等结束语"
  ]
 },
 {
  "id": "t1_formal_school",
  "lvl": "B2",
  "tarea": "Tarea 1 · 正式信件",
  "type": "formal",
  "topic": "给校长写信：关于使用手机问题",
  "words": 170,
  "text": "Estimado señor director:\n\nMi nombre es Elena. Soy estudiante del último curso. Me pongo en contacto con usted para hacerle saber que hay una gran sensación de malestar general por la noticia de que se va a prohibir el uso de teléfonos móviles en la escuela.\n\nTodos hemos oído el incidente que tuvo lugar el pasado martes entre dos chicos del primer curso. Por supuesto, entendemos que lo que sucedió está muy mal y que es una falta de respeto de los profesores. Sin embargo, nos sentimos afectados por algo con lo que no tuvimos nada que ver, la prohibición de los teléfonos traerá innumerables complicaciones para los alumnos. Ya que la tecnología es una herramienta que utilizamos en nuestra vida cotidiana. Incluso usamos el móvil para estudiar, como por ejemplo buscamos las palabras en el diccionario digital en clase.\n\nLe ruego que reconsidere su decisión y que, al menos, permita a los alumnos de los cursos superiores utilizar el teléfono en el recinto escolar.\n\nUn cordial saludo,\nElena",
  "score_range": "100-150 字（评分范围 B1-A2），实际考 125 字左右最佳",
  "highlights": [
   "Me pongo en contacto con usted para hacerle saber",
   "Por supuesto",
   "Sin embargo",
   "Ya que",
   "Incluso",
   "como por ejemplo",
   "al menos",
   "Un cordial saludo"
  ],
  "common_problems": [
   "正式信件开头用 Estimado/a señor/a director/a，结尾用 Un cordial saludo / Atentamente，与私人信件区别开",
   "正式表达「请求」用 Le ruego que + subjuntivo（不要用 quiero que 太直接）",
   "「至少」用 al menos，不是 por lo menos（虽然也对，但 al menos 更地道）",
   "让步/转折用 Sin embargo / No obstante / Ahora bien 体现逻辑",
   "字数超短会被扣分，建议控制在 120-150 字"
  ]
 },
 {
  "id": "t2_environmental",
  "lvl": "B2",
  "tarea": "Tarea 2 · 评论性文章",
  "type": "article",
  "topic": "垃圾污染问题",
  "words": 230,
  "text": "El Problema Ambiental de la Basura\n\nLa contaminación por basura se ha convertido en un problema cada vez más grave y urgente para nuestro planeta.\n\nPara empezar, la basura es uno de los principales problemas ambientales más graves generado por el devastado consumo irresponsable del hombre desde mucho tiempo. Así pues, todos somos consumidores y responsables de la basura que generamos.\n\nPor consiguiente, la generación de basura trae consigo varios impactos ambientales. Los residuos no solo alteran la fertilidad de los suelos, sino también contaminan el agua del subsuelo de la que, en nuestra ciudad, todos dependemos.\n\nPor todo lo anterior, muchas alternativas y acciones se deben hacer ahora mismo para eliminar o reducir los residuos. Y para esto se requiere la integración de los ciudadanos, los gobiernos, empresas, instituciones, organizaciones y sociedades en general. También debemos jugar un papel fundamental en la solución de este problema.\n\nEn cuanto a los ciudadanos, también tenemos mucho que hacer para contribuir a la protección del medio ambiente. Como consumidores desempeñamos un rol importante en la generación de los residuos. Entonces, es aconsejable que cumplamos la regla de las 4 R: reducir, reutilizar, reemplazar y reciclar. En efecto, debemos evitar el consumo innecesario, volver a usar un producto, comprar productos de vida útil prolongada, separar las basuras, etc.\n\nSin embargo, reducir la contaminación por basura no depende solamente de las buenas acciones que podamos tomar como ciudadanos, hace falta hacer un programa mundial para poder disminuir los graves efectos de esta. Por ejemplo, BASURA CERO es una solución integral al problema de los residuos que se ha adoptado en muchas ciudades e incluso países del mundo.\n\nPara terminar, es necesario prestar mucha mayor atención a otros tipos de problemas ambientales.",
  "score_range": "200-250 字（评分范围 C1-B1）",
  "highlights": [
   "Para empezar",
   "Así pues",
   "Por consiguiente",
   "no solo...sino también",
   "Por todo lo anterior",
   "En cuanto a",
   "Como consumidores",
   "Entonces",
   "es aconsejable que + subj.",
   "la regla de las 4 R",
   "En efecto",
   "Sin embargo",
   "hace falta + inf.",
   "Por ejemplo",
   "Para terminar"
  ],
  "structure_pattern": "问题列举 → 原因 → 影响 → 解决措施（个人角度）→ 解决措施（政府角度）→ 总结 + 展望",
  "common_problems": [
   "连接词多样性是评分重点（不少于 5 种不同）",
   "个人措施、政府措施、展望 三个层面都要涉及",
   "简单过去时 / 虚拟式 / 命令式 都要体现",
   "no solo...sino también... 是高级句型",
   "结尾用 Para terminar / Para concluir 体现完整结构",
   "写「问题列举」时多角度（环境/经济/社会）才能拿高分"
  ]
 }
];
// ===== WRITING_TASK_ESSAYS: 与 WRITING_TASKS 14 个任务一一对应的初始范文 =====
// 索引 i 对应 WRITING_TASKS[i]
const WRITING_TASK_ESSAYS = [
  { // 0  A1 自我介绍邮件
    id:'wt0', lvl:'A1',
    target_words:[50,80],
    text:`Estimado/a señor/a:

Me llamo Elena, tengo veinticinco años y soy de España. Soy estudiante de español y estudio en la universidad. También trabajo como profesora de inglés en una escuela primaria. En mi tiempo libre, me gusta mucho leer libros y cocinar platos nuevos. Además, practico yoga todos los días porque me ayuda a relajarme.

Un cordial saludo,
Elena`,
    structure:'问候 → 名字/年龄/国籍 → 职业 → 爱好 → 结束语',
    highlights:['Me llamo','tengo veinticinco años','soy de','me gusta mucho','además','en mi tiempo libre'],
    notes:[
      "基础信息句型: Me llamo / Tengo ... años / Soy de / Soy + 职业",
      "tener 表达年龄，ser 表达职业/国籍，不要混用",
      "爱好用 me gusta + 动词原形 或 me gusta + 名词",
      "邮件结尾问候 Un cordial saludo / Atentamente / Un saludo"
    ]
  },
  { // 1  A1 描述你的一天
    id:'wt1', lvl:'A1',
    target_words:[60,80],
    text:`Me levanto a las siete de la mañana. Primero, me lavo la cara y me cepillo los dientes. Después, desayuno con mi familia: tomo un café con leche y como una tostada. A las ocho, voy a la universidad en autobús.

Por la tarde, estudio en la biblioteca hasta las cinco. Luego, vuelvo a casa y ceno con mis padres. Finalmente, veo la televisión un rato y me acuesto a las once de la noche.`,
    structure:'起床 → 早餐 → 上午 → 下午 → 晚上 → 睡觉',
    highlights:['Me levanto','primero','después','luego','finalmente','a las'],
    notes:[
      "日常动作用陈述式现在时，第一人称变位 (me levanto, desayuno, voy)",
      "时间顺序连接词: primero / después / luego / finalmente / a las + 时间",
      "起居动词: me levanto, me lavo, me cepillo, me acuesto (反身动词)",
      "饮食动词: desayuno, almuerzo, ceno (特殊变化)"
    ]
  },
  { // 2  A2 给朋友讲上周末
    id:'wt2', lvl:'A2',
    target_words:[80,100],
    text:`Hola María:

¿Qué tal? El fin de semana pasado hice muchas cosas interesantes. El sábado por la mañana, fui al mercado con mi madre y compramos fruta y verdura. Por la tarde, vi una película en el cine con mis amigos. La película fue muy divertida.

El domingo, llovió todo el día, así que me quedé en casa. Leí un libro nuevo y preparé una tarta de chocolate. Por la noche, cenamos juntos en casa de mis abuelos.

¿Te llamo esta semana para vernos? ¡Cuídate!
Laura`,
    structure:'寒暄 → 周六上午 → 周六下午 → 周日(因下雨在家) → 提议见面',
    highlights:['El fin de semana pasado','fui','vi','llovió','así que','me quedé','leí','preparé','por la noche','¡Cuídate!'],
    notes:[
      "简单过去时 (pretérito indefinido) 变位: hice, fui, vi, llovió, leí, preparé",
      "时间表达: El sábado / El domingo / por la mañana / por la tarde / por la noche",
      "因果连接: así que (所以), porque (因为)",
      "朋友信件用 ¡Cuídate! / ¡Un abrazo! / ¡Hasta pronto! 收尾"
    ]
  },
  { // 3  A2 描述家乡
    id:'wt3', lvl:'A2',
    target_words:[80,100],
    text:`Mi ciudad se llama Valencia y está en el este de España, cerca del mar Mediterráneo. Tiene unos 800.000 habitantes. El clima es mediterráneo: los veranos son muy calurosos y los inviernos son suaves.

Valencia es famosa por la paella, un plato típico de la región. También hay muchas playas preciosas y un parque muy bonito llamado Turia. Además, todos los años en marzo se celebra la fiesta de Las Fallas, que es muy popular en todo el mundo.

Me gusta mucho vivir aquí porque hay mucha vida cultural y siempre hay algo interesante que hacer.`,
    structure:'地理位置 → 人口气候 → 特色(食物/景点/节日) → 个人感受',
    highlights:['está en','cerca de','es famosa por','se celebra','todos los años','me gusta mucho vivir aquí porque'],
    notes:[
      "地理位置: está en + 地点, cerca de, al norte/sur/este/oeste de",
      "气候: hace calor/frío, llueve mucho, es caluroso, es suave",
      "描述城市: hay + 名词, se llama, es famoso/a por",
      "个人感受用 me gusta + 动词原形 + porque 引导原因"
    ]
  },
  { // 4  B1 环保议论文
    id:'wt4', lvl:'B1',
    target_words:[120,150],
    text:`En los últimos años, el problema del plástico se ha convertido en una preocupación mundial. Aunque es muy útil en nuestra vida diaria, su uso excesivo está dañando gravemente el medio ambiente. Por eso, es necesario que todos reduzcamos su consumo.

En primer lugar, deberíamos llevar bolsas de tela cuando vayamos al supermercado, en lugar de usar bolsas de plástico. Además, sería importante evitar los productos con envases innecesarios. También conviene que reutilicemos las botellas de agua en vez de comprar nuevas cada día.

Finalmente, animo a todos a participar en las iniciativas de reciclaje de su barrio y a comprar productos a granel siempre que sea posible.

Si cada uno de nosotros hace pequeños cambios en su vida cotidiana, podremos conseguir un futuro más limpio y sostenible para las próximas generaciones.`,
    structure:'引入问题 → 原因分析 → 三个具体措施 → 展望',
    highlights:['se ha convertido en','por eso','es necesario que + subj','en primer lugar','deberíamos + inf','en lugar de','sería importante','también conviene que + subj','si + presente + futuro'],
    notes:[
      "B1 关键句型: es necesario/importante que + 虚拟式 (reduzcamos, reutilicemos)",
      "建议语气: deberíamos / sería importante / conviene que / hay que",
      "对比: en lugar de + 名词, en vez de + 动词原形",
      "条件句: Si + 现在时, + 简单将来时 (Si hacemos..., podremos...)"
    ]
  },
  { // 5  B1 正式投诉信
    id:'wt5', lvl:'B1',
    target_words:[120,150],
    text:`Estimado servicio de atención al cliente:

Le escribo para expresar mi inconformidad con la compra que realicé el pasado día 15 de octubre en su tienda. Pedí un ordenador portátil y, al recibirlo, descubrí que la pantalla estaba rota y el cargador no funcionaba. Además, el paquete llegó con casi una semana de retraso, lo que agravó el problema.

En primer lugar, ya he llamado dos veces a su línea telefónica sin recibir una respuesta satisfactoria, por lo tanto me veo obligada a presentar esta queja por escrito. Le ruego que me devuelvan el dinero íntegro o, en su defecto, me envíen un producto nuevo en perfecto estado. A pesar de todo, confío en ustedes. Si no recibo una respuesta en los próximos siete días, me veré obligada a presentar una reclamación formal ante la oficina del consumidor.

Agradezco su atención y espero una pronta solución.
Atentamente,
María López`,
    structure:'问候 → 投诉事件 → 明确诉求 → 警告升级 → 结束',
    highlights:['Le escribo para expresar','al recibirlo','Le ruego que + subj','en su defecto','me veré obligada a + inf','ante la oficina del consumidor','Agradezco su atención'],
    notes:[
      "正式投诉用: Estimado/a + 部门名, Atentamente 结尾",
      "礼貌请求: Le ruego que + 虚拟式, Le agradecería que + 虚拟式",
      "描述问题用 al + 副动词 (al recibirlo) 或简单过去时",
      "威胁升级用 me veré obligada a / en caso contrario / si no..."
    ]
  },
  { // 6  B2 远程工作利弊
    id:'wt6', lvl:'B2',
    target_words:[150,200],
    text:`El Teletrabajo: Ventajas y Desafíos

En la actualidad, el teletrabajo se ha consolidado como una modalidad laboral cada vez más extendida, especialmente tras la pandemia. Sin embargo, esta nueva forma de trabajar presenta tanto beneficios como inconvenientes que es necesario analizar.

Por un lado, el teletrabajo ofrece numerosas ventajas. Los empleados pueden organizar su propio horario, lo que les permite conciliar mejor la vida personal y profesional. Asimismo, se elimina el tiempo de desplazamiento, lo que reduce el estrés y aumenta la productividad. Además, las empresas pueden ahorrar costes en infraestructura.

No obstante, esta modalidad también plantea serios desafíos. Por un lado, muchos trabajadores sienten aislamiento social, ya que pierden el contacto cotidiano con sus compañeros. Por otro lado, la frontera entre la vida laboral y personal se difumina, lo que a menudo provoca el fenómeno del "tecnoestrés". A pesar de que las herramientas digitales facilitan la comunicación, carecen de la calidez de la interacción presencial.

En conclusión, sería recomendable adoptar un modelo híbrido que combine lo mejor de ambos sistemas. De este modo, se podría disfrutar de la flexibilidad del trabajo remoto sin renunciar a los vínculos sociales del entorno laboral.`,
    structure:'引入话题(总) → 利(分1) → 弊(分2) → 结论(总) + 建议',
    highlights:['se ha consolidado','en la actualidad','por un lado','por otro lado','sin embargo','no obstante','a pesar de que + subj','en conclusión','sería recomendable','de este modo','sin renunciar a'],
    notes:[
      "B2 议论文三段式: 总-分-总 (引言-利-弊-结论)",
      "转折连接词: Sin embargo / No obstante / Ahora bien / A pesar de que + subj",
      "列举连接: Por un lado... Por otro lado... / En primer lugar... Además... / Por una parte... Por otra parte...",
      "虚拟式高级: A pesar de que + subj. (carecen de la calidez), ojalá + subj",
      "条件/建议: Si + subj imperfecto, + condicional (Si tuviera tiempo, viajaría)"
    ]
  },
  { // 7  B2 书评/影评
    id:'wt7', lvl:'B2',
    target_words:[150,200],
    text:`Reseña: "La Casa de los Espíritus" de Isabel Allende

Acabo de terminar de leer "La Casa de los Espíritus", la primera novela de Isabel Allende, publicada en 1982. Sin duda, es una de las obras más emblemáticas de la literatura latinoamericana contemporánea, y merece ser leída por cualquier amante de la buena literatura.

La novela narra la historia de la familia Trueba a lo largo de varias generaciones, mezclando elementos realistas con toques de realismo mágico. A mi parecer, lo más destacable es la profundidad con la que Allende construye sus personajes, especialmente Clara y Esteban Trueba, cuyas vidas reflejan los cambios sociales y políticos de Chile.

No solo destaca por su trama absorbente, sino también por su prosa poética y evocadora. Aunque algunas partes pueden resultar lentas, el desenlace compensa con creces la espera. A pesar de abordar temas tan duros como la dictadura y la violencia, la autora consigue transmitir una mensaje de esperanza y amor.

En definitiva, recomiendo encarecidamente esta novela a quienes busquen una lectura profunda y emocional. Es, sin lugar a dudas, una obra maestra.`,
    structure:'总评 → 内容介绍 → 优点 → 缺点 → 总结推荐',
    highlights:['acabo de + inf','sin duda','a mi parecer','no solo...sino también','a pesar de + inf','a pesar de que + subj','en definitiva','sin lugar a dudas','recomendar encarecidamente'],
    notes:[
      "书评常用句型: Acabo de leer / Me parece + adj / A mi parecer / En mi opinión",
      "强烈推荐: Recomiendo encarecidamente / Sin duda / Sin lugar a dudas",
      "转折: Aunque + 虚拟式 (aunque algunas partes puedan resultar lentas)",
      "高级连接: no solo...sino también, a pesar de, en definitiva, por lo tanto",
      "表达评价: merece ser leída, es una obra maestra, es imprescindible"
    ]
  },
  { // 8  A2 邮件给语言学校
    id:'wt8', lvl:'A2',
    target_words:[60,100],
    text:`Estimada señora García:

Me llamo Carlos y me gustaría recibir información sobre los cursos de español para extranjeros. He visto su página web y me interesa mucho su programa intensivo de verano.

¿Podrían informarme sobre las fechas de inicio, los horarios y el precio del curso? También quisiera saber si ofrecen alojamiento para estudiantes y si el material didáctico está incluido en el precio.

Me sería de gran ayuda si pudieran enviarme un folleto informativo. Quedo a la espera de su respuesta. Muchas gracias por su atención.

Atentamente,
Carlos Martínez`,
    structure:'自我介绍 → 表达兴趣 → 三个具体问题 → 请求资料 → 感谢',
    highlights:['Me gustaría + inf','me interesa','¿Podrían informarme sobre...?','quisiera saber','me sería de gran ayuda si + subj','quedo a la espera de','muchas gracias'],
    notes:[
      "礼貌请求: me gustaría + 动词原形, quisiera + 动词原形",
      "询问信息: ¿Podría informarme sobre...? / Quisiera saber si... / ¿Sería posible...?",
      "假设语气: Si + 虚拟式 imperfecto, + 条件式 (Si pudieran enviarme, me sería...)",
      "正式结尾: Quedo a la espera de su respuesta / Agradezco de antemano su atención"
    ]
  },
  { // 9  B1 西语学习博客
    id:'wt9', lvl:'B1',
    target_words:[130,170],
    text:`Cómo Aprendí Español en Un Año: Mi Experiencia Personal

¡Hola a todos! Hoy quiero compartir con vosotros mi experiencia aprendiendo español durante el último año. Espero que os sirva de ayuda si estáis empezando con este idioma.

En primer lugar, considero que la constancia es lo más importante. Al principio, estudiaba una hora todos los días, sin falta. Además, veía series en español con subtítulos, lo que me ayudó mucho a mejorar la comprensión auditiva. Por otra parte, intentaba hablar con nativos por internet al menos una vez a la semana.

Poco a poco, empecé a notar grandes avances. Aunque al principio me costaba mucho entender el ritmo rápido de los nativos, con la práctica diaria fui ganando confianza. Mi consejo es que no tengáis miedo a equivocaros, porque cada error es una oportunidad para aprender.

En resumen, si dedicáis tiempo y pasión, podréis alcanzar vuestro objetivo. ¡Ánimo y mucha suerte!`,
    structure:'问候引入 → 学习方法 3 点 → 进步描述 → 建议 + 鼓励',
    highlights:['considero que + ind','sin falta','por otra parte','poco a poco','me costaba + inf','con la práctica diaria','a pesar de que','mi consejo es que + subj','en resumen','si + presente + futuro'],
    notes:[
      "B1 高级连接: En primer lugar / Por otra parte / Poco a poco / En resumen",
      "未完成过去时: estudiaba, intentaba, me costaba (描述过去习惯/背景)",
      "建议/命令: Mi consejo es que + subj (tengáis miedo), No tengáis miedo a + inf",
      "条件: Si + 现在时, + 简单将来时 (Si dedicáis, podréis alcanzar)"
    ]
  },
  { // 10  B1 投诉酒店
    id:'wt10', lvl:'B1',
    target_words:[60,100],
    text:`Estimado señor director:

Le escribo para transmitirle mi insatisfacción con la estancia en su hotel el pasado fin de semana. La habitación no correspondía con la descripción de su página web: en primer lugar, era mucho más pequeña de lo esperado y no tenía vistas al mar. Además, el aire acondicionado no funcionaba y la limpieza era deficiente.

Les ruego que me devuelvan el importe de una noche, ya que el servicio no cumplió lo prometido. De no recibir respuesta en una semana, reclamaré a través de la oficina de turismo.

Agradezco su pronta atención.
Atentamente,
Pedro Sánchez`,
    structure:'问候 → 投诉问题 3 点 → 明确要求 → 警告升级 → 结束',
    highlights:['para transmitirle mi insatisfacción','no correspondía con','en primer lugar','además','les ruego que + subj','ya que','de no + inf','me veré en la necesidad de','agradezco'],
    notes:[
      "正式投诉开头: Le escribo para + 动词原形 (expresar mi insatisfacción, presentar una queja)",
      "描述问题用未完成过去时: era, no tenía, no funcionaba (描述过去状态)",
      "礼貌请求: Les ruego que + subj (me devuelvan), Le agradecería que + subj",
      "未实现条件: De no + inf = Si no + subj (De no recibir = Si no recibo)"
    ]
  },
  { // 11  B2 远程教育 vs 传统教育
    id:'wt11', lvl:'B2',
    target_words:[130,170],
    text:`Educación a Distancia vs. Educación Presencial: ¿Cuál es Mejor?

En los últimos años, la educación a distancia ha ganado terreno frente a la educación tradicional. Aunque ambas modalidades tienen sus ventajas, es importante analizar sus diferencias para tomar una decisión informada.

Por una parte, la educación presencial ofrece una interacción directa entre profesores y alumnos, lo que facilita la resolución de dudas y el trabajo en equipo. Además, el ambiente del aula motiva a muchos estudiantes a mantener una rutina de estudio. No obstante, requiere desplazamientos diarios y un horario fijo, lo que puede ser un inconveniente para quienes trabajan.

Por otra parte, la educación a distancia permite estudiar desde cualquier lugar y adaptar el horario a las necesidades personales. Sin embargo, exige una mayor disciplina y autonomía, ya que no hay nadie que supervise el progreso del estudiante.

En conclusión, no existe una opción única que sea la mejor para todos. La elección dependerá de las circunstancias y preferencias de cada persona. Sería ideal combinar ambas modalidades, aprovechando las ventajas de cada una.`,
    structure:'引入 → 传统教育利弊 → 远程教育利弊 → 结论:看情况',
    highlights:['ha ganado terreno','por una parte','por otra parte','no obstante','sin embargo','ya que','en conclusión','la elección dependerá de','sería ideal','aprovechando'],
    notes:[
      "B2 对比结构: Por una parte... Por otra parte... / Mientras que... / En cambio",
      "因果: ya que (原因), lo que (结果), porque (通用)",
      "让步: Aunque + subj imperfecto (Aunque ambas tengan, es importante...)",
      "未来表达: dependerá de, sería ideal, podría combinar",
      "名词化优势: el estudio, la resolución, el desplazamiento (动名词避免重复)"
    ]
  },
  { // 12  B2 限制社交媒体
    id:'wt12', lvl:'B2',
    target_words:[150,200],
    text:`¿Deberíamos Limitar el Uso de las Redes Sociales?

En la última década, las redes sociales se han convertido en una parte indispensable de nuestra vida cotidiana. Sin embargo, su uso excesivo plantea serios interrogantes sobre la salud mental, especialmente entre los jóvenes. Ante esta situación, cabe preguntarse: ¿es necesario limitar su uso?

Según un estudio reciente de la Universidad de Harvard, los adolescentes que pasan más de tres horas diarias en redes sociales tienen un 40% más de probabilidades de desarrollar ansiedad. Por otra parte, la adicción a la pantalla también afecta al rendimiento académico y a las relaciones personales. A pesar de que muchos argumentan que las redes fomentan la conexión social, lo cierto es que, paradójicamente, pueden provocar un profundo aislamiento.

En mi opinión, sería conveniente establecer límites claros, especialmente para los menores. Una posible solución sería que los padres supervisaran el tiempo de uso y que las propias plataformas incorporaran avisos periódicos. No se trata de prohibir las redes, sino de fomentar un uso responsable y equilibrado.

Para terminar, conviene recordar que la tecnología debe estar al servicio de las personas, y no al contrario. Si cada uno hace un uso consciente, las redes sociales pueden seguir siendo una herramienta valiosa.`,
    structure:'引入问题 → 引用研究 → 个人观点 → 解决方案 → 总结',
    highlights:['se han convertido en','sin embargo','según + noun','por otra parte','a pesar de que + subj','en mi opinión','sería conveniente','una posible solución sería que + subj','no se trata de + inf','sino de + inf','para terminar','conviene recordar que + subj'],
    notes:[
      "引用数据: Según un estudio de + 机构 (Universidad de Harvard)",
      "数据呈现: un 40% más de probabilidades de + inf (名词化)",
      "让步从句: A pesar de que + subj (muchos argumenten), Aunque + subj",
      "提议: sería conveniente + inf, una posible solución sería que + subj",
      "转折: No se trata de..., sino de... (不是..., 而是...)"
    ]
  },
  { // 13  B2 国际交流项目申请
    id:'wt13', lvl:'B2',
    target_words:[80,120],
    text:`Estimado comité de selección:

Me dirijo a ustedes para expresar mi interés en participar en el Programa Internacional de Intercambio Cultural del próximo año académico.

Me llamo Ana Ruiz, soy estudiante de último año de Traducción e Interpretación en la Universidad de Salamanca. Cuento con un nivel avanzado de español (C1), inglés (C1) y francés (B2), además de experiencia en voluntariado internacional.

Destaco mi capacidad de adaptación y mi interés genuino por otras culturas. Considero que esta experiencia no solo enriquecería mi formación, sino que también me permitiría contribuir a la comunidad de acogida.

Para concluir, quedo a su disposición para ampliar cualquier información. Agradezco de antemano su atención. Me gustaría mucho formar parte de esta experiencia.

Atentamente,
Ana Ruiz`,
    structure:'自我介绍 → 资格优势 → 个人动机 → 请求回复 → 结束',
    highlights:['por medio de la presente','con el fin de + inf','me dirijo a ustedes','considero que + ind','cuento con','me gustaría + inf','considero que + ind','no solo...sino que también','quedo a su disposición','agradezco de antemano'],
    notes:[
      "正式申请开头: Por medio de la presente / Me dirijo a ustedes / Con el fin de",
      "介绍资格: Cuento con + 名词, Poseo experiencia en, Mi nivel de ... es",
      "申请动机: Me gustaría participar, Considero que mi perfil encaja, Sería una oportunidad para",
      "双重否定优势: no solo...sino que también (不仅...而且...)",
      "礼貌结尾: Quedo a su disposición, Agradezco de antemano, A la espera de su respuesta"
    ]
  }
];
