---
name: siele-daily-refine-pack
description: SIELE 工作台外刊精炼推送流程 v5.6 同步执行版 — 每 7 天一期（日期取周五，自动化 siele-v3 双班查岗——辞秋侧 08:30 日常推送 + 本机侧 20:00 Glimmer 补漏查（漏推直接补推）——幂等自愈，也可手动触发）· 15 词 + 4 篇分级精读 (A1:10段5题/A2:10段5题/B1:≥18段8题/B2:≥20段8题，共26题) + Word 下载 + 在线阅读 + 原文链接，落到 GitHub Pages celina0503qq-lab.github.io/siele-workbench/articles/<date>/。硬性规范：题干/选项纯西语 + 解析标段落号、B1/B2 每段 35-50 词、B1/B2 难词 8-10 个含 ejemplo+analisis、B2 难题 ≥4/8 + B1 ≥2/8（此题考查…标签机器校验）、B1/B2 禁取材 RTVE（El País/BBC Mundo/官方专页）、内置页/独立页来源一致性、认证用 ~/.config/gh/hosts.yml oauth_token（禁明文 token/gh CLI/fine-grained PAT）、期号在线计算、HTML JSON.stringify 内联、四重验证、发布三门禁（引文逐字/答案分布/词条自洽，v5.5）、核验层四门禁（语法机检/翻译对照/答案独立验算/词表出处机检，v5.6 新增，均为发布前拦截；语法机检不可用＝停刊报错无替代、出处机检 lemmatizer 优先并扩及 hardWords、验算前过题干粘合度）、数量断言真拦截（期望值只读规范版本文件、回改上限 3 轮）、栏目名「本期主题生词 · N 个」、跨期去重（近 8 期、保留须三条件齐）、独立复核最小可行定义（全新会话＋仅注入核验数据＋不注入生成记录）、门禁执行顺序定死、补推期同规全量校验、4 文件推送缺一不可
read_when:
  - 用户要求生成西语外刊精炼推送（手动触发）
  - 自动化 (双班查岗 08:30/20:00 幂等漏期自愈检查) 推送触发
  - 需要把外刊内容接入 📚外刊精炼 菜单
  - 排查外刊期号错乱 / 引号语法错误 / 推送 404 / 链接失效 / 来源错误 / 段落过短 / 难词过少 / 题干中文
---

# SIELE 外刊精炼推送 (Daily Refine Pack) v5.6 同步执行版

> **权威源**：仓库 `.codebuddy/automation.md`（v5.6, 2026-12-06）。本 skill 是可直接执行的浓缩版。**权威顺序：WorkBuddy 任务 prompt > automation.md > 本 SKILL**，冲突时以上一级为准。
> **双触发**：① 自动化任务 `siele-v3`（id=5100839；双班查岗：辞秋侧 cron `0 30 8 * * *` 每天 08:30 + 本机侧 cron `0 0 20 * * *` 每天 20:00，Asia/Shanghai，两班互为兜底做幂等漏期自愈检查）② 用户手动要求「生成 X 月 X 号外刊精炼」。
> **仓库**：`celina0503qq-lab/siele-workbench`（GitHub Pages: `celina0503qq-lab.github.io/siele-workbench/`）。

---

## 〇、执行前必做：幂等漏触发自愈（v5.2，最高优先级）

> **业务出刊频率**：每 7 天一期，日期取周五。**实际触发频率**：每天两班查岗——辞秋侧 08:30 + 本机侧 20:00（平台不支持「每 N 天」，故用「每天查岗 + 幂等判定」实现等效；两班互为兜底，v5.4 起）。**推送分工（2026-12-06 站长定版）：日常推送由辞秋侧执行；Glimmer 负责补漏查，发现漏推时直接执行补推；Miky 不参与推送。**绝大多数日子会因幂等判定直接静默结束，这是预期行为。

1. 用 GitHub API 读**线上** `refine_data.js`（加 `Cache-Control: no-cache` 绕缓存），取所有 `issue` 最大值记 `MAX_ISSUE`，最新一期日期记 `LATEST_DATE`（必为周五）。
2. 算 `TARGET = LATEST_DATE + 7 天`（下一个应出的周五）。
3. **幂等判定（关键，防重复推送的硬保险）**：`articles/data/<TARGET>.js` 已存在 或 `REFINE_PACKS` 已有 `date == TARGET` → **一律视为已推送，直接静默结束**，不推送、不写文件。
4. **仅当「今天 ≥ TARGET 且产物不存在」才出刊**：期号 = `MAX_ISSUE + 1`（连续递增、不得跳号），日期 = `TARGET`（**不得挪到实际执行日**）。
5. 推送完成后**重新读线上** `refine_data.js`，对新 `LATEST_DATE` 重复 2–4，直到 `TARGET > 今天`（一次可补多期；多期选题互不重复、避开线上已用来源）。
6. **前置异常处理**：第 1 步读取失败（token 失效/DNS 不通/404）必须重试 ≥3 次或改 WebFetch；仍失败则**显式报告「自愈检查失败」并终止**，禁止静默结束（静默会把真实漏期误判为无需出刊）。
7. 期号与日期**一律实时读线上计算**，禁止照抄本文档、automation.md、本地副本或上一轮对话中的数字。

---

## 一、模块概述（每期产出）

