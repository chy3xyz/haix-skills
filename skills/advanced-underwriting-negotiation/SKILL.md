---
name: advanced-underwriting-negotiation
version: 1.19.1
description: Use when a carrier returns a rated, modified, postponed or declined offer and the case needs negotiation, a table shave, flat extra removal or a formal reconsideration backed by new evidence.
---

# Advanced Underwriting Negotiation — 核保结果谈判与复议

拿到 offer 不等于结束。本技能把核保结果拆成「可谈什么、用什么证据谈、谈到哪一步收手」，输出可执行、可追踪的复议计划；结论与费率最终以 carrier 核保及保单条款为准。

## 何时用

- 收到 table rating / flat extra / exclusion / postpone / decline，客户犹豫或要求"再谈一次"
- 客户出现可量化改善（A1c、BMI、戒烟、治疗或手术完成）想申请 re-rate
- 要在 informal inquiry 与 formal application 之间做选择
- 一家 carrier 结果不理想，需判断复议还是转投，或大额案件要多 carrier 并行

## 输入（表格）

| 字段 | 必填 | 说明 |
|---|---|---|
| `result.type` | ✅ | standard / table / flat_extra / exclusion / postpone / decline / modified |
| `result.carrier` + `productLine` + `faceAmount` | ✅ | 定位 guideline 与费率影响面 |
| `result.tableRating` / `result.flatExtra` | ❌ | table 编号；flat extra 的 `ratePerThousand` 与 `years` |
| `result.decisionDate` + 书面 reason | ✅ | 复议锚点；无书面 reason 先向 carrier 索取 |
| `evidence[]` | ✅ | APS / labs / 影像 / 财务 / 职业证明，含采集日期 |
| `keyDates` | ✅ | 诊断日、治疗开始、稳定起始、最近复查 |
| `costDelta` + `priorDeclines` | ❌ | 可接受的额外年保费上限、既往 formal 次数 |
| `state` + `caseRef` | ✅ | 州合规与 MIB 通知；仅内部引用，禁姓名/保单号/SSN |

## 核心流程

### 1. 结果分类与可谈性

| 结果 | 典型形态 | 可谈性 | 首选抓手 |
|---|---|---|---|
| Standard | 无额外加费 | 无 | 锁费率、尽快签发 |
| Table rating | Table 1–8 / A–J，作用于 mortality cost | 中 | table shave 1–2 级 |
| Flat extra | $X/1000 保额 × 年限，常见 2–5 年 | 中高 | 缩年限 / 降费率 / 移除 |
| Exclusion | 特定原因或部位除外 | 中 | 改 rider、限场景、降保额 |
| Postpone | 延期 6–24 个月 | 高（到期重审）| 复查指标 + 日历提醒 |
| Decline | 拒保 | 低 | 新证据复议或转投 |
| Modified | 降保额 / 换产品 | 高 | 拆分保额、先小后大 |

### 2. Table shave 与 flat extra 条件

Table shave 需六项同时满足：单一可量化因子驱动；改善持续 ≥ 6–12 个月；无新增 adverse factor（新诊断、加药、住院）；保额未上调；证据在 90–180 天有效期内；先 informal 问 carrier 是否接受 re-rate。预期幅度 **1–2 table** 为常态，3 级以上通常要医学主任复核。Table n 的额外死亡率约 **25% × n**（Table 4 ≈ +100%），只作用于 mortality cost，不是总保费等比上涨。

Flat extra 年成本 = `ratePerThousand × faceAmount / 1000`，总成本 = 年成本 × `years`。例：$5/1000、$1,000,000 保额、3 年 → $5,000/年、合计 $15,000。移除条件：触发事件终止（停飞、转岗、治疗结束）且稳定 ≥ 12 个月；carrier 常在 2–5 年自动复核，但不必等到自动复核才申请。

### 3. 证据补充与通道选择

- APS / 完整病历：加费、延期、拒保复议的必需品，含专科随访与用药调整，90–180 天内
- 体检 + labs：血脂、HbA1c、肝肾功能，90 天内；须与旧值同一实验室方法才可比
- 影像 / 病理：癌症史、结节，按 guideline 证明缓解期或良性
- 财务文件：大额与财务核保，1 个税年内，与保额匹配
- 职业 / 爱好证明：执照状态、飞行小时、转岗证明，12 个月内
- 通道：不确定能否通过先 informal（2–4 周、多数不触发 MIB 正式记录）；formal（4–8 周、留 7 年记录）只投已确认可接受的首选 + 1 家备份，年度 formal 申请 ≤ 2 家

### 4. 复议信结构（新证据 → 时间变化 → carrier 指南）

1 页、≤ 400 词，固定顺序：结论先行（如 "re-rate from Table 4 to Table 2"）→ 新证据（日期、来源、量化值、与原决策差异）→ 时间轴（诊断 → 治疗 → 稳定起始 → 现在）→ carrier 公开 guideline 档位引用 → 编号附件清单。

