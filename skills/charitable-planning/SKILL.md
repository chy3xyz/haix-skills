---
name: charitable-planning
version: 1.25.0
description: Use when a client wants to give to charity while cutting income or estate tax, when concentrated low-basis assets or a business interest need a tax-efficient exit, or when a DAF, CLAT, CRT, private foundation or charitable life insurance design must coordinate with the estate and buy-sell plan.
---

# 慈善规划 — Charitable Planning: DAF / CLAT / CRT / Private Foundation / Charitable Life Insurance

同样捐 $2,000,000 上市股票，DAF 当年可用抵扣 $1,050,000，20 年期 CRUT 的抵扣只有 $753,780，身后 bequest 拿不到收入税抵扣、只抵遗产税。**慈善规划 = 把「给谁、何时给、给什么资产」对齐收入税、资本利得、遗产税三条线**，再与 ILIT、buy-sell 拼成不重复、不漏算的资金安排。

## 何时用

- 客户持有集中、低 basis 的股票/房产/股权，想变现又不想一次性交资本利得税；当年 AGI 高、itemized，需要把抵扣放在边际税率最高的年份
- 净资产接近或超过联邦/州遗产税免税额（2026 联邦 $15M/人，随通胀调整）
- 想要终身收入流（CRUT/CRAT），或需要家族长期控制 grant 方向（私人基金会）
- 已有 ILIT / buy-sell，想用慈善寿险做财富替代、补遗产流动性；企业退出、股权捐赠、IRA QCD 也在此列

## 输入

| 字段 | 必填 | 说明 |
|---|---|---|
| AGI 与税率 | 是 | 近 3 年 AGI、filing status、联邦边际税率、LTCG 20% + NIIT 3.8%、州所得税 |
| 资产与 basis | 是 | 每项资产 FMV、cost basis、持有期（>1 年才按 LTCG）、集中度 |
| 遗产与文件 | 是 | gross estate、联邦/州免税额、marital/charitable deduction、继承人结构；遗嘱/信托、ILIT、buy-sell、已有 DAF/私人基金会、保单持有人与受益人 |
| 慈善目标 | 是 | 金额、时点（生前/身后）、收入流需求、控制权、支持的慈善机构 |
| 估值与团队 | 是 | 非现金捐赠的 qualified appraisal、Form 8283；律师、CPA、评估师、受托人、carrier 核保 |

## 核心流程

### 1. 先定目标，再选工具

| 首要目标 | 首选工具 | 通常不选 |
|---|---|---|
| 当年最大收入税抵扣 | DAF（现金/上市股票）、CRUT | 私人基金会（上限低、成本高） |
| 终身收入 + 分散集中持仓 | CRUT / CRAT | DAF（无收入流） |
| 遗产税 + 传承控制 | CLAT、遗嘱慈善 bequest、ILIT 慈善受益人 | DAF（资产已出，heirs 拿不回） |
| 家族长期 grant 控制 | 私人基金会 | DAF（sponsor 保留最终决定权） |

### 2. 算三笔账（先算再设计）

```
抵税价值 = 可扣除金额 ×（联邦边际税率 + 州税率）；CRT/CLAT 抵扣 = FMV × remainder factor
资本利得 =（FMV − basis）×（20% + 3.8% NIIT + 州税率）；遗产税 = 移出金额 × 40%
CLAT 还须通过 10% remainder 测试；remainder factor 查 IRS §7520 表
```

### 3. AGI 扣除上限与评估要求（每年核对）

| 捐赠形式 | AGI 上限 | 结转 |
|---|---|---|
| 现金 → public charity（含 DAF sponsor） | 60% | 5 年 |
| 现金 → private foundation | 30% | 5 年 |
| 长期 LTCG 财产 → public charity（按 FMV） | 30% | 5 年 |
| 长期 LTCG 财产 → private foundation（按 FMV） | 20% | 5 年 |
| 短期/普通收入财产 → public charity | 按 basis，50% | 5 年 |

- 超限部分向后续 5 年结转，每年重算；2026 起 OBBBA 对 itemizer 另设 1% AGI floor 与 35% 税率上限，以 IRS 最终规则为准。
- 非现金 >$5,000 需 qualified appraisal + Form 8283 Section B，艺术品 >$20,000 另附 statement of value；评估日不得早于捐赠日前 60 天，收费不得与估值挂钩。现金 ≥$250 需 written acknowledgment（写明是否提供 goods/services），非现金 >$500 另填 Section A。

### 4. 工具对比（示例：$2,000,000 上市股票、basis $200,000、AGI $3,500,000、68 岁、§7520 5.0%）