| 部分 | 数量 | 说明 |
|---|---|---|
| 主题生词 | **15 个** | 生活/职场/时事，含 IPA/释义/中西双语例句/记忆提示；栏目名定版「本期主题生词 · N 个」（N＝实数），废止「高频词」栏目名（v5.6） |
| A1 精读 | 10 段 / 5 题 | 入门，陈述式现在时为主，段落直接定位 |
| A2 精读 | 10 段 / 5 题 | 基础，现在完成时/简单过去时 |
| B1 精读 | **≥18 段** / 8 题 | 进阶，虚拟式+条件式+复合句，含数据/引语 |
| B2 精读 | **≥20 段** / 8 题 | 高级，议论文体+学术词汇，多观点呈现 |

合计 **26 题**（5+5+8+8）。每篇含：原文链接（`.source-cta`）、DELE 考点分析、难词清单、阅读题（纯西语题干/选项 + 中西双语解析）、做题持久化 + 笔记（`swa_quiz_v1`）。

---

## 二、v4.5 硬性规范（自第 15 期起强制，违反即返工）

1. **题干 q / 选项 opts 必须纯西语**（A1–B2 全部等级），禁止中文题干/选项。解析 `es`/`zh` 中西混合，且必须标注段落号（`párrafo N` / `原文第 N 段`）并引用原句（引号 `\u201C...\u201D` 包裹）。
   - 验证：正则 `[\u4e00-\u9fff]` 断言 `q` 和 `opts` 无中文字符。
2. **B1/B2 每段西语 35–50 词**（用户明确指示）：**不要为了扩写而扩写**，35 词左右是正常水平；也不得为凑段数把长段拆成单句短段（第 14 期拆段教训）。
   - 验证：`段落 es.trim().split(/\s+/).length` 断言每段 ∈ [35, 50]。A1/A2 无此硬要求。
3. **B1/B2 难词各 8–10 个**，每项含 `w`/`m`/`ejemplo`（西语例句，优先取自原文）/`analisis`（详细分析 ≥2-3 句，涵盖词源、搭配、语法行为、语境义、DELE 考点、易混淆词中 ≥2 项）。A1/A2 保持 `{w, m}` 结构 5 个。
   - 难词必须在正文中自然出现（校验：`paragraphs.es` 拼接后 includes 每个难词）。
4. **难题率**：B2 ≥ 4/8（50%）、B1 ≥ 2/8（25%）。难题的 `zh` 解析末尾必须带固定标签：`此题考查推理判断` / `此题考查观点辨析` / `此题考查长句理解` / `此题考查跨段落综合` / `此题考查词汇深度`（**标签只能出现在 zh 解析里，禁止写进题干**）。
   - 验证：正则 `此题考查(推理判断|观点辨析|长句理解|跨段落综合|词汇深度)` 统计，断言 B2≥4、B1≥2。
   - 难题标准：推理判断（作者态度/隐含结论/趋势）/ 观点辨析（区分多方立场）/ 长句复合句（虚拟式/条件式/关系从句/倒装）/ 跨段落综合（整合两段以上）/ 词汇深度（一词多义/学术词/语境义）。
