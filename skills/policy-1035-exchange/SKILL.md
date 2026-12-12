---
name: policy-1035-exchange
version: 1.28.0
description: Use when a client considers replacing an in-force life or annuity policy through a 1035 exchange, or asks whether to keep, surrender, or replace an old policy, requiring old-policy audit, new-policy comparison, replacement disclosure, and tax and suitability checks. Also covers 1035 exchange, annuity replacement, IUL, surrender charge.
---

# 旧保单替换与 1035 交换分析 — Policy Replacement & 1035 Exchange

替换很少是「新单更好」；决策点在于旧单的**保证列**是否仍然成立、新单退保费用能否在持有期内回收、以及 1035 转移与贷款/退保的税务后果。所有数值以 carrier 的 in-force illustration、policy contract 与正式 replacement notice 为准。

## 何时用

**可以考虑替换**
- 旧单保证列在客户预期寿命（保守取 90 岁）前 lapse，或 guaranteed COI/费用已明显侵蚀现金价值
- 旧单贷款占 CSV 超过 70%，且 loan rate 为可变、无 cap 或已多次上调
- 旧单产品与目标脱节：term 即将到期、GUL 保费不可持续、annuity 缺少 lifetime income
- 新单在**保证基础**上能在客户持有期内追平旧单且 insured 可保；或客户主动提出 1035 转换

**不建议替换**
- 旧单已过 surrender charge 期、费用低、保证充足 —— 换单只增加新费用
- 新单 surrender charge 期与 acquisition cost 无法在保守 7–10 年持有期内回收
- 客户健康状况变化，新单可能 decline 或 rated；先核保再谈替换
- 旧单有不可替代的 rider、guaranteed insurability、接近缴清或已质押给 lender；动机是佣金/「新单演示更好」属 churning

## 输入
| 字段 | 说明 | 必填 |
|---|---|---|
| 旧单 in-force illustration | 含 guaranteed 与 current 两列；注明 illustration date | 是 |
| 产品类型与 face | WL / IUL / GUL / VUL / term / annuity | 是 |
| CSV、贷款余额、贷款利率 | 贷款分 fixed / variable，注明是否有 cap | 是 |
| Surrender charge 表 | 逐年金额或百分比，剩余年限 | 是 |
| Basis / MEC 状态 | 累计保费、免税取款、红利、以往 1035、7-pay 结果 | 是 |
| Riders 与保证 | guaranteed insurability、waiver、LTC、income rider | 是 |
| Insured 年龄与健康 | 脱敏标签（健康等级、APS、table rating 状态） | 是 |
| 新单 illustration | 同保费或同保额基准，保证列完整 | 是 |
| 目标、持有期与州规则 | 保障/现金价值/退休收入/遗产；州名、free look、replacement form | 是 |

## 核心流程

1. **旧单体检（先看保证列）**

```
SurrenderValue = CSV − surrenderCharge − loanBalance
NetDeathBenefit ≈ DB − loanBalance（以合同条款为准）
CostDrag = (COI + 保单费用 + 年贷款利息) / 平均 CSV
LoanPct = loanBalance / CSV
```

   保证列在 90 岁前 lapse、`LoanPct > 70%`、或 `CostDrag > 2%/年` 时，才进入替换讨论；否则先考虑还贷、降保额或维持。

2. **算清税务底账**

```
Basis = 累计已缴保费 − 免税取款 − 已收红利（按 carrier 1099）；退保应税增益 = max(0, CSV − surrenderCharge − Basis)
贷款未还 + lapse/退保：应税金额 ≈ loanBalance − 剩余 Basis
1035 转移：新单 Basis = 旧单 Basis；转移本身不确认 gain，boot 除外
```

   退保、lapse、贷款抵减与新单 MEC 的最终税务结论**交 CPA 书面出具**。

3. **确认 1035 是否适用（IRC §1035）**

| 转移方向 | 是否适用 1035 | 关键条件 |
|---|---|---|
| Life → Life | 是 | 同一 insured；换人即失去资格并可能触发 transfer-for-value |
| Life → Annuity | 是 | 同一 insured / annuitant |
| Annuity → Annuity | 是 | 同一 annuitant；新单 surrender 期重新起算 |
| Annuity → Life | 否 | 应税事件，不得按 1035 处理 |

   - 必须走 **direct trustee-to-trustee**；life 保单不适用 60 天间接 rollover，间接转移易构成 constructive receipt。
   - 旧单有贷款时：贷款须先还清或随同转移，未随同转移的贷款被视为 partial surrender / distribution，可能产生应税 gain。
   - 新单若触发 MEC，后续取款按 LIFO 计税，59½ 岁前另有 10% penalty。