| 工具 | 抵扣基数 | 可用抵扣 | 收入流 | 控制/成本 | 遗产效果 |
|---|---|---|---|---|---|
| DAF | FMV | 当年 $1,050,000，余 $950,000 结转 | 无 | 建议权/低 | 移出遗产 |
| CRT（CRUT/CRAT）20 年 5% | remainder PV | $753,780 | 5%+ 变动或固定 | 不可撤销/中 | 移出遗产 |
| CLAT 20 年 5% | remainder PV | $753,780 | 无（给慈善） | 不可撤销/中 | remainder 出遗产 |
| 私人基金会 | FMV | 当年 $700,000，余 $1,300,000 结转 | 无 | 全额/高 | 移出遗产 |
| 慈善寿险 | 现金赠与（保费） | 按年 $30,000 示例 | 无 | 中/低 | 保费出遗产 |

remainder PV 按 20 年、5% payout、5% §7520 计算（factor ≈ 0.37689），实际以 IRS 表与当年利率为准。

### 5. 资产给谁决定 step-up 策略

```
最终给慈善 → 生前捐：FMV 抵扣 + 免资本利得，通常优于身后 bequest（只能抵遗产税）
最终给 heirs → 持有到死拿 §1014 step-up，不要为抵税把要传下去的资产捐掉
两者都要   → 捐低 basis 资产给慈善，用现金/寿险/ILIT 给 heirs 做资产置换
```

- 身后 bequest 享 §2055 慈善遗产扣除；慈善机构免税，step-up 对慈善无意义。州遗产税（MA/OR/WA/NY/IL 等）单独测算，阈值以州税务局当年为准。

### 6. 慈善寿险结构

| 结构 | 谁持有 | 保费可否抵扣 | 身故金去向 | 注意 |
|---|---|---|---|---|
| Charity-owned policy | 慈善机构 | 现金赠与可抵（60% 上限） | 慈善机构 | 需 insurable interest 与州法确认；旧保单转让注意 3 年回溯 |
| 个人持有 + 慈善受益人 | 捐赠人 | 通常不可抵 | 慈善机构 | 身故金计入遗产，仅享 §2055 扣除 |
| ILIT + 慈善 remainder | ILIT | 赠与税申报 | 慈善 + 家人 | 3 年回溯；慈善部分赠与税扣除 |
| Wealth replacement | 慈善持保单，ILIT 给 heirs | 现金赠与可抵 | 慈善 + 家人 | 用抵扣/现金流为 heirs 另购 ILIT |

保费与保额均为示例，不承诺承保、费率或收益；以 carrier 核保与保单条款为准。

### 7. 与 estate / buy-sell 协同

- 顺序：先定遗产结构（will/trust、ILIT、portability），再定慈善工具，最后定寿险与 buy-sell 资金，避免重复投保。
- 企业股权捐给私人基金会：excess business holdings（与 disqualified persons 合计 >20% 投票权）有 5 年剥离期，并注意 self-dealing；S corp 股权合格股东问题先由 CPA/律师确认。
- buy-sell 身故金与遗产税资金不得重复计算；慈善 bequest 不能同时当 buy-sell 资金来源；慈善扣除降低遗产税但减少 heirs 所得，用 ILIT 或现金替代做平衡。

## 检查清单

- [ ] 慈善意图、金额、时点书面确认，并与 heirs 目标排过优先级
- [ ] AGI 上限、5 年结转、1% floor 按年度测算，抵扣不会被浪费
- [ ] 非现金捐赠已预约 qualified appraiser，Form 8283、acknowledgment 齐全
- [ ] CRT/CLAT 通过 10% remainder 测试（payout 5%–50%、期限 ≤20 年）；CLAT 明确 grantor 还是 non-grantor
- [ ] 私人基金会：5% 最低分配、1.39% 净投资收入税、self-dealing、20% excess business holdings、990-PF
- [ ] DAF：sponsor 为 public charity、grant 仅为建议、费用与继任顾问已确认
- [ ] step-up 取舍已量化：哪些资产给慈善、哪些留到身故给 heirs
- [ ] 慈善寿险：持有人/受益人、ILIT 3 年回溯、insurable interest、§2042 归属已核对
- [ ] 州所得税与州遗产税单独测算；受赠机构 501(c)(3) 状态与 EIN 已核验
- [ ] 律师/CPA/评估师/受托人已出具书面复核意见

## 输出