5. **B1/B2 禁取材 RTVE**（RTVE 链接长期只有频道页/列表页、溯源链接没有明确指向）。B1/B2 来源优先级：**El País 原文 > BBC Mundo 原文 > 官方机构/计划专页（如 IDAE）> 其他西语新闻媒体**。**严禁他语种媒体**（如 Japan Times，第 14 期曾误用被纠正）。
6. **内置页 + 独立页来源一致性**：`refine_data.js` 的 `sources[].sourceUrl` 与独立页 `.source-cta` href 必须逐字一致（A1/A2/B1/B2 四级），且 **refine_data.js 必须实际推送到线上**（不能只改本地，第 14 期曾因此内置页仍跳旧来源 Japan Times）。
7. **sourceUrl 必须可打开且内容与正文对应**：首页/频道页/列表页禁止；官方公告/计划专页（如 IDAE 的 `programa-energias-renovables-innovadoras`）可作为合法来源；无法找到时 `sourceUrl=""` 留空，**不可编造**。
8. **引文逐字门禁（v5.5 新增，发布前脚本校验、不过禁止推送）**：解析 `es`/`zh` 与选项中，凡引号（“…”）内引用的西语字符串，必须是所标段落（`párrafo N` / `原文第 N 段`）原文 `es` 的**逐字子串**（含标点、重音），不得改写、补词、跨段拼接。脚本逐条抽取**全部文本**（含解析）中的引文按段落号做子串断言；转述一律不套引号、只写段落号。**门禁边界**：只防凭空捏造，防不了断章取义式截取——段落锚点须一并核对（引文确属所标段落），发布前另保留 **≥20% 引文抽核**（按第 18 条最小可行定义独立执行并留痕；真正的人工抽核为离线动作、不作放行条件）查语境有无被截取歪曲。
9. **答案分布门禁（v5.5 新增，发布前脚本校验、不过禁止推送）**：正确项 `ans` 四位置分布分两层——**整期口径**（26 题合并）：无零位置、每位置 ∈ [4, 9] 题；**级别口径**（每级内部）：无零位置、相邻题正确项不连位。不过则**只挪选项位置**（同步修正 `ans` 与解析中的字母指代），不改题干与选项文字，挪完复验。
10. **词条自洽门禁（v5.5 新增）**：`WORDS` 与各级 `hardWords` 的释义/`tip`/`analisis` **不得自相矛盾**（词条内术语互释须一致，如 tip 写「cuento＝短篇」就不得把 novela corta 释为「短篇小说」，其应为「中篇小说」）；**词性标注须严谨**（`pos` 与实际词性一致，形容词的名词性用法须注明或改收完整词条，如 energía fotovoltaica）；释义不得混入他词概念。**形似搭配错、实为合法常见表达的不得径行替换**（如 `jornada laboral de cuatro días`＝每周四个工作日），应**补注消歧**保留原表达。语义自洽除生成时自查外，重点条目（含 `tip` 与释义相矛盾的断言）须纳入第 18 条独立复核的通读范围，自查不单独作数。
11. **语法/拼写机检门禁（v5.6 新增，发布前拦截）**：本期全部 `es` 文本（四级段落、题干/选项、解析、难词与词条例句）发布前逐段跑语法/拼写机检，**使用 LanguageTool 类开源机检**（语言 `es`）。**机检不可用 ＝ 本门禁失败：显式报错、停止本期发布并注明原因**，等环境恢复或人工介入，**禁止以通读/换模型替代放行、禁止静默跳过**（无运行时 fallback 后门）。拦截硬伤：拼写错误（不存在的词形）、明显变位错误、性数配合错误、主谓不一致；风格/语域建议只记录不拦截。硬伤回改后对改动段复跑（回改上限见第 15 条）；疑似误报只记入校验记录，放行裁量归第 18 条独立复核环节，生成方自写的误报理由不单独放行。执行顺序上本门禁先于第 8 条引文逐字（先语法定稿、再验引文）。
12. **中西翻译对照门禁（v5.6 新增，发布前拦截）**：`zh` 对 `es` **只许译、不许加**——数字、机构名、人名、地名、因果与结论不得在译文中新增、删改或强化（反例：存量某期 zh 凭空多出「世界银行预测……1,700 万人」一句、es 无此内容且题目据此出题）。执行：脚本逐段抽取双方**数字集合**（阿拉伯数字＋西语数字词两形）与**机构/专名集合**双向比对，zh 独有无据、es 有而 zh 漏译均报错；另做**结论标记词对齐**（como resultado/por lo tanto/debido a/según ↔ 因此/由于/据）曝光无数字无专名的疑似整句添加，并做 **es/zh 要点集合一致性比对**（两侧各压缩成要点清单，多出/缺失即报错）；再按第 18 条最小可行定义（全新会话、只给该段 es 与 zh、不给生成记录）**独立通读**查整句添加、因果倒置、语气强化。单位换算（如 millones→万）须等值，语序与习语化调整不算添加。
13. **答案独立验算门禁（v5.6 新增，发布前拦截）**：先过**题干原文粘合度前置机检**——逐题抽题干与预设答案的关键名词/动词短语在对应级别原文做子串/词元命中，关键短语零命中的题拦截（防题干问原文没有的事）。再按第 18 条最小可行定义验算：**全新会话、只注入原文＋题干＋选项（不给 ans、不给解析、不给生成记录）**逐题独立作答并给备选排序，与预设逐题比对。不一致按形式化判据定案：预设在验算方排序中**第二或更后 ＝ 题干歧义/需改写**；验算方首选不同且预设明显不成立 ＝ **预设错误**；定案后同步修正 `ans` 与解析并记录分歧原因与判据类别，**修正题必须重跑该题验算**，全卷最后做最终一致性计数留痕。禁止生成方同一上下文自答自验。
14. **词表出处机检门禁（v5.6 新增，发布前拦截）**：`WORDS` 每个 `lema` 必须真实出现在当期四级别原文中。机检 **lemmatizer 优先**：先用西语 lemmatizer（如 spaCy `es`/Freeling）对原文词元化、以词元集合比对；不可用时以精确子串匹配为主方案，词形变化规则放宽（变位词干、复数 `-s`/`-es`、性数变体、重音差异）只作辅助——规则命中只记「疑似命中」，须词元化或逐条复核确认才算过（`ir→fue`、`rey→reyes` 类规则处理不了，不得硬套）。皆无判「不在原文」，**换词或删**（删后从原文补选至 15）；**换/补的新词条须重过本条、词条自洽（10）与语法机检（11）**，不许带病出刊。**hardWords 同受本条管辖**：各级难词 `lema` 须命中对应级别原文，且与 `WORDS` 的 `lema` 交集应为零（重合须在 `analisis` 注明理由）。（存量 31 期 435 词中 53 词不在原文，旧规只有倡导无机检。）
15. **数量断言真拦截（v5.6 强化）**：全部数量断言（15 词、各级段/题数、难词 8–10、难题标签数、每段 35–50 词、期号连续）失败 ＝ **禁止推送**，与门禁同级，**不得以任何理由跳过**：不得改小期望值绕过、不得口头豁免、不得先推后补；期望值只能随规范升版调整。**期望值与规范版本号挂钩**：校验脚本只从规范版本文件读期望值、禁止写死数字，校验记录须留「依据规范 vX.Y」一行；任一校验项「回改→重验」**最多 3 轮**，超限任务终止并显式输出失败原因待人工。本条是对既有 vm 断言的执行纪律升级，不另设第二套断言。（存量曾有 3 期各 5 词仍出刊。）
16. **栏目名定版（v5.6）**：`WORDS` 区块在**独立页/内置页/DOCX 三形态**的栏目名统一为 **「本期主题生词 · N 个」**（N＝本期实数），模板与 DOCX 脚本文案按此写；发布前对三处栏目名做**字符串脚本断言**（逐字一致且 N 与实数相等），防模板漏改；**废止「高频词」栏目名**（含「今日 N 个高频词」等旧形态），亦不得写「出自课文」（出处由第 14 条机检在数据层保证）。
17. **跨期去重（v5.6 新增）**：新期 `WORDS` 定稿前与**近 8 期**（窗口写死、只随升版调整）已发布 `lema` 集合脚本比对；重复者**一律先换词**（换原文实有、近 8 期未收录的同主题词）。**取消主观豁免**：确实换不出须保留的，须三条件齐备缺一不可——①当期原文命中（第 14 条通过）②确属同主题系列核心词（以上次收录期主题/`tip` 可查证）③本期 `tip` 注明「已于第 X 期收录、本期复现」，三条件查证结果逐条留痕。（存量 58 lema 重复、占位 75 条。）
18. **独立复核原则（v5.6 新增）**：禁止纯自查自报；「独立」只认**最小可行定义**——核验步在**全新会话**执行、**仅注入核验所需数据**（原文/题干/选项/待核词条）、**不注入任何生成记录**（预设答案、解析草稿、生成推理一律不给）；换模型只是加分项、不是成立条件；平台不支持多会话时，以「不依赖生成记录、输入仅限原始数据」重开核验步并注明平台限制，会话标识记入校验记录。**必须独立**：答案验算（13）、翻译通读复核（12）、引文 ≥20% 抽核（8）、词条自洽重点条目复查（10）、语法机检疑似误报的放行裁量（11）。**脚本断言类**（语法结构、数量、分布统计、引文字串、出处机检、集合比对、去重交集）可同 pipeline 执行，但期望值只许从规范版本文件读取、禁止写死，脚本输出必须留痕，不得口头报「已校验」。**补推期与正常期完全同规**：全门禁全量执行、不得裁剪，校验记录标注「补推」属性。门禁执行顺序定死：四重验证 → 语法机检（11）→ 出处/去重（14/17）→ 翻译对照（12）→ 答案验算（13）→ 引文逐字＋抽核（8）→ 答案分布（9）→ 词条自洽（10）；上游回改须从受影响的最早一步重跑。

