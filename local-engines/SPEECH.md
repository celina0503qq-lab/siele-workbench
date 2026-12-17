# Ánimo / SIELE 前端口语转录评分

本版用于有指定西语文本的跟读、朗读和受控复述。试点接入站内跟读页的 `scoreShadow` 入口。自由口语允许不同表达和结构，单一范文对齐无法判断其内容或语言能力，现有开放口语页面应继续使用自己的任务规则。新分数是练习分，未映射到 SIELE 官方量表。

## 已核查的转录信号

| 来源 | 当前实际交给前端的信号 | 评分可用项 |
| --- | --- | --- |
| 跟读 Web Speech `SpeechRecognition.onresult` | 首条候选转录文本。浏览器可以附候选级 `confidence`，本版仅当它是 0–1 的有限值时保留。开始到回调的墙钟时间混含用户等待与识别延迟。 | 文本评分。置信度只可作为云包启用的 SRS 质量门槛。 |
| 腾讯 `asrSentence`、火山 `asrVolcStream` / `asrVolcFile` | 跟读共享的 `_wbCloudAsrRun` 分段取 `r.data.text` 或 `r.text` 后拼接。当前前端契约没有保留词时间、词置信度或声学特征。跟读可选结构化返回，时长从重采样后的 16 kHz 样本数计算。其他调用方仍收到字符串。 | 文本与录音期平均语速。无词间停顿分。 |
| 未来提供词时间的 ASR 适配器 | `timingSource: 'asr-word'` 与逐词相同顺序的 `wordTimes: [{text,startMs,endMs}]`。引擎逐词核对文本、非重叠及录音内坐标。 | 全序列有效时可得到词间间隔代理。部分、错位、重叠数据整体降级。 |

RMS 是当前录音链的音量诊断，整条候选的置信度也不是音节信号。重音需要同步的音节/音素定位，以及可校准的基频、强度和时长等声学证据。目前始终输出 `stress.score = null`，解释为「重音不可判」。转录中的书面重音符号差异只出现在文本反馈；ASR 可能自动补写重音符号，也可能漏写。审核依据是仓内前端链路，云服务原始响应和麦克风实录未做本轮验证。

## 六维口径和反馈

| 维度 | 输入与算法 | 输出和定位 |
| --- | --- | --- |
| 准确 | 西语 Unicode 分词，保留书面重音及 ñ，忽略大小写和标点。单位代价编辑距离按词对齐。准确率 = 对齐相同词 ÷ 转录词数，替换或多出词会降分。 | 0–100，反馈替换和多余词，提供原字符串 UTF-16 区间和词索引。 |
| 完整 | 相同且顺序对齐的词 ÷ 目标词数。替换既影响准确率，也使目标词未覆盖。 | 0–100，给出每个参考句段的命中数与漏词、漏句定位。 |
| 流利 | 对可用的语速、间隔和文本不流畅代理按云包权重加权。文本代理只提示与对齐多出词重叠的连续重复和云包修正标记，无法可靠还原停顿、自我修正意图或 ASR 丢掉的重复。 | 有时序维度时给 0–100。文本独立存在时仍给定位反馈，流利分为空。 |
| 重音 | 现有输入缺少音节声学证据。 | 空值和原因。相邻文本的书面 acute 区别单列，ñ 不做去音标归并。 |
| 语速 | 转录识别词数 ÷ 解码录音分钟数。录音时长含开头、结尾和中间静默。要求满足样本词数和时长下限，语速在目标区间得满分，向快、慢外边界线性降到 0。 | 0–100、WPM、录音时长和快/慢提示。仅适用于指定文本、同类录音口径。 |
| 停顿 | 按相邻词时间计算间隔。达到阈值的都记次数与时长；扣分使用超过该位置允许时长的部分，并按识别词数归一。两个相邻精确匹配词之间若有参考标点或句段边界，使用独立宽容阈值。录音首尾及无词时间区域不计。 | 0–100、间隔次数/位置/总长/超额时长。词间隔是 ASR 代理，不能据此确认静音。 |

维度四舍五入到整数。综合只混合准确、完整、流利三项的可用分，再按参与权重归一并四舍五入。语速和停顿只通过流利进入总分，重音暂不进入，零分仍参与。按可用证据标记 `text`、`duration`、`gaps`、`duration+gaps`。不同版本或证据档位总分不可直接做排名或比较。空转录保留目标漏项反馈，总分为空，避免把 ASR 无结果误判为能力零分。

## 云包、版本和前端启用

公开仓只提交计算、校验、站内接点、类型、复跑工具和设计记录。正式参考文本、固定句段、变位注释、词表、权重、阈值和通过策略保存在授权云包。合成试配参数和样本放私有交接附件区，公开仓不包含参数包。建议复用当前 CloudBase 授权包通道，包名和上架时间由宿主登记。引擎本身没有网络依赖。

```ts
type OralPack = {
  schema: 1
  version: string
  policy: {
    weights: { accuracy: number; completeness: number; fluency: number }
    fluencyWeights: { speechRate: number; pauses: number; disfluency: number }
    rate: { wpm: [number, number, number, number]; minDurationMs: number; minWords: number }
    pauses: { minGapMs: number; boundaryGapMs: number; excessMsPerWordAtZero: number }
    disfluency: { maxRepeatWords: number; eventsPerWordAtZero: number; repairMarkers: string[] }
    limits: { maxWords: number; maxChars: number }
    review: { minConfidence: number; pass: Partial<Record<'text' | 'duration' | 'gaps' | 'duration+gaps', number>> }
  }
  tasks: {
    id: string
    siteTarget?: string
    segments: { id: string; text: string }[]
    verbs?: { wordIndex: number; verb: string; tense: string; variant?: 'ra' | 'se'; personIndex: number }[]
  }[]
}
```

