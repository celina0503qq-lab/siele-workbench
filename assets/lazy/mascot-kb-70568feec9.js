/* mascot-knowledge.js */
/* mascot-knowledge.js 吉祥物本地引擎知识表 v2 100条 2026-12-27
   独立命名空间：与评分引擎/专四引擎分开，不混文件不混函数。只放站内规则短条，不放题库原文/真提示词。 */
(function(root){'use strict';
var KB=[
 {
  "id": "dash-home",
  "title": "仪表盘",
  "route": "dash",
  "keywords": [
   "仪表盘",
   "首页",
   "主页",
   "学习进度",
   "今日待办"
  ],
  "text": "仪表盘是首页：学习进度、今日待办、番茄钟、签到、排行榜、能力雷达、成就邮票和吉祥物都在这里。"
 },
 {
  "id": "dash-pomodoro",
  "title": "番茄钟",
  "route": "dash",
  "keywords": [
   "番茄钟",
   "番茄",
   "专注计时",
   "计时器"
  ],
  "text": "番茄钟在仪表盘，专注记录邮票会留档完成情况。"
 },
 {
  "id": "dash-checkin",
  "title": "每日签到",
  "route": "dash",
  "keywords": [
   "签到",
   "打卡",
   "连签"
  ],
  "text": "每日签到在仪表盘，坚持里程碑会盖成就邮票。"
 },
 {
  "id": "dash-rank",
  "title": "排行榜",
  "route": "dash",
  "keywords": [
   "排行榜",
   "排名",
   "榜单"
  ],
  "text": "排行榜在仪表盘学习区，可看排名变化。"
 },
 {
  "id": "dash-radar",
  "title": "能力雷达",
  "route": "dash",
  "keywords": [
   "能力雷达",
   "雷达图",
   "能力图"
  ],
  "text": "能力雷达在仪表盘，帮你看各能力长短板。"
 },
 {
  "id": "dash-stamps",
  "title": "成就邮票",
  "route": "dash",
  "keywords": [
   "邮票",
   "成就记录",
   "盖章",
   "专注记录"
  ],
  "text": "成就邮票只留档记录，不重复功能按钮；达标会主动弹盖章窗，可关闭。"
 },
 {
  "id": "dash-search",
  "title": "搜索推荐",
  "route": "dash",
  "keywords": [
   "搜索",
   "找功能",
   "热门推荐",
   "搜模考"
  ],
  "text": "仪表盘有搜索框和热门推荐，搜模考、词汇、口语可直达。"
 },
 {
  "id": "flash-cards",
  "title": "单词卡片",
  "route": "flash",
  "keywords": [
   "单词卡片",
   "背单词",
   "闪卡",
   "记单词",
   "刷单词"
  ],
  "text": "单词卡片背词：看西语想中文、翻卡核对，也可默写。"
 },
 {
  "id": "flash-dictation",
  "title": "单词默写",
  "route": "flash",
  "keywords": [
   "默写单词",
   "听写单词",
   "默写错词"
  ],
  "text": "默写错词会被记住，吉祥物气泡和复习推荐优先用最近错词。"
 },
 {
  "id": "pron-basic",
  "title": "发音训练",
  "route": "pron",
  "keywords": [
   "发音训练",
   "发音",
   "读音",
   "读不准"
  ],
  "text": "发音训练练读音和重音，逐词跟读纠音。"
 },
 {
  "id": "pron-stress",
  "title": "重音练习",
  "route": "pron",
  "keywords": [
   "重音",
   "音节重音",
   "读错重音"
  ],
  "text": "重音练习在发音训练；跟读评分也看重音。"
 },
 {
  "id": "vocab-library",
  "title": "词汇库",
  "route": "vocab",
  "keywords": [
   "词汇库",
   "词库",
   "查单词",
   "查词"
  ],
  "text": "词汇库收全站词条，可查词义和例句。"
 },
 {
  "id": "vocab-favorites",
  "title": "生词本",
  "route": "vocab",
  "keywords": [
   "生词本",
   "生词",
   "收藏的词",
   "收藏词"
  ],
  "text": "生词本收藏的词可复习，吉祥物推荐会优先用收藏词。"
 },
 {
  "id": "planner-plan",
  "title": "学习计划",
  "route": "planner",
  "keywords": [
   "学习计划",
   "计划",
   "日程",
   "安排学习"
  ],
  "text": "学习计划定每日目标和安排，仪表盘今日待办跟着计划走。"
 },
 {
  "id": "planner-exam-date",
  "title": "考试日期",
  "route": "planner",
  "keywords": [
   "考试日期",
   "考试倒计时",
   "哪天考试"
  ],
  "text": "考试日期在学习计划里设，方便倒排复习。"
 },
 {
  "id": "grammar-library",
  "title": "语法库",
  "route": "grammar",
  "keywords": [
   "语法库",
   "查语法",
   "语法点",
   "111语法"
  ],
  "text": "语法库共111个语法点，含讲解和练习。"
 },
 {
  "id": "grammar-subjunctive",
  "title": "虚拟式入口",
  "route": "grammar",
  "keywords": [
   "虚拟式",
   "subjuntivo",
   "虚拟语气"
  ],
  "text": "虚拟式在语法库查条目；写作口语评价也看重虚拟式运用。"
 },
 {
  "id": "grammar-tense",
  "title": "时态入口",
  "route": "grammar",
  "keywords": [
   "时态",
   "过去时",
   "将来时",
   "现在时"
  ],
  "text": "时态条目在语法库，按条目讲用法和练习。"
 },
 {
  "id": "grammar-connectors",
  "title": "连接词",
  "route": "grammar",
  "keywords": [
   "连接词",
   "衔接词",
   "书面连接"
  ],
  "text": "书面连接词和句式变化是写作口语高级表达重点，不靠堆难词。"
 },
 {
  "id": "shadow-basic",
  "title": "跟读训练",
  "route": "shadow",
  "keywords": [
   "跟读训练",
   "跟读",
   "影子跟读",
   "shadowing"
  ],
  "text": "跟读训练听一句跟一句，练语流语调并有评分。"
 },
 {
  "id": "shadow-score",
  "title": "跟读评分",
  "route": "shadow",
  "keywords": [
   "跟读评分",
   "跟读多少分",
   "跟读权重"
  ],
  "text": "跟读评分看准确、完整、流利、重音、语速停顿。"
 },
 {
  "id": "refine-basic",
  "title": "外刊精炼",
  "route": "refine",
  "keywords": [
   "外刊精炼",
   "精炼",
   "精读外刊"
  ],
  "text": "外刊精炼是分级外刊精读，带生词、长难句拆解和音频。"
 },
 {
  "id": "scene-argentina",
  "title": "情景区阿根廷",
  "route": "scene",
  "keywords": [
   "情景区",
   "文化地图",
   "阿根廷",
   "逛城市"
  ],
  "text": "情景区先跑阿根廷：真实地图探索8座城市看资料卡。"
 },
 {
  "id": "scene-points",
  "title": "情景区积分",
  "route": "scene",
  "keywords": [
   "探索积分",
   "点亮城市积分",
   "城市加分"
  ],
  "text": "情景区每城首次探索+2积分、整国点亮+4积分，日上限10分、月上限100分。"
 },
 {
  "id": "scene-stamps",
  "title": "城市邮票",
  "route": "scene",
  "keywords": [
   "城市邮票",
   "邮票城市",
   "点亮邮票"
  ],
  "text": "探索城市可集城市邮票，首次刷完有盖章惊喜窗可关闭。"
 },
 {
  "id": "quiz-basic",
  "title": "题库测验",
  "route": "quiz",
  "keywords": [
   "题库测验",
   "刷题",
   "做题",
   "小测"
  ],
  "text": "题库测验做客观题练习，做错自动进错题集。"
 },
 {
  "id": "frases-daily",
  "title": "每日造句",
  "route": "frases",
  "keywords": [
   "每日造句",
   "造句",
   "每日一句",
   "写句子"
  ],
  "text": "每日造句用给定词写西语，有本地评价和AI评价。"
 },
 {
  "id": "writing-basic",
  "title": "写作练习",
  "route": "writing",
  "keywords": [
   "写作练习",
   "写作文",
   "作文练习"
  ],
  "text": "写作练习练SIELE写作题型，本地规则评价，AI评价扣积分。"
 },
 {
  "id": "speaking-basic",
  "title": "口语话题",
  "route": "speaking",
  "keywords": [
   "口语话题",
   "练口语",
   "练说",
   "对话练习"
  ],
  "text": "口语话题练SIELE口语题型，录音后有语音测评和评价。"
 },
 {
  "id": "errors-basic",
  "title": "错题集",
  "route": "errors",
  "keywords": [
   "错题集",
   "错题本",
   "复习错题",
   "做错的题"
  ],
  "text": "错题集自动收集错题，按来源复习重做。"
 },
 {
  "id": "errors-recover",
  "title": "错题找回",
  "route": "errors",
  "keywords": [
   "错题没了",
   "错题消失",
   "找回错题"
  ],
  "text": "错题找回已做并集合并与存量扫描；刷新后仍少，先别清缓存，报站长核本机备份。"
 },
 {
  "id": "reading-basic",
  "title": "外刊阅读",
  "route": "reading",
  "keywords": [
   "外刊阅读",
   "读外刊",
   "阅读文章"
  ],
  "text": "外刊阅读重通读；外刊精炼带逐句拆解。"
 },
 {
  "id": "siele-home",
  "title": "SIELE专项",
  "route": "siele",
  "keywords": [
   "siele专项",
   "siele模考",
   "模拟考试"
  ],
  "text": "SIELE专项含阅读、听力、写作、口语四模块模考和专项练习。"
 },
 {
  "id": "siele-full",
  "title": "四模块全考",
  "route": "siele",
  "keywords": [
   "四模块",
   "全考",
   "连做模考",
   "总报告"
  ],
  "text": "四模块可连做：阅读→听力→写作→口语，交卷出总报告标等级线。"
 },
 {
  "id": "siele-reading",
  "title": "阅读模考",
  "route": "siele",
  "keywords": [
   "阅读模考",
   "阅读题",
   "阅读解析"
  ],
  "text": "阅读模考交卷后可逐题看解析，指定题可一次生成API解析。"
 },
 {
  "id": "siele-listening",
  "title": "听力模考",
  "route": "siele",
  "keywords": [
   "听力模考",
   "听力限播",
   "听力播放"
  ],
  "text": "听力每小题作答中限播2次，交卷看解析不限播。"
 },
 {
  "id": "siele-writing",
  "title": "写作模考",
  "route": "siele",
  "keywords": [
   "写作模考",
   "写作评分",
   "写作总分"
  ],
  "text": "写作本地规则评价计分，AI评语作参考；高级靠连接词句式。"
 },
 {
  "id": "siele-speaking",
  "title": "口语模考",
  "route": "siele",
  "keywords": [
   "口语模考",
   "口语评分",
   "口语评语"
  ],
  "text": "口语本地评分加API逐题评语参考，语音识别扣积分。"
 },
 {
  "id": "siele-levels",
  "title": "SIELE等级线",
  "route": "siele",
  "keywords": [
   "等级线",
   "b1多少分",
   "过线",
   "及格线"
  ],
  "text": "B1参考线：阅读118、听力112、写作104、口语125，每科250。"
 },
 {
  "id": "siele-export",
  "title": "报告导出",
  "route": "siele",
  "keywords": [
   "导出报告",
   "下载pdf",
   "历史报告",
   "导出解析"
  ],
  "text": "历史报告可导出PDF和HTML，HTML含完整原文与全部选项可展开折叠。"
 },
 {
  "id": "dele-home",
  "title": "DELE专项",
  "route": "dele",
  "keywords": [
   "dele专项",
   "dele练习"
  ],
  "text": "DELE专项是DELE方向练习区。"
 },
 {
  "id": "zhuan4-home",
  "title": "西语专四",
  "route": "zhuan4",
  "keywords": [
   "专四",
   "西语专四",
   "专四练习"
  ],
  "text": "西语专四收历年练习，含听力、阅读、完形、翻译、听写。"
 },
 {
  "id": "zhuan4-dictation",
  "title": "专四听写",
  "route": "zhuan4",
  "keywords": [
   "专四听写",
   "听写评分",
   "报标点"
  ],
  "text": "专四听写按官方结构：通读、断句慢速报标点两遍、通读核对。"
 },
 {
  "id": "zhuan4-translation",
  "title": "专四翻译",
  "route": "zhuan4",
  "keywords": [
   "专四翻译",
   "翻译评分",
   "双向翻译"
  ],
  "text": "专四翻译双向评分，本地计总分、API只参考。"
 },
 {
  "id": "me-home",
  "title": "我的",
  "route": "me",
  "keywords": [
   "我的页面",
   "个人中心",
   "我的账户"
  ],
  "text": "「我的」页管账号、会员、积分余额、兑换码和学习数据。"
 },
 {
  "id": "me-email",
  "title": "邮箱绑定",
  "route": "me",
  "keywords": [
   "绑定邮箱",
   "换绑邮箱",
   "邮箱绑定"
  ],
  "text": "邮箱绑定和换绑在账号设置，验证码发到邮箱。"
 },
 {
  "id": "me-password",
  "title": "改密码",
  "route": "me",
  "keywords": [
   "改密码",
   "忘记密码",
   "重置密码"
  ],
  "text": "改密可用原密码或邮箱验证码，在账号设置一页完成。"
 },
 {
  "id": "me-avatar",
  "title": "头像同步",
  "route": "me",
  "keywords": [
   "头像",
   "换头像",
   "头像同步"
  ],
  "text": "头像可跨设备同步，登录同一账号即可。"
 },
 {
  "id": "points-tiers",
  "title": "积分档位",
  "route": "me",
  "keywords": [
   "积分档位",
   "免费多少积分",
   "lite积分",
   "plus积分"
  ],
  "text": "积分：免费100、Lite1200、Plus3600、Pro6000、Pro+9600、加量包1800。"
 },
 {
  "id": "points-price",
  "title": "会员价格",
  "route": "me",
  "keywords": [
   "会员多少钱",
   "会员价格",
   "月付年付"
  ],
  "text": "会员价Lite每月9.9元、Plus19.9元、Pro29.9元、Pro+49.9元，年付更划算。"
 },
 {
  "id": "points-redeem",
  "title": "兑换码",
  "route": "me",
  "keywords": [
   "兑换码",
   "兑换会员",
   "开通会员"
  ],
  "text": "现在用兑换码开通，在「我的」页兑换。"
 },
 {
  "id": "points-cost",
  "title": "什么扣积分",
  "route": "me",
  "keywords": [
   "扣积分",
   "什么收费",
   "免费吗",
   "要钱吗"
  ],
  "text": "找功能、跳转、打字、本地评价不扣；发语音和AI回复扣积分，失败不扣。"
 },
 {
  "id": "points-ai",
  "title": "AI扣分口径",
  "route": "me",
  "keywords": [
   "ai扣多少",
   "评语扣分",
   "token扣分"
  ],
  "text": "AI按真实用量扣积分并标参考；识别方式影响积分消耗，短句更省，以实际扣分为准。"
 },
 {
  "id": "points-asr",
  "title": "语音扣分口径",
  "route": "me",
  "keywords": [
   "语音扣多少",
   "识别收费",
   "说话扣分"
  ],
  "text": "发语音识别扣积分，游客不能发语音；短句更省，以实际扣分为准。"
 },
 {
  "id": "points-balance",
  "title": "积分余额",
  "route": "me",
  "keywords": [
   "积分余额",
   "还剩多少积分",
   "我的积分"
  ],
  "text": "积分余额在「我的」页看。"
 },
 {
  "id": "points-earn",
  "title": "怎么赚积分",
  "route": "scene",
  "keywords": [
   "赚积分",
   "得积分",
   "积分怎么来"
  ],
  "text": "情景区探索得积分，会员每月发档位积分。"
 },
 {
  "id": "sync-cloud",
  "title": "云同步",
  "route": "me",
  "keywords": [
   "云同步",
   "换设备",
   "跨设备",
   "数据同步"
  ],
  "text": "云同步给管理员和Lite及以上：数据改变即时同步，换设备登录找回。"
 },
 {
  "id": "sync-free",
  "title": "免费数据",
  "route": "me",
  "keywords": [
   "免费同步吗",
   "游客数据",
   "本机数据"
  ],
  "text": "免费和游客数据只存本机，清缓存可能丢。"
 },
 {
  "id": "guest-rules",
  "title": "游客规则",
  "route": "dash",
  "keywords": [
   "游客能用什么",
   "不登录",
   "免登录"
  ],
  "text": "游客可浏览试看、打字找功能；不能发语音、开AI、领取吉祥物。"
 },
 {
  "id": "guest-register",
  "title": "注册登录",
  "route": "me",
  "keywords": [
   "怎么注册",
   "注册账号",
   "登录账号"
  ],
  "text": "注册登录后解锁语音、AI、领取吉祥物和云同步资格。"
 },
 {
  "id": "mascot-claim",
  "title": "吉祥物领取",
  "route": "dash",
  "keywords": [
   "领取吉祥物",
   "选吉祥物",
   "选动物"
  ],
  "text": "每人一只专属吉祥物共12款，领取可自取名，游客只能试看。"
 },
 {
  "id": "mascot-month",
  "title": "吉祥物月限",
  "route": "dash",
  "keywords": [
   "换吉祥物",
   "月限",
   "下月换",
   "锁定"
  ],
  "text": "领取或换款后当月锁定，下月1日可换一次；改名字不算换款。"
 },
 {
  "id": "mascot-name",
  "title": "吉祥物取名",
  "route": "dash",
  "keywords": [
   "给吉祥物取名",
   "改吉祥物名字",
   "自定义名"
  ],
  "text": "领取时可自取名，之后改名随时，不占换款次数。"
 },
 {
  "id": "mascot-chat",
  "title": "吉祥物聊天",
  "route": "dash",
  "keywords": [
   "和吉祥物聊天",
   "按住说话",
   "聊天记录"
  ],
  "text": "打字找功能免费；发语音扣积分；聊天记录本机保留，登录可云同步。"
 },
 {
  "id": "mascot-ai-switch",
  "title": "AI开关",
  "route": "dash",
  "keywords": [
   "ai开关",
   "智能回复",
   "选模型"
  ],
  "text": "打开AI开关后下方选模型自由聊天问语法，AI回复扣积分；跳转仍免费。"
 },
 {
  "id": "mascot-bubbles",
  "title": "错词气泡",
  "route": "dash",
  "keywords": [
   "单词气泡",
   "错词气泡",
   "气泡单词"
  ],
  "text": "仪表盘气泡优先用最近默写错词和生词收藏，点气泡换词发音，不遮字。"
 },
 {
  "id": "mascot-move",
  "title": "吉祥物放置",
  "route": "dash",
  "keywords": [
   "移动吉祥物",
   "拖吉祥物",
   "自由放置"
  ],
  "text": "吉祥物可自由拖动放置并记住位置；非仪表盘页底栏左侧小头像召唤。"
 },
 {
  "id": "study-resume",
  "title": "继续上次",
  "route": "dash",
  "keywords": [
   "继续上次",
   "接着学",
   "上次学到哪"
  ],
  "text": "说「继续上次」接续上次学习页；没记录先去单词卡片热身。"
 },
 {
  "id": "study-today",
  "title": "今天学什么",
  "route": "dash",
  "keywords": [
   "今天学什么",
   "推荐学习",
   "学什么好"
  ],
  "text": "今天先复习错词和生词，再做每日造句，最后按考试模块练一项。"
 },
 {
  "id": "study-review",
  "title": "复习推荐",
  "route": "errors",
  "keywords": [
   "复习什么",
   "推荐复习",
   "错词复习"
  ],
  "text": "复习优先最近错词、错题集和生词收藏，短轮次多重复。"
 },
 {
  "id": "study-plan-b1",
  "title": "B1备考路径",
  "route": "siele",
  "keywords": [
   "b1怎么备考",
   "备考计划",
   "稳b1"
  ],
  "text": "稳B1先四模块模考找短板，阅读听力保题量，写作口语练连接词句式。"
 },
 {
  "id": "study-vocab-method",
  "title": "背词方法",
  "route": "flash",
  "keywords": [
   "怎么背单词",
   "记词方法",
   "背词技巧"
  ],
  "text": "背词用单词卡片加默写，错词当天回炉、隔天再测。"
 },
 {
  "id": "study-grammar-method",
  "title": "语法方法",
  "route": "grammar",
  "keywords": [
   "怎么学语法",
   "语法怎么记"
  ],
  "text": "语法按111条目逐个过，学完立刻造句用一次。"
 },
 {
  "id": "study-listening-method",
  "title": "听力方法",
  "route": "siele",
  "keywords": [
   "听力怎么练",
   "听不懂怎么办"
  ],
  "text": "听力先限播作答，交卷解析不限播精听定位句。"
 },
 {
  "id": "study-speaking-method",
  "title": "口语方法",
  "route": "speaking",
  "keywords": [
   "口语怎么练",
   "不敢说"
  ],
  "text": "口语先用连接词骨架开口，短句说满再加虚拟式条件式。"
 },
 {
  "id": "study-writing-method",
  "title": "写作方法",
  "route": "writing",
  "keywords": [
   "写作怎么提高",
   "作文高级"
  ],
  "text": "写作高级靠虚拟式、条件式、书面连接词和句式变化。"
 },
 {
  "id": "score-double",
  "title": "双分规则",
  "route": "siele",
  "keywords": [
   "双分",
   "本地分api分",
   "api分算吗"
  ],
  "text": "本地评分计总分，API评语只参考不合并。"
 },
 {
  "id": "score-local",
  "title": "本地评分",
  "route": "siele",
  "keywords": [
   "本地评分",
   "规则评分",
   "不花钱评分"
  ],
  "text": "本地规则评分不调API、不扣积分，交卷即出。"
 },
 {
  "id": "api-models",
  "title": "模型选择",
  "route": "dash",
  "keywords": [
   "选什么模型",
   "默认模型",
   "glm"
  ],
  "text": "吉祥物默认GLM-5.3 Flash够用便宜；自选资格按档位，站长专属仅站长。"
 },
 {
  "id": "api-fail",
  "title": "AI失败",
  "route": "dash",
  "keywords": [
   "ai答不了",
   "ai失败",
   "思考中没反应"
  ],
  "text": "AI失败不扣积分，先用本地找功能或稍后再问。"
 },
 {
  "id": "voice-guest",
  "title": "游客语音",
  "route": "dash",
  "keywords": [
   "游客发语音",
   "游客说话"
  ],
  "text": "游客不能发语音，登录后按住说话，语音扣积分。"
 },
 {
  "id": "voice-record",
  "title": "录音发送",
  "route": "dash",
  "keywords": [
   "录音取消",
   "上滑取消",
   "录完发送"
  ],
  "text": "录音后点确定发送或叉掉取消，单条最长60秒。"
 },
 {
  "id": "call-preview",
  "title": "语音练习通话",
  "route": "dash",
  "keywords": [
   "打电话",
   "通话",
   "语音练习"
  ],
  "text": "吉祥物通话是完整通话界面加留言底层，对外叫语音练习，不冒充真电话。"
 },
 {
  "id": "account-admin",
  "title": "管理员权限",
  "route": "me",
  "keywords": [
   "管理员",
   "站长权限",
   "后台管理"
  ],
  "text": "后台用户管理站长全权，管理员只管学习者。"
 },
 {
  "id": "account-delete",
  "title": "删号注销",
  "route": "me",
  "keywords": [
   "删号",
   "注销账号",
   "删除账号"
  ],
  "text": "删号只有站长能操作，软删冷静期14天可恢复。"
 },
 {
  "id": "account-force-logout",
  "title": "强制下线",
  "route": "me",
  "keywords": [
   "强制下线",
   "踢下线"
  ],
  "text": "后台可强制下线异常会话，保障账号安全。"
 },
 {
  "id": "data-export",
  "title": "数据导出",
  "route": "me",
  "keywords": [
   "导出数据",
   "备份数据",
   "学习报告导出"
  ],
  "text": "数据导出有PDF聚合报告和口令加密备份，题库原文不入包。"
 },
 {
  "id": "ui-language",
  "title": "中文开关",
  "route": "dash",
  "keywords": [
   "中文开关",
   "关中文",
   "西语界面"
  ],
  "text": "中文开关关时不应有中文提示，适合沉浸练习。"
 },
 {
  "id": "ui-landscape",
  "title": "横竖屏",
  "route": "dash",
  "keywords": [
   "横屏",
   "竖屏",
   "平板显示"
  ],
  "text": "横竖屏功能一致，横屏吉祥物更大，竖屏可自由放置。"
 },
 {
  "id": "pwa-icon",
  "title": "桌面图标",
  "route": "dash",
  "keywords": [
   "桌面图标",
   "pwa",
   "添加到桌面"
  ],
  "text": "可把站点添加到桌面，图标是Ñ款。"
 },
 {
  "id": "scene-cafe",
  "title": "咖啡店场景",
  "route": "scene",
  "keywords": [
   "咖啡店",
   "点咖啡",
   "场景对话"
  ],
  "text": "咖啡店是独立场景练习，不进情景区国家探索。"
 },
 {
  "id": "exam-countdown",
  "title": "考试冲刺",
  "route": "planner",
  "keywords": [
   "冲刺",
   "考前复习",
   "考试周"
  ],
  "text": "考前先模考定位，再错题和连接词骨架集中补。"
 },
 {
  "id": "help-feedback",
  "title": "意见反馈",
  "route": "me",
  "keywords": [
   "意见箱",
   "反馈问题",
   "报错"
  ],
  "text": "问题可在意见箱反馈，写清页面和操作更易定位。"
 },
 {
  "id": "help-unknown",
  "title": "听不懂兜底",
  "route": "dash",
  "keywords": [
   "听不懂",
   "没听懂",
   "什么意思啊"
  ],
  "text": "没听懂时吉祥物会明说，并给快捷入口；开AI可细答扣积分。"
 },
 {
  "id": "privacy-voice",
  "title": "录音隐私",
  "route": "dash",
  "keywords": [
   "录音隐私",
   "语音数据",
   "录音上传"
  ],
  "text": "发语音会上传识别并扣积分；游客不发语音。聊天原文按账号记录同步。"
 },
 {
  "id": "rights-copyright",
  "title": "版权口径",
  "route": "me",
  "keywords": [
   "版权",
   "题库来源",
   "能不能商用"
  ],
  "text": "站内内容版权归站长，借鉴只学骨架不抄表达。"
 },
 {
  "id": "mascot-identity",
  "title": "吉祥物身份",
  "route": "dash",
  "keywords": [
   "你是谁",
   "你的名字",
   "吉祥物名字"
  ],
  "text": "吉祥物身份和名字本地直接答，免费不扣分。"
 },
 {
  "id": "mascot-greeting",
  "title": "寒暄",
  "route": "dash",
  "keywords": [
   "你好",
   "hola",
   "在吗",
   "早上好"
  ],
  "text": "寒暄本地答，免费，并给快捷学习入口。"
 },
 {
  "id": "mascot-mood",
  "title": "心情鼓励",
  "route": "dash",
  "keywords": [
   "好累",
   "不想学",
   "学不会",
   "崩溃"
  ],
  "text": "累了先做一小轮错词或每日造句，完成即停，不硬撑。"
 },
 {
  "id": "mascot-thanks",
  "title": "感谢告别",
  "route": "dash",
  "keywords": [
   "谢谢",
   "再见",
   "拜拜",
   "gracias"
  ],
  "text": "感谢和告别本地答，免费，下次说继续上次就能接上。"
 }
];
var api={KB:KB,version:'mascot-kb-100-v2'};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.MascotKnowledge100=api;
})(typeof window!=='undefined'?window:globalThis);