---

## 三、完整执行流程（8 步）

### 第 1 步：确认日期 / 星期 / 期号 / 主题
- 日期 = 最近一个周五（不是触发当天）；补推期日期 = `LATEST_DATE + 7 × (K − MAX_ISSUE)` 天（须落在周五）；星期中文（一~日）
- **期号必须在线读线上 `refine_data.js` 最大 issue + 1**（禁止凭记忆/猜测）
- 4 主题方向：A1 生活场景 → A2 文化/社会 → B1 经济/科技趋势（含数据引用）→ B2 深度分析/争议话题（含专家引语）

### 第 2 步：取材原文（内容多、可打开的链接）
- **B1/B2**：用 `WebFetch`（沙箱 curl 直连 El País/BBC 常 TLS 失败，WebFetch 走不同网络路径可用）打开候选文章，确认：① 返回 200 ② 正文确为该主题 ③ 内容足够（≥10 个事实点/数据/引语），再定稿选材
- **B1/B2 禁 RTVE、禁非西语媒体**；优先 El País > BBC Mundo > 官方专页（IDAE 等）
- **A1/A2**：DELE Ahora / RTVE 具体文章页（非频道页）
- **「尽量不改原文」**：真实链接 + 真实原文事实 + 按难度分级改写，尽量不大改原意、数据、引语、机构名

### 第 3 步：生成数据 JS（`articles/data/<date>.js`）
格式见「五、数据 Schema」。约束：
- B1/B2 每段西语 35–50 词；quiz 的 q/opts 纯西语；es/zh 解析标段落号引用原句；难题 zh 带标签；B1/B2 hardWords 各 8–10 含 ejemplo/analisis
- `zh` 值含中文引号 `""` 必须转义为 `\u201C`/`\u201D`
- 语法校验：`node -e "new Function(fs.readFileSync('articles/data/<date>.js','utf8'))"`
- 数据校验（vm）：15 WORDS + A1(10p/5q) + A2(10p/5q) + B1(≥18p/8q) + B2(≥20p/8q) + 每段 35-50 词 + 纯西语 + 难题标签数 + 难词数 + 难词在正文出现 + **三门禁脚本校验（引文逐字命中所标段落 / 答案分布双层达标 / 词条自洽，见「二」8–10）** + **核验层四门禁（语法机检 / 翻译对照集合比对 / 词表出处机检，脚本部分在此并跑；答案独立验算与翻译通读在第 7 步执行，见「二」11–14）**；数量断言失败即停（见「二」15）