宿主下载并缓存经授权的包，校验成功后一次性挂载 `window.__localEngines = createLocalEngines({ objective, srs, conjugation, oral })`。可先独立启用跟读，用 `createShadowSpeech(oral, { conjugation: conjugationEngine })` 作为 `window.__localEngines.speech`。启用任务采用 `shadow:<索引>` 加精确 `siteTarget` 双校验；句库重排或文本更新时需同步换包。启用后实际录音回调走新引擎与 DOM 反馈，当前新分数练习结果不混入旧最高分和跨设备快照。没有匹配任务的跟读句仍走原应用路径。

已开卷的混合卷锁定其 `oralVersion` 和题包版本。断网用相同版本的授权缓存；新会话可回到最后一个兼容且已授权的版本，新结果标记实际版本。缺包、schema 不支持或文本与任务不一致时不产生新引擎评分。正式云包登记、缓存接入、运营开关与历史迁移仍待确认。服务工作线程不新增默认生产预缓存规则。

## 与 P0 三件对接

- **Grading + Exam**。题包新增 `{id, section, kind: 'oralTranscript', points, oralTaskId}`。组卷仍按原分区配额，只有含口语题的卷多记 `oralVersion`。作答仍走 `Map<id, response>`，口语项的 response 是 `Transcript`。同一条 `grading.grade` 输出 `{id, status, earned, possible, oral}`，其中 `oral` 记版本、档位、维度、总分和定位反馈。满分按总分比例四舍五入为原始整数分。空回调为 `unavailable`，混合卷同时标出相应题 ID，整卷分只能作临时分。未提交和客观题分支沿用 P0 契约。
- **SRS**。`speech.reviewOral(card, {id, at, expectedRevision, transcript})` 从卡片同 ID 的题重新得到判分记录，按已配置档位、置信度和该档位通过线得到 `decision`。有效达标加一级，未达标回初始级。缺证据、低置信度或无分时返回原卡。事件时间、复习时点、revision 和幂等校验继续复用 P0，宿主负责原子持久化。跟读页不会在显示结果时自动晋级。
- **Conjugation**。对替换或漏读的已注释目标词，调用 P0 `conj` 的同一份词形规则。返回预期 lemma/时态/式样/人称槽位和观察形式的所有同词候选。分类为漏读、同一时态人称不同、同 lemma 的其他形式或该表中无法识别。只覆盖标注的单词式槽位，同形异义、复合词组和 ASR 识别错误需要人工判断。

ASR 自己完成音频转写后交付 `Transcript`。可选润色 `polishSpeechFeedback` 只接收基础反馈副本，返回额外文案或空值，既不能覆盖分数也不是算分流程的依赖。公开构建仅包括已有宿主适配，未将用户转录发送给润色 API。

## 校准与自测

初版先验证各维能独立响应。第二版收紧适用语速带、增大内容完整度在总分中的作用，给句段边界更宽的间隔，并在流利中增加长停顿与重复修正的影响。合成的漏句总分从 89 到 84，句中长停顿从 94 到 90，正常句间停顿从 99 到 100，过快从 94 到 88，过慢从 91 到 84。重复/修正的流利分从 92 到 85，综合仍为 89。通过档位也随样本重标，漏句样本会留在复习队列。权重来自私有试配，未用真实语料拟合。正式校准需要按级别、文本类型、口音、设备和 ASR 厂商分层，用盲标样本验证误判、稳定性及跨档位差异。

基于既有 v101.86 分支，实际结果为 15 项 Node 测试通过（本轮 9、P0 6），变位基线 56 动词 / 4,592 格全通过。Chromium 以替身 ASR 走 Web Speech 和云转录两个真实站内回调，分别展示文本档 92% 与录音时长档 100%，评分网络调用 0。P0 Chromium 模拟仍为 3/3，评分网络调用 0。实际样本全表和私有试配值见交接记录。

```sh
SIELE_SPEECH_FIXTURE=local-engines/.private/speech-calibration.json \
SIELE_CONJ_FIXTURE=local-engines/.private/conjugation-v10186.json \
node --test local-engines/test/*.test.mjs local-engines/test/speech.verify.mjs

node local-engines/tools/speech-calibration.mjs --compare \
  local-engines/.private/speech-calibration.json local-engines/.private/conjugation-v10186.json
PYTHONDONTWRITEBYTECODE=1 python local-engines/tools/simulate-speech.py \
  local-engines/.private/speech-calibration.json local-engines/.private/conjugation-v10186.json
node local-engines/tools/conjugation-regression.mjs baseline \
  local-engines/.private/conjugation-v10186.json verbconj.js
python local-engines/tools/simulate-v10186.py local-engines/.private/conjugation-v10186.json
```

用 P0 指南里的转换器生成临时变位包，从私有交接文件提取合成试配 JSON。正式 2,650 格回归与真实 lili 账号的问题仍沿用上轮未验证状态。未校准真实重音、词时间质量、跨证据档位分数与正式通过线。
