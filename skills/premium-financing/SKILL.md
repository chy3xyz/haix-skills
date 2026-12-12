---
name: premium-financing
version: 1.28.0
description: Use when an HNW client, business owner, or estate planning case needs large-face life insurance funded by a bank loan, split-dollar, or employer-owned policy, or when reviewing an existing premium-financed policy for leverage, collateral calls, lapse, and tax exposure. Also covers premium financing, high net worth, large policy, interest rate risk, collateral.
---

# 大额保单保费融资 — Premium Financing Structure Review

保费融资用贷款或第三方资金替代一次性保费支出，本质是**用抵押品和利息换杠杆**。利率、抵押品价值、现金价值或核保结果任一恶化，都可能触发追加抵押、退保或 policy lapse。本技能只做结构比较与压力测试，不替代 carrier 核保、律师和 CPA。

## 何时用

- HNW 客户（净资产通常 $10M+）想配置 $5M–$50M+ 身故金，但不愿或不能变现资产
- 企业主需要 key person、buy-sell 或 estate liquidity，考虑 employer-owned / COLI
- ILIT 已成立或准备成立，受托人不愿一次性动用信托本金
- 现有融资保单将到 rate reset 或贷款到期，需要再融资或退出
- 年度检视发现抵押覆盖率下降、利息资本化过快，或收到 carrier 的 lapse/grace 通知
- 客户问「保费融资划不划算」「会不会被 margin call」「退保要交多少税」

## 输入
| 字段 | 用途 | 必填 |
|---|---|---|
| 客户画像：年龄、健康、税务身份、净资产、近 2–3 年收入与税表 | 适配性与财务核保 | 是 |
| 流动性：现金、证券、LOC、可变现资产 | 首付与追加抵押能力 | 是 |
| 目标：保额、身故金用途、期限、是否需要 ILIT | 结构设计 | 是 |
| 产品与 illustration：保证/非保证、CSV、DB、退保费用 | 杠杆与退出测算 | 是 |
| 保费计划：年缴、缴费年限、总保费、首付比例 | 贷款金额与现金流 | 是 |
| 融资条款：lender、利率（固定/浮动+spread）、期限、资本化、费用、提前还款 | 利息与再融资风险 | 是 |
| 抵押品：保单 CSV、LOC、证券、房产；LTV、call 阈值、cure period | margin call 预案 | 是 |
| 所有权：个人 / ILIT / LLC / employer；受托人、受益人、assignment | 遗产与税务 | 是 |
| 现有保单：in-force illustration、贷款余额、MEC/1035/transfer-for-value | 替换与税务 | 视情况 |
| 遗产税：联邦/州免税额（2026 联邦 $15M/人，逐年核对）、现有赠与/遗产规划 | 遗产与 ILIT 测算 | 是 |
| 退出计划：身故、退保、1035、再融资、抵押释放 | 流动性预案 | 是 |

## 核心流程

1. **适配性筛查**：先排除「靠融资才买得起」的客户。示例门槛：净资产 ≥ $10M、流动资产 ≥ 首付 + 12 个月利息、保额通常 ≤ 净资产 1.5x；超过需财务 justification，不满足则降保额或改用纯保障方案。门槛是筛查线，不是承保标准。
2. **选结构**：比较谁持有、谁借款、谁承担税务、客户保留多少控制权，见下表。
3. **杠杆与利率风险**：用下面的公式逐年跑 10–20 年，重点看 credited rate 与 loan rate 的 spread；负 carry 时贷款余额加速上升，不用「演示列」证明可自我偿还。
4. **抵押品与追缴（margin call）**：定义覆盖率，设预警线 110%、触发线 100%、cure 期 10 个工作日，提前准备补抵押、部分还贷、降保额三套动作。
5. **承保与财务核保**：先过医疗核保（体检、APS、用药/家族史），再做财务核保：提交税表、财务报表、CPA letter、in-force coverage、资金来源；确认保额与收入/净资产匹配，避免过度保险。carrier 可能加费、除外、降保额或拒保，大保额常需分保，方案需留备选。
6. **ILIT / estate 协同**：信托持有、受托人借款、grantor 赠与付息；检查 3 年回溯、incidents of ownership、个人担保是否造成遗产纳入。
7. **压力测试**：至少跑 Base、利率 +2%、收益 −2%、两者同时；输出覆盖率、净身故金、首次 call 年份。
8. **退出、退保与 lapse**：身故、退保、再融资、lapse 四条路径的税务与现金流；区分 policy loan 在有效期内与退保/lapse 时的处理，交 CPA 复核；完成披露、replacement、授权与年度复核。