禁忌：情绪化、威胁转投、要求 waive、提佣金或业绩、拿竞品报价施压、改写病史。

### 5. 多 Carrier 与结构拆分

- informal 并行 2–3 家（appetite 不同）；formal 只投首选 1 家 + 备份 1 家
- 排序权重：appetite 匹配 > 费率 > 核保速度 > 服务
- decline 先判断 reason 是 case-specific（可复议）还是 class-specific（换 carrier）
- 大额案件可拆保额或先投小额，但不得以拆分规避核保规则

### 6. 客户沟通与预期管理

固定顺序：结果 → 原因（去术语）→ 3 个选项 → 年化成本与占收入比 → 下一步与 deadline。

- 24 小时内告知结果；复议给明确节点（如 10 个工作日内提交）
- 成本换成客户语言：每年多付 $5,000 ≈ 家庭年收入的 X%；除外责任 = 自留 $Y 风险
- 可讲"经验上多数案件能 shave 1 级"，不得说"一定能通过"或承诺费率
- 让客户书面选择：接受评级 / 提交复议 / 转投或调整结构

### 7. 记录与合规

- 每次 attempt 记日期、carrier、结论、依据、通信副本；保留 ≥ 7 年或州要求更长期限
- HIPAA 授权仅覆盖核保；共享与归档文件去标识化；MIB 报告客户有权索取
- 佣金与激励不得影响建议；不做 rebating

## 检查清单

- [ ] 结果已分类，carrier 书面 reason 已拿到
- [ ] 可谈性与抓手已判定，预期 shave 幅度已写明
- [ ] 证据齐全且在有效期内（≤ 90–180 天）
- [ ] informal / formal 已选定，年度 formal ≤ 2 家
- [ ] 复议信 5 段齐全、≤ 400 词、无禁忌表述
- [ ] 成本差已量化（年化 $ 与占收入 %）
- [ ] 客户已书面知悉"不保证结果，以 carrier 核保为准"
- [ ] 至少 1 家备份 carrier 已列入计划
- [ ] attempt 日志与通信已归档，输出无 PII / 保单号 / 密钥

## 输出（JSON 代码块）

```json
{
  "negotiationId": "uw-neg-2026-0001",
  "caseRef": "CASE-REF-001",
  "result": {
    "type": "table",
    "carrier": "Carrier A",
    "productLine": "term-life",
    "faceAmount": 1000000,
    "tableRating": 4,
    "decisionDate": "2026-01-15"
  },
  "costDelta": { "annualExtraPremium": 4800, "annualPremiumPct": 11.2, "formula": "ratePerThousand * faceAmount / 1000 * years" },
  "negotiability": "medium",
  "levers": ["table_shave", "evidence_upgrade", "carrier_switch"],
  "evidenceGaps": [{ "type": "labs", "status": "stale", "ageDays": 210, "validityDays": 90 }],
  "appealLadder": [{ "step": 1, "channel": "informal", "carrier": "Carrier A", "deadline": "2026-02-01", "turnaroundDays": 21 }],
  "letterPlan": { "request": "re-rate from Table 4 to Table 2", "newEvidence": ["A1c 7.1 to 6.4 over 6 months", "BMI 31 to 27 over 9 months"], "temporalChange": "diagnosed 2021-03, stable 18 months", "guidelineBasis": "carrier published controlled-diabetes tier threshold", "wordLimit": 400 },
  "multiCarrier": [{ "carrier": "Carrier B", "channel": "informal", "rationale": "diabetes-friendly appetite", "status": "planned" }],
  "clientComms": { "deliveredWithinHours": 24, "options": ["accept rated offer", "submit reconsideration", "apply elsewhere"], "expectation": "no outcome guaranteed; carrier underwriting and policy terms control" },
  "compliance": { "hipaaAuthorizationOnFile": true, "mibDisclosureProvided": true, "piiRedacted": true },
  "createdAt": "2026-01-20",
  "status": "planned"
}
```

## 合规与边界

- 不承诺承保结果、费率或收益；一切以 carrier 核保结论与保单条款为准
- 不伪造、不代签、不隐瞒既往拒保；不协助拆分申请规避核保
- 不做 rebating 或诱导性替换；替换须完成州法披露与冷静期
- PHI 最小化，仅在 HIPAA 授权范围内使用；对外材料去标识化
- 保单归属、信托、受益人、1035 交换、赠与税等法律与税务问题交 attorney / CPA，本技能不给结论
- decline 不等于终身不可保；不得基于健康、年龄、遗传信息歧视客户
- 不逆向工程 carrier 内部规则，不以虚假职业或爱好描述换取更低费率

## 相关技能

- `underwriting-decision-letter`：结果信函双版本输出
- `impaired-risk-underwriting`：健康异常客户预筛与 carrier 选择
- `case-submission`：正式申请与补件管理
- `underwriting-market-match`：候选 carrier 排序
- `underwriting-risk-questionnaire`：风险评分与问卷
- `compliance-guardrails` / `compliance-auditor`：文案合规审查与记录审计
