---
name: commercial-risk-audit
version: 1.28.0
description: Use when auditing a business client's insurance program across property, liability, umbrella, cyber, workers comp, group benefits, key person and buy-sell, or when mapping coverage gaps and sizing cost and priority for a commercial account. Also covers commercial risk audit, business insurance, coverage gaps, liability exposure. Also covers business risk, insurance gap analysis, liability and property exposure.
---

# 企业客户风险体检 — Commercial Risk Audit

企业客户的风险体检不是把保单续一遍，而是用**同一张暴露清单**把 P&C、group benefits、key person / buy-sell 与企业主的个人险放在一起，算出每个缺口的金额、成本和优先级。

## 何时用

- 新客户 onboarding 或 broker of record 变更后的首年 program review
- 续保前 90 天做 exposure + coverage gap 复核
- 企业主询问「我的保险够不够」「哪里在裸奔」
- 并购/融资 due diligence 中的 insurance review
- group benefits 与 P&C renewal 同期到期，需要一次讲清总成本

## 输入

| 字段 | 必填 | 说明与来源 |
|---|---|---|
| 实体与经营 | 是 | 法定全称、实体类型、NAICS、states、locations、sq ft；按实体/地点列，不写客户 PII |
| 财务口径 | 是 | revenue、payroll（按 class code）、subcontractor cost、TIV、gross profit、vehicles、retention 上限与预算 |
| 现有 P&C 保单 | 是 | line、limit、deductible、endorsement、effective date、近 5 年 loss runs（标注是否 valued）；只记限额，不记保单号 |
| 合同要求 | 是 | lease、客户 MSA、subcontract 中的 insurance requirement、additional insured、waiver of subrogation |
| group benefits | 是 | medical/dental/vision、life/AD&D、STD/LTD、参与率、PEPM、renewal 日期、SPD 版本 |
| 所有权与关键人 | 是 | 股东/合伙人持股、年龄、角色、利润贡献、最近估值、贷款 covenant |
| 个人险与目标 | 否 | 企业主个人 umbrella、term、disability income、estate 安排；缺数据标「未知」，不补造数字 |

## 核心流程

### 1. 建立暴露清单，先定 benchmark

| 暴露 | 计量基数 | benchmark 口径 |
|---|---|---|
| Commercial property / BPP | TIV、设备重置成本、租户装修 | limit ≥ 100% TIV；coinsurance ≥ 90% |
| General liability + products-completed ops | revenue、payroll、subcontractor cost、年销售额 | 起 $1M occurrence / $2M aggregate；PCO aggregate ≥ 2× occurrence |
| Commercial auto | 车辆数、operating radius、MVR 流程 | $1M CSL；hired & non-owned 必须 |
| Umbrella / excess | 取 GL、auto、EL、合同要求的上层最大值 | ≥ $5M；有客户 MSA 时按合同上限 |
| Workers comp / employers liability | 各 class code payroll、experience mod | statutory + EL $1M/$1M/$1M |
| Cyber | 记录数、revenue、是否存 PCI/PHI | limit = max($1M, 0.005 × revenue)；retention ≤ $50k |
| Group benefits | headcount、参与率、PEPM、salary band | medical PEPM 与市场差 ≤ 5%；life 1–2× salary；LTD 60% 到 SSNRA |
| Key person / buy-sell | 利润贡献、估值、持股比例、covenant | key person 5–10× total comp；buy-sell 资金 ≥ 估值 × 持股 |
| Business income / extra expense | gross profit、固定费用、依赖供应商 | BI ≥ 12 个月 gross profit + 6 个月 extra expense |

### 2. 计算缺口、自留与期间

```
gap = max(benchmark − limit, 0);  gapRatio = gap / benchmark        # > 0.30 记为显著缺口
retentionOK = deductible / (revenue × 0.01) ≤ 1                      # 免赔不超过 1% 收入
coinsuranceOK = limit / TIV ≥ 0.90
BI_benchmark = 12 个月 gross profit + 6 个月 extra expense
BI_selfRetention = grossProfit / 365 × waitingDays                   # 例：3.2M/年 × 7 天 ≈ $61,370
```

