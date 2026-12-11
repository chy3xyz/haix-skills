---
name: policy-audit-fee-based
version: 1.19.1
description: Use when a fee-only advisor, RIA, or CPA firm needs a paid, conflict-disclosed review of a client's in-force life insurance policy under a flat, hourly, or retainer engagement, covering scope, cost/benefit, guaranteed values, loans, alternatives, and a written audit report without product ranking or performance promises.
---

# 收费制保单审阅 — Fee-Based Policy Audit

面向 RIA/CPA 合作的 fee-only 保单审阅：顾问按 flat / hourly / retainer 收费，不从 carrier 或 agent 取佣金，结论只基于 carrier 合同、in-force illustration 与客户目标。

## 何时用

- RIA 客户持有 in-force 寿险（Term / WL / IUL / VUL / GUL），需要 fee-only 框架下的独立第二意见
- CPA 在遗产、税务或流动性规划前，需要确认保单结构、现金价值与贷款事实
- 客户已收到 commissioned agent 的建议，希望评估「是否合理」，而不是要求产品推荐
- 顾问接手 book，需在 1–2 周内完成单张或 ≤20 张保单的结构化尽调
- 不适用：销售/招揽保险、承保预测、产品排名、收益承诺、替代产品推荐

## 输入（表格）

| 数据 | 必需 | 来源 | 缺失时处理 |
|---|---|---|---|
| Engagement letter（scope / fee / 角色） | 是 | 顾问与客户签署 | 停止，未签不开工 |
| 保单合同与 endorsements | 是 | 客户或 carrier | 标 `contractMissing`，只做有限审阅 |
| In-force illustration（guaranteed / non-guaranteed） | 是 | carrier 出具 | 停止，不得用初始演示替代 |
| 年缴保费与缴费记录 | 是 | carrier 年结单 | 标 `premiumHistoryUnknown` |
| 贷款余额、利率、类型 | 是 | carrier 对账单 | 标 `loanUnknown`，压力测试加 caveat |
| 现金价值、退保费用、rider 费用 | 是 | in-force illustration | 标 `valuesUnknown`，不做估算 |
| 身故金选项（A/B）与 riders | 是 | 保单合同 | 标 `ridersUnknown` |
| 所有权与受益人指定 | 是 | 合同 / carrier 确认 | 标 `ownershipUnknown`，不推断 |
| 客户目标、时间跨度、风险承受 | 是 | 客户访谈 | 停止，无目标无法评 cost/benefit |
| Carrier 财务实力评级 | 建议 | 公开评级机构 | 注明未核实，不据此下结论 |
| 现有 RIA/CPA 协议与责任边界 | 是 | 顾问 | 明确谁对建议负责 |
| 州执照与注册状态 | 是 | 公开 registry | 未核实前不落建议 |

数据入档前删除 SSN、完整保单号与银行账号；工作文件用 `clientRef` / `policyRef` 替代。

## 核心流程

1. **Scope 与签约（1–3 个工作日）**：30–45 分钟 scoping call，书面锁定 in/out of scope、交付物、时限、费用、fiduciary 角色与利益冲突披露；out-of-scope 明写：不销售、不推荐具体产品、不代替核保、不做税务/法律结论。
2. **Intake 与冻结（2–5 个工作日）**：收齐上表数据，统一 `asOf`，去重并生成 data gap 清单；缺口只能标 unknown，不得估算后当事实。
3. **Cost/benefit 分析**：`每千元身故金年成本 = 年保费 ÷ (身故金 ÷ 1,000)`；`净成本 = 累计已缴保费 − 当前现金价值`；Term 看续保与转换窗口，永久险看费用与现金价值增长是否匹配目标。
4. **保证列优先**：只以 guaranteed 列做最坏情形——guaranteed CV、guaranteed DB、guaranteed lapse age、guaranteed loan rate、surrender charge 期；non-guaranteed 列仅作参考并标注假设。
5. **贷款与机制**：`NetCV = CV − Loan`，`NetDB ≈ DB − Loan`；逐年模拟 base / credited −2% / loan rate +2% / 三者叠加，找出 `NetCV ≤ 0` 的年份；核对贷款 fixed vs variable、是否 wash loan、利息是否资本化。
6. **替代方案（中性比较，不排名）**：keep / 降保额 / 部分还贷 / 1035 exchange / surrender / term + 差额自行配置 / 外部核保；每个方案写清保留什么、放弃什么、成本、流动性、税务触发点，交客户与 CPA 决策。
7. **复核**：计算表由第二人 100% 复算（前 5 单），之后每单抽 20% 并覆盖全部 flagged 项；差异 >2% 退回重做。
8. **报告与归档**：draft → 45–60 分钟解读会 → final；final 含 findings、可执行选项、待 carrier 确认问题，不含排名或收益预测；按 RIA/州记录要求留存 ≥5 年。

### 收费模式

| 模式 | 示例区间 | 适用 | 计费口径 | 注意 |
|---|---|---|---|---|
| Flat fee | $1,500–$4,000 / 单张 | scope 清晰、单张或少量保单 | 按交付物定价，超范围另签 | 不随保额或佣金浮动 |
| Hourly | $250–$450 / 小时 | 数据缺口多、需多轮沟通 | scoping 后报 6–12 小时区间 | 设 hours cap，超时须书面同意 |
| Retainer | $300–$800 / 月 或 $3,000–$8,000 / 年 | 服务多客户 book 的 RIA/CPA | 含 N 张/年 + 固定 review 次数 | 写清 overage 单价与终止条款 |