```
杠杆 = 身故金 / 总保费
贷款余额 B(t) = B(t-1) × (1 + r) + 当年垫付保费
年利息 = B(t-1) × r（资本化时计入本金）
净身故金 = 身故金 − 贷款余额 − 应计利息 − 费用
盈亏平衡年 ≈ 累计利息与费用 / 年 CSV 增长
```

### 结构对比

| 结构 | 持有人/借款人 | 典型条款 | 主要税务 | 控制权 | 适用 |
|---|---|---|---|---|---|
| Bank loan（第三方保费融资） | ILIT 或个人借款，保单 assignment 给银行 | 首付 10–30%，利率浮动，利息资本化，期限 5–15 年 | 赠与税、遗产纳入、loan regime | 借款人与受托人 | 有足额抵押品的 HNW |
| Split-dollar（economic benefit） | 雇主/grantor 持有保单或分割利益 | 出资方取回保费或 CSV，受益人拿 DB | economic benefit 或 Table 2001/P.S. 58 | 双方分割 | 高管福利、家族传承 |
| Split-dollar（loan regime） | 出资方视为 lender | 按 AFR 计息，书面协议 | §7872 低于市场利率贷款 | 借款人 | 家族/私人安排 |
| Employer-owned / COLI | 企业持有并受益 | key person、buy-sell、deferred comp | §101(j) 通知与同意、$50k 限额、AMT | 企业 | 企业主、股权回购 |

## 检查清单

| # | 检查 | 红线/动作 |
|---|---|---|
| 1 | 适配性 | 无流动资产、保费 > 年收入 30%、靠借贷付息 → 不做 |
| 2 | 杠杆 | DB/总保费 < 2x，或贷款 > CSV 90% → 降保额/加首付 |
| 3 | 利率 | 浮动利率无 cap、无 reset 说明 → 要求固定或封顶 |
| 4 | 抵押 | 覆盖率 < 100%，或 12 个月内可能跌破 110% → 补抵押或减贷 |
| 5 | 财务核保 | 保额 > 净资产 1.5x 或 > 收入 30x → 准备财务 justification |
| 6 | 所有权 | 个人持有却想规避遗产税 → 评估 ILIT（注意 3 年回溯） |
| 7 | 信托与担保 | grantor 个人担保、受托人无融资经验 → 律师复核 |
| 8 | 税务 | MEC、transfer-for-value、lapse/COD、gift tax 未复核 → 暂停 |
| 9 | 退出 | 无退保/再融资/lapse 预案 → 不签 |
| 10 | 披露与替换 | 未披露佣金、lender 关系、州披露，或未做 replacement notice → 合规复核 |

