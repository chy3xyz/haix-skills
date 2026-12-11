---
name: producer-mentoring
version: 1.24.0
description: Use when an experienced producer or team lead onboards and coaches a new insurance producer through a 30/60/90 skill map, weekly 1:1s, joint-call observation, script drills, and activity accountability.
---

# 新人 Producer 辅导 — Producer Mentoring on a 30/60/90 Skill Map

辅导的目标不是「教产品」，而是让新人在 90 天内建立**可重复的展业行为**。判断标准只有两个：活动量能否稳定达标、joint call 评分能否独立过线。

## 何时用

- 新 producer 刚拿到执照或完成 carrier appointment，进入第 1–90 天
- 转行或跨产品线（P&C → life、group → individual）需要重建销售动作
- 活动量看着不低但成交率低，需要区分技能问题与意愿问题
- 团队扩张，多个 mentor 需要统一的评估口径与记录格式
- 90 天内新人流失率高，要用结构化辅导替代「跟着看」
- 不适用：已过 90 天的绩效谈话（用 `team-performance-review`）或招人（用 `team-recruiting`）

## 输入

| 字段 | 说明 | 缺失时 |
|---|---|---|
| 新人画像 | 执照州、appointment 状态、产品线、过往销售年限、语言与客群市场 | 按零销售经验设计前 30 天，并配双语话术演练 |
| 目标活动量 | 周有效对话 / 约见 / 方案数 | 默认有效对话 10/周，在输出中标注为假设 |
| 现有 CRM | 线索来源、跟进节奏、通话与约见记录 | 先建最小字段，不导入客户 PII |
| Carrier 与产品范围 | 可售产品、核保口径 | 以 carrier 核保与保单条款为准，不自行解释 |
| 辅导资源 | 每周 mentor 可投入小时数 | 默认 4 h/周（2 次 joint call + 1 次 1:1） |
| 合规要求 | 州执照、CE、E&O、营销审查流程 | 由合规负责人确认后写入计划 |

转化率、件均保费等一律由用户确认；无历史数据时给保守默认，并列入输出的 `assumptions`。

## 核心流程

### 1. 30/60/90 技能地图（每档必须有可观察行为）

| 阶段 | 重点 | 验收行为 | 门槛 |
|---|---|---|---|
| Day 1–30 基础 | 合规话术、CRM 卫生、需要分析 | 每日 10 通外呼、每天 1 次 5 min role-play、独立完成 30 min fact-find 演练 | 3 次演练均 ≥ 7/10，CRM 记录 100% |
| Day 31–60 实战 | joint call、方案呈现、异议处理 | 观察 8–12 场 joint call、独立约见 2–3 次、提交 2 份方案 | 独立 fact-find 5 次，跟进率 ≥ 90% |
| Day 61–90 独立 | 独立 close、转介绍、周节奏 | 独立关门 1 单或完成 near-miss 复盘，连续 3 周活动量 | 有效对话 10/周、约见 3/周、方案 1.5/周 |

阶段不达标不进入下一档；跨档只看验收行为，不看「感觉进步」。

### 2. 1:1 结构与频率

- 频率：Day 1–30 每周 2 次 × 30 min；Day 31–90 每周 1 次 × 45 min；90 天后每两周 1 次。
- 45 min 固定议程：数据回顾 5 → 上周承诺核对 5 → 案例复盘 15 → 技能演练 15 → 下周承诺 5。
- 规则：新人先说、mentor 后说；每次只锁定 **1 个**技能点；结束写 3 条 action、1 个可量化指标、一个截止日。
- 记录在 24 h 内完成，字段固定：`date / wins / blocker / skillFocus / drillScore / commitments / nextReview`。

### 3. Joint call 观察评分表（加权 0–100）

| 维度 | 权重 | 观察点 |
|---|---|---|
| 开场与议程 | 15% | 30 秒内说明来意与时长，征得客户同意 |
| 需求挖掘 | 25% | 开放式问题占比 ≥ 60%，覆盖家庭 / 收入 / 负债 / 目标 / 健康 5 类 |
| 方案与合规表达 | 20% | 不做收益或承保承诺，使用 carrier 材料原话 |
| 异议处理 | 20% | 认同 → 澄清 → 事实 → 选择式推进，四步齐全 |
| 下一步与跟进 | 20% | 当场约定下一步与时间，48 h 内跟进 |

