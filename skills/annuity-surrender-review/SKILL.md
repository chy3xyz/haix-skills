---
name: annuity-surrender-review
version: 1.19.1
description: Use when a client may surrender, replace, or 1035-exchange an existing annuity and the review must compare surrender charges, MVA, rider value, replacement costs, tax impact, and break-even before a suitability decision.
---

# 年金退保与转换审查 — Annuity Surrender & Replacement Review

退保/转换的本质是**用确定的成本换不确定的改善**。审查顺序固定：先算退出成本，再算保留价值（rider），再算新单全成本，最后才是 break-even、税务与适当性。任何一项数据拿不到就先补齐，不要下结论。

## 何时用

- 客户收到 replacement proposal，新 agent 建议换单或「升级」旧年金
- surrender charge（CDSC）未到期，或合同正处在 MVA 调整窗口
- 现有合同带 GLWB / GMIB，纠结是否放弃保证收入
- 计划 1035 exchange、partial exchange 或 trustee-to-trustee transfer
- 客户想直接 surrender 取现，需要先看 gain 与 10% penalty
- 80 岁以上客户被推荐新单，或新单退保期明显长于客户剩余时间跨度
- 即使只做 free withdrawal，也要核它对 account value 与 rider benefit base 的影响

## 输入（表格）

| 字段 | 说明 | 示例 / 来源 |
|---|---|---|
| productType | VA / FIA / RILA / MYGA | 合同首页 |
| contractYear | 当前合同年度，决定 CDSC 档位 | 最近 annual statement |
| accountValue | 账户价值（未扣退保费用） | carrier statement |
| surrenderChargeSchedule | 各合同年度 CDSC 百分比 | 合同附表 |
| mvaTerms | 是否有 MVA、参考利率、cap/floor、免费窗口 | 合同条款 |
| freeWithdrawal | 每年免罚提款额（常见 10% 或已累计） | 合同条款 |
| basis | non-qualified 的累计保费 / cost basis | carrier 1099、缴费记录 |
| riderTerms | GLWB/GMIB 的 benefit base、roll-up、给付率、费用、step-up | in-force illustration |
| deathBenefit | 死亡给付计算方式与是否随 rider 变化 | 合同条款 |
| qualifiedStatus | qualified / non-qualified | 账户类型 |
| replacementTarget | 新单的 CDSC 表、M&E、admin、rider fee、fund ER | 新单 illustration |
| clientFacts | 年龄、流动性需求、时间跨度、风险承受、健康 | 面谈记录（脱敏） |
| producerRationale | 建议替换的理由，必须书面 | 合规留档 |

## 核心流程

1. **锁定合同事实**：以 in-force illustration、annual statement 与合同文本为准，不用 producer 口头数字。确认 issue date、contract year、当前 CDSC 档位与 MVA 参数。

2. **算净退保价值（net surrender value）**：
```
netSurrenderValue = accountValue − surrenderCharge − mvaAdjustment
surrenderCharge   = accountValue × CDSC[contractYear]
```
MVA 为有符号调整，常见形式 `MVA = AV × [(1+i_issue)^(n/12) / (1+i_now)^(n/12) − 1]`，以合同 cap/floor 为准；利率上行时 MVA 通常为负，退出成本更高。

3. **画逐年退出成本表**：把未来 3–5 年每年的 `CDSC% × AV + MVA` 列出来，回答「现在退 vs 等 12/24 个月再退」哪个更便宜；同时核 free withdrawal 是否已用掉、是否会影响 rider base。

4. **量化现有 rider 价值**：GLWB/GMIB 的 benefit base 常高于 account value，是退保时最容易漏算的资产。
```
annualGuaranteedIncome = benefitBase × withdrawalRate
riderPV ≈ annualGuaranteedIncome × annuityFactor(剩余年限, 折现率)
```
例：base 132,000 × 5% = 6,600/年；按 15 年、4% 折现，annuity factor ≈ 11.1，PV ≈ 73,000。还要看 rider fee、step-up 规则与 joint/survivor 条款。

5. **新单全成本对比**：不只比 CDSC，还要比 M&E、admin、rider fee、fund expense ratio、指数 cap/participation、GLWB 给付率与 step-up。统一用 bps 口径，避免「credited rate 更高」掩盖高费用。

6. **算 replacement cost 与 break-even**：
```
replacementCost  = CDSC + MVA + forfeitedRiderPV + 新单定费用溢价
monthsToRecover  = replacementCost / 每月净改善额度
```
例：一次性成本 18,400 美元、每月净改善 60 美元 → 约 307 个月（25 年），明显不该换；若 60 个月内回本，才进入税务与适当性审查。再做 ±1% 收益、SC 到期延迟一年的敏感性分析。

7. **过 1035 规则**：annuity→annuity、life→annuity 可延税，但 owner 必须一致、资金 trustee-to-trustee 直转、不经过客户手上；partial exchange 仍按 LIFO 先分配 gain。不满足资格就视同 surrender，规则细节见 `policy-1035-exchange`。

