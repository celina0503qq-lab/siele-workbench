# Ánimo / SIELE 本地引擎 P0 设计

以 GitHub `main` 的 `eda975a399c38292b33cc06ee67badefecf2a8bc` 为基线，站内版本为 `v101.86-20261217232726`。上一份「录音评分四引擎验收」口径作废。本次实现客观判分和组卷、间隔重复、动词变位。指定的本地任务书和终核汇总在此环境中不可见，范围采用当前委托消息。

## 调用契约

浏览器通过原生 ES modules 导入 `createLocalEngines({ objective, srs, conjugation })`。应用先提供已就绪的包，创建成功后才启用适配。引擎同步执行，输入和输出可单独测试。云包请求、缓存、登录、保存和同步由宿主处理。

| 层 | 调用 | 规则 |
| --- | --- | --- |
| 客观判分 | `grading.grade(id, response)` | 支持单选、多选和客观短文本。多选按无序精确集合，支持多个允许集合。短文本使用 NFC，合并空白，可逐题忽略大小写，保留重音和标点。空答计零并单独标记。 |
| 抽题组卷 | `exam.assemble(blueprintId, seed)`、`exam.score(exam, Map<id, response>)` | 按分区配额无放回抽题。相同包版本、蓝图、seed 得到相同题序。计分校验卷面与版本，返回原始分和逐题结果。题量不足时明确报错。 |
| SRS | `srs.newCard(id, now)`、`review(card, event)`、`due(cards, now)` | 采用云包提供的毫秒间隔阶梯。答对进一级至上限，答错回初始等级并可立即再练。到期队列按时间、卡片 ID 排序。重复提交同一最近事件返回原状态，过期 revision、同 ID 异载荷和提前复习报错。 |
| 变位 | `conjugation.conj(infinitive)`、`tableOf(result)` | 复用 v101.86 的形态规则和站内数据形状。规则模板、精校表、词干和助动词表由版本化包注入。双形式和命令式沿用站内槽位，代词式元信息沿用现有展示契约。 |

正式站本地模拟的启用点是 `window.__localEngines`。站点宿主在进入练习前一次性挂载该对象；动词组按需加载器使用注入的变位引擎，DELE 选择题反馈调用注入的客观判分。组卷和 SRS 通过同一对象提供给调用方，本次用真实站点页面中的本地模拟脚本调用。生产客观模考入口、SRS 页面与学习快照接线待站长确认。现有站内管理员变位覆盖由原展示层处理。

## 公共代码、云包与状态

- 公开提交包括形态和排程逻辑、选择题适配、数据校验、接口声明、测试工具和合成测试值。正式题面、答案与备选答案、题分、蓝图、SRS 具体间隔、变位词干与模板、回归语料走云包或授权测试目录。本分支没有新增生产数据和参数文件。基线已有的历史脚本 `verbconj.js` 用于对照与当前加载路径。
- 复用当前站点 CloudBase 的授权包加载和版本缓存。建议让宿主分别取得客观题包、SRS 策略包和变位包，再根据包版本原子地构造实例。客观题包为 `{ version, bank: [{ id, section, kind, points, accepted, ignoreCase? }], blueprints: [{ id, quotas: [{ section, count }] }] }`，题面按稳定题 ID 对接。SRS 包为 `{ version, intervalsMs }`，从零开始、严格递增。变位包为 `{ schema: 1, version, tables }`，字段校验见 `conjugation-pack.mjs`。建议包名及实际云端登记留待接入时确认。
- 宿主可用已缓存的匹配版本断网运行。缺包、未知 schema 或坏数据在初始化时报错，组卷存档用原版本包复原；站点可提示补包。目标考试分数换算、跨题共享材料和官方分数映射需由正式蓝图额外定义，本版返回每份卷的原始分。
- SRS 卡片保存 `id, version, level, dueAt, revision, lastReview`。宿主按账号命名空间事务性比较并保存 revision，重试使用原事件 ID 和 revision。旧卡仍可用原策略读取，跨版本迁移由宿主显式定义。新状态使用独立字段，本次未改生产学习快照或旧错词池。
- 客户端运行所需的答案和参数对获授权客户端可见。需要保密题目的高风险考试应由站长另定服务端计分边界。

## 后续应用接口

`ports.d.ts` 提供 ASR、延后练习与 API 路由的边界。ASR 适配层提供 `Transcript.text`，客观引擎只接收文本值。专项评分、写作练习、口语话题的实现留在后续分层。开放作文、自由对话、翻译润色仍由原应用 API 路径承接。测试仅执行客观规则、排程和变位。

## 本地复跑

从仓库根目录执行，需 Node.js 22+。浏览器模拟需要 Python Playwright 和 Chromium。

```sh
node --test local-engines/test/*.test.mjs
mkdir -p local-engines/.private
node local-engines/tools/prepare-v10186-pack.mjs verbconj.js local-engines/.private/conjugation-v10186.json
node local-engines/tools/conjugation-regression.mjs baseline local-engines/.private/conjugation-v10186.json verbconj.js
python local-engines/tools/simulate-v10186.py local-engines/.private/conjugation-v10186.json
```

转换器仅适用于可信基线文件，首次生成包供模拟使用，目标文件已存在时会退出。正式回归取得授权包和期望语料后执行以下命令。期望值需独立提供，每条记录为 `{ verb, tense, variant?, index, expected }`，双形使用 `ra` 或 `se`，其他形式省略 `variant`，非人称形式的 `index` 为 0。

```sh
node local-engines/tools/conjugation-regression.mjs official \
  local-engines/.private/conjugation.json local-engines/.private/official-oracle.json
```