4. **新单同基准对比**：同保费比 face，再用同保额比保费；只比 guaranteed 列，演示列仅作参考并标注非保证。逐项对齐 illustration date、death benefit option、riders、assumed rate、loan rate、州版本；不一致标 `unverified`。

| 指标 | 旧单（in-force） | 新单（同保费） |
|---|---|---|
| Product / face | WL / 500,000 | WL / 650,000 |
| 年缴保费 | 6,000 | 6,000 |
| Guaranteed lapse age | 不 lapse（按期缴费） | 不 lapse |
| Guaranteed CV @70 / @85 | 168,000 / 240,000 | 142,000 / 221,000 |
| Surrender charge 剩余年限 | 0 | 10 |
| Loan rate | 5.0% fixed | 6.0% variable |

5. **算回收期，再决定**

```
NetCSV_old(t) = CSV_old(t) − loan_old(t)
NetCSV_new(t) = CSV_new(t) − loan_new(t) − surrenderCharge_new(t)
BreakEvenYear = 首个满足 NetCSV_new(t) ≥ NetCSV_old(t) 且此后持续成立的年份
```

   示例在保证假设下 break-even 为第 11 年；若客户预计持有 < 15 年，替换在净现金价值上不划算，除非旧单存在 lapse 风险或保障缺口。

6. **完成 replacement 披露与州法动作**
   - 以 NAIC Model Regulation #613 为基线（各州另有版本，如 NY Regulation 60）：填写 **Notice Regarding Replacement**，producer 与客户签字，留存旧单副本与对比说明。
   - 确认州 free look 天数（替换单通常长于新单标准期）、佣金与费用披露，以及 carrier 是否要求额外 replacement form；保证新旧单衔接无 coverage gap，旧单在转移完成前不得先退保。

7. **Suitability、沟通与输出**：书面记录客户目标、替换理由、surrender charge、新 surrender 期、税务影响与 coverage gap；确认客户理解非保证成分；无法解释清楚的替换不推进（churning / twisting 风险）。口径围绕「旧单成本 vs 新单成本 + 回收期」，不用「升级」「免费」等措辞。最后输出对比表、合规清单，并标注待 CPA/律师确认的事项。

## 检查清单

| # | 检查 | 红线 / 动作 |
|---|---|---|
| 1 | 是否取得旧单 in-force illustration（含保证列） | 未取得 → 不做替换分析 |
| 2 | 保证列在 90 岁前是否 lapse | 是 → 可考虑替换；否 → 先评估维持成本 |
| 3 | LoanPct 是否 > 70%、loan rate 是否可变 | 是 → 先还贷/降 loan，再判断替换 |
| 4 | 退保费用、新单 surrender 期是否列出 | 缺失 → 补 carrier 文件 |
| 5 | Basis 与以往 1035/MEC 记录是否核对 | 未核对 → 税务结论不成立 |
| 6 | 1035 方向是否合规（annuity→life 禁止） | 不合规 → 停止并改方案 |
| 7 | 是否 direct trustee-to-trustee、旧单贷款是否处理 | 否 → 重构路径；未处理贷款视同 distribution，先问 CPA |
| 8 | 新单是否通过 7-pay / guideline premium 测试 | 未测 → 不得默认 MEC |
| 9 | Break-even 年是否在客户持有期内 | 超出 → 书面建议不替换 |
| 10 | Notice Regarding Replacement 与州披露是否完成 | 未签 → 不得递交新单；缺失 → 合规复核 |
| 11 | 是否出现「升级/保证收益/一定划算」措辞、税务/法律是否转 CPA/律师 | 出现 → 删除改为非保证表述；自行下结论 → 停止 |