### 第 4 步：生成独立 HTML（`articles/<date>.html`）
- **以最近一期已验证的 v3 模板为基准**（如 `2026-08-20.html`）复制，仅替换：title / topbar h1+sub（期号、星期、4 主题）/ 4 篇 `<h2>` 标题 / `.source-cta` href / footer 日期 / `articles/<date>.docx` 链接 / WORDS+ARTICLES 数据块
- **数据内联必须用 JSON.stringify**（最高优先级，第 11 期踩坑）：
  1. 先在 data JS 生成并验证数据
  2. `node -e` + `vm.runInContext` 提取 WORDS/ARTICLES 为 JSON
  3. `JSON.stringify` 序列化插入 `<script>`（自动转义 `"` 为 `\"`）
  4. **禁止** rfind / 正则 `([^"]*)` / 逐行扫描 / 手工拼接
- hardWords 渲染兼容 ejemplo/analisis 字段（有则展开，无则兼容旧数据）

### 第 5 步：生成 DOCX（`articles/<date>.docx`）
python-docx：标题副标题（日期/期号/主题）/ 15 词（含 IPA/释义/例句/提示）/ 4 篇中西对照 / DELE 考点 / 难词（B1/B2 含例句+分析）/ 阅读题（题目+选项+答案+解析）。原文链接用真实 `<w:hyperlink>`（代码见「八」）。

### 第 6 步：更新索引 `refine_data.js`（期号连续性防护）
- 新日期条目**只插入 `REFINE_PACKS` 最前面**，绝不删除/覆盖任何已有条目
- `sources` 四等级 `source/sourceUrl/topic` 与独立页 `.source-cta` 逐字一致
- 推送前 `vm.runInContext` 断言期号从新到旧**严格递减且连续**（14,13,...,1），断裂/跳号不得推送

### 第 7 步：四重验证 + 发布门禁（v5.5 三门禁 + v5.6 核验层，推送前必做）
1. **JS 语法**：HTML 每个 `<script>` 块 `new Function()` 通过
2. **数据完整性**：vm 验证 15 词 + 4 级段/题数 + 每段 35-50 词 + 难词 8-10 含字段 + 题干/选项纯西语 + 难题标签数达标
3. **期号连续性**：REFINE_PACKS 严格递减连续
4. **浏览器渲染**：playwright/chromium 无头打开 `file://` 页面，断言 JS 运行时错误数 = 0、词汇卡 = 15、各级段落/题目数正确、难词展开项数 = 难词总数（**期望值从数据动态读取，勿硬编码**——第 14 期曾因难词 6→10 后脚本期望仍写 12 而误报）
5. **发布三门禁（v5.5）**：引文逐字（引号内西语串逐字命中所标段落原文）+ 答案分布（整期无零位置、每位置 4–9 题；每级别无零位置、相邻不连位）+ 词条自洽（释义不自相矛盾、词性标注严谨），**任一不过禁止推送**；引文另保留 ≥20% 抽核（按第 18 条最小可行定义独立执行，防断章截取）。三门禁与四门禁的实际执行顺序按第 18 条定死顺序交错执行（引文逐字在语法定稿后、分布与自洽收尾），不得按本清单排列抢跑
6. **核验层四门禁（v5.6，按定死顺序执行）**：语法/拼写机检（硬伤清零；**不可用＝停刊报错、无替代放行**）→ 词表出处机检（lemmatizer 优先、15 词与各级 hardWords 逐词命中对应原文）→ 中西翻译对照（数字/专名集合＋结论标记词＋要点集合机检通过 + 按最小可行定义独立通读无添加/漏译）→ 答案独立验算（先题干粘合度、再全新会话只凭原文重答、与预设全等，不一致已按排序判据定案且修正题已重跑），**任一不过禁止推送**；另核：栏目名三形态字符串断言（「本期主题生词 · N 个」且 N 实）、跨期去重已查（保留者三条件齐）、数量断言无一跳过且回改未超 3 轮、必须独立的核验步确已按最小可行定义执行且留痕、补推期已标注属性（见「二」11–18）

### 第 8 步：推送到 GitHub（Contents API）+ 验证部署

**认证（v4.4 修正，重要）**：
- **不要用 fine-grained PAT、不要依赖 gh CLI**（曾出现只读 403「Resource not accessible by personal access token」）
- **从 `~/.config/gh/hosts.yml` 的 `github.com.oauth_token` 读取 token**（有 contents:write，已验证）；回退环境变量 GH_TOKEN
- **禁止把 token 明文写进命令、脚本、git URL 或 commit message**

```python
# /tmp/push.py —— hosts.yml oauth_token + Contents API PUT
import subprocess, json, base64, yaml
TOKEN = yaml.safe_load(open("/root/.config/gh/hosts.yml"))["github.com"]["oauth_token"]
RESOLVE = ["--resolve", "api.github.com:443:140.82.121.5"]   # 必加，否则 TLS 失败
def get_sha(path):
    r = subprocess.run(["curl","-s","-H",f"Authorization: token {TOKEN}",
        "-H","Accept: application/vnd.github+json",*RESOLVE,
        f"https://api.github.com/repos/celina0503qq-lab/siele-workbench/contents/{path}"], capture_output=True, text=True)
    return json.loads(r.stdout).get("sha")
def put(path, msg):
    b64 = base64.b64encode(open(f"/workspace/siele-workbench/{path}","rb").read()).decode()
    payload = {"message": msg, "content": b64, "branch": "main"}
    sha = get_sha(path)
    if sha: payload["sha"] = sha        # 更新已有文件必须带 sha，否则 409
    r = subprocess.run(["curl","-s","-X","PUT","-H",f"Authorization: token {TOKEN}",
        "-H","Accept: application/vnd.github+json","-H","Content-Type: application/json",
        *RESOLVE,"-d",json.dumps(payload),
        f"https://api.github.com/repos/celina0503qq-lab/siele-workbench/contents/{path}"], capture_output=True, text=True)
    d = json.loads(r.stdout)
    assert "content" in d, f"推送 {path} 失败: {d.get('message')}"
    print(f"✅ {path} -> {d['content']['sha'][:12]}")
# 4 个文件缺一不可（漏推 refine_data.js 会导致内置页来源错误）
for p in ["articles/data/<date>.js", "articles/<date>.html",
          "articles/<date>.docx", "refine_data.js"]:
    put(p, f"refine: <date> 第N期")
```