### 3. 成本与优先级打分

参考年保费（示例区间，**不是报价**，以 carrier quote 为准）：

| Line | 参考成本 | 主要变量 |
|---|---|---|
| Umbrella / excess（$1M/$2M 之上） | 每 $1M $2,500–$8,000 | class、radius、loss history |
| Cyber（$1M limit） | $1,800–$6,000 | revenue、records、MFA/EDR/backup |
| EPLI（$1M） | 每 50 员工 $1,800–$5,500 | state mix、turnover、claims |
| Property | 0.08%–0.35% of TIV | PC、construction、sprinkler、wind/flood zone |
| Workers comp | $0.50–$15 / $100 payroll | class code × experience mod |
| Group medical | PEPM $480–$720 | plan design、network、participation |
| Key person | 视 age/health、term vs permanent | 需 carrier 核保，无标准价，不作为排名依据 |

```
priority = severity(1–5) × likelihood(1–5) × (0.5 + gapRatio)
costPerGapDollar = incrementalPremium / gapDollar
```

priority ≥ 15 → P1（本季度）；6–14 → P2（下次 renewal 前）；< 6 → P3（监控）。同一 line 内按 costPerGapDollar 从低到高排，优先买「每美元缺口最便宜」的保障。

### 4. 与个人险交叉

| 企业侧发现 | 个人侧联动 | 参考技能 |
|---|---|---|
| 企业 liability 仅 $2M，业主个人 net worth 更高 | personal umbrella $2M–$5M，与 business umbrella 上限对齐 | `client-annual-review` |
| key person 只覆盖企业损失 | 家庭收入、个人 disability income 是否另有覆盖 | `disability-income-planning` |
| buy-sell 已签但无资金 | 个人寿险 / ILIT 与公司持有 COLI/BOLI 结构分开论证 | `buy-sell-planning` |
| group life 仅 $50k，高管薪酬高 | executive carve-out、162 bonus、split-dollar | `executive-benefits` |

### 5. 出报告与排序

- 先写 3 个 P1，每个含 gap 金额、benchmark、增量成本、carrier 核保所需材料。
- 缺口不补的原因（预算、合同冲突、carrier 不愿承保）必须显式记录；所有 limit、deductible、exclusion 以保单原文与 endorsement 为准。

## 检查清单

- [ ] declarations 页与保单正文的 named insured、地址、实体一致
- [ ] schedule of values / locations 覆盖新增地点、租户装修、在建工程
- [ ] lease、客户 MSA、subcontract 的 insurance requirement 逐条比对
- [ ] additional insured、waiver of subrogation、primary & non-contributory 背书已批注
- [ ] umbrella 是否 follow form，schedule 是否含全部 primary 保单
- [ ] WC：各 state 覆盖、subcontractor 证书、experience mod 争议
- [ ] cyber：retention、ransomware/funds transfer 子限额、waiting period、prior acts
- [ ] BI：period of indemnity、dependent properties、civil authority、utility services
- [ ] group：SPD 与 renewal 一致、COBRA/state leave、参与率、PEPM 与市场差
- [ ] key person / buy-sell：owner/insured/beneficiary、101(j) 通知与同意、collateral assignment
- [ ] 个人 umbrella 与 business umbrella 不重复、不留空档
- [ ] 报告内无 PII、无保单号、无 API key；客户以代号表示

## 输出