## 输出
```json
{
  "case": {"clientType": "HNW business owner", "age": 62, "netWorth": 18000000, "liquidAssets": 5000000, "goal": "estate liquidity via ILIT"},
  "assumptions": {"face": 25000000, "totalPremium": 10000000, "equity": 0.2, "loan": 8000000, "loanRate": 0.06, "creditedRate": 0.045, "termYears": 10, "collateralOutside": 4000000},
  "structures": [
    {"type": "bankLoan", "owner": "ILIT", "lenderRecourse": "policy assignment + guarantee", "leverage": 2.5, "rateRisk": "high", "taxFlags": ["gift tax", "estate inclusion", "loan regime"], "fit": "high"},
    {"type": "splitDollarEconomicBenefit", "owner": "employer or grantor", "lenderRecourse": "split-dollar agreement", "leverage": 2.2, "rateRisk": "medium", "taxFlags": ["economic benefit", "Table 2001", "2036/2038 review"], "fit": "medium"},
    {"type": "employerOwnedCOLI", "owner": "employer", "lenderRecourse": "corporate credit", "leverage": 2.0, "rateRisk": "low", "taxFlags": ["101(j) notice", "$50k cap", "AMT review"], "fit": "medium"}
  ],
  "stress": [
    {"scenario": "base", "loanBalanceY10": 12800000, "coverageRatio": 1.17, "netDeathBenefit": 12200000, "marginCall": false},
    {"scenario": "rate+2%", "loanBalanceY10": 14900000, "coverageRatio": 1.01, "netDeathBenefit": 10100000, "marginCall": false},
    {"scenario": "credit-2%", "loanBalanceY10": 12800000, "coverageRatio": 1.02, "netDeathBenefit": 12200000, "marginCall": false},
    {"scenario": "combined", "loanBalanceY10": 14900000, "coverageRatio": 0.87, "netDeathBenefit": 10100000, "marginCall": true}
  ],
  "risks": [
    {"risk": "margin call", "trigger": "coverage < 100% or projected < 110%", "impact": "add collateral or forced surrender", "mitigation": "12 months interest reserve + 115% buffer"},
    {"risk": "negative carry", "trigger": "credited rate < loan rate", "impact": "loan compounds faster", "mitigation": "lower loan-to-premium or shorten term"},
    {"risk": "lapse", "trigger": "CSV cannot cover interest and COI", "impact": "policy lapses, loan due", "mitigation": "annual in-force review + outside funds plan"},
    {"risk": "tax", "trigger": "surrender, lapse, or loan offset", "impact": "taxable gain and COD income", "mitigation": "CPA models before any action"},
    {"risk": "estate inclusion", "trigger": "grantor keeps incidents of ownership", "impact": "death benefit in estate", "mitigation": "attorney reviews ILIT and guarantee"}
  ],
  "taxFlags": ["MEC status", "transfer-for-value", "1035 with outstanding loan", "gift tax returns", "state premium finance disclosure"],
  "openQuestions": ["rate cap and reset formula?", "collateral cure period?", "is the guarantee a gift?", "who reports interest?"],
  "recommendation": "proceed only if combined stress coverage can be restored above 110% with pre-arranged collateral; otherwise reduce face or loan",
  "disclaimer": "carrier underwriting and policy terms control; legal and tax items go to attorney and CPA"
}
```

## 合规与边界

- 不承诺承保、费率、收益或「身故金一定免税」；承保结果、费率、cap/par、贷款条款均以 carrier 与保单合同为准。
- 不提供法律/税务结论：split-dollar、ILIT、§101(j)、赠与税、lapse/COD、州税均由律师/CPA 出具意见，本技能只列问题。
- 融资安排须符合州保险法、insurable interest、replacement、Best Interest/披露与反洗钱要求；VUL 属证券，需 FINRA 合规路径。
- 禁止无 insurable interest、伪造财务资料、隐瞒贷款、代签、承诺回扣或协助规避债务/税务。
- 只处理脱敏数据；不记录 SSN、保单号、账户号等 PII。
- 客户无法承受追加抵押或利率上升时，应明确建议不融资、降保额或改用纯保障方案。
- 退保、lapse 或贷款抵减的应税增益、COD 收入、MEC 认定，必须由 CPA 在动作前书面测算；本技能不给出税务结论。
- 所有数字为测算示例，不构成报价或收益预测；正式方案需 carrier illustration 与 lender term sheet。

## 相关技能

- `estate-planning-coordination`：ILIT、遗产税与专业人士协同
- `policy-loan-analysis`：保单贷款、净现金价值与 lapse
- `iul-illustration-review`：illustration 与保证/非保证列
- `buy-sell-planning`：企业主股权回购与 key person
- `underwriting-risk-questionnaire`：核保问卷与财务核保
- `compliance-auditor`：披露、替换与州合规
- `case-submission`：材料提交与 carrier 跟进