**部署验证**：
- Pages 自动构建约 1-2 分钟，期间新页面 404 是**正常现象**，勿重复推送
- 查构建：`GET /repos/celina0503qq-lab/siele-workbench/pages/builds/latest` 的 status → 等 `built`
- Pages 访问：`--resolve celina0503qq-lab.github.io:443:185.199.108.153`
- 最终：curl 线上页面 200 且 grep 到正确 title/期号/主题；**回读 refine_data.js 确认四等级来源正确、无旧来源残留（Japan/RTVE）**

---

## 四、原文链接准确性（用户会问，硬性）

- `sourceUrl` 指向**内容与正文直接对应、可打开的页面**；**禁首页/频道页/列表页**（RTVE 的 `rtve.es/noticias/economia/` 即反例，第 14 期被否决）
- **官方公告/计划专页可作为合法来源**（v4.5）：如 IDAE `https://www.idae.es/ayudas-y-financiacion/programa-energias-renovables-innovadoras`
- 验证：`curl -s -o /dev/null -w "%{http_code}" <url>` 应 200；沙箱 curl 连不通（El País/BBC TLS 失败）时**改用 WebFetch 验证**
- 付费墙（El País 等）可填，页面标「可能需要订阅」
- 同一篇原文不得跨等级复用；无可用链接时 `sourceUrl=""`（前端降级显示来源名），**不可编造**
- 链接必现 3 处：工作台 refine 卡片 `.refine-source-cta` / 独立页 `.source-cta` / DOCX 真实 `<w:hyperlink>`

---

## 五、数据 Schema（`articles/data/<date>.js`）

```js
window.__REFINE_DATE__ = "YYYY-MM-DD";
window.WORDS = [
  { lema:"...", ipa:"[...]", pos:"m./f.", significado:"中文释义",
    ejemplo_es:"西语句子", ejemplo_zh:"中文翻译", tip:"记忆提示（含DELE考点/易混淆辨析）" }
  // 共 15 个，主题生词应在文章段落中自然出现（用于 highlightWords 高亮）；出处由机检强制（v5.6，见「二」14）
];
window.ARTICLES = {
  a1: {
    paragraphs:[{es:"西语句子",zh:"中文翻译"},...10],
    dele:"A1 考点：<b>语法点</b>说明...",
    hardWords:[{w:"难词",m:"中文释义"},...5],      // A1/A2 仅 w+m
    quiz:[{q:"¿Pregunta en español?",opts:["Opción A","Opción B","Opción C","Opción D"],ans:0,es:"解析(西语,含 párrafo N)",zh:"解析(中文,含原文第N段)"},...5]
  },
  a2: { /* 同上，10段/5题 */ },
  b1: {
    paragraphs:[...≥18 段，每段 35-50 词],
    dele:"B1 考点：<b>...</b>",
    hardWords:[{w:"难词",m:"释义",ejemplo:"西语例句",analisis:"详细分析(≥2-3句)"},...8-10],
    quiz:[...8 题（≥2 难题，zh 带「此题考查…」标签）]
  },
  b2: { /* ≥20段/8题（≥4难题带标签）；hardWords 8-10 含详细分析 */ }
};
```

- **题干 q / 选项 opts 纯西语**；解析 es/zh 标段落号并引用原句
- **level key 全小写** `a1/a2/b1/b2`（与 swa_quiz_v1 存储键一致，大小写不一致导致数据不互通）
- 文章标题/来源名/链接**不内嵌数据**，硬编码在 HTML `<h2>` 与 `.source-cta`，替换模板时一并更新
- `dele` 字段兼容 string（HTML）或 array（chips）

---

## 六、refine_data.js 索引模板

```js
window.REFINE_PACKS = {
  "<new date>": {   // 只插最前面，绝不覆盖
    date:"YYYY-MM-DD", weekday:"X", issue:N,
    theme:"A1主题 · A2主题 · B1主题 · B2主题",
    sources:[
      { level:"A1", source:"来源名", sourceUrl:"https://...", topic:"文章主题" },
      { level:"A2", source:"来源名", sourceUrl:"https://...", topic:"文章主题" },
      { level:"B1", source:"来源名", sourceUrl:"https://...", topic:"文章主题" },
      { level:"B2", source:"来源名", sourceUrl:"https://...", topic:"文章主题" }
    ]
  },
  "<old date>": { /* 已存在条目绝不删除 */ }
};
```

---

## 七、Quiz 持久化与云同步（swa_quiz_v1）