`综合分 = Σ（维度得分 ÷ 4 × 权重）× 100`，各维度 0–4 分。门槛：< 60 再观察 3 场；60–79 可半独立；≥ 80 可独立展业。观察中除合规错误外不当场纠正，24 h 内给「1 个亮点 + 1 个改进 + 1 个演练」。

### 4. 话术演练

- 每天 15 min：3 轮 × 5 min（开场 / fact-find / 异议），mentor 只扮演客户。
- 每周固定 2 个新场景；异议库至少覆盖 5 类：太贵、要想想、要和配偶商量、已有保障、现在没时间。
- 每轮 4 维各 0–2 分：流畅度、问题质量、合规用词、收尾；总分 ≥ 7/10 才换下一个话术。
- 演练后立即回听录音要点，新人先自评，mentor 只补充偏差项。

### 5. 活动量问责

```
周成交期望 = 有效对话 × 约见率(30%) × 方案率(60%) × 成交率(40%)
10 对话/周 → 3 约见 → 1.8 方案 → 0.72 单 ≈ 3 单/月
```

- 只问责**前置活动量**（可控项），不直接问责成交；用 3 周滚动平均，避免单周波动。
- 红黄绿：绿 ≥ 100% 目标；黄 80–99% 连续 1 周；红 < 80% 连续 2 周 → 触发 root-cause 1:1，先查线索质量与流程阻塞，再谈意愿。
- 每周一 10:00 前更新 scorecard；有效对话定义为「≥ 2 分钟双向沟通」，发消息不算。

### 6. 常见失败模式：先诊断，再干预

| 表现 | 可能根因 | 诊断问题 | 干预 |
|---|---|---|---|
| 怕拒绝、不敢邀约 | 把成交等同自我价值 | 本周被拒几次？被拒后多久再联系？ | 每天 20 次「只求约见」练习；把成功重定义为完成对话 |
| 产品导向 | 用产品知识缓解焦虑 | 上次开场 10 分钟里问了客户什么？ | fact-find 前 10 分钟禁止谈产品；回听录音 |
| 不跟进、跟进晚 | 无系统、怕打扰 | 上次联系后第几天跟进？ | CRM 提醒 + 固定 48 h 跟进 + 每日跟进清单 |
| 活动量虚高 | 把触达算成对话 | 有效对话的定义是什么？ | 按 ≥ 2 分钟双向沟通重算 |
| 只找熟人 | 舒适区 | 新名单占比多少？ | 每周 ≥ 50% 新名单 |
| 依赖 mentor 关门 | 缺独立闭合能力 | 谁提的 close？ | 影子 → 共同 → 独立三段式 |

### 7. 导师边界与记录

- mentor **不做**：替新人谈单、承诺承保或收益、代签文件、给客户报价、回答法律税务问题。
- mentor **做**：观察、反馈、演练、资源连接、活动量问责；所有产品表述以 carrier 材料与保单条款为准。
- 利益冲突：若 mentor 从新人 production 拿 override，须在 1:1 记录中声明，且不得只推自家产品线。
- 记录保留 24 个月；只存代号与指标，不存客户 PII、保单号或录音原件；新人有权查看自己的记录。
- 升级：连续 2 周红色且无改善 → 交 team lead 做留任或调整决策；辅导记录只描述行为，不下人事结论。

## 检查清单

- [ ] 30/60/90 每档都有可观察行为与数字门槛
- [ ] 1:1 频率与议程固定，记录 24 h 内完成
- [ ] joint call 按 5 维加权评分，每次 24 h 内反馈
- [ ] 每周 ≥ 2 场 role-play，覆盖 5 类异议
- [ ] 活动量 scorecard 每周更新，用 3 周滚动平均
- [ ] 失败模式先走诊断问题，不直接给新人贴标签
- [ ] mentor 边界与利益冲突已书面确认
- [ ] 输出无 PII / 保单号 / 内部系统名，不承诺承保与收益

