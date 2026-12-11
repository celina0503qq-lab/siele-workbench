/* ============================================================
 * refine_data.js — 外刊精炼模块数据索引
 *
 * 每个外刊精炼包对应一天的推送：
 *   - 本期主题生词 · 15 个
 *   - 4 篇分级外刊（A1/A2/B1/B2）
 *   - 每篇 10 段（A1/A2）或 15 段（B1/B2）中西双语精读
 *   - 每篇阅读题（A1/A2: 5题，B1/B2: 8题）中西双语解析
 *   - 每篇附带 DELE Ahora / RTVE / BBC Mundo 原文链接
 *
 * 添加新日期步骤：
 *   1. 把当天推送的 HTML 复制到 articles/<date>.html
 *   2. 把当天推送的 docx 复制到 articles/<date>.docx
 *   3. 把当天推送的 WORDS + ARTICLES 数据导出到 articles/data/<date>.js
 *   4. 在下方 REFINE_PACKS 增加 <date> 键，并填入 source / sourceUrl
 * ============================================================ */

// 0) 2026-11-27 第 30 期 — 主题：去图书馆借书 · 西班牙三王节 · 西班牙海水淡化 · 西班牙骑手法与配送员权益
// 0) 2026-11-20 第 29 期 — 主题：在家做晚餐 · 圣诞彩票落在拉巴涅萨 · 建筑节能改造与热泵 · 西班牙远程办公的法律边界
// 0) 2026-11-13 第 28 期 — 主题：去服装店买衣服 · 跨年夜十二颗葡萄 · 西班牙葡萄酒出口 · 出生率与高龄生育
// 0) 2026-11-06 第 27 期 — 主题：去理发店 · 西班牙 tapas 文化 · 西班牙橄榄油产业 · 最低工资上涨之争
// 0) 2026-10-30 第 26 期 — 主题：搬家 · 西班牙问候礼仪 · 电商增长 · 能源贫困之争
// 0) 2026-10-23 第 25 期 — 主题：去邮局 · 西班牙午睡文化 · AI与就业 · 非法旅游公寓之争
// 1) 2026-10-09 第 23 期 — 主题：机场出行 · 西班牙咖啡文化 · IA360 计划 · AI 监管之争
// 2) 2026-10-02 第 22 期 — 主题：菜市场购物 · 圣地亚哥朝圣之路 · 科技推动西班牙就业 · 住房法令与秃鹫基金之争
// 3) 2026-09-25 第 21 期 — 主题：银行办事 · 图书馆与文化 · 西班牙外国投资激增 · 孙辈法投票权之争
// 2) 2026-09-18 第 20 期 — 主题：火车站出行 · 秋季开学 · 纳瓦拉高温与健康 · 人工智能网络安全
// 3) 2026-09-11 第 19 期 — 主题：餐厅就餐 · 西班牙开学季 · 全球旅游业创纪录 · 通胀冲击民生之争
// 4) 2026-09-04 第 18 期 — 主题：去医院看病 · 西班牙节日与传统 · 绿色氢能投资 · 房价十二年上涨之争
// 5) 2026-09-02 第 17 期 — 主题：超市购物 · 图书馆与阅读文化 · 极端高温冲击欧洲经济 · 大学可负担住房与机会平等
// 6) 2026-08-28 第 16 期 — 主题：药店买药 · 弗拉门戈文化 · 就业流动趋势 · 马略卡过度旅游争议
window.REFINE_PACKS = {
  "2026-12-11": {
    date: "2026-12-11",
    weekday: "五",
    issue: 32,
    theme: "去火车站买票 · 塞维利亚四月节 · 西班牙高铁开放竞争 · 西班牙人工智能监管法案",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "El viaje en tren de Carlos" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La Feria de Abril de Sevilla" },
      { level: "B1", source: "Vía Libre", sourceUrl: "https://vialibre-ffe.com/noticias.asp?not=44604", topic: "La liberalización de la alta velocidad en España" },
      { level: "B2", source: "La Gaceta de Canarias", sourceUrl: "https://lagacetadecanarias.com/?p=18277", topic: "La ley española de gobernanza de la inteligencia artificial" }
    ]
  },

  "2026-12-04": {
    date: "2026-12-04",
    weekday: "五",
    issue: 31,
    theme: "去面包店买面包 · 西班牙圣诞市场 · 西班牙太阳能光伏创纪录 · 巴塞罗那旅游公寓税争议",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En la panadería de Andrés" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Los mercadillos navideños en España" },
      { level: "B1", source: "Renovables Verdes", sourceUrl: "https://www.renovablesverdes.com/la-energia-solar-fotovoltaica-alcanza-un-nuevo-record-y-lidera-el-mix-electrico-en-espana/", topic: "El auge de la energía solar fotovoltaica en España" },
      { level: "B2", source: "elDiario.es", sourceUrl: "https://www.eldiario.es/catalunya/barcelona-aprueba-subir-ibi-pisos-turisticos-150-nuevo-decreto-vivienda_1_13575081.html", topic: "La subida del IBI a los pisos turísticos en Barcelona" }
    ]
  },

  "2026-11-27": {
    date: "2026-11-27",
    weekday: "五",
    issue: 30,
    theme: "去图书馆借书 · 西班牙三王节 · 西班牙海水淡化 · 西班牙骑手法与配送员权益",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En la biblioteca de Marta" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Los Reyes Magos en España" },
      { level: "B1", source: "ACUAMED", sourceUrl: "https://www.acuamed.es/actuaciones/desaladora-en-balerma-campo-de-dalias/", topic: "La desalación de agua de mar en España" },
      { level: "B2", source: "El HuffPost", sourceUrl: "https://www.huffingtonpost.es/economia/uber-eats-suma-glovo-renuncia-repartidores-autonomos-evitar-problemas-legales-f202601.html", topic: "La Ley Rider y los derechos de los repartidores" }
    ]
  },

  "2026-11-20": {
    date: "2026-11-20",
    weekday: "五",
    issue: 29,
    theme: "在家做晚餐 · 圣诞彩票落在拉巴涅萨 · 建筑节能改造与热泵 · 西班牙远程办公的法律边界",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/examenes/test-de-repaso-nivel-a1", topic: "En la cocina de Lucía" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/grafo/en/video/el-gordo-ha-caido-en-leon/474a8d39-55e5-4bbb-a6e1-0375f9508522", topic: "El Gordo de Navidad en La Bañeza" },
      { level: "B1", source: "IDAE", sourceUrl: "https://www.idae.es/ayudas-y-financiacion/para-la-rehabilitacion-de-edificios", topic: "La rehabilitación energética de los edificios" },
      { level: "B2", source: "Telemadrid", sourceUrl: "https://www.telemadrid.es/programas/madrid-trabaja/Como-funciona-el-teletrabajo-en-Espana-2-2882731774--20260424060000.html", topic: "El teletrabajo en España y sus límites legales" }
    ]
  },

  "2026-11-13": {
    date: "2026-11-13",
    weekday: "五",
    issue: 28,
    theme: "去服装店买衣服 · 跨年夜十二颗葡萄 · 西班牙葡萄酒出口 · 出生率与高龄生育",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En la tienda de ropa" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Las doce uvas de Nochevieja" },
      { level: "B1", source: "Moneda Única", sourceUrl: "https://www.monedaunica.net/2026/05/las-exportaciones-de-vino-moderan-su-ritmo-en-el-inicio-de-2026/", topic: "Las exportaciones de vino español" },
      { level: "B2", source: "Diario en Positivo", sourceUrl: "https://www.diarioenpositivo.com/sociedad/rocio-madre-primeriza-44-anos-mis-circunstancias-habian-impedido/20260904103940090451.amp.html", topic: "La natalidad y la maternidad tardía en España" }
    ]
  },

  "2026-11-06": {
    date: "2026-11-06",
    weekday: "五",
    issue: 27,
    theme: "去理发店 · 西班牙 tapas 文化 · 西班牙橄榄油产业 · 最低工资上涨之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En la peluquería" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La cultura de las tapas" },
      { level: "B1", source: "La Voz de Galicia", sourceUrl: "https://media.lavozdegalicia.es/noticia/somosagro/agricultura/2025/10/03/produccion-aceite-oliva-alcanzara-137-millones-toneladas/00031759485196270840387.htm", topic: "El aceite de oliva español" },
      { level: "B2", source: "La Voz de Galicia", sourceUrl: "https://media.lavozdegalicia.es/noticia/economia/2025/12/11/expertos-trabajo-recomiendan-subir-salario-minimo-37-56-euros-mes/00031765447743603188723.htm", topic: "La subida del salario mínimo" }
    ]
  },
  "2026-10-30": {
    date: "2026-10-30",
    weekday: "五",
    issue: 26,
    theme: "搬家 · 西班牙问候礼仪 · 电商增长 · 能源贫困之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La mudanza a un piso nuevo" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Los saludos en España" },
      { level: "B1", source: "CNMC", sourceUrl: "https://cnmc.es/sites/default/files/editor_contenidos/Notas%20de%20prensa/2025/20251003_NP_CE_I_25_eng_0.pdf", topic: "El comercio electrónico en España" },
      { level: "B2", source: "El País", sourceUrl: "https://elpais.com/economia/2025-11-05/el-gobierno-encarga-a-ree-y-cnmc-inspeccionar-a-las-electricas-para-rebajar-el-coste-antiapagon-del-recibo-de-luz.html", topic: "La pobreza energética" }
    ]
  },
  "2026-10-23": {
    date: "2026-10-23",
    weekday: "五",
    issue: 25,
    theme: "去邮局 · 西班牙午睡文化 · AI与就业 · 非法旅游公寓之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En la oficina de correos" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La siesta en España" },
      { level: "B1", source: "El País", sourceUrl: "https://elpais.com/expres/2026-10-04/por-que-los-datos-desmienten-por-ahora-el-apocalipsis-laboral-de-la-inteligencia-artificial.html", topic: "La IA y el empleo" },
      { level: "B2", source: "El País", sourceUrl: "https://elpais.com/economia/2026-10-10/escarrer-melia-el-nuevo-gobierno-tiene-que-acabar-con-los-pisos-turisticos-ilegales.html", topic: "Los pisos turísticos ilegales" }
    ]
  },

  "2026-10-16": {
    date: "2026-10-16",
    weekday: "五",
    issue: 24,
    theme: "去健身房 · 西班牙圣诞彩票 · 电动汽车增长 · 养老金改革之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En el gimnasio" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La lotería de Navidad" },
      { level: "B1", source: "El País", sourceUrl: "https://motor.elpais.com/coches-electricos/uno-de-cada-cuatro-coches-vendidos-en-espana-en-julio-ya-tenia-enchufe-estos-son-los-cinco-favoritos", topic: "El auge del coche eléctrico" },
      { level: "B2", source: "El País", sourceUrl: "https://elpais.com/economia/2026-09-22/la-ley-para-prejubilarse-sin-penalizacion-con-40-anos-cotizados-echa-a-andar-en-el-congreso.html", topic: "La reforma de las pensiones" }
    ]
  },
  "2026-10-09": {
    date: "2026-10-09",
    weekday: "五",
    issue: 23,
    theme: "机场出行 · 西班牙咖啡文化 · IA360 计划 · AI 监管之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En el aeropuerto" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "El café en España" },
      { level: "B1", source: "Europa Press", sourceUrl: "https://www.europapress.es/economia/noticia-sanchez-anuncia-bono-600-millones-pymes-autonomos-incorporen-ia-20260921134944.html", topic: "El Plan IA360" },
      { level: "B2", source: "Diari de Tarragona", sourceUrl: "https://www.diaridetarragona.com/economia/271173/sanchez-propone-gran-acuerdo-pais-ia-traza-hoja-ruta.html", topic: "La regulación de la IA" }
    ]
  },
  "2026-10-02": {
    date: "2026-10-02",
    weekday: "五",
    issue: 22,
    theme: "菜市场购物 · 圣地亚哥朝圣之路 · 科技推动西班牙就业 · 住房法令与秃鹫基金之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En el mercado" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "El Camino de Santiago" },
      { level: "B1", source: "elDiario.es", sourceUrl: "https://www.eldiario.es/extremadura/tecnologia/congreso-potencial-digital-2026-reune-caceres-5-000-profesionales-liderar-innovacion-extremadura_1_13535850.html", topic: "La tecnología impulsa el empleo en España" },
      { level: "B2", source: "elDiario.es", sourceUrl: "https://www.eldiario.es/economia/gobierno-renuncia-ley-suelo-acercar-apoyo_1_13542896.html", topic: "El decreto de vivienda y los fondos buitre" }
    ]
  },
  "2026-09-25": {
    date: "2026-09-25",
    weekday: "五",
    issue: 21,
    theme: "银行办事 · 图书馆与文化 · 西班牙外国投资激增 · 孙辈法投票权之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En el banco" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La biblioteca y el hábito de leer en España" },
      { level: "B1", source: "El País", sourceUrl: "https://elpais.com/economia/2026-09-21/la-inversion-extranjera-en-espana-se-dispara-en-la-primera-mitad-del-ano-y-roza-los-12500-millones-de-euros.html", topic: "El capital extranjero impulsa la economía española" },
      { level: "B2", source: "El País", sourceUrl: "https://elpais.com/expres/2026-09-09/claves-sobre-la-sorprendente-decision-del-supremo-sobre-la-ley-de-nietos-a-quien-afecta-y-que-puede-pasar.html", topic: "La ley de nietos y el derecho al voto" }
    ]
  },
  "2026-09-18": {
    date: "2026-09-18",
    weekday: "五",
    issue: 20,
    theme: "火车站出行 · 秋季开学 · 纳瓦拉高温与健康 · 人工智能网络安全",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En la estación de tren" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "El otoño y la vuelta a las aulas" },
      { level: "B1", source: "elDiario.es", sourceUrl: "https://www.eldiario.es/navarra/navarra-registra-tres-muertes-golpe-calor-213-casos-patologias-asociadas-altas-temperaturas-mayo_1_13429402.html", topic: "El calor golpea la salud en Navarra" },
      { level: "B2", source: "Europa Press", sourceUrl: "https://www.europapress.es/portaltic/ciberseguridad/noticia-65-empresas-espana-carece-planes-ciberresiliencia-nueva-ola-ataques-ia-20260618124055.html", topic: "La IA amenaza la ciberresiliencia" }
    ]
  },
  "2026-09-11": {
    date: "2026-09-11",
    weekday: "五",
    issue: 19,
    theme: "餐厅就餐 · 西班牙开学季 · 全球旅游业创纪录 · 通胀冲击民生之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En el restaurante" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La vuelta al cole en España" },
      { level: "B1", source: "elDiario.es", sourceUrl: "https://www.eldiario.es/canariasahora/opinion/datos-onu-turismo-anticipan-record_132_13462538.html", topic: "Un verano récord para el turismo" },
      { level: "B2", source: "elDiario.es", sourceUrl: "https://www.eldiario.es/economia/subida-precio-carburantes-acelera-inflacion-4-3-agosto-alta-2023_1_13471795.html", topic: "La inflación golpea los bolsillos" }
    ]
  },
  "2026-09-04": {
    date: "2026-09-04",
    weekday: "五",
    issue: 18,
    theme: "去医院看病 · 西班牙节日与传统 · 绿色氢能投资 · 房价十二年上涨之争",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En el médico" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Las fiestas populares de España" },
      { level: "B1", source: "Enagás", sourceUrl: "https://goodnewenergy.enagas.es/innovadores/hidrogeno-renovable-espana-proyectos-electrolizadores-2026/", topic: "El hidrógeno verde en España" },
      { level: "B2", source: "elDiario.es", sourceUrl: "https://www.eldiario.es/economia/precio-vivienda-dispara-12-7-mayor-incremento-burbuja-inmobiliaria_1_13045552.html", topic: "El precio de la vivienda: doce años de subidas" }
    ]
  },
  "2026-09-02": {
    date: "2026-09-02",
    weekday: "三",
    issue: 17,
    theme: "超市购物 · 图书馆与阅读文化 · 极端高温冲击欧洲经济 · 大学可负担住房与机会平等",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En el supermercado" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La biblioteca y el hábito de leer en España" },
      { level: "B1", source: "Europa Press", sourceUrl: "https://www.europapress.es/epsocial/sostenibilidad/noticia-clima-extremo-verano-podria-reducir-pib-ue-torno-11-2026-triodos-bank-20260818150516.html", topic: "El calor extremo golpea la economía europea" },
      { level: "B2", source: "Europa Press", sourceUrl: "https://www.europapress.es/epsocial/infancia/noticia-crue-celebra-concesion-45-millones-ministerio-vivienda-alojamientos-universitarios-asequibles-20260901135156.html", topic: "Vivienda universitaria y desigualdad" }
    ]
  },
  "2026-08-28": {
    date: "2026-08-28",
    weekday: "五",
    issue: 16,
    theme: "药店买药 · 弗拉门戈文化 · 就业流动趋势 · 马略卡过度旅游争议",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En la farmacia" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/cultura/", topic: "El flamenco: más que un baile" },
      { level: "B1", source: "Europa Press", sourceUrl: "https://www.europapress.es/economia/laboral-00346/noticia-cada-tres-trabajadores-abierto-cambiar-empleo-proximos-12-meses-20260825121209.html", topic: "Uno de cada tres trabajadores está abierto a cambiar de empleo" },
      { level: "B2", source: "Europa Press", sourceUrl: "https://www.europapress.es/illes-balears/noticia-gob-terraferida-piden-acabar-alquiler-turistico-no-urbanizar-suelo-rustico-respuesta-26j-20260804114838.html", topic: "Mallorca frente a la masificación turística" }
    ]
  },
  "2026-08-24": {
    date: "2026-08-24",
    weekday: "一",
    issue: 15,
    theme: "邮局寄包裹 · 西班牙圣周与传统节日 · 八月电价上涨 · 租房成本升至收入39%",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En la oficina de correos" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/cultura/", topic: "La Semana Santa y las fiestas populares de España" },
      { level: "B1", source: "Europa Press", sourceUrl: "https://www.europapress.es/economia/energia-00341/noticia-factura-electrica-apunta-subida-20-agosto-precio-luz-disparado-20260823113050.html", topic: "La factura de la luz sube más del 20% en agosto" },
      { level: "B2", source: "Europa Press", sourceUrl: "https://www.europapress.es/economia/construccion-y-vivienda-00342/noticia-esfuerzo-alquilar-vivienda-sube-39-ingresos-familiares-espana-idealista-20260818100651.html", topic: "El esfuerzo para alquilar una vivienda sube al 39%" }
    ]
  },
  "2026-08-20": {
    date: "2026-08-20",
    weekday: "四",
    issue: 14,
    theme: "暑假出行准备 · 西班牙八月节庆 · 可再生能源与储能 · 阿尔马拉斯核电站延期",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Preparando las vacaciones de verano" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/cultura/", topic: "Las fiestas de agosto en España" },
      { level: "B1", source: "IDAE", sourceUrl: "https://www.idae.es/ayudas-y-financiacion/programa-energias-renovables-innovadoras", topic: "Energía renovable y almacenamiento: la nueva apuesta de España" },
      { level: "B2", source: "El País", sourceUrl: "https://elpais.com/economia/2026-08-15/la-prorroga-de-almaraz-dejara-en-manos-del-nuevo-gobierno-la-decision-sobre-su-cierre.html", topic: "La prórroga de Almaraz dejará en manos de un futuro Gobierno la decisión sobre su cierre" }
    ]
  },
  "2026-08-16": {
    date: "2026-08-16",
    weekday: "日",
    issue: 13,
    theme: "公园野餐 · 图书馆文化复兴 · 西班牙旅游业转型 · 欧洲干旱危机",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Un domingo en el parque" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/cultura/", topic: "Las bibliotecas: un nuevo espacio de encuentro" },
      { level: "B1", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/economia/", topic: "El turismo en España: entre el récord y la sostenibilidad" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "", topic: "La sequía que asola Europa: crisis climática y gestión del agua" }
    ]
  },
  "2026-08-13": {
    date: "2026-08-13",
    weekday: "四",
    issue: 12,
    theme: "咖啡馆早餐 · 西班牙传统市集 · 高铁网络扩张 · AI与就业市场",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "El desayuno en la cafetería" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/cultura/", topic: "El mercado municipal: tradición e innovación" },
      { level: "B1", source: "RTVE", sourceUrl: "https://www.rtve.es/temas/renfe/6350/1833", topic: "La alta velocidad española: expansión y liberalización" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo", topic: "La IA y el futuro del empleo" }
    ]
  },
  "2026-08-12": {
    date: "2026-08-12",
    weekday: "三",
    issue: 11,
    theme: "超市购物 · 社区生活 · 西班牙可再生能源 · 拉丁美洲移民危机",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "De compras en el supermercado" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/sociedad/", topic: "El alma del barrio: comunidad y convivencia" },
      { level: "B1", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/economia/", topic: "La revolución verde de España" },
      { level: "B2", source: "综合改编", sourceUrl: "", topic: "La crisis migratoria en América Latina" }
    ]
  },
  "2026-08-11": {
    date: "2026-08-11",
    weekday: "二",
    issue: 10,
    theme: "早上日常 · 西班牙音乐节 · 远程办公与城市 · 地震与城市韧性",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La rutina de la mañana: un día normal en España" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/cultura/", topic: "Festivales de verano en España: música, cultura y turismo" },
      { level: "B1", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/economia/", topic: "Teletrabajo y transformación urbana en España" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/cly5720pnz4o", topic: "Resiliencia urbana: lecciones del terremoto en Colombia" }
    ]
  },
  "2026-08-10": {
    date: "2026-08-10",
    weekday: "日",
    issue: 9,
    theme: "卡洛斯的早晨 · 西班牙传统节日 · 西班牙数字化转型 · 欧洲移民辩论",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "La rutina matutina de Carlos" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/cultura/", topic: "Las fiestas populares en España" },
      { level: "B1", source: "综合改编", sourceUrl: "", topic: "La transformación digital en España" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "", topic: "El debate migratorio en Europa" }
    ]
  },
  "2026-08-09": {
    date: "2026-08-09",
    weekday: "日",
    issue: 8,
    theme: "周日家庭聚餐 · 橄榄油文化 · 意大利儿童肥胖 · AI设计病毒",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura/la-importancia", topic: "Los domingos en familia: comida y tradición" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/cultura/", topic: "El olivo y la dieta mediterránea: un patrimonio en peligro" },
      { level: "B1", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/cx2mrppm26do", topic: "Italia y la obesidad infantil: el fin de la dieta mediterránea" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/cgk4ek6xke3o", topic: "La IA diseña virus completamente nuevos por primera vez en la historia" }
    ]
  },
  "2026-08-08": {
    date: "2026-08-08",
    weekday: "六",
    issue: 7,
    theme: "夏季集中工时 · 开学季 · 西班牙八月热浪 · 极端高温与城市韧性",
    sources: [
      { level: "A1", source: "RTVE", sourceUrl: "https://www.rtve.es/grafo/video/dia-mundial-del-cafe-los-espaoles-consumimos/cb38b8d1-2b31-4a40-b342-2d4a7679c378", topic: "Día mundial del café: los españoles consumimos" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/grafo/en/video/como-ha-cambiado-la-vuelta-al-cole/f43014f2-3dc6-4443-86ad-eaa47517d713", topic: "¿Cómo ha cambiado la vuelta al cole?" },
      { level: "B1", source: "RTVE", sourceUrl: "https://www.rtve.es/grafo/en/video/la-ola-de-calor-mantiene-en-aviso-a-gran-parte-de/a3b0b5d8-1dba-48b4-963f-5ee3ddc6cae0", topic: "La ola de calor mantiene en aviso a gran parte de España" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/cx2ld7g4e0wo", topic: "Ciudades frente al calor extremo: el modelo de Phoenix" }
    ]
  },
  "2026-08-07": {
    date: "2026-08-07",
    weekday: "五",
    issue: 6,
    theme: "夏季出行 · 酷暑天气 · 行政手续 · 农村空心化",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/a1-a2", topic: "Viajar en España en agosto: mucho más que playa" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/tiempo/", topic: "El calor extremo del verano español: temperaturas récord" },
      { level: "B1", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/sociedad/", topic: "Trámites en España: la odisea burocrática de los extranjeros" },
      { level: "B2", source: "El País", sourceUrl: "https://elpais.com/sociedad/2019/03/31/actualidad/1554022545_649884.html", topic: "La España vaciada: despoblación rural y repoblación" }
    ]
  },
  "2026-08-06": {
    date: "2026-08-06",
    weekday: "四",
    issue: 5,
    theme: "办公室日常 · 求职面试 · 自由职业 · 远程办公",
    sources: [
      { level: "A1", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/", topic: "Un día en la oficina en España" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Cómo buscar trabajo en España: currículum y entrevista" },
      { level: "B1", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/economia/", topic: "Ser autónomo en España: ventajas, desafíos y cuotas" },
      { level: "B2", source: "综合改编", sourceUrl: "", topic: "El teletrabajo y el futuro del empleo en España" }
    ]
  },
  "2026-08-05": {
    date: "2026-08-05",
    weekday: "三",
    issue: 4,
    theme: "超市购物 · 西班牙美食文化 · 数字游民潮 · 欧洲干旱危机",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura/el-fin-de-semana-texto-para-completar", topic: "De compras en el supermercado" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/gastronomia/", topic: "La gastronomía española: un viaje por sus regiones" },
      { level: "B1", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/c5yw679ggjvo", topic: "Nómadas digitales en España: ¿oportunidad o amenaza?" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/c5yv2rlzd40o", topic: "La gran sequía europea: crisis hídrica y cambio climático" }
    ]
  },
  "2026-08-04": {
    date: "2026-08-04",
    weekday: "二",
    issue: 3,
    theme: "医院看病 · 租房找房 · 西班牙医疗体系 · 欧洲住房危机",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "En el médico: una consulta rutinaria" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/sociedad/", topic: "Buscar piso en España: anuncios, precios y contratos" },
      { level: "B1", source: "综合改编", sourceUrl: "", topic: "El sistema sanitario español: ¿modelo a seguir o en crisis?" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/czxq1ppnw18o", topic: "La crisis de vivienda en Europa: precios récord y desahucios" }
    ]
  },
  "2026-08-03": {
    date: "2026-08-03",
    weekday: "一",
    issue: 2,
    theme: "问路指路 · 餐厅点餐 · 西班牙旅游热潮 · 过度旅游争议",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura", topic: "Perdido en la ciudad: cómo pedir direcciones" },
      { level: "A2", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/a1-a2", topic: "En el restaurante: del menú a la cuenta" },
      { level: "B1", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/economia/", topic: "El turismo en España: el motor que mueve el país" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/ckgdmv8gz1jo", topic: "Turismofobia: el lado oscuro del paraíso turístico" }
    ]
  },
  "2026-08-02": {
    date: "2026-08-02",
    weekday: "日",
    issue: 1,
    theme: "家庭日常 · 天气描述 · 西班牙午睡文化 · 四天工作制实验",
    sources: [
      { level: "A1", source: "DELE Ahora", sourceUrl: "https://deleahora.com/actividades/comprension-de-lectura/la-familia-garcia-un-dia-normal", topic: "Un domingo en familia: rutinas y actividades" },
      { level: "A2", source: "RTVE", sourceUrl: "https://www.rtve.es/noticias/tiempo/", topic: "El tiempo en España: cuatro estaciones, mil climas" },
      { level: "B1", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/cgr7xknqgrjo", topic: "La siesta española: entre el mito y la productividad" },
      { level: "B2", source: "BBC Mundo", sourceUrl: "https://www.bbc.com/mundo/articles/crrvepyp5g2o", topic: "La semana laboral de cuatro días: el experimento europeo" }
    ]
  }
};