```json
{
  "assumptions": {"planningYear": 2026, "federalEstateExemption": 15000000, "federalEstateRate": 0.4, "agi": 3500000, "marginalRate": 0.42, "ltcgPlusNiit": 0.238, "section7520Rate": 0.05, "note": "confirm with CPA for filing year"},
  "client": {"age": 68, "state": "WA", "asset": "publicly traded stock", "fmv": 2000000, "basis": 200000, "holdingPeriod": "over one year", "estateAboveExemption": true},
  "toolComparison": [
    {"tool": "DAF", "deductionBasis": "FMV", "deductionAvailable": 2000000, "yearOneUsable": 1050000, "carryforward": 950000, "incomeStream": false, "control": "advisory", "annualCost": "0.6%-1.0%", "estateEffect": "removed", "fit": "selected"},
    {"tool": "CRUT 20yr 5%", "deductionBasis": "remainder PV", "deductionAvailable": 753780, "yearOneUsable": 753780, "incomeStream": true, "control": "irrevocable", "annualCost": "trustee + Form 5227", "estateEffect": "removed", "fit": "alternative"},
    {"tool": "CRAT 20yr 5%", "deductionBasis": "remainder PV", "deductionAvailable": 753780, "yearOneUsable": 753780, "incomeStream": true, "control": "irrevocable", "annualCost": "trustee + Form 5227", "estateEffect": "removed", "fit": "alternative"},
    {"tool": "CLAT 20yr 5%", "deductionBasis": "remainder PV", "deductionAvailable": 753780, "yearOneUsable": 753780, "incomeStream": false, "control": "irrevocable", "annualCost": "trustee + Form 5227", "estateEffect": "remainder out", "fit": "alternative"},
    {"tool": "privateFoundation", "deductionBasis": "FMV", "deductionAvailable": 2000000, "yearOneUsable": 700000, "carryforward": 1300000, "incomeStream": false, "control": "full", "annualCost": "5% min distribution + 1.39% excise + 990-PF", "estateEffect": "removed", "fit": "alternative"},
    {"tool": "charitableLifeInsurance", "deductionBasis": "cash gifts used for premium", "deductionAvailable": 300000, "yearOneUsable": 30000, "incomeStream": false, "control": "none", "estateEffect": "premiums out; death benefit to charity", "fit": "selected"}
  ],
  "fundingPlan": [
    {"year": 2026, "action": "fund DAF with low-basis stock", "asset": "publicly traded stock", "amount": 2000000, "owner": "DAF sponsor", "deduction": 2000000, "condition": "qualified appraisal + Form 8283 Section B"},
    {"year": 2026, "action": "add charitable bequest to will/trust", "amount": 500000, "owner": "estate", "deduction": 500000, "condition": "attorney drafts; section 2055 estate deduction"},
    {"year": 2027, "action": "annual cash gift for charity-owned policy premium", "amount": 30000, "owner": "charity", "deduction": 30000, "condition": "carrier underwriting + insurable interest"}
  ],
  "taxImpact": {"incomeTaxSaved": 840000, "capitalGainAvoided": 518400, "estateTaxReduced": 1000000, "netToCharity": 3500000, "note": "illustrative only; not a projection"},
  "professionalReview": ["estate planning attorney", "CPA", "qualified appraiser", "independent trustee", "carrier underwriting"],
  "risks": ["AGI cap may strand deduction", "overvaluation penalty exposure", "private foundation self-dealing / excess business holdings", "charitable policy premiums are not guaranteed"],
  "nextActions": ["CPA model 5-year deduction schedule", "attorney draft CRUT and ILIT", "engage appraiser before transfer", "carrier pre-screen policy"]
}
```

## 合规与边界

- **不是法律、税务或估值意见**：结构由律师起草，税务由 CPA 确认，非现金估值由 qualified appraiser 出具；本技能只做对比与整理。
- 不承诺承保、保费、保额、身故金免税或投资回报；免税额、AGI 上限、§7520 利率、州税阈值逐年变化，输出写明假设年度与来源，一切以 carrier 核保与保单条款为准。
- 不协助虚增估值、隐藏资产、规避债务或滥用 tax shelter；异常估值可能触发 §6695A 与 40% gross valuation misstatement 罚则。
- 不记录客户 PII、真实保单号、税号或账户信息；示例一律用占位符；跨境/非居民捐赠另需赠与税条约与 OFAC 核查。

## 相关技能

- `estate-planning-coordination` / `estate-tax-liquidity`：持有人、受益人、信托结构与遗产税流动性
- `buy-sell-planning`：企业股权退出与 funding
- `business-valuation`：私营股权估值与折价
- `client-annual-review`：把慈善并进整体财务规划