/* mascot-synonyms.js */
/* mascot-synonyms.js 吉祥物本地引擎同义词表 2026-12-27
   独立于评分引擎/专四引擎。组内任一词命中，按组首词展开检索。 */
(function(root){'use strict';
var GROUPS=[
['积分','点数','分数余额','余额','金币'],['扣积分','扣分','收费','花钱','要钱','付费'],
['会员','档位','订阅','vip','套餐'],['兑换码','激活码','开通码'],
['错题集','错题本','错题','错了的题','做错的'],['生词本','生词','收藏词','收藏的词'],
['背单词','记单词','刷单词','单词卡片','闪卡'],['词汇库','词库','查词','查单词'],
['口语','练说','说话练习','对话练习'],['听力','听题','听不懂'],
['写作','作文','写文章'],['造句','每日一句','写句子'],
['模考','模拟考试','全考','考试专项'],['等级线','过线','及格','b1线'],
['吉祥物','小动物','伙伴','宠物'],['换吉祥物','换一只','换款','换动物'],
['云同步','同步数据','换设备','跨设备'],['游客','没登录','不登录','免登录'],
['继续上次','接着学','续上','上次进度'],['番茄钟','番茄','专注计时'],
['外刊精炼','精读','精炼'],['外刊阅读','读外刊','泛读'],
['情景区','文化地图','逛城市','点亮城市'],['语法库','查语法','语法点'],
['发音','读音','读不准'],['跟读','影子跟读','shadowing'],
['推荐','学什么','复习什么','今天学啥'],['累','疲惫','不想学','学不会'],
['你好','hola','在吗','早上好','晚上好'],['谢谢','感谢','gracias'],
['再见','拜拜','下次见'],['名字','叫什么','你是谁'],
['多少钱','价格','费用','贵不贵'],['在哪里','在哪','怎么去','入口'],
['删号','注销','删除账号'],['改密码','忘记密码','重置密码'],
['绑定邮箱','换绑邮箱','邮箱'],['聊天记录','记录没了','历史记录'],
['打电话','通话','语音练习','电话'],['录音','按住说话','发语音']
];
var api={GROUPS:GROUPS,version:'mascot-syn-v2'};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.MascotSynonyms=api;
})(typeof window!=='undefined'?window:globalThis);