## 输出

```json
{
  "asOf": "2026-12-11",
  "newProducer": {"code": "NP-01", "licenseState": "XX", "productLines": ["term", "whole_life"], "priorSalesYears": 0, "mentorCode": "M-03"},
  "skillMap": [
    {"phase": "day1to30", "focus": ["compliance_script", "crm_hygiene", "fact_find"], "passCriteria": {"drillsAtLeast7of10": 3, "crmRecordRate": 1.0}},
    {"phase": "day31to60", "focus": ["joint_call", "proposal", "objection"], "passCriteria": {"jointCallsObserved": 8, "independentFactFind": 5, "followUpRate": 0.9}},
    {"phase": "day61to90", "focus": ["independent_close", "referral", "weekly_rhythm"], "passCriteria": {"conversationsPerWeek": 10, "appointmentsPerWeek": 3, "proposalsPerWeek": 1.5, "weeksAtTarget": 3}}
  ],
  "cadence": {"day1to30": {"perWeek": 2, "minutes": 30}, "day31to90": {"perWeek": 1, "minutes": 45}, "after90": {"perTwoWeeks": 1, "minutes": 45}, "agendaMinutes": {"data": 5, "commitments": 5, "caseReview": 15, "drill": 15, "nextWeek": 5}},
  "jointCallRubric": {"scale": "0-4", "weights": {"opening": 0.15, "needsDiscovery": 0.25, "solutionCompliance": 0.2, "objectionHandling": 0.2, "nextStep": 0.2}, "pass": 80, "observeAgainBelow": 60},
  "drills": {"dailyMinutes": 15, "roundsPerSession": 3, "newScenariosPerWeek": 2, "objectionCategories": ["too_expensive", "need_to_think", "talk_to_spouse", "already_covered", "no_time"], "passScoreOf10": 7},
  "activity": {"conversationsPerWeek": 10, "assumptions": {"appointmentRate": 0.3, "proposalRate": 0.6, "closeRate": 0.4}, "expectedClosesPerMonth": 3, "rollingWeeks": 3, "redBelow": 0.8, "redConsecutiveWeeks": 2},
  "failureFlags": ["fear_of_rejection", "product_oriented", "late_follow_up", "inflated_activity", "comfort_zone_leads", "mentor_dependency"],
  "mentorBoundaries": {"noQuoteOrUnderwritingPromise": true, "noSigningForProducer": true, "noLegalTaxAdvice": true, "discloseOverrideConflict": true, "recordRetentionMonths": 24, "storePii": false},
  "assumptions": ["industry default rates used where no history exists", "conversation means two-way talk of at least 2 minutes"],
  "missingInputs": ["carrier product scope", "state CE and E&O dates"],
  "disclaimer": "Coaching plan only; carrier underwriting and policy terms control; not legal or tax advice."
}
```

## 合规与边界

- 不承诺承保、收益或收入结果；产品推荐与表述以 carrier 核保和保单条款为准。
- 话术、营销材料与转介绍奖励须经合规审查；不得使用未经批准的收益演示。
- 法律与税务问题（保单所有权、税务处理、遗产安排）一律交律师或 CPA，只做转介、不给结论。
- 不记录客户 PII、真实保单号、健康隐私；新人记录用代号，录音不长期保存。
- mentor 不得以辅导名义施压销售不适当产品，也不得用辅导记录作为辞退依据的唯一证据。

## 相关技能

- `sales-agent-coach`：团队级销售辅导与场景演练
- `team-performance-review`：90 天后的正式绩效评估
- `team-recruiting`：招人画像与入职预期管理
- `annual-business-plan`：把新人 90 天目标接入年度产能计划
- `needs-analysis` / `case-design-optimizer`：fact-find 与方案设计的标准动作
- `crm-full-sop`：跟进节奏与 48 h 跟进落地
- `compliance-guardrails`：话术、营销与展业合规检查