- 存储键 `swa_quiz_v1`；独立页 `QuizData` 与工作台 `RefineQuizDB` 对等共用
- level key 必须全小写；`attempts[0]` 恒为最新；重做时旧 attempt 标 `completed:true`，新 attempt 插头部
- `notes` 附 `notesTs`，云同步按 notesTs 取较新（`mergeQuizzes`）
- 笔记存 `quizzes[date][level].notes`；旧 `refine_notes_v1` 启动时自动迁移
- 云同步链路：`serializeCloud` 打包 swa_quiz_v1 → 云端（Gist/Gitee/CloudBase/JSONBin）→ `mergeData`/`mergeQuizzes` 合并 → 写回

---

## 八、DOCX 真实超链接（python-docx）

```python
def add_hyperlink(paragraph, text, url, font_size=10, color="0066CC", bold=True, underline=True):
    part = paragraph.part
    r_id = part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    hyperlink = OxmlElement('w:hyperlink'); hyperlink.set(qn('r:id'), r_id)
    new_run = OxmlElement('w:r'); rPr = OxmlElement('w:rPr'); new_run.append(rPr)
    t = OxmlElement('w:t'); t.text = text; t.set(qn('xml:space'), 'preserve'); new_run.append(t)
    hyperlink.append(new_run); paragraph._p.append(hyperlink); return hyperlink
```
验证用 Python zipfile（Playwright 读 docx 是二进制 ZIP，正则搜不到）：
```python
import zipfile, re
with zipfile.ZipFile('X.docx') as z:
    rels = z.read('word/_rels/document.xml.rels').decode()
    targets = re.findall(r'Target="(https?://[^"]+)"', rels)
    doc_xml = z.read('word/document.xml').decode()
    # target 数 == hyperlink 数 == 4
```

---

## 九、已知坑点速查（从 automation.md 6.1-6.16 提炼）

| 坑 | 正确做法 |
|---|---|
| JS 中文引号破坏语法 | `zh` 内 `""` 转义 `\u201C`/`\u201D` |
| HTML 内联引号错误（missing ) after argument） | 必须 JSON.stringify，禁止手工拼接 |
| 期号错乱/覆盖前期 | 在线读 max+1；只插最前；PUT 带线上 sha |
| 难题率不可验证 | zh 解析带「此题考查…」标签，正则统计 |
| 难词过少 | B1/B2 各 8-10 个，含 ejemplo+analisis |
| 题干中文 | q/opts 纯西语，难题维度写 zh 解析 |
| 段落过短/拆段凑数 | 每段 35-50 词，勿为扩写而扩写 |
| 来源无明确指向（RTVE 频道页） | B1/B2 禁 RTVE；用 El País/BBC/官方专页 |
| 内置页跳旧来源 | refine_data.js 必须实际推送；三处 sourceUrl 逐字一致 |
| 验证脚本硬编码期望值 | 期望值从数据动态读取 |
| 推送 403 | 用 hosts.yml oauth_token，弃 fine-grained PAT/gh CLI |
| Pages 404 | 构建延迟 1-2 分钟，等 built 再验证，勿重复推送 |
| 解析引文与原文对不上（改写/拼接/凭空补词） | 引文逐字门禁：全部文本引号内西语串必须逐字命中所标段落（转述不套引号），脚本校验；另 ≥20% 抽核（最小可行定义独立执行）防断章截取 |
| 答案分布偏斜可蒙（如某位置整期 0 题） | 答案分布门禁：整期每位置 4–9 题无零、级别内无零且相邻不连位；只挪位置不改文字 |
| 词条释义自相矛盾 / 词性标注含糊 | 词条自洽门禁：术语互释一致、pos 严谨；形似错实为合法表达者补注消歧不替换 |
| 西语原文拼写/变位硬伤漏网 | 语法机检门禁（v5.6）：LanguageTool 类机检发布前全量跑，硬伤拦截；不可用＝显式报错停刊、无替代放行 |
| 译文加戏（zh 凭空多出 es 没有的数字/机构/结论） | 翻译对照门禁（v5.6）：只许译不许加，数字/专名集合＋结论标记词＋要点集合机检比对 + 最小可行定义独立通读 |
| 预设答案本身错了无人发现 | 答案独立验算（v5.6）：先题干粘合度机检，再全新会话只注入原文与题目重答（不给生成记录），不一致按排序判据定案、修正题重跑 |
| 词表词不在原文（凭主题印象选词） | 出处机检（v5.6）：lemmatizer 优先逐词核验当期四级原文（规则放宽只算疑似命中），不在者换/删；hardWords 同管且与 WORDS 交集应为零 |
| 数量断言失败仍出刊（曾有 3 期各 5 词） | 断言真拦截（v5.6）：失败即停推，不得改期望值绕过、不得先推后补；期望值只读规范版本文件、回改上限 3 轮 |
| 跨期重复收词占位 | 与近 8 期 lema 比对去重（v5.6）：重复一律先换词，保留须三条件齐（原文命中＋同主题核心词可查证＋tip 注明复现） |
| 栏目名还写「高频词」 | 栏目名定版「本期主题生词 · N 个」（v5.6），三形态统一、N 取实数 |

---

## 十、工作台内置模块（index.html 内）