```json
{
  "auditId": "CRA-2026-12-11-001",
  "asOf": "2026-12-11",
  "entity": {"label": "Insured-A", "industry": "light manufacturing", "naics": "332710", "states": ["TX", "OK"], "revenue": 28000000, "payroll": 6200000, "headcount": 95, "tiv": 14500000, "vehicles": 14},
  "coverageGaps": [
    {"line": "umbrella/excess", "limit": 2000000, "benchmark": 5000000, "gap": 3000000, "gapRatio": 0.6, "deductible": 10000, "priority": "P1"},
    {"line": "cyber", "limit": 0, "benchmark": 1000000, "gap": 1000000, "gapRatio": 1.0, "deductible": 25000, "priority": "P1"},
    {"line": "commercial property", "limit": 10000000, "benchmark": 14500000, "gap": 4500000, "gapRatio": 0.31, "deductible": 25000, "priority": "P1"},
    {"line": "business income", "limit": 1000000, "benchmark": 2400000, "gap": 1400000, "gapRatio": 0.58, "deductible": 0, "priority": "P2"},
    {"line": "key person", "limit": 0, "benchmark": 1500000, "gap": 1500000, "gapRatio": 1.0, "deductible": 0, "priority": "P2"},
    {"line": "group life", "limit": 50000, "benchmark": 120000, "gap": 70000, "gapRatio": 0.58, "deductible": 0, "priority": "P3"}
  ],
  "priorities": [
    {"id": "P1-01", "line": "cyber", "severity": 5, "likelihood": 3, "priority": 22.5, "action": "bind $1M with $25k retention; document MFA/EDR/backup", "estAnnualPremium": 4200},
    {"id": "P1-02", "line": "umbrella/excess", "severity": 5, "likelihood": 3, "priority": 20.0, "action": "raise to $5M following form over GL/auto/EL", "estAnnualPremium": 6500}
  ],
  "costSummary": {"currentAnnualPremium": 118000, "recommendedAnnualPremium": 142500, "delta": 24500, "deltaPct": 0.208, "costPerGapDollar": 0.0022},
  "personalLinesCrossSell": [
    {"owner": "Owner-A", "finding": "personal net worth exceeds $3M, personal auto liability $1M", "recommendation": "personal umbrella $2M aligned with business umbrella", "skill": "client-annual-review"},
    {"owner": "Owner-B", "finding": "no individual disability income outside group LTD", "recommendation": "review DI gap to age 65", "skill": "disability-income-planning"}
  ],
  "dataGaps": ["2021-2023 loss runs not valued", "buy-sell agreement copy missing", "no evidence of 101(j) notice for existing COLI"],
  "disclaimer": "Coverage gap analysis only; not an offer of insurance and not a coverage opinion. Final limits, pricing and eligibility are subject to carrier underwriting and policy wording. Legal, tax and accounting questions go to licensed counsel and CPA; no conclusion is given here."
}
```

## 合规与边界

- 本技能只做暴露识别、缺口计算与优先级建议，不承诺可保性、承保结果、限额或费率；一切以 carrier 核保决定与保单条款为准。
- 法律文件（合同 risk transfer、buy-sell 协议、实体与信托设立）交律师；税务（101(j)、162、409A、state premium tax）交 CPA 或 tax counsel，本技能不给结论。
- 不代替 broker of record，不代客户签署 ACORD、application 或任何 binding 文件；submission 需书面授权。
- 数据最小化：仅保留代号与汇总金额，不记录 SSN/EIN、保单号、银行账户、健康诊断；原始文件先脱敏再引用。
- 不做 carrier 偿付能力判断；如需要，引用 AM Best 或州 DOI 公开评级并标注日期与来源。
- 州监管差异大（WC、state paid leave、surplus lines、cyber 通知法），跨州账户逐州核实；报告中的「推荐限额」必须同时写明 benchmark 与假设。

## 相关技能

- `heysen-risk-assessment`：按 line 生成核保问卷与暴露分析
- `key-person-insurance` / `buy-sell-planning`：关键人量化与合伙退出资金
- `executive-benefits`：高管 carve-out、COLI/BOLI、162 bonus
- `benefits-renewal-strategy` / `benefits-rfp-composer`：group renewal 与 RFP
- `client-annual-review` / `estate-planning-coordination`：个人保障与 estate liquidity