/* mascot-local-engine.js */
/* mascot-local-engine.js 吉祥物本地引擎 v2 2026-12-27
   独立命名/独立文件：不调用评分引擎、不调用专四引擎、不混函数。
   能力：100条知识、同义词展开、模糊匹配(二元组+编辑距离)、上下文最近话题、
   错词/生词个性化、身份寒暄本地答、命中率埋点(本机)、听不懂转API分流。
   零云：本文件不发网络请求；ask_api 只返回分流结果，由现站聊天层决定是否真调。 */
(function(root){'use strict';
var KB=(typeof require!=='undefined')?require('./mascot-knowledge.js').KB:(root.MascotKnowledge100||{}).KB||[];
var SYN=(typeof require!=='undefined')?require('./mascot-synonyms.js').GROUPS:(root.MascotSynonyms||{}).GROUPS||[];
var BILLING='AI回复扣积分，失败不扣；识别方式影响积分消耗，短句更省，以实际扣分为准。';
var METRICS_KEY='mascot-metrics-v1';
var memMetrics=null;

function norm(t){return String(t||'').toLowerCase().replace(/[，。！？、,.!?；;：:「」『』"'“”‘’\s·\-_]/g,'');}
function expand(q){
  var out=q,added=[];
  SYN.forEach(function(g){
    var hit=g.some(function(w){return q.indexOf(norm(w))!==-1;});
    if(hit)g.forEach(function(w){var n=norm(w);if(out.indexOf(n)===-1){out+='|'+n;added.push(w);}});
  });
  return {text:out,added:added};
}
function bigrams(s){var m={},i;for(i=0;i<s.length-1;i++)m[s.slice(i,i+2)]=1;return m;}
function dice(a,b){
  if(a.length<2||b.length<2)return a===b?1:0;
  var A=bigrams(a),B=bigrams(b),inter=0,na=Object.keys(A).length,nb=Object.keys(B).length;
  Object.keys(A).forEach(function(k){if(B[k])inter++;});
  return 2*inter/(na+nb);
}
function edit(a,b){
  var m=a.length,n=b.length,d=[],i,j;
  for(i=0;i<=m;i++){d[i]=[i];}
  for(j=0;j<=n;j++)d[0][j]=j;
  for(i=1;i<=m;i++)for(j=1;j<=n;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[m][n];
}
function fuzzyKw(q,kw){
  var k=norm(kw);if(!k)return 0;
  if(q.indexOf(k)!==-1)return 2+k.length;               /* 精确子串 */
  if(k.length>=3&&k.split('').every(function(c){return q.indexOf(c)!==-1;}))return 3; /* 字序打乱:积分怎么扣~扣积分 */
  if(k.length>=3&&dice(q,k)>=0.55)return 2.5;           /* 二元组模糊：错序/漏字 */
  if(k.length>=3&&k.length<=8&&edit(q.slice(0,k.length+1),k)<=1)return 2; /* 一字之差 */
  return 0;
}
function retrieve(text,opts){
  opts=opts||{};var topK=opts.topK||3,minScore=opts.minScore==null?3:opts.minScore;
  var raw=norm(text);if(!raw)return[];
  var ex=expand(raw),q=ex.text;
  var scored=KB.map(function(e){
    var s=0,hit=[];
    (e.keywords||[]).forEach(function(kw){var v=fuzzyKw(q,kw);if(v>0){s+=v;hit.push(kw);}});
    if(e.title&&q.indexOf(norm(e.title))!==-1)s+=4;
    if(opts.topicId&&e.id===opts.topicId)s+=3;          /* 上下文话题加权 */
    if(opts.topicRoute&&e.route===opts.topicRoute)s+=1;
    return{id:e.id,title:e.title,route:e.route,text:e.text,score:Math.round(s*10)/10,hit:hit};
  }).filter(function(r){return r.score>=minScore;})
    .sort(function(a,b){return b.score-a.score;});
  return scored.slice(0,topK);
}
/* ---- 命中率埋点：只存本机计数，不上传 ---- */
function metricsLoad(){
  if(memMetrics)return memMetrics;
  try{memMetrics=JSON.parse(localStorage.getItem(METRICS_KEY)||'null');}catch(e){}
  if(!memMetrics)memMetrics={total:0,localHit:0,identity:0,personal:0,context:0,clarify:0,api:0,fallback:0,guestBlock:0,byKind:{}};
  return memMetrics;
}
function metricsSave(){try{localStorage.setItem(METRICS_KEY,JSON.stringify(memMetrics));}catch(e){}}
function track(kind,extra){
  var m=metricsLoad();m.total++;m.byKind[kind]=(m.byKind[kind]||0)+1;
  if(kind==='rag_local'||kind==='go'||kind==='resume'||kind==='scroll')m.localHit++;
  if(kind==='identity_local'||kind==='greeting_local')m.identity++;
  if(kind==='personal_local')m.personal++;
  if(extra&&extra.contextUsed)m.context++;
  if(kind==='clarify_local')m.clarify++;
  if(kind==='ask_api')m.api++;
  if(kind==='fallback'||kind==='api_off_fallback')m.fallback++;
  if(kind==='guest_local_only')m.guestBlock++;
  metricsSave();return m;
}
function metrics(){
  var m=metricsLoad(),local=m.localHit+m.identity+m.personal+m.clarify;
  return Object.assign({},m,{localRate:m.total?Math.round(local/m.total*1000)/10:0,
    missRate:m.total?Math.round((m.api+m.fallback)/m.total*1000)/10:0});
}
function metricsReset(){memMetrics=null;try{localStorage.removeItem(METRICS_KEY);}catch(e){}return metrics();}

/* ---- 个性化：错词 > 生词 > 收藏 ---- */
function personalWords(ctx){
  ctx=ctx||{};var pool=[];
  (ctx.wrongWords||[]).forEach(function(w){pool.push({w:String(w.es||w.w||w),src:'最近错词'});});
  (ctx.favorites||[]).forEach(function(w){pool.push({w:String(w.w||w),src:'生词收藏'});});
  var seen={};return pool.filter(function(x){if(!x.w||seen[x.w])return false;seen[x.w]=1;return true;}).slice(0,5);
}
var ROUTE_LABEL={dash:'仪表盘',flash:'单词卡片',pron:'发音训练',vocab:'词汇库',planner:'学习计划',grammar:'语法库',shadow:'跟读训练',refine:'外刊精炼',scene:'情景区',quiz:'题库测验',frases:'每日造句',writing:'写作练习',speaking:'口语话题',errors:'错题集',reading:'外刊阅读',siele:'SIELE专项',dele:'DELE专项',zhuan4:'西语专四',me:'我的'};
var GO_RULES=[[/错题|错了|复习错/,'errors'],[/口语|练说/,'speaking'],[/背单词|单词卡|闪卡|记单词/,'flash'],
[/词汇|生词|词库/,'vocab'],[/造句|每日一句/,'frases'],[/语法/,'grammar'],[/跟读|影子/,'shadow'],
[/发音|读音/,'pron'],[/写作|写作文/,'writing'],[/测验|刷题|题库/,'quiz'],[/siele|模考/i,'siele'],
[/dele/i,'dele'],[/专四/,'zhuan4'],[/情景区|文化地图|阿根廷/,'scene'],[/外刊精炼|精读/,'refine'],
[/外刊阅读|泛读/,'reading'],[/计划|日程/,'planner'],[/仪表盘|首页/,'dash'],[/个人中心|我的账户/,'me']];

/* ctx:{isGuest,aiOn,mascotName,lastRoute,topic:{id,route,title},wrongWords,favorites}
   返回含 nextTopic，聊天层存下供下一轮上下文。 */
function judge(text,ctx){
  ctx=ctx||{};var t=String(text||'').trim(),q=norm(t);
  var name=ctx.mascotName||root.__mascotName||'Tomás';
  function done(r){r.cost=r.cost==null?0:r.cost;track(r.kind,r);return r;}
  if(!t)return done({kind:'fallback',reply:'说一句吧，比如「去错题集」「今天学什么」。'});
  /* 身份/寒暄/情绪：本地免费，绝不转API */
  if(/你叫什么|你的名字|你是谁|叫什么名字|你叫啥|吉祥物叫/.test(t))
    return done({kind:'identity_local',reply:'我叫「'+name+'」，是你的吉祥物，陪你学西班牙语。¡Ánimo!',nextTopic:{id:'mascot-identity',route:'dash',title:'吉祥物身份'}});
  if(/^(你好|hola|在吗|早上好|晚上好|下午好)/i.test(t))
    return done({kind:'greeting_local',reply:'¡Hola! 我在。说「继续上次」「去错题集」「今天学什么」都能走，本地免费。',quick:['继续上次','去错题集','今天学什么']});
  if(/谢谢|感谢|gracias/i.test(t))
    return done({kind:'greeting_local',reply:'¡De nada! 不客气。想接着学就说「继续上次」。',quick:['继续上次','背单词']});
  if(/再见|拜拜|下次见/.test(t))
    return done({kind:'greeting_local',reply:'¡Hasta luego! 下次说「继续上次」我带你接上。'});
  if(/好累|不想学|学不会|崩溃|太难了/.test(t)){
    var pw0=personalWords(ctx);
    return done({kind:'personal_local',id:pw0.length?'errors':'frases',label:pw0.length?'错题集':'每日造句',
      reply:'累了不硬撑。先做一小轮：'+(pw0.length?'回炉错词 '+pw0.map(function(x){return x.w;}).join('、')+'。':'每日造句一句。')+'完成就停。'});
  }
  /* 上下文追问：那个呢/再详细/去那里/多少钱(承接话题) */
  var topic=ctx.topic||null;
  if(topic&&/^(那个呢|然后呢|再详细|详细点|展开说|去那里|去那|打开它|多少钱|怎么弄|怎么做)/.test(t)){
    var th=retrieve(topic.title||'',{topicId:topic.id,topK:1,minScore:1});
    if(/去那里|去那|打开它/.test(t)&&topic.route)
      return done({kind:'go',id:topic.route,label:ROUTE_LABEL[topic.route]||topic.title,contextUsed:true,
        reply:'好，去刚才说的「'+(topic.title||ROUTE_LABEL[topic.route])+'」。',nextTopic:topic});
    if(th.length)return done({kind:'rag_local',contextUsed:true,ragHits:th,id:th[0].route,label:th[0].title,
      reply:th[0].text,nextTopic:{id:th[0].id,route:th[0].route,title:th[0].title}});
  }
  /* 个性化推荐 */
  if(/今天学什么|推荐|复习什么|学什么好|先学啥/.test(t)){
    var pw=personalWords(ctx);
    if(pw.length)return done({kind:'personal_local',id:'errors',label:'错题集',
      reply:'按你的记录推荐：先回炉'+pw.map(function(x){return x.w+'（'+x.src+'）';}).join('、')+'，再每日造句一句。点下面去错题集。',
      personal:pw,nextTopic:{id:'study-review',route:'errors',title:'复习推荐'}});
    return done({kind:'personal_local',id:'flash',label:'单词卡片',
      reply:'暂无错词/生词记录（游客或新号）。先单词卡片热身，再每日造句。',nextTopic:{id:'study-today',route:'dash',title:'今天学什么'}});
  }
  /* 否定：不要去X 不跳转 */
  var neg=/不要|别去|不想去|不去/.test(t);
  /* 多意图：同时点名两个功能 -> 反问二选一 */
  var routesHit=[];
  GO_RULES.forEach(function(r){if(r[0].test(t)&&routesHit.indexOf(r[1])===-1)routesHit.push(r[1]);});
  var wantsGo=/^(去|打开|带我去|进入|我想去|我要去)/.test(t)||/带我|直达/.test(t);
  if(!neg&&routesHit.length>=2&&wantsGo)
    return done({kind:'clarify_local',reply:'你点了两个地方，先去哪个？',
      quick:routesHit.slice(0,3).map(function(id){return '去'+ROUTE_LABEL[id];}),options:routesHit.slice(0,3)});
  if(/继续|上次|接着学|续上/.test(t)&&!neg){
    var last=ctx.lastRoute||'';
    if(last&&ROUTE_LABEL[last]&&last!=='dash')
      return done({kind:'resume',id:last,label:ROUTE_LABEL[last],reply:'好，接着上次的「'+ROUTE_LABEL[last]+'」继续。'});
    return done({kind:'resume',id:'flash',label:'单词卡片',reply:'上次没留进度，先单词卡片热身。'});
  }
  if(/番茄|专注计时/.test(t)&&!neg)
    return done({kind:'scroll',id:'dash',label:'番茄钟',reply:'番茄钟在仪表盘，我带你滚过去。'});
  var hits=retrieve(t,{topicId:topic&&topic.id,topicRoute:topic&&topic.route});
  /* 明确跳转 */
  if(!neg&&wantsGo&&routesHit.length===1)
    return done({kind:'go',id:routesHit[0],label:ROUTE_LABEL[routesHit[0]],ragHits:hits,
      reply:'好，去「'+ROUTE_LABEL[routesHit[0]]+'」，本地直达不花积分。',
      nextTopic:hits.length?{id:hits[0].id,route:hits[0].route,title:hits[0].title}:topic});
  /* 规则/站内问题：知识命中且置信足够 -> 本地答；前二名太接近 -> 反问 */
  var explain=/为什么|区别|什么意思|怎么理解|讲讲|解释/.test(t);
  if(hits.length&&!explain){
    if(hits.length>1&&hits[0].score-hits[1].score<1&&hits[0].route!==hits[1].route&&t.length<=8)
      return done({kind:'clarify_local',ragHits:hits,reply:'你问的是「'+hits[0].title+'」还是「'+hits[1].title+'」？',
        quick:[hits[0].title,hits[1].title]});
    return done({kind:'rag_local',ragHits:hits,id:hits[0].route,label:hits[0].title,reply:hits[0].text,
      nextTopic:{id:hits[0].id,route:hits[0].route,title:hits[0].title}});
  }
  /* 听不懂/讲解类 -> 转API分流（游客/AI关本地兜底） */
  if(ctx.isGuest)
    return done({kind:'guest_local_only',ragHits:hits,id:(hits[0]&&hits[0].route)||'grammar',
      label:(hits[0]&&hits[0].title)||'语法库',
      reply:'游客只能用本地功能，登录并开AI开关后我才能细答（扣积分）。'+(hits.length?'先看这个：'+hits[0].text:'')});
  if(!ctx.aiOn)
    return done({kind:'api_off_fallback',ragHits:hits,id:(hits[0]&&hits[0].route)||'grammar',
      label:(hits[0]&&hits[0].title)||'语法库',
      reply:'这个问题要开上方AI开关我才能细答（会扣积分）。'+(hits.length?'站内资料先给你：'+hits[0].text:'不开的话先去相关页面找。')});
  return done({kind:'ask_api',cost:'api_token',ragHits:hits,billingNotice:BILLING,
    packed:assemble(t,hits,{mascotName:name}),reply:''});
}
function assemble(question,hits,ctx){
  ctx=ctx||{};var name=ctx.mascotName||'Tomás';
  var frag=hits.length?hits.map(function(h,i){return '['+(i+1)+']（'+h.title+'）'+h.text;}).join('\n'):'（无站内资料命中）';
  var system='你是Ánimo吉祥物「'+name+'」。中文为主，西语例句配中文。站内功能/积分/规则只能依据【站内资料】并标编号，资料没有就明说不确定，绝不编价格规则。积分只用中性句。\n【站内资料】\n'+frag;
  return{system:system,user:String(question||''),hitIds:hits.map(function(h){return h.id;}),
    routes:hits.filter(function(h){return h.route;}).map(function(h){return{id:h.route,title:h.title};})};
}
var api={judge:judge,retrieve:retrieve,assemble:assemble,metrics:metrics,metricsReset:metricsReset,
  personalWords:personalWords,KB:KB,BILLING:BILLING,version:'mascot-local-v2'};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
root.MascotLocalEngineV2=api;
})(typeof window!=='undefined'?window:globalThis);