// 2) 渲染时根据日期拉取对应的 data js，动态注入
window.REFINE_DATA_BASE = "articles/data/";
window.REFINE_ARTICLES_BASE = "articles/";

window.loadRefineData = function(dateKey) {
  if (!window.__REFINE_CACHE) window.__REFINE_CACHE = {};
  if (!window.__REFINE_INFLIGHT) window.__REFINE_INFLIGHT = {};
  // Cache hit (same date, same data)
  if (window.__REFINE_CACHE[dateKey] && window.__REFINE_DATE__ === dateKey) {
    return Promise.resolve(window.__REFINE_CACHE[dateKey]);
  }
  // Inflight dedup
  if (window.__REFINE_INFLIGHT[dateKey]) {
    return window.__REFINE_INFLIGHT[dateKey];
  }
  window.__REFINE_INFLIGHT[dateKey] = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = window.REFINE_DATA_BASE + dateKey + '.js';
    s.dataset.refineDate = dateKey;
    s.onload = () => {
      // The data file (articles/data/<date>.js) sets window.WORDS, window.ARTICLES, window.__REFINE_DATE__
      const payload = { WORDS: window.WORDS || [], ARTICLES: window.ARTICLES || {}, orderVer: (typeof window.__REFINE_ORDER_VER__ !== 'undefined' ? window.__REFINE_ORDER_VER__ : null) };
      try { delete window.__REFINE_ORDER_VER__; } catch(e) { window.__REFINE_ORDER_VER__ = undefined; }
      window.__REFINE_CACHE[dateKey] = payload;
      delete window.__REFINE_INFLIGHT[dateKey];  // Allow future reloads to re-execute script
      resolve(payload);
    };
    s.onerror = () => {
      delete window.__REFINE_INFLIGHT[dateKey];
      reject(new Error('Failed to load ' + s.src));
    };
    document.head.appendChild(s);
  });
  return window.__REFINE_INFLIGHT[dateKey];
};