- `renderRefine()` 静态壳 + `renderRefineBody()` 异步（`loadRefineData(date)` → 渲染 15 词 + 4 篇 + 26 题）
- `selectRefineDate(d)` / `selectRefineLevel(l)` 切换；`_refineAutoLoad()` hook 包裹 renderMain
- `loadRefineData` 用 `__REFINE_CACHE` + `__REFINE_INFLIGHT` 缓存，动态 `<script>` 加载 `articles/data/<date>.js`
- **内置页来源名/链接取自 `refine_data.js` 的 `sources[]`，正文取自 `articles/data/<date>.js`**；独立页来源硬编码在 `.source-cta`
- TTS：`_bindRefineWordSpeak/_bindRefineParaSpeak/_bindRefinePlayAll/_bindRefineScore/_bindRefineRate`；`window.__refineSpeakRate/__refineSpeakQueue`
- 难词高亮：优先 `paragraphs[].vocab`，回退 `a.hardWords`；`\b` 词边界 + tooltip

---

## 十一、验收清单（推送前逐项勾选）

- [ ] 15 词卡完整（lemma/IPA/释义/双语例句/记忆提示）
- [ ] 4 篇 10/10/≥18/≥20 段；26 题（5/5/8/8）
- [ ] B1/B2 每段西语 35–50 词（勿为凑数扩写，也勿拆段）
- [ ] 题干 q / 选项 opts 纯西语；解析标段落号并引用原句
- [ ] B2 难题 ≥4、B1 难题 ≥2（zh 带「此题考查…」标签）
- [ ] B1/B2 难词各 8–10 个，含 ejemplo+analisis，且正文自然出现
- [ ] 4 个原文链接可打开（curl/WebFetch 200）；B1/B2 无 RTVE、无非西语媒体；无则留空不编造
- [ ] 期号在线读 max+1；REFINE_PACKS 严格递减连续；只插最前不覆盖
- [ ] HTML 数据 JSON.stringify 内联；Playwright 渲染 0 JS 错误
- [ ] refine_data.js 与独立页四等级 sourceUrl 逐字一致，且已实际推送线上
- [ ] DOCX 含 4 个真实超链接（zipfile 校验）
- [ ] 认证用 hosts.yml oauth_token；无明文 token；Contents API 推送 4 文件
- [ ] 等 Pages built 后 curl 线上 200 + 正确 title/期号/主题；回读 refine_data.js 无旧来源残留
- [ ] 引文逐字门禁通过（脚本，覆盖解析引文、转述无引号）+ ≥20% 引文抽核（按最小可行定义独立执行）无断章截取、段落锚点无误（v5.5）
- [ ] 答案分布门禁通过：整期四位置无零且各 4–9 题、每级别无零且相邻不连位（v5.5）
- [ ] 词条自洽门禁通过：释义/提示/分析互不矛盾、词性标注严谨、合法表达未被误改；重点条目已过独立通读复查（v5.5）
- [ ] 语法/拼写机检通过：硬伤清零（机检不可用＝停刊报错、无替代放行；疑似误报放行已经独立环节裁量）（v5.6）
- [ ] 中西翻译对照通过：数字/专名集合＋结论标记词＋要点集合机检对齐 + 独立通读无添加/漏译（v5.6）
- [ ] 题干粘合度通过 + 答案独立验算一致：全新会话仅注入原文与题目作答、与预设全等，不一致已按排序判据定案、修正题已重跑、最终一致性计数留痕（v5.6）
- [ ] 词表出处机检通过：15 词逐词命中当期四级别原文（lemmatizer 优先、规则疑似命中已确认），换/补词已重过自洽与语法机检（v5.6）
- [ ] hardWords 出处通过：各级难词命中对应级别原文，且与 WORDS 的 lema 交集为零（重合已注理由）（v5.6）
- [ ] 数量断言全过且无跳过（15 词/段题数/难词数/标签数/期号连续）；校验记录含「依据规范 vX.Y」、回改未超 3 轮（v5.6）
- [ ] 栏目名为「本期主题生词 · N 个」且 N 实（三形态字符串断言一致）；跨期去重已查（近 8 期，保留者三条件齐）（v5.6）
- [ ] 独立复核落实：必须独立的核验步已按最小可行定义执行（全新会话＋仅注入核验数据＋不注入生成记录），脚本期望值取自规范版本文件、输出已留痕（v5.6）
- [ ] 门禁按定死顺序执行、上游回改已重跑受影响步骤；本期若为补推期，校验记录已标注「补推」属性且无裁剪（v5.6）

---

## 十二、本 SKILL 与「自动化指令」的关系

- **自动化任务 `siele-v3` 的 prompt**（WorkBuddy 侧）：双班查岗（辞秋侧 08:30 日常推送 / 本机侧 20:00 Glimmer 补漏查、漏推直接补推）触发时直接读取，是推送的执行入口（内含幂等自愈检查块）；Miky 不参与推送
- **`.codebuddy/automation.md`**：完整权威规范（含历史版本记录），任务 prompt 引用它为权威源
- **本 SKILL**：手动触发场景（用户直接说「生成外刊精炼」）时的执行指南，内容与 automation.md v5.6 一致
- 三处规则必须保持同步；更新任一版本规范后，其余两处需一并更新（本仓库 `skills/` 与本地 `~/.codebuddy/skills/` 也需同步，本地不会自动同步仓库更新，需手动复制或运行同步脚本）
