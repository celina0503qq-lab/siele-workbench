# 外刊精炼 · 自动化生成与推送指令

> **项目**: SIELE 西语备考工作台 — 外刊精炼模块  
> **仓库**: `celina0503qq-lab/siele-workbench`  
> **GitHub Pages**: `https://celina0503qq-lab.github.io/siele-workbench/`  
> **版本**: v6.0 (2026-12-27 · 新增「选题防重复附加层」（见文末「九、v6.0 选题防重复附加层」），承接 2026-12-25 定版交接《WorkBuddy 外刊防重复交接》：事故第30期 vs 第34期 A2 三王节同级同题材撞题（文本无抄袭、选题真重复）。本版五件事：①**三级标签判重**——判重以「子类+具体对象」为准，同级同题材🔴直接退回，仅大类相同不判重 ②**查重范围扩至近12期**（节日/时令题材回查近52期），查重对象含选题/标题/导语/正文/练习/生词/图说，不许只看上一期或标题 ③**指纹比对红黄绿**——关键词/实体/标题导语语义三项比对，标黄须换角度并写差异说明，不得直接交付 ④**撞题走备选池**（每级≥3题材）+连续3期同大类强制换类 ⑤**交付证据**——每期交付文件末尾附「查重记录」表，未附视为未完成交付；台账与运行时细则持久化于本仓 `.codebuddy/dedup-ledger.md` 与 `.codebuddy/dedup-rules.md`；特殊指令：第35期 A2 严禁三王节。`skills/siele-daily-refine-pack/SKILL.md` 同步升 v6.0；内容规范、门禁标准、出刊流程与其余规范不变）
> **版本**: v5.9 (2026-12-11 · 新增「证据门禁与暂存改道」（见六之九，检查项 74–79）：第 28/29/32 期复盘——门禁条文齐全但间歇未执行、无证据留档、直推公开仓无人拦。本版三件事：①**无证据＝未过**——分布/引文/来源/事实出处四门禁的脚本输出与核准记录必须写入暂存 `meta.json` 的 `gates` 证据字段，缺字段或计数不达标一律视为门禁未过、禁止交付（§6.41–6.42）②**扩写事实逐条出处＋覆盖机检**——正文可核事实逐条登记出处，来源原文没有的另附出处链接，无出处删改，强特征扫描未覆盖非空＝未过（§6.41）③**落点改道私密暂存＋上架反算**——产物不再直推公开仓，改推私密仓 `ai-handoff` 的 `siele-refine-staging/<date>/`（真实文件名四件＋meta.json），Miky 反算复核后同步上云（meta 自报不作唯一依据）；期号/幂等读上架登记、双写看登记机器开关（§6.42）。仓库 `skills/siele-daily-refine-pack/SKILL.md` 同步升 v5.9；内容规范、门禁标准与执行顺序、音频口径不变)
> **版本**: v5.8 (2026-12-06 · 新增「音频生产」（见六之八，检查项 71–73），把音频口径首次定版入指令本体：①**微软 edge-tts 音色（Dalia/Elvira）停用**，不得用于任何新生产 ②**新录音只用授权干净音色**，许可证要求署名者必须先报站长点头才许用（署名必问，见 §6.39）③**精炼音频现为试产期**：按《精炼音频试产交接词》试产一期、Miky 验收后由站长决定是否恢复常态生产，自动化不得自行恢复旧音色生产 ④**SIELE 专项听力音频另有替换口径**（见 ai-handoff《音频线新口径交接稿》，本指令不展开）；仓库 `skills/siele-daily-refine-pack/SKILL.md` 同步升 v5.8 浓缩收录；门禁一至七、执行顺序与其余规范不变)
> **版本**: v5.7 (2026-12-06 · 新增「内容质量定版」（见六之七，检查项 64–70），承接 v5.6 卷首挂账的五维度全审阈值细则：全审＋方舟全量复核（806 题）＋难词难度验真（839 条）结论已出，本版把其中七项定版为可执行条款——①**词表定性**（WORDS＝本期主题生词、须出自当期原文、文外词机检拦截，见 §6.31）②**跨段题解析逐段标号**（见 §6.32）③**难题真难判定**（B1/B2 每级至少 1–2 道真难题，附真难/假难判定口径，见 §6.33）④**难词难度门槛**（收词先过难度关，术语搭配义超出字面者不许误杀，见 §6.34）⑤**同根派生算重叠**（收一边须在解析讲清区别，见 §6.35）⑥**来源名与链接双核准**（与正文对不上不许挂，见 §6.36）⑦**解析详细度量化**（定位引文＋为什么对＋主要干扰项为什么错，缺一算薄、薄解析不许交付，见 §6.37）；仓库 `skills/siele-daily-refine-pack/SKILL.md` 同步升 v5.7 浓缩收录；门禁一至七与执行顺序不变)
> **版本**: v5.6 (2026-12-06 · 新增「核验层补强」（见六之六，检查项 53–63）：v5.5 三门禁只核「形」，本版补齐核「义」的一层——④西语语法/拼写机检 ⑤中西翻译对照核查 ⑥答案独立验算 ⑦词表出处机检，四项均为发布前拦截项；另有三项口径强化：数量断言改**真拦截**（失败即停推、不得以任何理由跳过，见 §6.25）、栏目名定版**「本期主题生词 · N 个」**（N 为本期实数，废止「高频词」栏目名，见 §6.26）、跨期去重（与近 8 期比对，见 §6.27）；并立**独立复核原则**（见 §6.28）。**2026-12-06 补丁（经 DeepSeek 官方 Pro 核验后修订，版本号仍 v5.6）**：独立复核改为**最小可行定义**（全新会话＋仅注入核验所需数据＋不注入生成记录；脚本期望值只读规范版本文件、不得写死，见 §6.28）；**门禁执行顺序定死**（见六之六卷首）；删除语法机检「不可用改通读替代」的后门（不可用＝显式报错停刊，见 §6.21）；出处机检改 **lemmatizer 优先、规则兜底**并扩及 hardWords（见 §6.24）；跨期去重取消主观豁免、保留须三条件齐（见 §6.27）；补 hardWords 出处、题干原文粘合度与补推期校验定义（见 §6.23/§6.24/§6.29）。五维度全审的阈值类细则（题干歧义、解析详细度等量化标准）待全审报告后以补丁并入本节，本版先立框架与硬拦截；仓库 `skills/siele-daily-refine-pack/SKILL.md` 同步升 v5.6 浓缩收录；触发与内容规范其余不变)
> **版本**: v5.5 (2026-12-06 · 新增「发布三门禁」（见六之五，检查项 49–52）：①引文逐字校验 ②答案分布校验 ③词条自洽校验，均为发布前拦截项；仓库 `skills/siele-daily-refine-pack/SKILL.md` 同步对齐双班查岗口径并浓缩收录三门禁；触发与内容规范其余不变)
> **版本**: v5.4 (2026-10-01 · 触发时刻调整：08:00 → 09:00 → **双班查岗**——辞秋侧每天 08:30 + 本机侧每天 20:00，两班互为兜底（用户要求），幂等自愈机制与内容规范不变；自动化任务改用 v5.2 完整版 prompt 为运行时唯一权威)
> **版本**: v5.2 (2026-09-13 · 新增「幂等漏触发自愈与补推」机制（以产物存在性为裁判）+ 修正触发描述（业务周期仍为每 7 天出刊一期，实际触发为每天 08:00 一次）+ 明确「日期 = 最近一个周五」不再等于触发当天 + 删除过期期号预告 + 补齐检查项 46/47)

> **版本优先级（重要）**：本文档含历史版本记录（v4.2/v4.3/v4.4/v4.5 章节）。**当历史记录中的数字或规则与正文现行规范冲突时，一律以当前版本 v6.0 为准**。**本文档与 WorkBuddy 自动化任务的 prompt 冲突时，以任务 prompt 为准**（prompt 为运行时唯一权威来源，本文档为详细实现参考）。执行生成任务时，优先读「六之四（v4.4/v4.5）」、本节头部约束与下方调度安排，历史章节仅作背景参考。

---

## 〇、调度安排与漏触发自愈（重要）

> **业务出刊频率：每 7 天一期，日期取周五**（亚洲/上海时区）
> **实际触发频率：每天两班查岗——辞秋侧 08:30（`0 30 8 * * *`）+ 本机侧 20:00（`0 0 20 * * *`）**（用于幂等漏期自愈检查；v5.4 起两班互为兜底，均避开午夜边界抖动）**推送分工（2026-12-06 站长定版）：日常出刊推送由辞秋侧执行；Glimmer 负责补漏查（本机侧 20:00 班），发现漏推时由 Glimmer 直接执行补推兜底、不止报告；Miky 不参与推送。**
> **v5.1 变更（2026-09-13）**：新增「漏触发自愈与补推」机制；明确「日期 = 最近一个周五」；修正此前把触发频率与出刊频率混写的问题。
> **v4.3 变更（2026-08-16）**：B1 段落 ≥18 段、B2 段落 ≥20 段、B2 难题 ≥4/8、B1/B2 难词含详细分析字段。**自第 14 期（2026-08-20）起生效。**

### 0.1 漏触发自愈与补推（v5.1 新增 · 每次执行前必做）

由 WorkBuddy 自动化任务 `siele-v3`（id=5100839）触发。**因历史多次出现漏触发**（第16期迟 47 小时、第19期漏触发 69 小时），平台侧已将触发频率加密为**每天固定时刻查岗（v5.4 起两班：辞秋侧每天 08:30 为日常推送班 + 本机侧每天 20:00 为 Glimmer 补漏查班，发现漏推由 Glimmer 直接补推）**，并在任务 prompt 开头内置**幂等自愈检查块**。**执行任何生成动作之前，必须先完成以下自愈判定**：

1. 用 GitHub API 读取**线上** `refine_data.js`（**须绕开缓存**：加 `Cache-Control: no-cache` 或比对最新 commit 时间），取所有 `issue` 的最大值记为 `MAX_ISSUE`，并取最新一期日期 `LATEST_DATE`（必为周五）。
2. 计算**目标日期** `TARGET = LATEST_DATE + 7 天`（下一个应出的周五）。
3. **幂等判定（关键，取代旧的日期公式）**：检查 `articles/data/<TARGET>.js` 是否已存在、`REFINE_PACKS` 中是否已有 `date == TARGET` 的条目。**已存在 → 一律视为已推送，直接静默结束**。
   - 为何不用「`floor((今天−LATEST_DATE)/7)` 推期数」：该公式依赖「读取到的是最新数据」，若因缓存读到旧版本，会把已推的期误判为待补推，造成**重复推送**。以「产物是否存在」为裁判则天然幂等。
4. **仅当 `TARGET` 已过期未推（今天 ≥ TARGET 且产物不存在）时**才进入出刊流程：
   - 补推第 `K` 期（`K` 从 `MAX_ISSUE+1` 递增到 `SHOULD`）的日期 **= `LATEST_DATE` + 7 × (`K` − `MAX_ISSUE`) 天**（必落在周五，须核对），**不得挪到实际执行日**；
   - 期号必须从 `MAX_ISSUE+1` **连续递增、不得跳号**，全部补完为止；
   - **多期补推时各期选题必须互不重复**，并避开线上已有期次用过的来源文章；
   - 补推同样须走完整的生成 + 四重验证 + 4 文件推送流程，规范与正常期完全一致。
5. **期号一律实时读取线上计算**，禁止照抄本文档、`REFINE_PACKS` 本地副本或上一轮对话中的期号。
6. **前置异常处理**：若第 1 步的 GitHub API 读取失败（token 失效 / DNS 不通 / 404），必须重试至少 3 次或改用 WebFetch；**仍失败则立即终止并显式报告「自愈检查失败」，绝不允许静默结束**——静默结束会把真实漏期误判为无需出刊。

> **v5.9 落点改道**：自 v5.9 生效起，期号/幂等读源与推送落点按 §6.42 执行（上架登记＋私密暂存，公开仓不再直推）；本节旧读源口径仅在双写观察窗内作双写目标参照。

**为什么这么设计**：单次触发一旦被调度器错过，旧机制下会整周静默跳过且无任何报警。加密触发 + 幂等判定 + 补推规则三者组合后，任何一期漏触发都会在 ≤2 天内被 Glimmer 补漏查发现、并由 Glimmer 直接执行补推补齐，且不会重复推送。

### 0.2 调度参数

- **出刊周期**：每 7 天一期，**日期 = 最近一个周五**（不是触发当天）
- **触发参数**：每天两班查岗——辞秋侧 `0 30 8 * * *`（08:30）+ 本机侧 `0 0 20 * * *`（20:00）（Asia/Shanghai），WorkBuddy 任务 `siele-v3`（id=5100839）与辞秋侧新建任务；**分工：日常推送归辞秋侧执行，补漏查与漏推补推归 Glimmer（发现漏推直接执行推送），Miky 不参与推送**
- **平台调度能力限制（实测）**：WorkBuddy 的 `recurring` 类型会忽略 `INTERVAL`/`BYDAY`（归一为每天固定时刻），`interval` 类型只接受 `FREQ=HOURLY` 且 `INTERVAL∈[1,23]`。**因此「每 N 天」无法表达，只能用「每天固定时刻 + 幂等自愈」实现等效效果**
- **勿用日字段 `*/N` 表达「每隔 N 天」**：标准 cron 中日字段 `*/7` = 每月 1/8/15/22/29 日，`*/4` = 每月 1/5/9/13/…，**均非「每隔 N 天」**。历史上 v4.5 期因 `*/4` 语义歧义导致 8-28 漏触发。**v5.2 起不再尝试表达「每 N 天」**，改为每天固定时刻查岗 + 幂等判定（见 §0.1），从根本上绕开该语义陷阱。
- **期号连续性**：严格遵守「在线读取 `refine_data.js` 最大 `issue` + 1」，按实际推送次数递增
- **手动触发**：如需手动补推某一期，可临时创建 once 任务或手动执行生成流程（仍须遵守 v4/v5/v5.1 全部安全规则）
- **历史沿革**：v4.3（2026-08-13 起）由周一周四改为每 4 天按间隔触发 → v5.0（2026-08-29）调整为每 7 天（每周五）→ v5.1（2026-09-13）加自愈检查（每 2 天触发）→ v5.2（2026-09-13）自愈升级为**幂等版**，触发定为**每天 08:00**（平台不支持「每 N 天」）→ v5.3（2026-10-01）触发时刻调整为**每天 09:00**（用户要求）→ v5.4（2026-10-01 晚）改为**双班查岗**：辞秋侧每天 08:30 + 本机侧每天 20:00，两班互为兜底（用户要求）

---

## 一、模块概述

"外刊精炼"是西语 SIELE 备考工作台的定期推送模块（每 7 天更新一期），每期包含：

| 组成部分 | 数量 | 说明 |
|---|---|---|
| 主题生词（WORDS） | **15 个** | 生活/职场/时事主题，含音标、释义、例句（中西双语）、记忆提示；栏目名定版「本期主题生词 · N 个」（N＝本期实数，见 §6.26），废止「高频词」栏目名 |
| A1 精读 | **10 段** | 入门级，陈述式现在时为主，5 道阅读理解题 |
| A2 精读 | **10 段** | 基础级，现在完成时/简单过去时，5 道阅读理解题 |
| B1 精读 | **≥18 段** | 进阶级，虚拟式+条件式+复合句，8 道阅读理解题 |
| B2 精读 | **≥20 段** | 高级，议论文体+学术词汇，8 道阅读理解题（其中 ≥4 题为难题） |

每篇文章附带：原文链接、DELE 考点分析、难词清单（含释义）、**课后习题持久化 + 笔记功能**。

### 1.1 Quiz 持久化与云同步（v3 新增）

所有做题记录和笔记通过 `localStorage` 持久化，并通过工作台 `admin.html` 的云同步功能跨设备同步。

**存储键**: `swa_quiz_v1`

**数据结构**:
```json
{
  "version": 1,
  "updatedAt": "2026-08-10T...",
  "quizzes": {
    "2026-08-10": {
      "a1": {
        "totalQuestions": 5,
        "attempts": [
          {
            "id": "timestamp-base36",
            "timestamp": 1723300000000,
            "answers": [
              { "idx": 0, "chosen": 2, "correct": 2 },
              { "idx": 1, "chosen": 1, "correct": 3 }
            ],
            "score": 1,
            "total": 5,
            "completed": false
          }
        ],
        "notes": "用户笔记内容",
        "notesTs": 1723300000000
      },
      "a2": { },
      "b1": { },
      "b2": { }
    }
  }
}
```

**关键规则**:
- Level key **必须全小写**（`a1`/`a2`/`b1`/`b2`），工作台内置页面和独立 HTML 页面共用同一存储键，大小写不一致会导致数据不互通
- `attempts[0]` 始终是最新一次尝试；重新做题时旧 attempt 标记 `completed: true`，新 attempt 插入数组头部
- `notesTs` 是笔记的时间戳，用于云同步合并冲突解决（取较新版本）
- 独立 HTML 页面的 `QuizData` 对象和工作台内置页面的 `RefineQuizDB` 对象都使用同一个 `swa_quiz_v1` 键

---

## 二、一键生成指令

当用户说「生成 X 月 X 号的外刊精炼」或类似指令时，按以下步骤执行：

### 第 1 步：确认日期和主题

询问用户或自行确定：
- **日期**（格式 `YYYY-MM-DD`）
- **星期几**（中文：一/二/三/四/五/六/日）
- **期号**（递增，查看 `refine_data.js` 中最大 issue + 1）
- **4 个主题方向**（A1 生活场景 → A2 文化/社会 → B1 经济/科技趋势 → B2 深度分析/争议话题）

### 第 2 步：生成数据 JS 文件

输出文件：`articles/data/<date>.js`

数据格式：
```javascript
window.__REFINE_DATE__ = "YYYY-MM-DD";
window.WORDS = [
  {
    lema: "xxx",
    ipa: "[...]",
    pos: "m./f.",
    significado: "中文释义",
    ejemplo_es: "西班牙语句子",
    ejemplo_zh: "中文翻译",
    tip: "记忆提示（含DELE考点、易混淆辨析等）"
  },
  // ... 共 15 个
];

window.ARTICLES = {
  a1: {
    paragraphs: [
      { es: "西语句子", zh: "中文翻译" },
      // ... 10 段
    ],
    dele: "A1 考点：<b>语法点</b>说明...",
    hardWords: [
      { w: "难词", m: "中文释义" },
      // ... 5 个（A1/A2 仅需 w + m）
    ],
    quiz: [
      { q: "¿Pregunta en español?", opts: ["Opción A", "Opción B", "Opción C", "Opción D"], ans: 0, es: "解析（西语，含 párrafo N 与原文引用）", zh: "解析（中文，含原文第 N 段与原文引用）" },
      // ... 5 题（B1/B2 为 8 题）。题干 q 和选项 opts 必须纯西语（见 6.13）
    ]
  },
  a2: { /* 同上结构，10段/5题 */ },
  b1: {
    paragraphs: [ /* ... ≥18 段 */ ],
    dele: "...",
    hardWords: [
      // B1/B2 难词需详细分析：增加 ejemplo（西语例句）和 analisis（详细分析）字段
      {
        w: "难词",
        m: "中文释义",
        ejemplo: "包含该难词的西语例句（来自原文或补充）",
        analisis: "详细分析：词源/词根词缀、常见搭配、语法行为（性数变化/变位/格）、语境义辨析、DELE 考查角度、易混淆词对比等（至少 2-3 句话）"
      },
      // ... B1/B2 各 8–10 个难词（v4.4，见 6.14，不再是 6 个）
    ],
    quiz: [ /* ... 8 题 */ ]
  },
  b2: { /* 同上结构，≥20段/8题（≥4题难题）；hardWords 含详细分析字段 */ }
};
```

**重要约束**：
- JS 文件中的 `zh` 值如果包含中文引号 `""`，必须转义为 `\u201C` / `\u201D`
- 文件保存后必须用 `node -e "new Function(fs.readFileSync(...))"` 验证语法通过
- 数据内容必须用 `vm.runInNewContext` 验证：15 WORDS + A1(10p/5q) + A2(10p/5q) + B1(≥18p/8q) + B2(≥20p/8q)（**v5.6 起以上数量断言为真拦截：任一失败即禁止推送、不得以任何理由跳过，见 §6.25**）
- **B1/B2 hardWords 详细分析字段验证**：B1/B2 的每个 hardWords 项必须包含 `ejemplo`（西语例句）和 `analisis`（详细分析）字段
- **题干/选项纯西语验证（v4.4）**：用正则 `[\u4e00-\u9fff]` 断言所有等级的 `quiz[].q` 和 `quiz[].opts[]` **不含任何中文字符**；`es`/`zh` 允许中文但须含段落号（`párrafo N` / `原文第 N 段`）
- **B1/B2 难词数量验证（v4.4）**：断言 `b1.hardWords.length` 和 `b2.hardWords.length` **各在 8–10 之间**（不是 ≥6）
- **发布三门禁（v5.5）**：引文逐字、答案分布、词条自洽三项校验为**发布前拦截项**（详见六之五），并入四重验证的数据完整性校验一并执行，**任一不过禁止推送**
- **核验层补强（v5.6）**：语法/拼写机检、中西翻译对照、答案独立验算、词表出处机检四项同为**发布前拦截项**（详见六之六），并入四重验证一并执行，**任一不过禁止推送**；核验步的独立性要求见 §6.28，**各门禁执行顺序见六之六卷首（定死、不得调换）**

### 第 3 步：生成独立 HTML 页面

输出文件：`articles/<date>.html`

**使用 v3 模板**（参考 2026-08-06 至 2026-08-09 任意一期），关键特征：

1. **数据内联**：WORDS 和 ARTICLES 数据直接写在 `<script>` 标签中，不引用外部 JS
   - 早期（08-02~05）使用外部 `articles/data/<date>.js` + `loadRefineData()` 动态加载
   - v2+（08-06 起）改为数据内联，独立页面不再依赖外部 JS 文件
   - **新生成页面一律使用内联模式**；外部 data JS 文件仅在工作台内置页面 `index.html` 中通过 `loadRefineData()` 使用
2. **CSS 必须包含**：
   - CSS 变量体系（`--brand`, `--a1`~`--b2`, `--es-bg`, `--zh-bg` 等）
   - 段落语言标签 `.lang-tag`（ES / ZH 色块）
   - 原文链接按钮化 `.source-cta`（实心彩色按钮）
   - 高亮词后标记 `hl::after`（✦ 菱形符号）
   - DELE 考点渐变背景（紫色渐变）
   - Quiz 解析渐变背景（黄色渐变）
   - 提交按钮 disabled 态
   - 中文字体栈（`PingFang SC`, `Microsoft YaHei`）
   - 响应式 `@media (max-width: 720px)`
   - **Quiz 持久化控件样式**（`.quiz-controls`, `.quiz-reset-btn`, `.quiz-notes-btn`, `.quiz-history` 等）
3. **HTML 结构必须包含**：
   - 目录含各等级"阅读"和"习题"独立锚点
   - 快速跳转分区（阅读 + 习题分别跳转）
   - **Quiz 控件区**（重新做题、历史记录、笔记区按钮）
4. **JS 渲染必须包含**：
   - `renderVocab()` — 词汇卡片含 释义/例句/翻译/记忆提示 标签
   - `renderArticle(key)` — 段落含 ES/ZH 语言标签
   - `highlightWords(text, words)` — 使用 `\b` 词边界，含 `title` tooltip
   - `esc(s)` — HTML 转义
   - Quiz 交互：`onclick` 方式绑定，含正确/错误状态和双语解析
   - **错题自动记录**：答错时调用 `autoLogLowScore('refineQuiz', { level, question, correct, chosen })`（如存在该函数）
   - **`QuizData` 对象**（见下方 2.1 节）

> **注意**：旧版页面（v1/v2）若缺少 QuizData 持久化功能，可用 `devext/patch_quiz_persistence.py` 批量打补丁。该脚本通过 4 个锚点（`</style>` 插入 CSS、词汇数据标记前插入 QuizData、quiz block 替换为 `bindQuizInteraction` + `renderQuizControls`、`forEach(renderArticle)` 后插入恢复逻辑）注入代码。新生成页面应直接在模板中包含这些功能，不依赖补丁。

### 2.1 QuizData 对象（独立 HTML 页面）

每个独立 HTML 页面必须包含 `QuizData` 对象，实现以下方法：

```javascript
const QuizData = {
  STORAGE_KEY: 'swa_quiz_v1',
  load() { /* 从 localStorage 读取 swa_quiz_v1，返回 {version,updatedAt,quizzes:{}} */ },
  save(data) { /* 写入 localStorage，设置 updatedAt = ISO 时间 */ },
  getDate() { /* 从 document.title 提取日期 */ },
  getRecord(date, level) { /* 获取 {totalQuestions, attempts, notes} */ },
  recordAnswer(level, idx, chosen, isCorrect) { /* 记录答题，自动创建/更新 attempt */ },
  restoreQuizUI(date, level) { /* 页面加载时恢复答题状态（选项高亮、成绩、解析） */ },
  doResetQuiz(level) { /* 重置 UI + 标记旧 attempt 完成 */ },
  toggleNotes(level) { /* 切换笔记区显示 */ },
  saveNotes(level) { /* 保存笔记到 quizzes[date][level].notes + notesTs */ }
};
```

**初始化调用**（在 `renderArticle` 之后）：
```javascript
// 恢复已保存的答题状态
QuizData.restoreQuizUI(date, level);
// 渲染 quiz 控件（重新做题、笔记等）
renderQuizControls(level);
// 绑定 quiz 交互
bindQuizInteraction(level);
```

**提交答案时**：
```javascript
submit.onclick = function() {
  // ... 现有判定逻辑 ...
  QuizData.recordAnswer(level, idx, chosen, isCorrect);
};
```

### 第 4 步：生成 DOCX 文件

输出文件：`articles/<date>.docx`

使用 `python-docx` 库生成，包含：
- 标题 + 副标题（日期/期号/主题）
- 15 个主题生词（含音标、释义、例句、提示；DOCX 内栏目名同用「本期主题生词 · N 个」，见 §6.26）
- 4 篇分级文章（中西双语对照）
- DELE 考点 + 难词清单
- **B1/B2 难词清单含详细分析**：每个难词除释义外，增加西语例句（ejemplo）和详细分析（analisis）行
- 阅读理解题（题目 + 选项 + 答案 + 解析）

### 第 5 步：更新索引文件

更新 `refine_data.js`，在 `window.REFINE_PACKS` 对象最前面插入新日期条目：

```javascript
"YYYY-MM-DD": {
  date: "YYYY-MM-DD",
  weekday: "X",
  issue: N,
  theme: "A1主题 · A2主题 · B1主题 · B2主题",
  sources: [
    { level: "A1", source: "来源名", sourceUrl: "https://...", topic: "文章主题" },
    { level: "A2", source: "来源名", sourceUrl: "https://...", topic: "文章主题" },
    { level: "B1", source: "来源名", sourceUrl: "https://...", topic: "文章主题" },
    { level: "B2", source: "来源名", sourceUrl: "https://...", topic: "文章主题" }
  ]
},
```

### 第 6 步：推送到 GitHub

**执行方**：本步由当班执行方执行——日常期由辞秋侧推送；补推期由 Glimmer 在补漏查发现漏推后直接执行本步推送。Miky 不参与推送。

**只用 GitHub Contents API 直连推送，不要用 `gh` CLI、不要用 fine-grained PAT。**（第 14 期实测：fine-grained PAT 只有只读权限、`gh` OAuth 失效，均会返回 403。）

**Token 获取（禁止明文写进命令/URL）**：优先从 `~/.config/gh/hosts.yml` 的 `github.com.oauth_token` 字段读取（该 token 有 `contents:write` 权限，第 14 期已验证可用）；其次从环境变量 `GH_TOKEN` 读取。**严禁把 token 值硬编码进脚本、git remote URL 或 commit message。**

```python
# /tmp/push.py —— 从 gh hosts.yml 读 token + Contents API PUT
import subprocess, json, base64, yaml, sys

with open("/root/.config/gh/hosts.yml") as f:
    TOKEN = yaml.safe_load(f)["github.com"]["oauth_token"]
# 若 hosts.yml 无 token，回退到环境变量
TOKEN = TOKEN or __import__("os").environ.get("GH_TOKEN", "")
assert TOKEN, "未找到可用 GitHub token"

API = "https://api.github.com"
RESOLVE = ["--resolve", "api.github.com:443:140.82.121.5"]  # 必须，否则 TLS 失败

def get_sha(path):
    r = subprocess.run(["curl","-s","-H",f"Authorization: token {TOKEN}",
        "-H","Accept: application/vnd.github+json",*RESOLVE,
        f"{API}/repos/celina0503qq-lab/siele-workbench/contents/{path}"],
        capture_output=True, text=True)
    d = json.loads(r.stdout)
    return d.get("sha")

def put(path, msg):
    content = open(f"/workspace/siele-workbench/{path}","rb").read()
    b64 = base64.b64encode(content).decode()
    payload = {"message": msg, "content": b64, "branch": "main"}
    sha = get_sha(path)
    if sha:
        payload["sha"] = sha  # 更新已有文件必须带 sha，否则 409
    r = subprocess.run(["curl","-s","-X","PUT","-H",f"Authorization: token {TOKEN}",
        "-H","Accept: application/vnd.github+json","-H","Content-Type: application/json",
        *RESOLVE,"-d",json.dumps(payload),
        f"{API}/repos/celina0503qq-lab/siele-workbench/contents/{path}"],
        capture_output=True, text=True)
    d = json.loads(r.stdout)
    assert "content" in d, f"推送 {path} 失败: {d.get('message')}"
    print(f"✅ {path} -> {d['content']['sha'][:12]}")

for p in ["articles/data/<date>.js", "articles/<date>.html",
          "articles/<date>.docx", "refine_data.js"]:
    put(p, f"add: <date> 外刊精炼 第N期")
```

**必须上传的文件清单（4 个，缺一不可）**：
1. `articles/data/<date>.js`（内置页正文数据源）
2. `articles/<date>.html`（独立页）
3. `articles/<date>.docx`（Word 文档）
4. `refine_data.js`（索引 + 内置页来源元数据；**漏推会导致内置页来源仍指向旧文章，第 14 期已踩坑**）

**推送后逐文件回读校验**：用 `get_sha` 后再 `GET raw` 回读每个文件，确认线上内容（尤其 `refine_data.js` 的 `sources[].sourceUrl`）已更新、无 `Japan` 等旧来源残留，再等 Pages 构建。

推送完成后，GitHub Pages 会自动构建（约 1-2 分钟）。

---

## 三、工作台内置页面 Quiz 持久化

工作台主页面 `index.html` 中的外刊精炼模块也内置了 quiz 持久化功能，使用 `RefineQuizDB` 对象（与独立页面的 `QuizData` 对等），共用 `swa_quiz_v1` 存储键。

### 3.1 RefineQuizDB 对象

```javascript
const RefineQuizDB = {
  STORAGE_KEY: 'swa_quiz_v1',
  load() { /* 同 QuizData.load() */ },
  save(data) { /* 同 QuizData.save() */ },
  recordAnswer(date, level, qIdx, chosen, correct, totalQuestions) { /* 记录答题 */ },
  getAttempts(date, level) { /* 获取全部 attempts */ },
  getLatestAttempt(date, level) { /* 获取最新 attempt */ },
  resetQuiz(date, level) { /* 标记当前 attempt 完成 */ }
};
```

### 3.2 关键函数

- `window.submitRefineQuiz(levelKey, qIdx)` — 提交答案后调用 `RefineQuizDB.recordAnswer()`，同时调用 `autoLogLowScore('refineQuiz', ...)` 记录错题
- `window.restoreRefineQuizUI(levelKey, attempt)` — 页面渲染后恢复答题状态
- `window.redoRefineQuiz(levelKey)` — 重新做题（保留历史）
- `window.toggleRefineQuizHistory(levelKey)` — 查看/折叠历史记录
- `window.bindRefineQuizClicks()` — 为所有 quiz 选项绑定 click 事件
- `window.bindRefineSpeaks()` — 绑定单词/段落/全文发音按钮

### 3.3 renderRefineBody Wrapper Hook

工作台内置页面通过 wrapper 模式 hook 渲染时机：

```javascript
const _origRenderRefineBody = renderRefineBody;
window.renderRefineBody = async function() {
  await _origRenderRefineBody.apply(this, arguments);
  setTimeout(() => {
    window.bindRefineQuizClicks();   // 绑定 quiz 选项点击
    window.bindRefineSpeaks();        // 绑定发音按钮
    // 恢复已保存的答题状态
    if (typeof RefineQuizDB !== 'undefined' && currentRefineDate) {
      const lvs = currentRefineLevel ? [currentRefineLevel] : ['A1','A2','B1','B2'];
      lvs.forEach(lv => {
        var att = RefineQuizDB.getLatestAttempt(currentRefineDate, lv.toLowerCase());
        if (att && att.answers && att.answers.length > 0)
          window.restoreRefineQuizUI(lv.toLowerCase(), att);
      });
    }
  }, 0);
};
```

### 3.4 TTS 发音功能

工作台内置页面包含完整的 TTS 发音体系（独立 HTML 页面可选实现）：

| 功能 | 函数 | 说明 |
|------|------|------|
| 单词/例句发音 | `_bindRefineWordSpeak()` | 点击 🔊 按钮朗读单个单词或例句 |
| 段落发音 | `_bindRefineParaSpeak()` | 点击段落旁 🔊 按钮朗读该段 |
| 全文通读 | `_bindRefinePlayAll()` | ▶ 按钮逐段朗读全文，段间 0.5s 间隔 |
| 跟读评分 | `_bindRefineScore()` | 🎤 录音后对比评分（需 Web Speech API） |
| 语速控制 | `_bindRefineRate()` | 1.0x / 0.7x 慢速 / 0.5x 特慢 |

状态管理：`window.__refineSpeakRate`（每等级语速）、`window.__refineSpeakQueue`（通读队列，可 cancel）

### 3.5 笔记系统

工作台内置页面的笔记通过 `_getRefineNote(noteKey)` / `_setRefineNote(noteKey, text)` 函数读写，数据存储在 `swa_quiz_v1` 的 `quizzes[date][level].notes` 字段（不再使用独立的 `refine_notes_v1` 键）。

启动时自动迁移旧 `refine_notes_v1` 数据到 `swa_quiz_v1`。

### 3.6 Level Key 规范

> **重要**：所有 level key 必须使用小写（`a1`/`a2`/`b1`/`b2`）

| 来源 | 正确写法 | 错误写法 |
|------|----------|----------|
| 独立 HTML 页面 QuizData | `a1` (小写) | ~~`A1`~~ |
| 工作台 RefineQuizDB | `a1` (小写) | ~~`A1`~~ |
| swa_quiz_v1 JSON 键 | `a1` (小写) | ~~`A1`~~ |

不一致会导致云同步时同一日期同一等级的数据被当作不同条目，无法互通。

---

## 四、云同步机制

### 4.1 admin.html 云同步流程

工作台 `admin.html` 的 `serializeCloud()` / `mergeData()` 负责云同步：

1. **上传** (`serializeCloud()`)：将 `swa_quiz_v1` 的全部内容（含做题记录和笔记）打包到云端 JSON
2. **下载** (`mergeData()`)：拉取云端数据，通过 `mergeQuizzes()` 合并到本地
3. **写回** (`saveQuizDataToLocal()`)：将合并后的数据写回 `swa_quiz_v1`

### 4.2 mergeQuizzes 合并逻辑

```javascript
function mergeQuizzes(localQ, remoteQ) {
  // 按 date → level 遍历
  // attempts: 按 attempt.id 去重合并，按 timestamp 降序排列
  // notes: 按 notesTs 时间戳取较新版本
  //   - 内容相同 → 取任意
  //   - 一端为空 → 取非空端
  //   - 两端都有 → 取 notesTs 更大的
}
```

### 4.3 支持的云同步 Provider

| Provider | 说明 |
|----------|------|
| GitHub Gist | 全球通用，需要 PAT（gist 权限） |
| Gitee 代码片段 | 国内访问快，推荐 |
| 腾讯云 CloudBase | 账号体系同源 |
| JSONBin.io | 配置最简单 |

---

## 五、模板升级检查清单

旧版 HTML 升级到 v3 模板时，必须逐项检查：

| # | 检查项 | 类别 |
|---|---|---|
| 1 | 数据内联（非外部 JS 引用） | 架构 |
| 2 | `--es-bg` / `--zh-bg` 段落背景色 | CSS |
| 3 | `.lang-tag` ES/ZH 语言标签 | CSS |
| 4 | `.source-cta` 原文链接按钮化 | CSS |
| 5 | `hl::after` 高亮词 ✦ 标记 | CSS |
| 6 | `.dele-points` 渐变背景 | CSS |
| 7 | `.quiz-explain` 渐变背景 | CSS |
| 8 | `quiz-submit:disabled` 状态 | CSS |
| 9 | `.quiz-score.partial` 状态 | CSS |
| 10 | 中文字体栈 PingFang SC | CSS |
| 11 | 标题 letter-spacing | CSS |
| 12 | 目录含 quiz 独立锚点 | HTML |
| 13 | 快速跳转分区（阅读/习题） | HTML |
| 14 | 词汇卡标签头（释义/例句/翻译） | JS |
| 15 | hardWords title tooltip + B1/B2 详细分析字段渲染 | JS |
| 16 | `\b` 词边界匹配 | JS |
| 17 | **QuizData 对象 + STORAGE_KEY: 'swa_quiz_v1'** | JS |
| 18 | **renderQuizControls(level) 控件渲染** | JS |
| 19 | **bindQuizInteraction(level) 交互绑定** | JS |
| 20 | **restoreQuizUI 页面加载恢复** | JS |
| 21 | **recordAnswer 提交后持久化** | JS |
| 22 | **doResetQuiz 重新做题功能** | JS |
| 23 | **toggleNotes + saveNotes 笔记持久化** | JS |
| 24 | **Level key 全小写（a1/a2/b1/b2）** | JS |
| 25 | **sourceUrl 返回 HTTP 200（非首页/列表页）** | 数据 |
| 26 | **sourceUrl 不可编造，无可用链接时留空** | 数据 |
| 27 | **错题自动记录 autoLogLowScore('refineQuiz', ...)** | JS |
| 28 | **renderRefineBody wrapper hook（绑定+恢复）** | 架构 |
| 29 | **TTS 发音按钮绑定（单词/段落/全文）** | JS |
| 30 | **数据内联模式（非外部 JS 引用）** | 架构 |
| 31 | **B1 段落数 ≥18、B2 段落数 ≥20（v4.3）** | 数据 |
| 32 | **B2 难题 ≥4/8、B1 难题 ≥2/8（v4.3）；难题用 `此题考查…` 标签可机器统计（v4.4）** | 数据 |
| 33 | **B1/B2 hardWords 含 ejemplo + analisis 字段，且数量各 8–10 个（v4.3 结构 / v4.4 数量）** | 数据 |

---

## 六、已知坑点与注意事项

### 6.1 JS 引号问题
- JS 数据文件中 `zh` 字段值如果包含中文引号 `""`（Unicode `\u201C`/`\u201D`），在 JS 双引号字符串中会破坏语法
- **解决方案**：写入前将 `zh` 值内的 ASCII 双引号替换为 `\u201C` / `\u201D` 转义序列
- **验证方法**：`node -e "new Function(fs.readFileSync('path','utf8'))"` 检查语法

### 6.2 GitHub 推送
- 沙箱环境 DNS 将 `github.com` 劫持到内网 IP，需通过 `--resolve api.github.com:443:140.82.121.5` 指定真实 IP
- 可用的 API IP：`140.82.121.5`（已验证）、`140.82.121.6`
- **认证（第 14 期实测修正）**：**不要用 fine-grained PAT，也不要依赖 `gh` CLI**——fine-grained PAT 通常只有只读权限、`gh` OAuth 也可能失效，均会返回 403「Resource not accessible」。**可用的 token 在 `~/.config/gh/hosts.yml` 的 `github.com.oauth_token` 字段**（有 `contents:write` 权限，已验证可推送）。
- **token 安全**：从 `hosts.yml` 或 `GH_TOKEN` 环境变量读取，**禁止明文写入命令、脚本或 git remote URL**（第 14 期 token 曾因写进 git remote 而泄露进仓库配置）。
- 直接用 **GitHub Contents API + curl** 推送（见「第 6 步」完整脚本），不要用 `gh` CLI（GnuTLS 可能 TLS 失败）。
- 上传大文件（>1MB）时，Contents API 返回的 `content` 字段可能为空；用 HTTP Range 请求分块下载

### 6.3 数据一致性
- 主题生词应在文章段落中自然出现（用于 `highlightWords` 高亮）；v5.6 起此条由**词表出处机检**强制执行（见 §6.24）：逐词对四级别原文做词元化（lemmatizer）优先的出处机检，不在原文者换词或删，不得带病出刊
- 每篇文章的 `hardWords` 应对应段落中的实际难点
- 阅读题答案必须能从对应段落中直接定位（在解析中标注段落号）
- 期号必须连续递增

### 6.4 Level Key 大小写
- `swa_quiz_v1` 中的 level key **必须全小写**（`a1`/`a2`/`b1`/`b2`）
- 工作台内置页面使用 `lvKey`（已是小写），但早期代码中曾用 `levelKey.toUpperCase()` 导致大小写不一致
- **后果**：大小写不同的 key 在云同步 `mergeQuizzes` 中被当作不同条目，做题记录和笔记无法跨设备/跨页面同步
- **修复**：所有 `RefineQuizDB` 调用必须使用小写 level key

### 6.5 笔记云同步
- 笔记存储在 `swa_quiz_v1` 的 `quizzes[date][level].notes` 字段，附带 `notesTs` 时间戳
- 云同步合并时按 `notesTs` 取较新版本（而非简单覆盖）
- 工作台内置页面旧版使用独立的 `refine_notes_v1` 键，启动时自动迁移到 `swa_quiz_v1`
- 独立 HTML 页面的笔记始终存储在 `swa_quiz_v1` 中

### 6.6 原文链接准确性
- `sourceUrl` 必须指向**内容与正文直接对应、可打开的页面**。**禁止**网站首页、频道页或列表页（如 RTVE 的 `rtve.es/noticias/economia/`——第 14 期 B1 曾因此「溯源链接没有明确指向」而被用户否决）
- **官方公告/计划专页可作为合法来源**（v4.5）：如 IDAE 的 `idae.es/ayudas-y-financiacion/programa-energias-renovables-innovadoras`——内容多、西语、正文事实与之直接对应，即使不是单篇文章页也允许（第 14 期 B1 正面案例）
- 生成时必须用 `curl -s -o /dev/null -w "%{http_code}" <url>` 验证返回 **200**，404/403/301 跳首页均不可用；沙箱 curl 连不通时改用 `WebFetch` 验证
- 若来源为付费墙（El País 等），链接仍可填，但页面应标注"可能需要订阅"
- 同一篇文章不得跨等级复用（A1 和 B2 不能用同一篇原文，难度适配不同）
- 若临时无法找到可用原文链接，`sourceUrl` 留空 `""`，前端会降级显示来源名（无跳转按钮），**不可编造链接**

### 6.6.1 B1/B2 选文来源硬性约束（v4.4/v4.5 · 第 14 期教训）
- **B1/B2 选文必须取自可打开的真实西语媒体/机构原文**，**严禁**使用日语/英语等他语种媒体（第 14 期 B2 曾误用 Japan Times，已被纠正）。
- **B1/B2 禁用 RTVE（v4.5）**：RTVE 的链接长期只有频道页/列表页、没有明确指向具体文章，**B1/B2 一律不取材 RTVE**。
- **来源优先级（B1/B2 严格执行）**：**El País 原文 > BBC Mundo 原文 > 官方机构/计划专页（如 IDAE）> 其他西语新闻媒体**。找不到上述可用原文时，宁可降低难度适配或换西语媒体，**也不得换用非西语媒体、不得用 RTVE**。
- **「尽量不改原文」的准确含义**（用户最终确认）：
  1. `sourceUrl` 必须指向**真实可打开的文章**（真实链接）；
  2. 正文必须基于**真实新闻事实**编写（真实原文选段/事实依据）；
  3. 在此基础上**按难度分级**改写/精简，**尽量不大改**原意、数据、引语、机构名。
- **验证闭环**：推送前必须用 `WebFetch`（或 curl，若沙箱可直连）实际打开 `sourceUrl`，确认返回 200 且正文确为该主题，再写入数据。若 curl 因 TLS 直连失败（沙箱常见），**改用 WebFetch 工具**（走不同网络路径）获取原文，不可因 curl 失败就改用其他来源凑数。

### 6.6.2 内置页与独立页「双入口」来源一致性（v4.4 · 第 14 期教训）
- **工作台有两条展示路径，必须同时改对**：
  1. **内置页**（`index.html`）：运行时通过 `<script src="./refine_data.js" defer>` 加载索引 `REFINE_PACKS`，再按 `currentRefineDate` 动态 fetch `articles/data/<date>.js` 渲染正文。**内置页的「来源名 + sourceUrl」取自 `refine_data.js` 的 `sources[]`，正文取自 `articles/data/<date>.js`。**
  2. **独立页**（`articles/<date>.html`）：数据内联，`<h2>` 标题与 `.source-cta` 的 href 硬编码在 HTML 中。
- **致命坑（第 14 期实测）**：只改了本地 `refine_data.js` 但**漏推送**，导致内置页线上仍跳旧来源（Japan Times）。教训：**任何本地改动的文件都必须逐个确认已推送到线上**，不能"以为改过了"。
- **强制校验**：每期推送后，必须**分别核对**以下三处的四个等级（A1/A2/B1/B2）来源名 + sourceUrl **逐字一致**：
  1. `refine_data.js` 中该期 `sources[level].source` / `.sourceUrl`
  2. `articles/<date>.html` 中 `.source-cta` 的 href 与可见来源名
  3. `articles/data/<date>.js` 的正文主题与上述来源相符
- **校验脚本**：用正则抽取两处的 sourceUrl 做全等比对（含 A1/A2/B1/B2 四级），不一致即报错拦截，禁止发布。
- **内置页默认展示期**：由 `currentRefineDate` 决定（优先取 `REFINE_PACKS` 中最新 key），推送新期后内置页会自动切到最新期，无需改 `index.html`。

### 6.7 内容质量
- A1 文章：日常生活场景，词汇基础，句式简单，10 段
- A2 文章：社会生活，引入简单时态变化，10 段
- B1 文章：社会/经济议题，复合句，含数据/引语，**≥18 段**（v4.3）
- B2 文章：深度分析/争议话题，学术词汇，多观点呈现，**≥20 段**（v4.3）
- 来源优先选择：DELE Ahora（A1）→ RTVE（A2 仅限）→ BBC Mundo（B1/B2）→ El País（B2）。**B1/B2 禁取材 RTVE**（见 6.6.1）
- **每段词数区间（v4.5 · 用户明确指示，替代原 ≥40 硬指标）**：**B1/B2 每段西语 35–50 词都行**。**不要为了扩写而扩写**——35 词左右是正常水平，无需强行拉长到 40+；也不得为凑段数把长段拆成单句短段（第 14 期拆段教训）。校验：用 `段落 es.split(/\s+/).length` 断言每段在 35–50 之间；A1/A2 无此硬要求（入门级本就短句）。

### 6.7.1 B1/B2 阅读题难度要求（v4.3 更新）
- **B2 难题占比提升**：B2 每篇 8 题中，**至少 4 题必须为难题**（难题率 ≥ 4/8 = 50%），较 v4.2 的"B1+B2 合计 16 题至少 4 题"大幅提升
- **B1 难题要求**：B1 每篇 8 题中，至少 2 题为难题（难题率 ≥ 2/8 = 25%）
- **难题标准**：必须出现以下至少一种能力考查，不能仅考查字面信息定位：
  - **推理判断**：根据段落信息推断作者态度、隐含结论或未来趋势
  - **观点辨析**：区分不同人物/机构的观点，或识别反方论点
  - **长句/复合句理解**：涉及虚拟式、条件式、关系从句、倒装等复杂语法结构
  - **跨段落综合**：答案需要整合两段或以上信息（B1/B2 段落数增加后跨段综合尤为重要）
  - **词汇深度**：考查一词多义、学术词汇、语境义辨析（非简单词典释义）
- **难题的可机器校验约定（v4.4 新增，解决「≥4 题难题」无法自动验证的问题）**：B1/B2 每道难题的 `zh` 解析末尾，必须带**固定的难题标签**，形如 `此题考查推理判断` / `此题考查观点辨析` / `此题考查长句理解` / `此题考查跨段落综合` / `此题考查词汇深度`（任选其一）。验证脚本据此统计带标签的题目数：
  - 正则 `此题考查(推理判断|观点辨析|长句理解|跨段落综合|词汇深度)` 匹配 `zh` 字段
  - 断言 B2 带标签题数 ≥ 4、B1 带标签题数 ≥ 2
  - **注意**：标签只能出现在 `zh` 解析里，绝不能出现在题干 `q`（见 6.13）
- **A1/A2 保持基础**：以段落直接定位和简单同义替换为主，不盲目加难
- **hardWords 与难题匹配**：B1/B2 的 hardWords 应包含难题答案所依赖的高阶词汇，确保词汇学习→阅读挑战形成闭环
- **B1/B2 段落数量要求（v4.3 新增）**：
  - B1 ≥ 18 段（原 15 段），为跨段落综合题提供更丰富的信息源
  - B2 ≥ 20 段（原 15 段），为深度分析、多观点对比提供充足文本基础
- **B1/B2 难词分析细化（v4.3 新增）**：
  - B1/B2 的 hardWords 每项除 `w`（难词）和 `m`（释义）外，必须包含：
    - `ejemplo`：该难词的西语例句（优先取自原文段落，可补充）
    - `analisis`：详细分析（至少 2-3 句话），涵盖以下 ≥2 项：
      - 词源/词根词缀解析
      - 常见搭配与用法（搭配的介词、名词、动词等）
      - 语法行为（性数变化、变位特点、格关系等）
      - 语境义辨析（在该文章语境中的特定含义 vs 词典义）
      - DELE 考查角度（该词在 DELE B1/B2 中常考的用法）
      - 易混淆词对比（形近词/近义词辨析）
  - A1/A2 的 hardWords 保持原有 `{w, m}` 结构不变
  - **B1/B2 难词数量各 8–10 个（v4.4 已从「≥6」上调，见 6.14）**，以匹配增加的段落和难题

---

## 六之二、v4.3 变更记录（2026-08-16）

> **自第 14 期（2026-08-20）起生效。** 第 13 期（2026-08-16）仍按 v4.2 标准执行。

### 6.7.2 B1/B2 段落数量提升
| 等级 | v4.2（旧） | v4.3（新） | 变更原因 |
|---|---|---|---|
| B1 | 15 段 | **≥18 段** | 为跨段落综合题提供更丰富的信息源；B1 文章需包含更多数据引用和趋势分析 |
| B2 | 15 段 | **≥20 段** | 为深度分析、多观点对比、专家引语提供充足文本基础；B2 文章需展示更复杂的论证结构 |

- A1/A2 段落数不变（各 10 段）
- 段落数增加后，`vm.runInNewContext` 验证断言相应更新：B1 `paragraphs.length >= 18`、B2 `paragraphs.length >= 20`

### 6.7.3 B2 难题占比提升
| 指标 | v4.2（旧） | v4.3（新） |
|---|---|---|
| 难题要求 | B1+B2 合计 16 题中 ≥4 题难题 | **B2 单独 8 题中 ≥4 题难题**（50%） |
| B1 难题要求 | 包含在合计中 | B1 8 题中 ≥2 题难题（25%） |
| 总难题数 | ≥4/16 | ≥6/16（B2 ≥4 + B1 ≥2） |

- 难题标准不变（推理判断/观点辨析/长句复合句/跨段落综合/词汇深度）
- B2 段落数增加至 ≥20 段后，跨段落综合题的出题空间更大，应充分利用

### 6.7.4 B1/B2 难词分析细化
- **A1/A2 hardWords**：保持 `{w, m}` 结构（5 个）
- **B1/B2 hardWords**：扩展为 `{w, m, ejemplo, analisis}` 结构（各 8–10 个，v4.4 已从「≥6」上调，见 6.14）
  - `ejemplo`：西语例句（优先取自原文，可补充）
  - `analisis`：详细分析（≥2-3 句话），涵盖词源/搭配/语法/语境义/DELE 考点/易混淆词中的 ≥2 项
- **HTML/DOCX 渲染适配**：
  - 独立 HTML 页面的 `hardWords` 渲染函数需兼容新字段：有 `ejemplo`/`analisis` 时展开显示，无时保持原样（向后兼容旧期数据）
  - DOCX 生成脚本需为 B1/B2 难词增加例句和分析行
- **JSON.stringify 内联**：新字段通过 `JSON.stringify` 自动序列化，无需特殊处理引号

---

## 六之三、第 11 期实战修订（2026-08-12）

> 本节收录 8.11（第10期）和 8.12（第11期）两轮实战中发现的问题与修复方案，是 **v3.2 → v4** 的核心升级依据。**所有自动化生成流程必须严格遵守本节规则。**

### 6.8 HTML 数据内联引号安全（最高优先级）
- **问题**：8.11 独立 HTML 曾因数据字段值内含未转义的 ASCII 双引号 `"`（U+0022）导致 `missing ) after argument list` JS 语法错误，页面无法打开。
- **根因**：人工手写/拼接 HTML 内联数据时，`zh`/`es`/`m` 等字段中的英文引号与 JS 字符串分隔符冲突，破坏了字符串字面量。
- **禁止的修复方式**（已踩坑，勿再尝试）：
  - `rfind('"')` 跨字段匹配 → 会误改 `es` 字符串边界
  - 正则 `([^"]*)` → 在第一个内部引号处截断
  - 逐行扫描 → 无法区分内容引号和分隔符引号
- **唯一可靠方案（必须采用）**：
  1. 先在独立数据文件 `articles/data/<date>.js` 中**生成并验证数据**（该文件用 `window.WORDS`/`window.ARTICLES` 结构）
  2. 用 `node -e` + `vm.runInContext` 提取数据为 JSON 对象
  3. 用 **`JSON.stringify`** 将 WORDS/ARTICLES 序列化为内联数据，插入 HTML 的 `<script>` 中
  4. `JSON.stringify` 会自动把 ASCII `"` 转义为 `\"`，天然保证 JS 语法正确，**无需手工处理引号**
- **验证**：`node -e "new Function('<script>内容</script>')"` 检查整个 script 块语法；再 `vm.runInContext` 验证数据完整（15词 + 4级段/题数）。

### 6.9 期号连续性与索引覆盖防护（防止覆盖前期）
- **问题**：曾出现 8.10（第9期）索引条目缺失、8.11 被误标为第9期，导致期号错乱。
- **在线期号计算（必须）**：生成前**强制读取线上 `refine_data.js`**，找到当前最大 issue 编号，新期号 = `max + 1`。禁止凭本地记忆或猜测。
- **在线日期计算（v5.1 必须）**：**当期日期 = 最近一个周五**（不是触发当天）。补推期的日期取**其原定的那个周五**，不得挪到实际执行日。计算前先确定今天是周几，再回推最近周五。
- **期号校验（推送前）**：用 `vm.runInContext` 读取 `window.REFINE_PACKS`，断言期号从最新到最旧严格递减且连续（如 11,10,9,...,1）。任何断裂/跳号都视为错误，不得推送。
- **索引覆盖防护**：新日期条目**只插入 `REFINE_PACKS` 最前面**，绝不删除/覆盖任何已存在的前期条目。推送 `refine_data.js` 前必须带上**线上最新 SHA**（先 `GET` 拿 sha，再 `PUT` 带 sha），避免并发覆盖。
- **日期对应期号对照**：**不在此处硬编码**（历史版本曾写死「下一期为 2026-09-04 第17期」等预告，事后与事实脱节，v5.1 已删除）。**任何对照信息一律实时读取线上 `refine_data.js` 获取**，weekday 字段同步核对。

### 6.10 模板复用与 HTML 生成
- **禁止**：不要手工从零写 HTML，更不要沿用旧版（v1/v2）模板——旧模板用 `var QuizData = (function(){})()` 结构且无完整 QuizData 持久化，易产生语法错误、功能缺失。
- **必须**：以**最近一期已验证可用的 v3 模板**（如 `2026-08-11.html`，含完整 QuizData、swa_quiz_v1 持久化、渲染函数）为基准，复制后仅替换：
  - `<title>` / topbar h1 / topbar sub（期号、星期、4主题）
  - 4 篇文章的 `<h2>` 标题、`.source-cta` 的 href 来源链接
  - footer 日期、`articles/<date>.docx` 链接、footer 频率文案（模板中「每 4 天自动生成」→ 改为「每 7 天自动生成」，v5.0 起）
  - WORDS / ARTICLES 数据块（用 6.8 的 JSON.stringify 方案）
- **完成后**：用 playwright/chromium 无头渲染实际打开页面，断言 `JS 运行时错误数 = 0`、词汇卡 = 15、各级段落/题目数正确。**这一步是"页面能否打开"的最终裁决。**
- **验证脚本期望值必须从数据 JS 动态读取，不要硬编码**（段落数、题目数、难词数等）——数据规模参数调整时同步更新，避免把正确结果误判为失败（第 14 期已踩坑，见 6.15）。

### 6.11 推送与 GitHub Pages 部署验证
- **token 获取**：从 `~/.config/gh/hosts.yml` 的 `github.com.oauth_token` 读取（或 `GH_TOKEN` 环境变量），**禁止明文写入命令**。见「第 6 步」完整脚本。
- **认证检查**：先 `GET` 仓库某个已知文件（如 `refine_data.js`）拿到 sha；若返回 `Bad credentials`(401) 或 `Resource not accessible by personal access token`(403)，说明 token 只读/失效，先换用 `hosts.yml` 的 oauth_token 再继续。
- **新文件 / 更新文件**：
  - 新增文件（data JS、HTML、DOCX）：`PUT` 不带 sha
  - 更新已有文件（refine_data.js、data JS、HTML、DOCX）：`PUT` 必须带线上 sha，否则报 409 冲突
- **GitHub Pages 部署延迟**：推送后 Pages 自动构建，**约 1-2 分钟**。期间访问新页面返回 404（"Page not found"）是**正常现象**，需等待构建状态变为 `built`/`deployed` 后再验证。
  - 检查构建状态：`GET /repos/<repo>/pages/builds/latest` 的 `status` 字段
  - 不要因 404 就误判推送失败而重复推送（会产生冲突）
- **构建状态误报（v4.5 实测，勿被吓到）**：连续快速推送多个文件时，GitHub Pages 有并发控制——**新推送会取消仍在跑的旧构建**，被取消的构建在 `pages/builds` 中记录为 `errored` 并可能触发失败邮件通知。**判定标准**：
  1. 查 Actions：`GET /repos/<repo>/actions/runs?per_page=5` 中最新一条 `pages build and deployment` 的 `conclusion`——若为 `success` 则部署成功
  2. 以**线上实际访问**为最终裁决：curl 目标页面返回 200 且内容与本地最新版一致（可对比字节数），即为成功
  3. `pages/builds` 的 `errored` 若对应的是被 `cancelled` 的旧构建，忽略之
  - 规避：多文件推送尽量一次批量完成（本项目固定 4 文件一次推送），避免几十秒内连续多次 PUT 触发并发取消
- **DNS 处理**：
  - API：`api.github.com` → `--resolve api.github.com:443:140.82.121.5`
  - Pages：`*.github.io` 也需 `--resolve <host>:443:185.199.108.153`（或 185.199.109.153/110/111），否则 curl 返回 000
- **最终验证**：线上页面 `curl` 应返回 200，且 grep 到正确 title / 期号 / 主题文字；DOCX、data JS 同样返回 200。

### 6.12 数据字段结构对齐（v3 模板）
- 独立页面内联数据与工作台内置页面的数据文件**结构一致**：`WORDS` 数组项为 `{lema, ipa, pos, significado, ejemplo_es, ejemplo_zh, tip}`；`ARTICLES[level]` 为 `{paragraphs[{es,zh}], dele, hardWords, quiz[{q,opts,ans,es,zh}]}`。
- **hardWords 结构分等级（v4.3/v4.4）**：
  - A1/A2：`hardWords[{w, m}]`（仅难词+释义，5 个）
  - B1/B2：`hardWords[{w, m, ejemplo, analisis}]`（难词+释义+西语例句+详细分析，8–10 个，见 6.14）
- 文章标题、来源名、来源链接**不内嵌在数据中**，而是硬编码在 HTML 的 `<h2>` 与 `.source-cta` 中，替换模板时需一并更新。
- level key 必须小写（`a1`/`a2`/`b1`/`b2`），与 `swa_quiz_v1` 存储键一致。

---

## 七、快速参考

### 文件结构
```
siele-workbench/
├── articles/
│   ├── data/
│   │   └── YYYY-MM-DD.js        # 原始数据（工作台内置页面外部引用用）
│   ├── YYYY-MM-DD.html           # 独立页面（数据内联，v3 模板）
│   └── YYYY-MM-DD.docx           # Word 文档
├── devext/
│   ├── gen_docx_YYYYMMDD.py      # DOCX 生成脚本（python-docx）
│   └── patch_quiz_persistence.py # 批量补丁脚本（给旧 HTML 注入 QuizData）
├── refine_data.js                # 索引文件（所有期号元数据 + loadRefineData）
├── index.html                    # 工作台主页面（含 RefineQuizDB + TTS 发音体系）
├── admin.html                    # 管理后台（含云同步 serializeCloud + mergeQuizzes）
└── .codebuddy/
    └── automation.md             # 本文件
```

### GitHub API 上传模板
> 完整可运行脚本见「第 6 步」。核心要点：**从 `~/.config/gh/hosts.yml` 读 oauth_token（勿用 fine-grained PAT / gh CLI）**，用 Contents API + curl 直连，`--resolve api.github.com:443:140.82.121.5` 必加。

```python
import subprocess, json, base64, yaml
TOKEN = yaml.safe_load(open("/root/.config/gh/hosts.yml"))["github.com"]["oauth_token"]
RESOLVE = ["--resolve", "api.github.com:443:140.82.121.5"]
def put(path, msg, sha=None):
    b64 = base64.b64encode(open(f"/workspace/siele-workbench/{path}","rb").read()).decode()
    payload = {"message": msg, "content": b64, "branch": "main"}
    if sha: payload["sha"] = sha
    r = subprocess.run(["curl","-s","-X","PUT","-H",f"Authorization: token {TOKEN}",
        "-H","Accept: application/vnd.github+json","-H","Content-Type: application/json",
        *RESOLVE,"-d",json.dumps(payload),
        f"https://api.github.com/repos/celina0503qq-lab/siele-workbench/contents/{path}"],
        capture_output=True, text=True)
    assert "content" in json.loads(r.stdout), r.stdout
```

### swa_quiz_v1 数据流
```
独立 HTML 页面                    工作台内置页面
    │                                  │
    ▼                                  ▼
QuizData.saveNotes()           _setRefineNote()
QuizData.recordAnswer()         RefineQuizDB.recordAnswer()
    │                              submitRefineQuiz()
    │                                  │  + autoLogLowScore() → 错题集
    │                                  │
    └──────────┬───────────────────────┘
               ▼
        localStorage['swa_quiz_v1']
               │
               ▼
      admin.html serializeCloud()
               │
               ▼
      云端 (GitHub Gist / Gitee / CloudBase)
               │
               ▼
      另一台设备 mergeData() → mergeQuizzes()
               │
               ▼
      localStorage['swa_quiz_v1'] (合并后)
```

---

## 六之四、第 14 期实战修订（2026-08-20 · v4.4 → v4.5）

> 本节收录第 14 期（2026-08-20）生成后用户反馈的问题与修复，是 **v4.3 → v4.4** 的核心升级依据。**自第 15 期起必须严格执行。**
> **v4.5（同日二次修订）**：① B1/B2 每段词数区间定为 **35–50 词**（替代 v4.4 的「≥40」，**不要为了扩写而扩写**）；② **B1/B2 禁取材 RTVE**（溯源链接无明确指向），改为 El País > BBC Mundo > 官方机构/计划专页（如 IDAE）；③ 6.6 补充「官方公告/计划专页可作为合法来源」；④ **SKILL 同步规则**：仓库 `skills/siele-daily-refine-pack/SKILL.md` 是外刊精炼的 SKILL 文档，本地系统 `~/.codebuddy/skills/` 是实际加载路径——**更新仓库版 SKILL 后必须运行 `bash devext/sync_skill.sh` 同步到本地**（本地不会自动跟随仓库更新；该脚本已入库 `devext/sync_skill.sh`）。

### 6.13 阅读题语言规范（最高优先级，本次最大教训）

- **问题**：第 14 期把 A1–B2 所有阅读题的题干 `q` 和选项 `opts` 写成了**中文**，违反\u201C题干/选项纯西语\u201D的既定规范。
- **正确规范（必须）**：
  - **题干 `q`**：纯西语（问句用 `¿...?`，陈述式用完整西语句）
  - **选项 `opts`**：纯西语（4 个西语选项）
  - **解析 `es` + `zh`**：中西混合——`es` 用西语写解析，`zh` 用中文写解析
  - **解析必须定位回原文**：`es`/`zh` 中必须标注**段落号**（如 `(párrafo 5)` / `原文第 5 段`），并引用原句（用引号 `\u201C...\u201D` 包裹）
- **A1/A2 同样适用**：A1/A2 入门级也不例外，题干/选项也纯西语；A1/A2 的题干用最简西语（如 `¿Qué mete Carmen en las maletas?`），靠解析的中西对照帮助理解，**不得因\u201C怕入门者看不懂\u201D而退回中文题干**。
- **禁止的写法**：
  - ~~题干/选项写中文~~ ❌
  - ~~题干末尾加中文标记如\u201C（难题：推理判断）\u201D~~ ❌（难题的考查维度应写在 `zh` 解析末尾，如\u201C此题考查推理判断\u201D，而非题干里）
  - ~~解析不标段落号、不引用原句~~ ❌
- **验证方法**：生成后用正则 `[\u4e00-\u9fff]` 断言 `q` 和 `opts` 中**不含任何中文字符**；`es`/`zh` 允许中文但须含段落号。

### 6.14 B1/B2 难词数量提升

- **问题**：v4.3 规定 B1/B2 难词\u201C各 ≥6 个\u201D，第 14 期只做了 6 个，用户反馈\u201C太少\u201D。
- **新规范（必须）**：B1/B2 难词数量**各 8–10 个**（第 14 期最终定为各 10 个，与第 13 期对齐）。
- **与段落/难题的匹配**：B1 18 段、B2 20 段，难词 10 个能更好覆盖难题所依赖的高阶词汇，形成\u201C词汇学习→阅读挑战\u201D闭环。
- **A1/A2 不变**：仍各 5 个 `{w, m}`。

### 6.15 验证脚本的期望值要同步更新

- **问题**：第 14 期把难词从 6 加到 10 后，浏览器渲染验证脚本里 `.hw-item` 的期望值仍写死为 `12`（6+6），导致\u201C误报失败\u201D。
- **教训**：当数据规模参数（难词数、段落数、题目数）调整时，**验证脚本的期望值必须同步更新**，避免把正确结果判为失败。建议验证脚本从数据 JS 动态读取期望值，而非硬编码。

### 6.16 v4.4/v4.5 检查清单补充

在原有 33 项检查清单基础上，**新增/强化**以下项：

| # | 检查项 | 类别 |
|---|---|---|
| 34 | **题干 `q` 纯西语（无中文字符）** | 数据 |
| 35 | **选项 `opts` 纯西语（无中文字符）** | 数据 |
| 36 | **解析 `es`/`zh` 含段落号 + 引用原句** | 数据 |
| 37 | **B1/B2 难词各 8–10 个（非仅 6 个）** | 数据 |
| 38 | **难题考查维度标注在 `zh` 解析，不在题干 `q`** | 数据 |
| 39 | **B1/B2 选文必须取自 El País / BBC Mundo 等西语媒体原文，禁用他语种媒体（v4.4 第 14 期教训）** | 数据 |
| 40 | **「尽量不改原文」= 真实链接 + 真实原文事实 + 按难度分级尽量不大改** | 数据 |
| 41 | **curl 因 TLS 直连失败时改用 WebFetch 获取原文，不可因此换用其他来源** | 数据 |
| 42 | **内置页 + 独立页四等级 sourceUrl 逐字一致（refine_data.js 必须实际推送，不能只改本地）** | 数据 |
| 43 | **B1/B2 每段西语 35–50 词（勿为凑数扩写，也勿拆段凑数）** | 数据 |
| 44 | **B1/B2 禁取材 RTVE（溯源链接无明确指向）；优先 El País > BBC Mundo > 官方专页** | 数据 |
| 45 | **出刊周期每 7 天一期（日期取周五）；实际触发每天两班查岗——辞秋侧 08:30（`0 30 8 * * *`，日常推送）+ 本机侧 20:00（`0 0 20 * * *`，Glimmer 补漏查、漏推直接补推）做幂等自愈检查；平台不支持「每 N 天」，故用每天查岗+幂等判定实现等效** | 调度 |
| 46 | **执行前必做幂等自愈：算 `TARGET = LATEST_DATE + 7天`，若 `articles/data/<TARGET>.js` 已存在则静默结束；不存在且已过期则出刊（日期取 TARGET，期号连续不得跳号），推完重新读线上循环直到 TARGET > 今天** | 调度 |
| 47 | **期号与日期一律实时读取线上计算，禁止照抄本文档/`REFINE_PACKS` 本地副本/上一轮对话；本文档与任务 prompt 冲突时以 prompt 为准** | 调度 |
| 48 | **自愈检查失败（GitHub API 读不到）时禁止静默结束，必须重试后显式报告失败；A1/A2 难词 5 个仅 {w,m}，B1/B2 难词 8–10 含 ejemplo/analisis；补推日期 = LATEST_DATE + 7×(K−MAX_ISSUE)** | 调度/数据 |

---

---

## 六之五、发布三门禁（v5.5 · 2026-12-06 新增）

> **背景**：2026-12 对已发布各期做质量抽检并经外部评议后新增。三道门禁均为**发布前拦截项**：并入「四重验证」的数据完整性校验一并执行，**任一门禁不过，禁止推送**，回改后重新校验。门禁只约束新出刊与补推期；存量各期的同类问题另按修复清单分批处理，不在此列。

### 6.17 门禁一 · 引文逐字校验

- **规则**：**全部** `es`/`zh` 文本（quiz 解析、选项、题干说明、词条与难词的分析文字）中，凡以引号（“…”）包裹引用的西语字符串，必须是其所标段落（`párrafo N` / `原文第 N 段`）的 `paragraphs[N-1].es` 原文的**逐字子串**（含标点与重音符号），不得改写、补词，也不得拼接两处文字冒充一句原文。**解析中的引文同样受本门禁约束**，不因写在解析里而豁免；**转述一律不套引号**、只写段落号转述，引文与转述的边界以「有没有引号」为准，不得用引号包装转述。
- **脚本校验**：发布前逐条抽取全部文本中的引号内西语串，按所标段落号定位段落做子串断言；任一未命中即报错拦截、回改后复验。
- **机检细则与证据（v5.9 强化）**：脚本抽取全部文本中引号（“…”/«…»/「…」/"…"）内西语串，逐条断言为所标段落原文的逐字子串；**引号串内含省略号（`...` 或 `…`）直接判失败**（截断引用改逐字全引或去引号转述）。断言输出写入 `meta.json` 的 `gates.quoteCheck`（`{"total":N,"hit":N,"fail":[]}`），`hit<total` 或无输出＝门禁未过。
- **门禁边界（必须知晓）**：本门禁只防「凭空捏造/改写引文」，**防不了断章取义**——逐字截取但歪曲语境的引文照样能命中校验。因此：① **段落锚点必须一并核对**（引文确属所标段落、未跨段拼接）；② 发布前保留 **≥20% 引文抽核**，抽查引文语境有无被截取歪曲，抽核不过同样拦截。抽核在自动化任务内按 §6.28 最小可行定义执行（全新会话、只给引文与对应段落、不给生成记录）并留痕；真正的人工抽核为离线不定期动作，**不作为发布放行条件**，不得以「待人工抽核」为由跳过或搁置发布校验。

### 6.18 门禁二 · 答案分布校验

- **规则（两层口径）**：
  1. **整期口径**（全 26 题合并统计）：正确项 `ans` 在 A/B/C/D 四个位置上**无零位置**（每个位置至少 1 题），且**每个位置题数 ∈ [4, 9]**。
  2. **级别口径**（每个等级内部）：四个位置**无零位置**；**相邻两题的正确项不得连位**（同一等级内相邻题 `ans` 不相同）。
- **脚本校验（v5.9 强化）**：发布前**必须实际运行**分布断言脚本（整期每位置 ∈ [4,9] 且无零、每级无零且相邻不连位），脚本输出的**整期计数与分级计数**原样写入暂存 `meta.json` 的 `gates.answerDist`（格式 `{"totalQuestions":N,"total":[A,B,C,D],"byLevel":{"a1":[…],"a2":[…],"b1":[…],"b2":[…]},"pass":true}`；每位置 4–9 只对整期 total，byLevel 只要求每级无零、相邻不连位；totalQuestions 须等于 total 之和与实际题数）。**无计数证据＝门禁未过**，与分布不达标同等拦截；禁止以「已人工核对」「上期合格」代替本期脚本输出。挪选项后必须重跑并以最终计数为准，`ans` 与解析字母指代同步修正。
- **由来**：抽检发现已发布期次整期分布严重偏斜（某期 D 位正确项 0/26），答案位置可被蒙猜，故立此门禁。

### 6.19 门禁三 · 词条自洽校验

- **对象**：`WORDS` 15 词与各级 `hardWords`。
- **规则**：
  1. **释义不得自相矛盾**——词条的 `significado`/`m`、`tip`、`analisis` 中对相关术语的界定必须彼此一致（反例：某词条 `tip` 自写「cuento＝短篇小说」，却把 novela corta 释为「短篇小说」，自相矛盾；novela corta 应为「中篇小说」）；
  2. **词性标注须严谨**——`pos` 与词条实际词性一致；形容词的名词性用法等须标注清楚（如 fotovoltaica 单独收词时须注明其词性/名词性用法，或改收 energía fotovoltaica 完整词条），不得含糊标注；
  3. **释义不得混入他词概念**（如 jornada laboral 的释义混入 semana 的概念）。
- **校验方式**：`pos` 格式与词条内互引关键词的一致性由脚本辅助查；语义层面的自洽生成时逐条自查，**并纳入 §6.28 独立复核的通读范围**——独立一方（全新会话、只给词条数据）重点复查 `tip` 中与释义/用法相矛盾的断言，自查不得作为唯一依据。
- **特别提示（勿把对的改错）**：形似搭配错误、实为合法常见表达的词条（如 `jornada laboral de cuatro días` 指「每周四个工作日」，系西媒报道四天工作制时的常见表达），**不得径行判定为搭配错误并替换**；正确处理是**补注消歧**（注明易误读点，如易被误读为「每天工作四小时」），保留原表达。

### 6.20 检查清单补充（v5.5）

在原有 48 项检查清单基础上，**新增**以下项：

| # | 检查项 | 类别 |
|---|---|---|
| 49 | **解析/选项引号内西语引文逐字命中所标段落原文（脚本校验通过）** | 数据 |
| 50 | **引文抽核 ≥20%（按 §6.28 最小可行定义独立执行并留痕；语境无断章取义、段落锚点无误）** | 数据 |
| 51 | **答案分布双层达标：整期无零位置且每位置 4–9 题；每级别无零位置且相邻不连位** | 数据 |
| 52 | **词条自洽：释义/提示/分析互不矛盾、词性标注严谨；形似错实为合法表达者补注消歧、不替换** | 数据 |

## 六之六、核验层补强（v5.6 · 2026-12-06 新增）

> **背景**：v5.5 三门禁与既有断言核的是「形」——结构、数量、格式、引文逐字。2026-12 全量核查证明「义」的层面（原文写得对不对、译文有没有加戏、答案本身对不对、词表词在不在原文）此前**没有任何自动核验**，全靠生成模型自觉，已查实漏网：引文问题 162 条、词表 53 词不在原文、3 期词数只有 5 仍出刊、个别 zh 译文凭空添加原文没有的事实并被后续题目据此出题。本节补齐这一层：新增四道门禁（§6.21–6.24）＋三项口径强化（§6.25–6.27）＋一条总则（§6.28），**均为发布前拦截项**，并入「四重验证」一并执行，**任一不过禁止推送**，回改后重新校验。只约束新出刊与补推期（补推期的校验定义见 §6.29）；存量问题另按修复清单处理。

> **门禁执行顺序（定死，不得调换、不得并行抢跑）**：① 四重验证（结构与数量断言，§6.25 真拦截）→ ② 门禁四 语法机检（§6.21，回改至 `es` 文本定稿）→ ③ 门禁七 出处机检＋跨期去重（§6.24/§6.27，含 hardWords 出处）→ ④ 门禁五 翻译对照（§6.22）→ ⑤ 门禁六 答案独立验算（§6.23，含题干原文粘合度前置）→ ⑥ 门禁一 引文逐字＋≥20% 抽核（§6.17，必须在语法定稿后跑，避免回改导致引文重验）→ ⑦ 门禁二 答案分布（§6.18）→ ⑧ 门禁三 词条自洽（§6.19，含独立通读复查）。任一步回改了其上游产物，须从被影响的最早一步起重跑后续各步。
>
> **编号口径（全文统一）**：门禁只有一套编号——门禁一至门禁七（§6.17–6.19、§6.21–6.24）；检查清单的序号（49–52、53–63）只是清单行号，每行已标注对应门禁，全文引用与校验记录一律以**门禁编号**为准，不再混用两套称谓。**待补丁（v5.7 已销账）**：五维度全审的量化阈值类细则已随全审与全量复核结论以 **v5.7「六之七、内容质量定版」** 并入（解析详细度量化见 §6.37、难题真难判定见 §6.33 等）；题干歧义的处置沿用 §6.23 形式化判据，不另设阈值。

### 6.21 门禁四 · 西语语法/拼写机检

- **对象**：本期全部 `es` 文本——四级 `paragraphs[].es`、`quiz[].q`/`opts[]`、解析 `es`、`hardWords[].ejemplo`、`WORDS[].ejemplo_es`。
- **工具路线**：发布前对以上文本逐段跑一遍语法/拼写机检，**使用 LanguageTool 类开源机检**（语言设 `es`，本地 CLI、本地服务或 API 均可）。
- **机检不可用时的行为（无后门）**：机检工具/服务不可用 ＝ **本门禁校验失败**——任务须**显式报错、停止本期发布**，并在校验记录与任务输出中注明不可用原因（如服务无响应/未部署），等待环境恢复或人工介入后重跑；**禁止以通读、换模型或任何替代方式放行本期**，禁止静默跳过。自动化任务不做「不可用就换方案」的运行时 fallback 决策。
- **拦截标准（硬伤，命中即回改）**：①拼写错误（词典中不存在的词形，如 `destrición` 类）；②明显变位错误；③性数配合错误（冠词/形容词/代词与所修饰名词性数不一致）；④主谓不一致。
- **不拦截项**：风格与语域类建议（同义替换、句式偏好、地区变体选择）只记录、不拦发布，避免机检把合法表达误杀（与 §6.19「勿把对的改错」同理）。
- **处置**：硬伤逐条回改后，对改动段落**复跑机检**确认清零；回改循环受 §6.25 上限约束（最多 3 轮，超限停刊待人工）。**疑似机检误报的条目只记入校验记录、附生成方说明，不作放行依据**；放行与否由 §6.28 独立复核环节统一裁量，生成方自写的误报理由不得单独放行任何一条。
- **分工与顺序**：门禁一（引文逐字）管「引得对不对」，本门禁管「原文写得对不对」；执行顺序定死为**先本门禁回改定稿、再跑门禁一**（见六之六卷首执行顺序），避免语法回改使引文校验失效重跑。

### 6.22 门禁五 · 中西翻译对照核查

- **原则（只许译、不许加）**：`zh` 是 `es` 的译文，事实性内容——**数字、机构名、人名、地名、因果与结论**——只许翻译，不许新增、删改或强化；`es` 原段没有的数字/机构/结论，`zh` 里不许出现。（反例：存量某期 B2 段落 `zh` 译文凭空多出「世界银行预测，到 2050 年全球变暖可能导致拉美超过 1,700 万人流离失所」一句，`es` 原文无此内容，同级题目竟据此句出题——本门禁即为堵此。）
- **机检（集合比对）**：发布前用脚本逐段抽取 `es` 与 `zh` 两侧的**数字集合**（阿拉伯数字与西语数字词 `mil`/`millones` 等两种形态都抽）与**机构/专名集合**做双向比对：`zh` 有而 `es` 无据者、`es` 有而 `zh` 漏译者，逐条报错拦截。另抽**结论标记词**（`como resultado`/`por lo tanto`/`debido a`/`según` 等及其对应中文「因此/由于/据…」）两侧短句做粗粒度对齐曝光——数字与专名抓不到的「无数字无专名的整句结论添加」，先由标记词对齐捞出疑似段，再交独立复核裁量。
- **要点集合一致性（补充机检）**：逐段把 `es` 压缩成要点清单、把 `zh` 压缩成要点清单，比对两份要点集合是否一致（`zh` 要点多于 `es` ＝ 疑似添加，少于 ＝ 疑似漏译），不一致段报错并交独立复核定案。此步比「让模型自己找加戏」更可落地，与集合比对并行执行。
- **独立复核（通读）**：机检之外，按 §6.28 最小可行定义执行通读对照（**全新会话、只给该段 `es` 与 `zh`、不给生成记录**），专查机检抓不到的：整句添加、因果倒置、语气强化（如把「可能」译成「将要」）、观点归属错位。命中即回改复验；通读命中条目记入校验记录，不得因「已通读」而放行未定案条目。
- **不算添加的**：语序调整、中文习语化表达、标点差异、数量单位换算（如 `millones` → 「万」）——但换算后数值必须**等值**，不等值按添加/改数处理。

### 6.23 门禁六 · 答案独立验算

- **题干原文粘合度（前置机检）**：验算之前先查「题干/答案与原文脱钩」——逐题抽取题干与预设答案中的关键名词、动词短语，在对应级别原文段落做子串/词元命中；命中率过低（题干所问事实在原文中找不到落点）的题**拦截**，回原文核对题干是否问了原文没有的内容（历史教训：曾有题目据 zh 译文的添加句出题、原文根本无此事，分布与验算都照过）。粘合度只作曝光与拦截触发，具体阈值待全审补丁细化，本版先执行「关键名词短语零命中即拦截」。
- **流程**：全部题目与预设 `ans` 生成后，按 §6.28 最小可行定义执行验算：**全新会话，只注入四级文章原文＋题干＋选项，不给预设 `ans`、不给解析、不给任何生成记录**（平台支持多模型时验算模型与生成模型不同更佳，但不作放行条件；会话标识记入校验记录），由验算方逐题独立作答并给出**备选排序**；所得首选答案与预设 `ans` 逐题比对。
- **不一致处置（形式化判据）**：该题**拦截**，回到原文复核定案——① 若验算方排序中预设答案居首、只是首选不同口径表述冲突，按原文定案；② 若预设答案在验算方排序中**位列第二或更后**，判定该题**歧义或需改写**题干/选项；③ 若验算方首选与预设不同且预设在其排序中明显不成立，判定**预设答案错误**。定案后同步修正 `ans` 与双语解析，把分歧原因与判据类别记入校验记录。
- **修正后重跑**：任何经定案修正的题，必须**重跑该题验算**确认一致后才放行；全期最后做一次**最终一致性计数**（验算前后各一轮、修正题单独一轮），26 题比对结果（一致 N 题／定案 M 题／重跑通过 K 题）写入校验记录。
- **禁止**：由生成题目同一上下文自答自验（那不叫验算，见 §6.28）；验算方不得先看解析再「顺着解析答对」。

### 6.24 门禁七 · 词表出处机检

- **规则**：`WORDS` 每个 `lema` 必须在当期四级别 `paragraphs[].es` 中真实出现（§6.3 旧规只有倡导、本门禁起强制机检）。
- **机检方法（lemmatizer 优先、规则兜底）**：发布前脚本逐词核验——**第一优先用西语 lemmatizer**（如本地部署的 spaCy `es` 模型、Freeling 等）对四级别原文全文做词元化，以词元集合比对 `lema`，命中即过；lemmatizer 不可用时退到**精确子串匹配**为主方案；词形变化规则放宽（变位词干、复数 `-s`/`-es`、性数变体、重音差异）只作**辅助**，其命中只记「疑似命中」并须经词元化或逐条复核确认后才算通过——不得以近似规则单独作为命中依据（不规则变位如 `ir→fue`、`rey→reyes`、`bueno→buen` 规则处理不了，硬套必误杀/漏检）。两路皆无者判定「不在原文」。
- **处置**：不在原文的词**换掉或删**——优先换成当期原文中实际出现、符合同期主题且未被收录的词；**换词/补选后的新词条必须重新过本门禁、门禁三（词条自洽）与门禁四（语法机检，覆盖其 `ejemplo_es` 与释义中的西语文本）**，不得只验出处就放行；删词后不足 15 个时从原文补选至 15（补选词同走此重验）。**不许带病出刊**。
- **hardWords 出处（本门禁一并管辖）**：各级 `hardWords` 的 `lema` 必须命中**对应级别**原文（复用同一词元化逻辑核验，不在该级原文者换词或删、补足 8–10）；且当期 `hardWords` 与 `WORDS` 的 `lema` **交集应为零**——脚本断言交集为空，个别确属同主题核心词必须重合的，须在该难词 `analisis` 中注明重合理由，不注明的按重复收录拦截。
- **由来**：全量严查存量 31 期共 435 词，53 词（12.2%）不在当期四级别原文——旧指令只有「应自然出现」一句、无核验环节。

### 6.25 数量断言真拦截（v5.6 强化）

- **范围**：全部既有数量断言——`WORDS`＝15、各级段数（A1/A2 各 10、B1 ≥18、B2 ≥20）、题数（5/5/8/8）、B1/B2 难词各 8–10、难题标签数（B1 ≥2、B2 ≥4）、B1/B2 每段 35–50 词、期号严格递减连续。
- **口径**：断言失败 ＝ 校验不通过 ＝ **禁止推送**，与各门禁同级。**不得以任何理由跳过**：不得改小期望值绕过（呼应 §6.15：期望值只能随规范升版调整）、不得口头豁免、不得「先推后补」。确因规范变更需调整期望值的，**先改本文档条文并升版**，再按新规范执行。本条是对四重验证既有 vm 断言的**执行纪律升级，不新增第二套断言逻辑**，避免两套口径并存。
- **期望值版本挂钩（防黑改）**：全部数量期望值与本文档版本号绑定——校验脚本运行时须**从规范版本文件读取期望值与版本号**（见 §6.28），并在校验记录中输出「本期校验依据规范 vX.Y」一行留痕；脚本内写死数字、或期望值与当前规范版本对不上的，视为校验无效。任何阈值变更只能随规范升版发生，升版记录即变更审批痕迹。
- **回改循环上限**：任一门禁/断言失败后的「回改→重验」循环**最多 3 轮**（全期统一计数口径：同一校验项 3 轮）；3 轮仍不过，任务**终止并显式输出失败项与原因**，留待人工处理，禁止无限回改、禁止改小期望值「凑过」。
- **由来**：存量 08-06/08-07/08-08 三期 `WORDS` 各只有 5 个仍出刊——旧断言只算校验建议、未成拦截。

### 6.26 标注口径 · 栏目名定版（v5.6）

- **定版**：`WORDS` 区块在独立页、内置页、DOCX 三处的栏目名统一为 **「本期主题生词 · N 个」**，`N` 为本期 `WORDS` 实数（通常 15，以数据实数为准）；模板、DOCX 生成脚本与索引文案中的栏目文案一律按此写，新期不得回退旧名。发布前对三处栏目名做一次**字符串脚本断言**（三处逐字一致且 N 与数据实数相等），防模板漏改。
- **废止**：「高频词」栏目名（含「今日 N 个高频词」「高频词汇（N 个）」「15 个高频词」等一切旧形态）自 v5.6 起废止。
- **理由**：该表为全级别共用的主题词表（A1–B2 混编、按主题选词），既非按词频统计得出、也不对单一级别构成「生词表」，旧名名不副实；栏目名亦**不得写「出自课文」**——出处由 §6.24 机检在数据层保证，栏目名只作中性表述。

### 6.27 跨期去重（v5.6 新增）

- **规则**：新期 `WORDS` 定稿前，用脚本抽取**近 8 期**已发布 `articles/data/*.js` 的 `lema` 集合与本期求交集，比对结果写入校验记录。窗口 8 期写死于本规范（依据：存量重复回访集中在近期间隔，58 个重复 `lema` 多在数期内反复出现；窗口调整只能随规范升版，不接受个案改窗）。
- **处置**：重复 `lema` **一律先换词**（换当期原文中实际出现、近 8 期未收录的同主题词，补齐七字段后重过 §6.24 与门禁三）。**取消「同主题不可避免」式主观豁免**——确实换不出、必须保留的，须**同时满足三个条件**缺一不可：① 该词在当期原文命中（§6.24 出处机检通过）；② 该词确属同主题系列核心词（以上一次收录期的主题与 `tip` 可查证，非执行者口头认定）；③ 本期该词 `tip` 中明文注明「已于第 X 期收录、本期复现」。三条件与查证结果逐条记入校验记录，不满足者按重复收录拦截。
- **由来**：存量 58 个 `lema` 跨期重复、占位 75 条（`cuenta`/`biblioteca`/`alquiler`/`vivienda` 各出现 4 次），旧指令无去重条款。

### 6.28 独立复核原则（v5.6 总则）

- **总则**：核验的目的是抓生成方的盲区，**禁止纯自查自报**；但「独立」不写无法落地的愿望，只认下面的最小可行定义。
- **「独立」的最小可行定义（唯一口径）**：一个核验步骤算「独立」，当且仅当它在**全新会话**中执行，且**仅注入该核验所需的数据**（如原文、题干、选项、待核词条），**不注入任何生成记录**（生成过程、预设答案、解析草稿、生成方的推理与说明一律不给）。平台支持多模型时可再换模型，但**换模型不是独立的成立条件**，会话隔离＋输入隔离才是。若平台连多会话隔离都不支持，最小可行版为：同一任务内以「不依赖生成记录、输入仅限规格要求的原始数据」的方式重开核验步，并在校验记录中注明平台限制。核验会话的标识须记入校验记录备查。
- **必须独立**（按上定义执行）：①答案独立验算（§6.23）；②翻译对照的通读复核（§6.22）；③引文 ≥20% 抽核（§6.17）；④门禁三语义自洽的重点条目复查（§6.19）；⑤门禁四疑似误报条目的放行裁量（§6.21）。
- **脚本类校验的防污染口径**（脚本断言类，结果可复现、不依赖主观判断）：JS 语法校验、数量断言、答案分布统计、引文逐字子串断言、词表出处机检、翻译对照的数字/专名集合比对、跨期去重交集——可由同一 pipeline 执行，但**校验脚本的输入必须是数据产物本身，期望值只能从规范版本文件读取、禁止在脚本里写死数字**（防生成端改脚本/改期望值绕过）；**脚本输出必须留痕存档**，不得只口头报告「已校验」；v5.9 起留痕载体＝暂存 `meta.json` 的 `gates` 证据字段（§6.42），口头/日志报「已校验」不算留痕。
- **语义判断类**（词条自洽等）生成时可自查，但发布前须按本节定义由独立一方复查重点条目（见上「必须独立」④），自查结论不单独作数。

### 6.29 补推期校验定义（v5.6 补丁）

- **定义**：补推期（漏触发后补出的期次，含自愈补推）与正常新出刊**完全同规**：四重验证＋门禁一至门禁七＋本节全部口径**全量执行、不得裁剪、不得简化**，执行顺序同样按六之六卷首定死顺序。
- **留痕**：补推期的校验记录须显式标注「补推」属性（补推原因、原应出刊日期、实际执行日期），与正常期记录分开可辨；期号连续性断言对补推期同样生效，补推不得成为跳过任何门禁的理由。

### 6.30 检查清单补充（v5.6）

在 v5.5 的 52 项检查清单基础上，**新增**以下项（行号仅为清单序号，对应门禁见每行标注，全文以门禁编号为准）：

| # | 检查项 | 类别 |
|---|---|---|
| 53 | **〔门禁四〕西语语法/拼写机检通过（硬伤清零；机检不可用＝本期停刊并显式报错注明原因，无通读替代）** | 数据 |
| 54 | **〔门禁五〕中西翻译对照通过：zh 数字/专名集合与 es 对齐＋结论标记词对齐＋要点集合一致（机检无独有无漏译）＋按 §6.28 独立通读无添加/漏译/因果倒置** | 数据 |
| 55 | **〔门禁六〕题干原文粘合度前置通过＋答案独立验算一致（全新会话、仅注入原文与题目、与预设 ans 全等；不一致题已按排序判据复核定案、修正题已重跑，最终一致性计数留痕）** | 数据 |
| 56 | **〔门禁七〕词表出处机检通过：15 词逐词命中当期四级别原文（lemmatizer 优先、规则兜底疑似命中已确认），不在原文者已换/删且新词条已重过门禁三与门禁四** | 数据 |
| 57 | **〔§6.25〕数量断言全过且无跳过：15 词＋各级段/题数＋难词数＋难题标签数＋段词数区间＋期号连续（任一失败即停推；校验记录含「依据规范 vX.Y」行、回改未超 3 轮）** | 数据 |
| 58 | **〔§6.26〕栏目名为「本期主题生词 · N 个」且 N 与实数一致（独立页/内置页/DOCX 三形态，发布前已做三处栏目名字符串脚本断言）** | 数据 |
| 59 | **〔§6.27〕跨期去重已查：与近 8 期 lema 比对完成，重复已换词；保留者三条件齐备（原文命中＋同主题核心词可查证＋tip 注明复现）并逐条留痕** | 数据 |
| 60 | **〔§6.28〕独立复核落实：必须独立的核验步已按最小可行定义执行（全新会话＋仅注入核验数据＋不注入生成记录，会话标识留痕）；脚本类校验期望值取自规范版本文件、无写死数字，输出已留痕** | 流程 |
| 61 | **〔门禁七〕hardWords 出处通过：各级难词 lema 命中对应级别原文（词元化核验），且 hardWords 与 WORDS 的 lema 交集为零（重合者 analisis 已注理由）** | 数据 |
| 62 | **〔顺序〕本期校验按六之六卷首定死顺序执行（语法定稿后才跑引文逐字）；任一步回改上游产物已从受影响的最早一步重跑** | 流程 |
| 63 | **〔补推〕本期若为补推期：全门禁全量执行无裁剪，校验记录已标注「补推」属性（§6.29）** | 流程 |

## 六之七、内容质量定版（v5.7 · 2026-12-06 新增）

> **背景**：v5.6 卷首挂账的五维度全审阈值细则，本版销账。依据三份 2026-12-06 实测结论：①精炼全审（31 期，确认问题 255 条已修）；②方舟 API 全量复核（806 题逐题独立验算：答案仅 1 道双答案题有问题、已修；解析过薄 176 题、占 22%；B1/B2 共 496 题中真难题仅 5 道、62 个 B 级单元中 57 个一道真难题都没有）；③难词难度验真（839 条：真难 51%、一般 36%、术语认脸 9%、太易 4%）。另加同日站长逐件裁决 21 件争议沉淀出的口径。本节七条均为**发布前拦截项**，并入既有门禁流程执行（不新增门禁编号，归口见每条），只约束新出刊与补推期；存量另按修复清单处理。

### 6.31 词表定性 · 本期主题生词（v5.7 定版）

- **定性（唯一口径）**：`WORDS` 是**本期主题生词表**——选词范围**只限当期四级别原文中真实出现的、与本期主题相关的词**。不是「主题高频词表」：**原文里没出现的词，哪怕主题再相关、词频再高，一律不许收**（「高频」口径自 v5.6 废止栏目名起一并作废，不得以任何名义复活）。
- **执行**：即 §6.24 门禁七的定性依据——逐词出处机检（lemmatizer 优先），**文外词机检拦截**：命中不了当期原文的词换掉或删、删后从原文补选至 15，补选词重过门禁七与门禁三。校验记录逐词留出处段落号。
- **与栏目名的关系**：栏目名仍按 §6.26 定版「本期主题生词 · N 个」，不得写「出自课文」——定性管数据层选词，栏目名只作中性表述，两者不冲突。

### 6.32 跨段题解析逐段标号（v5.7 新增）

- **规则**：答案依据跨 **2 段及以上**的题（跨段落综合题及一切解析需引用多段的题），其 `es`/`zh` 解析中**每一处引文必须就地标明所属段号**（形如 `«…»（第 N 段）` 或等效的就近标注），**分引分标**；禁止只在解析开头笼统标一个段号、后文引文无标号；禁止把两段各摘半句拼成一句引文（拼接引文同时违反门禁一）。
- **校验**：随门禁一（§6.17）执行——脚本断言跨段题解析内的段号标注数 ≥ 其引用段数；≥20% 引文抽核时一并核对各引文段号是否属实，标错段号按引文错误拦截回改。
- **由来**：站长定版规矩（2026-12-06 裁决）——存量多道跨段题解析只标总锚点，学习者无法逐句对回原文。

### 6.33 难题真难判定（v5.7 新增）

- **定位**：§6.7.1 的难题标签计数（B1 ≥2、B2 ≥4）只管「标了几道」，本条管「是不是真的难」。**标签数达标但真难不足，同样不达标。**
- **下限（硬性）**：B1、B2 **每级至少 1–2 道**经下述判定为**真难**的题（即 B1 ≥1 且建议 2、B2 ≥2），不足即回改出题。
- **真难判定口径（满足其一且干扰项成立）**：①答案**不能靠单段字面定位**得出，须推理判断（作者态度/隐含结论/趋势）、观点辨析（多方立场区分）、长句/复合句结构理解、跨段落综合（整合 ≥2 段）或词汇深度（一词多义/语境义）之一；②且**干扰项有真实迷惑性**——错项须源于原文真实信息错位（他段事实、他人观点、近义辨析、时间/数字偷换），不得用与原文无关的荒谬选项凑数。
- **假难（毛病型，命中任一即判假难、按缺陷回改、不计入难题数）**：难在题干歧义或双答案；难在引文/段落定位错误；难题标签与实际考查类型不符（标签贴错）；选项本身设计缺陷（两项同义、正确项可凭格式/长度猜中）；题干问原文没有的内容。
- **执行**：由 §6.28 独立复核在答案验算（§6.23）时**逐题标注真难/假难及判据**，结果记入校验记录；假难題按 §6.23 不一致处置回改并重跑验算。

### 6.34 难词难度门槛（v5.7 新增）

- **规则**：`hardWords` 收词先过难度关——该词须达到「本级学习者**大概率不认识、或认识也会误读**」才许收。日常高频词、字面完全透明的普通词不许占难词位。
- **「难」的判据（满足任一可收，三者皆无不收）**：①词频明显高于本级应掌握范围（低频/书面/学术词）；②**搭配义或术语义 ≠ 字面义**（固定搭配、行业术语、政策用语）；③形近易混、一词多义的语境义、或构词不透明。
- **不许误杀（判据②的正面例）**：`búsqueda activa`（08-28 B1）字面似「积极寻找」，实为就业政策术语 `búsqueda activa de empleo`（登记求职并履行求职义务的状态），搭配义超出字面、B1 易误读——**算难词、应收**。凡术语/搭配义超出字面组成的，一律按判据②放行，不得按「字面透明」误删。
- **校验**：生成时逐词按判据自检并在校验记录逐词标注命中判据编号；发布前随 §6.28 独立复核抽查难词表，过易者换词（换词重过 §6.24 出处与本条），误杀术语者恢复。

### 6.35 同根派生算重叠（v5.7 新增）

- **规则**：§6.24 的「交集为零」只管同形 `lema`；本条扩及**同根派生与复合词**：`hardWords` 与 `WORDS` 之间出现同根近重复（如 `genómico` ↔ `genoma`、`tecnooligarca` ↔ `oligarca`），**视同近重复收录**——原则上只收一边。
- **保留例外**：确需两边都收的，难词 `analisis` 中**必须写明与根词的构词及语义区别**（差在哪、各自何时用；如 `tecnooligarca` 须注明专指科技领域掌权者、批判色彩强于泛指的 `oligarca`），**未写明区别的按重复收录拦截**。
- **校验**：脚本按词干近似比对曝光疑似同根对（结果只作曝光），由 §6.28 独立复核逐对定案（保留者查 `analisis` 区别句是否存在且准确），定案记入校验记录。

### 6.36 来源名与链接双核准（v5.7 新增）

- **规则**：每级 `sources` 的**来源名与 `sourceUrl` 必须双核准**才许写入：发布前实际打开链接（按 §6.6 的验证闭环），逐项核对——①打开的文章**标题/主题与本级正文一致**；②文章的**实际出处媒体与所标来源名一致**。**名实不符一律拦截**：链接指向另一篇文章、名 A 家而链接实为 B 家文章、来源名写错媒体，均属此类。
- **处置**：核不准的链接**宁可留空 `""`**（前端降级显示来源名），来源名按实证改正；**禁止**把别期/别篇的链接复用贴过来凑数。正确链接后补时同样须双核准。
- **执行**：与 §6.6.2 双入口来源一致性校验同批执行（`refine_data.js`／独立页／data 正文三处一致之外，再加「名—链—文三者相符」一层）。
- **URL 形态硬校验（v5.9 新增，正则黑名单机检）**：sourceUrl 先 URL-decode 再逐条匹配下列正则，任一命中＝列表/栏目/搜索页，直接拦截留空（去掉「原文」标示），不进入人工核准，禁止换一个列表页凑数：
  (?i)^https?://[^/]+/?$
  (?i)/(categor[ií]as?|category|categories|tags?|etiquetas?|search|buscar|b[uú]squeda|archivos?|archive|authors?|autores?|secciones|secci[oó]n|temas?|topics?|canales|channel)(/|$|[?#])
  (?i)/(comprensi[oó]n-(de-)?(lectura|auditiva)|expresi[oó]n-(oral|escrita)|gram[aá]tica|vocabulario|noticias|actualidad|econom[ií]a|deportes|cultura|sociedad|internacional|espa[nñ]a)/?$
  (?i)[?&](s|q|query|search|buscar)=
  例外：栏目段后带具体文章 slug 的文章页（如 `/noticias/<栏目>/<文章slug>`、路径末段为长 slug 且页标题为文章标题）不命中第三条（该条只拦栏目段收尾），可进入核准；官方公告/计划专页（如 IDAE 专页）须在 sourceCheck 记录中注明「专页」并写明页标题。标题兜底：页标题为栏目名/站名而非文章标题者，即使正则未命中也判列表页拦截。
- **核准记录留档（v5.9 新增）**：每级实际打开链接后，把核准结果写入 `meta.json` 的 `gates.sourceCheck`（每级一条：`{"level":"B1","url":"…","pageTitle":"…","media":"…","match":true,"checkedAt":"…"}`；留空级记 `{"level":"A1","url":"","reason":"无对应具体文章"}`）。**无记录＝未核准**，拦截交付。
- **由来**：来源抽查（62 级）查实 5 级链接错标/跨期复用（BBC 链接实为他文等），均为「链接存在但指错文章」，旧规只验可打开、未验名实相符。

### 6.37 解析详细度量化（v5.7 定版 · 销 v5.6 挂账）

- **达标定义（三要素，缺一即薄）**：每道题的 `es` 与 `zh` 解析必须同时具备——①**定位**：段落号＋逐字引文（受门禁一 §6.17 管辖）；②**为什么对**：说清答案与引文的对应关系（引文中的什么信息推出该选项），不得只写「故选 X」；③**主要干扰项为什么错**：至少点名**最具迷惑性的一个**干扰项，说明其错因并给出依据（出自哪段、与原文何处不符，或属无中生有/偷换概念）。
- **拦截口径**：缺任一要素 ＝ **薄解析**；**薄解析不许交付**——发布前须补齐三要素并复验，整级薄解析成片出现时整级回改。难题的解析三要素要求**从严**（难题干扰项错因必须逐项或至少点名两个主要干扰项）。
- **校验**：结构层脚本曝光（解析长度与「故选」式裸结论粗筛只作曝光），由 §6.28 独立复核随 ≥20% 引文抽核**同批逐题判三要素**，判定与补改结果记入校验记录。
- **由来**：方舟全量复核 806 题中 176 题（22%）解析只有一句定位、无对错理由，学习者看完仍不知为何错。

### 6.38 检查清单补充（v5.7）

在 v5.6 的 63 项检查清单基础上，**新增**以下项（行号仅为清单序号，归口见每行标注）：

| # | 检查项 | 类别 |
|---|---|---|
| 64 | **〔§6.31 词表定性〕WORDS 15 词全部出自当期原文（门禁七机检通过），无以「主题高频」名义收录的文外词；校验记录逐词留出处段落号** | 数据 |
| 65 | **〔§6.32 跨段标号〕跨段题解析逐处引文就地标段号（分引分标、无拼接引文），抽核段号属实** | 数据 |
| 66 | **〔§6.33 真难判定〕B1/B2 每级真难題 ≥ 下限（B1 ≥1、B2 ≥2），独立复核已逐题标真难/假难及判据；假难題已按缺陷回改、不计入难题数（标签计数 §6.7.1 另行达标）** | 数据 |
| 67 | **〔§6.34 难词门槛〕各级 hardWords 逐词标注命中难度判据编号；过易词已换、术语搭配义超出字面者未被误杀** | 数据 |
| 68 | **〔§6.35 同根重叠〕hardWords 与 WORDS 同根派生对已逐对定案：只收一边，或保留者 analisis 已写明与根词区别** | 数据 |
| 69 | **〔§6.36 来源双核准〕四级来源名与链接已实际打开核对：标题/主题与正文一致、出处媒体与来源名一致；核不准者链接留空、来源名已按实证改正** | 数据 |
| 70 | **〔§6.37 解析详细度〕全题解析三要素齐全（定位引文＋为什么对＋主要干扰项为什么错），无薄解析交付；独立复核同批判定留痕** | 数据 |

---

## 六之八、音频生产（v5.8 · 2026-12-06 新增）

> **本节管辖范围**：外刊精炼各期配套音频（朗读等 mp3）的**生产口径**。此前本指令全文无音频生产条款，音频口径只散见交接文档、指令本体未带；本版首次定版入指令，与《SIELE 音频换音色-交接 MD》及 ai-handoff《音频线新口径交接稿》（2026-12-06）口径一致，冲突时以本节为准。

### 6.39 音频生产口径（v5.8 定版）

- **① edge-tts 音色停用（红线）**：微软 edge-tts 的全部音色（la 用 Dalia、es 用 Elvira 等）**停用**——其使用条款不覆盖本站的公开分发用途，**不得用于任何新生产**，含正常期、补推期、补漏与临时补录；存量旧录音的替换处置按《SIELE 音频换音色-交接 MD》的替换计划走，不在本节范围，自动化不得自行处置存量。
- **② 新录音只用授权干净音色 ＋ 署名必问**：新录音只许使用授权干净（可商用、可公开分发）的音色合成；**凡许可证要求署名的音色，必须先报站长、经站长点头后才许用**（署名必问铁律，2026-12-05 站长亲定），未获点头一律不用，不得以「可商用可分发」为由默认采用；已获准且已落实署名的音色以交接 MD 现行清单为准。
- **③ 当前为试产期，不得自行恢复常态生产**：精炼新一期音频自 2026-12-06 起暂停常态生产、现处**试产期**——按《精炼音频试产交接词》（2026-12-06）先**试产一期**，试产音频**不推上线、不覆盖任何存量文件**，交回后由 **Miky 验收**（授权合规＋音质语速），再由**站长决定**是否恢复常态生产；**自动化不得自行恢复生产、更不得以旧音色恢复生产**。站长另行下令恢复后，本条试产口径自动失效、按届时口径执行。
- **④ SIELE 专项听力音频另行口径**：SIELE 专项听力音频的替换处置另有口径，细节见 ai-handoff《音频线新口径交接稿》（2026-12-06），本节不展开；自动化任务**不得自行处置**专项听力音频。

### 6.40 检查清单补充（v5.8）

在 v5.7 的 70 项检查清单基础上，**新增**以下项（行号仅为清单序号，归口见每行标注）：

| # | 检查项 | 类别 |
|---|---|---|
| 71 | **〔§6.39 音色红线〕本期如有任何音频生产，未使用任何 edge-tts 音色；所用音色全部为授权干净音色，须署名者已获站长点头并已落实署名** | 音频 |
| 72 | **〔§6.39 试产期〕试产期内未经常态生产新音频；试产产物未推上线、未覆盖存量，已按试产交接词单独成包待 Miky 验收** | 音频 |
| 73 | **〔§6.39 专项听力〕未自行处置 SIELE 专项听力音频（替换口径另见 ai-handoff《音频线新口径交接稿》）** | 音频 |

---

## 六之九、证据门禁与暂存改道（v5.9 · 2026-12-11 新增）

> **背景**：第 28/29/32 期答案分布偏斜、A1/A2 来源链接指向分类列表页、B1/B2 扩写事实无出处、解析引文省略号截断。v5.8 门禁条文齐全，失败模式是间歇未执行、无证据留档、直推公开仓无人拦。本节不新增质量标准，只钉死「执行＋证据＋落点」：**无证据＝未过，未过＝不许交付**。

### 6.41 扩写事实逐条出处（v5.9 新增）

- **规则**：四级正文中每个**可核事实**（数字、日期、比例、机构与人名、政策/法律细节、直接引语、排名与纪录类断言）必须能指到出处：优先所引来源原文；来源原文没有而扩写补入的，必须另附**可打开的具体页面链接**（同样过 §6.36 形态校验，禁列表页）。**无出处的事实一律删改**——删去该断言或改写为无具体断言的泛述，不许挂在单一来源名下冒充原文内容。
- **清单留档**：逐条登记写入 `meta.json` 的 `gates.factSources`（每条：`{"level":"B1","fact":"马德里-巴塞罗那 2025Q4 票价首次下跌","anchor":"<正文逐字子串>","tokens":["2025"],"source":"<来源名或链接>","inOriginal":true}`）。
- **覆盖下限机检（防选择性漏登）**：脚本扫描四级正文（paragraphs es），强特征命中逐条登记为待覆盖项——①数字/日期/比例/金额（正则 `\d` 含年份、百分比、货币）；②直接引语（引号串）；③专名（连续大写词组、机构/人名/地名候选）；④排名/纪录/政策断言关键词（récord、primero、ley、decreto、obligatorio 等清单）。每条 factSources 须带 `anchor`（正文逐字子串）与 `tokens`（该条覆盖的数字/专名 token）；机检判定：每个强特征命中至少被一条同 level 的 factSources 以 anchor 包含该命中文本或 tokens 含该 token 覆盖，**未覆盖命中清单非空＝本门禁未过**。上架侧重跑同一扫描复核覆盖，抽查归 Miky（见 §6.42 上架反算）。
- **引语从严**：带引号的人物引语必须逐字见于出处页面，查不到原文的引语删除或改间接转述并标出处。

### 6.42 证据总则与暂存改道（v5.9 新增；替换原直推落点）

- **无证据＝未过**：`meta.json` 的 `gates` 必须含齐 `quoteCheck`（§6.17）、`answerDist`（§6.18）、`sourceCheck`（§6.36）、`factSources`（§6.41）及既有门禁（`syntaxCheck`/`translationCheck`/`answerVerify`/`vocabSource`/`countAssert`/`wordSelfCheck`/`verifyLayer`，各为 `{pass,detail}` 结构化对象）共 11 字段，schema 见本节附（与交接文档同版）；任一缺失、为 false 或计数不达标，**禁止交付暂存**，回改后重跑受影响门禁并更新证据。口头或日志中的「已校验」不构成证据。
- **落点改道与命名写死**：产物**不再推公开仓** `siele-workbench`，改推私密仓 `celina0503qq-lab/ai-handoff` 扁平目录 `siele-refine-staging/<date>/`，内含真实文件名四件 `<date>.js`、`<date>.html`、`<date>.docx`、`refine_data.js`（不带 articles/ 前缀、禁止别名）＋`meta.json`（files 写真实文件名，meta 最后写入作完成哨兵）。
- **上架侧反算复核（防自报）**：Miky 上架前由 `<date>.js` 重算 answerDist 与 meta 比对、重跑引文子串机检、factSources 覆盖扫描、sourceUrl 正则、核 MD5 与 refine_data 新期 issue/date，并抽查引文与事实出处（inOriginal:false 全查、其余每级至少 2 条）；meta 自报不作唯一依据，不一致拒上架退回重产。复核通过后同步上云并回写上架登记；上架失败由 Miky 报站长，自动化不重复生产。
- **上架登记与期号/幂等**：登记文件 `siele-refine-staging/上架登记.json` schema 见本节附（与交接文档同版），只由 Miky 写、自动化只读。下一期 issue＝max(登记 latest.issue，暂存各期 meta.issue)+1，TARGET 日期＝max(登记 latest.date，暂存各期 meta.date)+7 天；暂存已有 `<TARGET>/`（meta 齐全）或登记 published 已含 TARGET → 静默结束；目录存在但 meta 缺失/损坏＝中间态显式报告，不静默不覆盖；登记不存在首跑由 Miky 按公开仓现行最大 issue/date 初始化，自动化读不到登记且暂存为空显式报告终止。读取失败重试 ≥3 次仍失败显式报告（同 §0.1）。
- **观察窗双写机器开关**：只看登记 `dualWrite.enabled`——true 时暂存＋公开仓双写，false（默认）只写暂存；开关由 Miky 按站长令翻转（含 until），自动化每期推送前必读，读不到显式报告、不自行决定。
- **音频不变**：音频不归自动化生产（Miky 侧管线，见 §6.39 与交接文档），meta.json 不含音频清单。

#### 附：meta.json 与上架登记.json schema（与交接文档同版）

meta.json：
```json
{
  "schemaVersion": "refine-meta/1",
  "issue": 33,
  "date": "2026-12-18",
  "files": ["2026-12-18.js", "2026-12-18.html", "2026-12-18.docx", "refine_data.js"],
  "md5": {
    "2026-12-18.js": "<md5 hex>",
    "2026-12-18.html": "<md5 hex>",
    "2026-12-18.docx": "<md5 hex>",
    "refine_data.js": "<md5 hex>"
  },
  "gates": {
    "quoteCheck":    { "total": 8, "hit": 8, "fail": [], "pass": true },
    "answerDist":    { "totalQuestions": 26, "total": [7, 6, 7, 6],
                       "byLevel": { "a1": [2,1,1,1], "a2": [1,2,1,1], "b1": [2,2,2,2], "b2": [2,1,3,2] },
                       "pass": true },
    "sourceCheck":   [ { "level": "A1", "url": "", "pageTitle": "", "media": "",
                         "match": false, "checkedAt": "<ISO8601>", "reason": "无对应具体文章" },
                       { "level": "B1", "url": "<具体文章页>", "pageTitle": "<页标题>",
                         "media": "<媒体名>", "match": true, "checkedAt": "<ISO8601>" } ],
    "factSources":   [ { "level": "B1", "fact": "<可核事实一句话>",
                         "anchor": "<正文逐字子串>", "tokens": ["2025", "85"],
                         "source": "<来源名或具体页链接>", "inOriginal": true } ],
    "syntaxCheck":   { "pass": true, "detail": "<关键计数/输出摘要>" },
    "translationCheck": { "pass": true, "detail": "<关键计数/输出摘要>" },
    "answerVerify":  { "pass": true, "detail": "<关键计数/输出摘要>" },
    "vocabSource":   { "pass": true, "detail": "<关键计数/输出摘要>" },
    "countAssert":   { "pass": true, "detail": "<关键计数/输出摘要>" },
    "wordSelfCheck": { "pass": true, "detail": "<关键计数/输出摘要>" },
    "verifyLayer":   { "pass": true, "detail": "<关键计数/输出摘要>" }
  },
  "producedBy": "siele-v3/辞秋侧",
  "producedAt": "2026-12-18T08:39:00+08:00"
}
```

- **字段字典（两文同版，唯一口径）**：`gates` 全部为结构化对象/数组，禁止布尔简写；字段固定为 `quoteCheck`、`answerDist`、`sourceCheck`、`factSources`、`syntaxCheck`、`translationCheck`、`answerVerify`、`vocabSource`、`countAssert`、`wordSelfCheck`、`verifyLayer` 共 11 项，缺一、类型不符或 `pass:false`（sourceCheck 以四级齐全＋match/reason 合规判定）一律视为未过、禁止交付。
- `answerDist.total` 为整期 A/B/C/D 计数（每位置 ∈ [4,9]、无零）；`byLevel` 为分级计数（每级无零、相邻题不连位，分级不适用 4–9）；`totalQuestions` 须等于 total 之和与 data 实际题数。
- `md5` 为 MD5 算法小写 hex，键名与 `files` 真实文件名逐一对应。
- **meta 自报不作唯一依据**：上架侧（Miky）必须反算复核——由 `<date>.js` 重算 answerDist 并与 meta 比对、重跑引文子串机检、重跑 factSources 覆盖扫描、重跑 sourceUrl 形态正则、核四件 MD5 与 refine_data 新期 issue/date；另抽查引文与事实出处（`inOriginal:false` 条目全查打开核对，其余每级至少抽 2 条）。任一不一致或抽查不符＝拒上架、退回重产，不许改 meta 凑数。

上架登记.json：
```json
{
  "schemaVersion": "refine-registry/1",
  "dualWrite": { "enabled": false, "until": null, "updatedBy": "Miky", "updatedAt": "<ISO8601>" },
  "latest": { "issue": 32, "date": "2026-12-11" },
  "published": [
    { "issue": 32, "date": "2026-12-11", "publishedAt": "<ISO8601>", "bundle": "refine_2026_12_11" }
  ]
}
```

- **读写权限**：`上架登记.json` 只由 Miky 写（上架后回写 latest/published，dualWrite 开关亦由 Miky 按站长令翻转）；自动化只读，禁止改写。
- **期号/日期口径**：下一期 issue ＝ max(登记 latest.issue， 暂存各期 meta.issue) ＋ 1；TARGET 日期 ＝ max(登记 latest.date， 暂存各期 meta.date) ＋ 7 天。暂存已有 `<TARGET>/` 目录（且 meta 齐全）或登记 published 已含 TARGET → 静默结束；暂存目录存在但 meta 缺失/损坏＝中间态，显式报告站长/Miky，不静默、不覆盖。
- **首跑**：登记文件不存在时，latest 按公开仓 refine_data.js 现行最大 issue/date 初始化（Miky 建文件），自动化读不到登记且暂存为空时显式报告终止，不自行猜期号。
- 读取失败重试 ≥3 次仍失败显式报告终止，禁止静默。

### 6.43 检查清单补充（v5.9）

在 v5.8 的 73 项检查清单基础上，**新增**以下项（行号仅为清单序号，归口见每行标注）：

| # | 检查项 | 类别 |
|---|---|---|
| 74 | **分布证据**：meta.json `gates.answerDist` 含整期＋分级计数且达标（整期每位置 4–9 无零、每级无零不连位） | 门禁 |
| 75 | **引文证据**：`gates.quoteCheck` hit=total、fail 为空，引号串无省略号 | 门禁 |
| 76 | **来源证据**：`gates.sourceCheck` 四级齐全，URL 过形态校验（无列表页），留空级有 reason | 门禁 |
| 77 | **事实出处**：`gates.factSources` 强特征覆盖扫描未覆盖清单为空（anchor/tokens 齐），无出处事实已删改，引语逐字有源 | 门禁 |
| 78 | **证据齐全**：`gates` 各字段齐备且 pass，缺一不交付 | 门禁 |
| 79 | **暂存落点**：真实文件名四件＋meta.json（最后写）推 ai-handoff `siele-refine-staging/<date>/`，files 与实物逐一对应、MD5 一致；双写只按登记 `dualWrite.enabled` | 推送 |


---

*最后更新：2026-12-11 · v5.9（新增「六之九、证据门禁与暂存改道」§6.41–6.43、检查项 74–79：无证据＝未过、扩写事实逐条出处＋覆盖机检、落点改道私密暂存＋上架反算、期号读上架登记、双写机器开关；仓库 SKILL.md 同步升 v5.9）· v5.8（新增「六之八、音频生产」§6.39–6.40、检查项 71–73：edge-tts 音色停用、干净音色＋署名必问、试产期口径、专项听力另行口径）· v5.7（新增「六之七、内容质量定版」§6.31–6.38、检查项 64–70：词表定性、跨段逐段标号、难题真难判定、难词难度门槛、同根派生重叠、来源双核准、解析详细度量化；销 v5.6 卷首阈值细则挂账）· v5.6 补丁（同日，经 DeepSeek 官方 Pro 核验后修订：独立复核改最小可行定义、门禁执行顺序定死、删机检通读后门、出处机检改 lemmatizer 优先并扩及 hardWords、去重取消主观豁免改三条件、补题干粘合度与补推期校验定义、回改上限 3 轮与期望值版本挂钩、门禁/检查项编号统一，检查项扩至 53–63）· v5.6：新增核验层补强（语法/拼写机检、中西翻译对照、答案独立验算、词表出处机检四门禁＋数量断言真拦截＋栏目名定版「本期主题生词 · N 个」＋跨期去重＋独立复核原则，见六之六，检查项 53–63），仓库 SKILL.md 同步升 v5.6 浓缩收录；五维度阈值类细则待全审报告后补丁 · 此前 v5.5：新增发布三门禁（引文逐字/答案分布/词条自洽，见六之五，检查项 49–52），仓库 SKILL.md 同步对齐双班查岗口径并浓缩收录三门禁 · 此前 v5.4（2026-10-01）：触发时刻调整为**双班查岗**（辞秋侧每天 08:30 + 本机侧每天 20:00，两班互为兜底；当日历经 08:00→09:00→双班两次调整，均为用户要求），幂等机制不变 · v5.3 记录：08:00→09:00（当日即被 v5.4 取代）· v5.2：自愈逻辑升级为**幂等版**（以 `articles/data/<TARGET>.js` 是否存在为裁判，取代易受缓存影响的日期公式，杜绝重复推送），实际触发定为每天 08:00（平台不支持「每 N 天」）；明确「日期 = 最近一个周五，不是触发当天」；删除过期期号预告（原「下一期为 2026-09-04 第17期」已与事实脱节）；补齐检查项 46/47；明确本文档与任务 prompt 冲突时以 prompt 为准 · v5.0：出刊频率由每 4 天调整为每 7 天（每周五；吸取 `*/4` 语义歧义导致 8-28 漏触发的教训，弃用日字段 `*/N` 写法）· 其余规范基于 v4.5 不变*

---

## 九、v6.0 选题防重复附加层（2026-12-27 生效，自第35期起严格执行）

> 依据：`ai-handoff/siele-refine-staging/2026-12-25/20261225-1856-Miky-SIELE外刊-WorkBuddy防重复交接.md`（2026-12-25 定版）。
> 持久化文件：**选题台账** `siele-workbench/.codebuddy/dedup-ledger.md`；**运行时细则** `siele-workbench/.codebuddy/dedup-rules.md`。每期查岗先读这两个文件。

### 9.1 选题查重（插入出刊流程第1步之前）

1. 读台账 `dedup-ledger.md`；每期交付后立即追加 4 行（A1/A2/B1/B2 各一行，指纹齐全：期号/日期/级别/三级标签/标题/关键词 5–10/核心实体 3–5 西语原词/核心事件一句话）。
2. 查重范围：**近 12 期**全部已交付稿件（选题/标题/导语/正文/练习/生词/图说），不许只看上一期、只看标题；**节日/时令题材回查近 52 期**（全台账）。
3. 三级标签「大类-子类-具体对象」：判重以「子类+具体对象」为准；**同级同题材🔴禁止**；仅大类相同不判重；子类同对象不同需人工复核（边界情况先问站长再交付）。
4. 指纹比对：🔴具体对象命中→退回重选；🟡关键词重合≥3且实体重合≥1、或标题/导语语义相似（同义改写也算）→换角度或换对象+写差异说明；🟢通过。
5. 跨级同题材须近 8 期未出现＋角度/文本/任务明显不同＋标注「跨级变体」＋差异说明；同期四级之间互查。
6. 节日例外：固定节日每年 1 次，须距上次 ≥52 期＋换切入角度＋标题导语核心信息不复用（禁换序标题）＋标注「年度时令例外」及上次期号；非固定时令按 12 期查重；每年 12 月列次年 1–6 月节日档期报站长。
7. 撞题处置：生成中发现撞题立即停用走备选池（每级常备 ≥3 不同题材，见 dedup-rules.md）；已生成后才发现→重写或备选替换，旧稿不得交付；连续 3 期同大类强制插入非同类题材。
8. **交付证据**：每期交付文件末尾附「查重记录」表（期号/级别/标题/三级标签/关键词/实体/比对期号范围/命中红黄绿/处置说明/日期），未附视为未完成交付。一行版：`第N期自查｜实体比对：近12期0命中｜同级查重：通过｜时令核查：通过｜明细见台账`。
9. 特殊指令：**第35期 A2 严禁再选三王节**（第30、34期已用）。跨年12颗葡萄（第28期）、圣诞市场（第31期）、圣诞彩票 El Gordo（第24期）A级均🔴不可用；圣无辜者节全台账未用🟢可作时令备选。

### 9.2 与既有门禁的关系

v6.0 附加层为选题阶段前置门禁，与 v5.9 六重验证/证据门禁并行，不互相替代；与运行时主 prompt 冲突时，防重复规则从严。