区间为示例，按市场、州与复杂度调整；收费不得与 carrier 佣金、销量或替换结果挂钩。`feeEstimate = scopingHours × rate + reviewHours × rate + 报告与会议小时 × rate`，报价与最终账单差异 >10% 须书面说明。

## 检查清单

- [ ] Engagement letter 已签，scope / fee / 角色 / out-of-scope 写明
- [ ] 费用书面披露，且与任何 carrier 补偿无关联
- [ ] fiduciary 状态与利益冲突已披露（收费制不等于自动 fiduciary）
- [ ] 州执照与注册状态已核实；无照不落保险建议
- [ ] 与 RIA/CPA 的责任边界书面确认（谁建议、谁执行）
- [ ] 只用 carrier 合同与 in-force illustration，未篡改数据
- [ ] guaranteed 与 non-guaranteed 分列，假设标注清楚
- [ ] 贷款至少 4 个压力场景，列出 `NetCV ≤ 0` 年份
- [ ] 替代方案中性呈现，无排名、无「更好产品」结论
- [ ] 无收益或承保承诺，无「保证通过核保」表述
- [ ] 税务/法律问题转 CPA/律师，报告不含结论
- [ ] PII 已删除，用 `clientRef` / `policyRef` 替代
- [ ] 复核记录、版本与 `asOf` 已归档
- [ ] 交付物含待 carrier 确认问题清单

## 输出（JSON 代码块，必须合法）

```json
{
  "engagement": {"clientRef": "C-001", "policyRef": "P-001", "asOf": "2026-12-01", "feeModel": "flat", "feeAmountUsd": 2500, "fiduciaryRole": "fee-only adviser, no carrier compensation"},
  "scope": {"in": ["cost/benefit", "guaranteed values", "loan stress", "alternatives"], "out": ["product sale", "underwriting prediction", "tax/legal conclusion"]},
  "dataQuality": {"contractMissing": false, "illustrationMissing": false, "premiumHistoryUnknown": false, "loanUnknown": false, "ownershipUnknown": true, "ratingUnverified": true, "gaps": ["ownership designation pending carrier confirmation"]},
  "policy": {"type": "IUL", "faceAmount": 750000, "annualPremium": 12000, "deathBenefitOption": "A", "surrenderChargeYears": 10},
  "analysis": {
    "costPerThousandFace": 16.0,
    "cumulativePremium": 96000,
    "currentCashValue": 118000,
    "netCost": -22000,
    "guaranteedLapseAge": 79,
    "illustratedLapseAge": null,
    "loan": {"balance": 40000, "rate": 0.06, "type": "variable"},
    "netCashValue": 78000,
    "netDeathBenefit": 710000,
    "firstNetCvZeroYear": {"base": null, "creditedMinus2": 2055, "loanRatePlus2": 2051, "combined": 2048}
  },
  "flags": ["guaranteed lapse before assumed life expectancy", "variable loan rate", "ownership unknown"],
  "alternatives": [
    {"option": "keep", "preserves": "current death benefit and loan", "givesUp": "outside liquidity", "note": "premium continues"},
    {"option": "reduceFace", "preserves": "policy and cash value", "givesUp": "part of death benefit", "note": "may lower COI"},
    {"option": "repayLoan", "preserves": "cash value growth", "givesUp": "outside liquidity", "note": "opportunity cost"},
    {"option": "1035Exchange", "preserves": "tax deferral if qualified", "givesUp": "surrender charges and new underwriting", "note": "replacement disclosure required"},
    {"option": "surrender", "preserves": "immediate liquidity", "givesUp": "coverage", "note": "possible taxable gain, CPA review"}
  ],
  "carrierQuestions": ["loan rate reset schedule?", "partial repayment allocation?", "surrender charge schedule?"],
  "disclosures": {"noProductRanking": true, "noPerformancePromise": true, "compensationSource": "client only", "taxLegalReferral": "attorney and CPA"},
  "disclaimers": ["Guaranteed values govern the worst case; non-guaranteed values are illustrations only.", "Carrier underwriting and policy terms control all outcomes.", "This report is not tax or legal advice."]
}
```

## 合规与边界

- 收费制不等于自动 fiduciary：fiduciary 状态取决于 engagement、注册类型与适用法律，必须书面披露。
- 不承诺承保结果或收益；carrier 核保与保单条款为最终依据，演示值仅作参考。
- 不做产品排名，不推荐具体 carrier/产品；替代方案只做结构化权衡。
- 替换保单须遵守州 replacement 规则并出具披露，由持牌 agent 执行。
- 法律/税务问题（1035、MEC、退保应税、遗产流动性）交律师/CPA，报告不给结论。
- 州执照：寿险建议需相应州 license；RIA 建议受 IA Act 与州 fiduciary 规则约束，未持牌范围必须写明。
- RIA/CPA 协作：书面分工，禁止未披露的 referral fee 或佣金分成。
- 数据安全：去 PII、加密传输，按记录保存要求留存。

## 相关技能

- `policy-loan-analysis`：贷款、净现金价值与 lapse 压力测试
- `iul-illustration-review`：guaranteed / 中值 / 演示三列对比
- `policy-1035-exchange`：替换路径与披露
- `estate-tax-liquidity`：遗产流动性需求测算
- `heysen-state-compliance` / `compliance-auditor`：州合规与披露审查
- `book-of-business-audit`：多保单批量审阅