## 输出
```json
{
  "case": {"clientLabel": "client 1", "state": "TX", "insuredAge": 58, "healthClass": "standard plus (assumed)", "objective": "lower long-term cost and preserve death benefit", "horizonYears": 20}, "oldPolicy": {"carrierLabel": "carrier A", "product": "WL", "face": 500000, "annualPremium": 6000, "csv": 120000, "loanBalance": 40000, "loanRate": 0.05, "loanRateType": "fixed", "surrenderCharge": 0, "basis": 90000, "mec": false, "guaranteedLapseAge": null, "illustrationDate": "2026-11"},
  "newPolicy": {"carrierLabel": "carrier B", "product": "WL", "face": 650000, "annualPremium": 6000, "surrenderChargeYears": 10, "guaranteedLapseAge": null, "mec": false, "illustrationDate": "2026-11"},
  "comparison": [
    {"metric": "face", "old": 500000, "new": 650000}, {"metric": "annualPremium", "old": 6000, "new": 6000}, {"metric": "guaranteedCVAge70", "old": 168000, "new": 142000},
    {"metric": "guaranteedCVAge85", "old": 240000, "new": 221000}, {"metric": "surrenderChargeYearsLeft", "old": 0, "new": 10}, {"metric": "netCSVyear1", "old": 80000, "new": 74000},
    {"metric": "netCSVyear10", "old": 104000, "new": 101000}, {"metric": "netCSVyear15", "old": 118000, "new": 129000}
  ],
  "breakEven": {"year": 11, "basis": "guaranteed", "withinHorizon": true, "caveat": "break-even moves past year 20 if credited rate is 1% lower"},
  "tax": {"section1035Eligible": true, "direction": "life-to-life", "sameInsured": true, "transferMethod": "direct trustee-to-trustee", "basisCarryover": 90000, "taxableGainIfSurrender": 30000, "loanHandling": "loan repaid at transfer; if not, treated as distribution", "mecAfterTransfer": false, "status": "requires CPA written review"},
  "replacementCompliance": {"noticeRegardingReplacementSigned": false, "stateRule": "NAIC Model 613 baseline; state version pending", "freeLookDays": 30, "commissionDisclosure": true, "coverageGap": "none if new policy issued before old is surrendered", "actionItems": ["collect signed replacement notice", "retain old policy and illustration copies", "confirm state free-look and form requirements"]},
  "suitability": {"clientGoalDocumented": true, "reasonsToReplace": ["higher face at the same premium", "old policy guarantee shortfall at age 85"], "reasonsToKeep": ["old policy fully past surrender charge", "new surrender period restarts"], "churningRisk": "low if break-even is within horizon and rationale is documented", "communicationNotes": ["avoid upgrade or guaranteed-return language", "explain non-guaranteed elements"]},
  "recommendation": {"decision": "conditional-replace", "conditions": ["break-even within client horizon", "new policy issued before old is surrendered", "CPA confirms loan and basis treatment"], "doNotIf": ["health changes and new policy is rated or declined", "client horizon under 10 years"]},
  "handoffs": {"cpa": ["basis and gain calculation", "loan treatment", "MEC and penalty"], "attorney": ["ownership, beneficiary, trust coordination"]}, "disclaimers": ["not an offer; no promise of underwriting or returns", "guarantees follow carrier illustration and policy contract", "tax and legal conclusions belong to CPA and attorney"]
}
```

## 合规与边界

- 不承诺承保、费率、收益或「新单一定更好」；cap/par、dividend、credited rate 均非保证，以 carrier illustration 与保单条款为准。
- 不做 churning / twisting；替换须以客户最佳利益为依据，保留书面理由与客户确认；遵守州 replacement 法规、Best Interest / suitability、佣金与费用披露，Notice Regarding Replacement 必须如实填写。
- 1035 资格、退保/lapse 应税金额、贷款抵减、MEC 与 10% penalty 只列问题与影响，**结论交 CPA 书面出具**；信托、受益人与所有权安排交律师。
- 不收集或写入 SSN、真实保单号、账户号、API key；只用 `carrier A/B`、`client 1` 等脱敏标签；illustration 不得修改或跨 carrier 拼接。

## 相关技能

- `policy-loan-analysis`：贷款、net CSV 与 lapse 压力测试
- `case-design-optimizer`：同预算多产品对比与 funding 档位
- `iul-illustration-review`：新单 illustration 假设与 charges 审阅
- `lapse-prevention-playbook`：旧单临近 lapse 时的挽回与退出顺序
- `compliance-auditor` / `heysen-state-compliance`：replacement、披露与州级 free look 检查
