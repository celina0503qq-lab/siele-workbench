# P0 自测结果

基线 `eda975a399c38292b33cc06ee67badefecf2a8bc`，站点 `v101.86-20261217232726`。Node.js v24.22.1，浏览器使用 Playwright 驱动 Chromium。

| 命令 | 结果 |
| --- | --- |
| `node --test local-engines/test/*.test.mjs` | 6 项通过，0 失败。包含客观题计分与西语重音、100 个 seed 覆盖 6 种可行题序、组卷防错配、SRS 并发写入前置校验和到期边界。 |
| `node local-engines/tools/conjugation-regression.mjs baseline local-engines/.private/conjugation-v10186.json verbconj.js` | 56 动词，4,592 格，4,592 通过、0 失败。逐格与 v101.86 实现比对，另核验元信息和表结构。 |
| `python local-engines/tools/simulate-v10186.py local-engines/.private/conjugation-v10186.json` | v101.86 SPA 启动，使用会话名为 `lili` 的本地模拟身份。2 题得 3/3，DELE 站内判分钩子调用 3 次，SRS 样本到期点为 1,100 ms，`ser` 现在时一人称为 `soy`，引擎操作网络调用 0。 |
| `node local-engines/tools/conjugation-regression.mjs official <授权变位包> <独立期望语料>` | 正式 56 动词及 2,650 格的私有语料和正式包未挂载，未运行。 |

4,592 格是自选覆盖集对旧实现的兼容性回归，共 56 × 82 格。动词选择包含基线能生成的规则、拼写变化和不规则动词；基线本身对 `oír` 返回空，未计入该集。正式语料到位后应按正式名单和精校期望值单独验证。

本地浏览器以 loopback 运行并阻断出站，`lili` 是合成会话，真实 `lili` 鉴权及授权云包取数未验证。以上自测没有写入正式站。