8. **拆税务**：non-qualified 的 `gain = surrenderValue − basis`，取款按 LIFO 先出 gain；59½ 岁前可能触发 10% federal penalty（IRC 72(q)）；qualified 资金整笔按 ordinary income，59½ 岁前 10%（IRC 72(t)）并注意 RMD。1035 成功则不实现 gain，但新单 basis 继承旧单。

9. **Suitability 与客户沟通**：按 Reg BI、NAIC suitability 与 replacement 规则出具书面比较，把「放弃什么、换来什么」讲清楚；高龄、长退保期、流动性紧张都是红旗。记录客户知情、拒绝的方案与理由。

## 检查清单

- [ ] 已取得 in-force illustration 与最近 statement，CDSC 档位与 MVA 参数确认
- [ ] 列出未来 3–5 年逐年退出成本，比较「现在退 vs 等待」
- [ ] free withdrawal 是否已用尽，是否影响 rider benefit base
- [ ] GLWB/GMIB 的 benefit base、给付率、费用、step-up、survivor 条款已核对
- [ ] 新单费用按 bps 全口径对比（M&E + admin + rider + fund ER）
- [ ] replacementCost 与 break-even 月数已算，且做过敏感性分析
- [ ] 1035 资格（owner / trustee-to-trustee / partial）已确认
- [ ] gain、basis、10% penalty、state tax 已拆开，并交 CPA 复核
- [ ] replacement notice / disclosure 已签并留档
- [ ] 客户书面确认知悉放弃的保证、流动性与费用

## 输出（JSON 代码块，必须合法）

数字为示例，实际以合同、in-force illustration 与 carrier 数据替换；标签只用 carrier A/B、client 1 这类脱敏写法。

```json
{
  "clientProfile": {"age": 67, "qualifiedStatus": "non-qualified", "liquidityNeedNext24m": 50000, "timeHorizonYears": 15},
  "existingContract": {
    "productType": "VA", "contractYear": 4, "accountValue": 128000,
    "surrenderChargePct": 0.05, "surrenderCharge": 6400, "mvaAdjustment": -2100,
    "netSurrenderValue": 119500, "freeWithdrawalRemaining": 12800,
    "basis": 96000, "unrealizedGain": 32000
  },
  "riderValue": {
    "riderType": "GLWB", "benefitBase": 132000, "withdrawalRatePct": 0.05,
    "annualGuaranteedIncome": 6600, "riderFeePct": 0.0125,
    "presentValueAt4Pct": 73000, "stepUpAvailable": false
  },
  "replacementCost": {
    "surrenderCharge": 6400, "mva": 2100, "forfeitedRiderPv": 73000,
    "oneTimeCostPctOfAv": 0.637
  },
  "breakEven": {"monthlyNetImprovement": 60, "monthsToRecover": 1358, "verdict": "not viable"},
  "taxImpact": {
    "realizedGain": 32000, "ordinaryIncomeTaxEstimate": 7680,
    "prematurePenaltyApplicable": false, "stateTaxReviewRequired": true,
    "exchangeRoute": "1035 trustee-to-trustee"
  },
  "comparison": [
    {"option": "stay", "liquidity": "full after year 7", "guaranteedIncome": 6600, "annualCostBps": 125},
    {"option": "surrender", "liquidity": "immediate 119500", "guaranteedIncome": 0, "annualCostBps": 0},
    {"option": "1035-exchange", "liquidity": "10% free per year", "guaranteedIncome": 6900, "annualCostBps": 245}
  ],
  "recommendation": {
    "action": "remain", "confidence": "medium",
    "reasonCodes": ["highReplacementCost", "forfeitedRiderPv", "longBreakEven"]
  },
  "disclosures": ["not tax or legal advice", "carrier underwriting and contract terms control"],
  "nextSteps": ["obtain in-force illustration", "confirm current MVA in writing", "CPA review before taxable surrender"]
}
```

## 合规与边界

- 不承诺承保、收益或 credited rate；给付、费用与 MVA 一律以 carrier 合同与 in-force illustration 为准，演示列仅作参考。
- 1035 与税务数字只是计算框架，最终由 CPA 书面确认；信托、受益人与所有权安排交律师，本审查不给税务或法律结论。
- 替换建议须符合 Reg BI、州 replacement 规则与 carrier 流程；保留比较表、客户知情记录与拒绝理由，防 churning / twisting。
- 高龄客户搭配长退保期按红旗处理；5 年内的流动性需求优先用 free withdrawal 解决，不为换单牺牲应急能力。
- 不收集或外传客户 PII，不写 SSN、真实保单号、账户号、API key；示例数字必须脱敏。

## 相关技能

- `policy-1035-exchange`：1035 交换资格、replacement notice 与州规则细节
- `annuity-income-planning`：先确认客户是否真的需要年金收入
- `policy-loan-analysis`：IUL 贷款与年金现金流的替代比较
- `client-annual-review`：年度复核时重估 rider、费用与退保成本
- `estate-planning-coordination`：death benefit、受益人与遗产安排
