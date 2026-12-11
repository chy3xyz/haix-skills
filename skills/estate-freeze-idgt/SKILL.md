---
name: estate-freeze-idgt
version: 1.27.0
description: Use when a client's estate is likely to outgrow the exemption and needs an IDGT installment sale, a GRAT, FLP/LLC valuation discounts, or ILIT private financing, or when an existing freeze must be stress-tested against IRS valuation and estate-inclusion risk.
---

# 遗产冻结进阶：IDGT / GRAT / FLP 与保险资金 — Estate Freeze Advanced

遗产冻结不是「把资产转走」，而是**用固定价值（note、年金、保留权益）换掉未来增值**。省税幅度取决于估值、利率和 IRS 是否认可交易实质；任何一步做错，资产会被拉回遗产并叠加罚息。

## 何时用

- 净资产接近或超过联邦免税额（2026 约 $15M/人，逐年核对），或身处 WA/OR/MA/NY/IL 等州遗产税辖区
- 资产预期高增长（科技、地产、私营股权），希望把未来增值移出遗产
- 企业主已有 buy-sell / key person / ILIT，需要把股权冻结、遗产税流动性与保险 funding 放进同一个方案
- 客户明确提到 IDGT、GRAT、FLP、LLC 折扣、「把股权卖给孩子的信托」或 private financing
- 收到 IRS 估值质疑、706/709 审计通知，或需要为既有冻结补证据
- 需要比较「冻结 + 保险」与「不冻结、只买保险」的净效果

## 输入
| 字段 | 必填 | 说明与口径 |
|---|---|---|
| 拟冻结资产 | 是 | 股权/地产/组合的 FMV、实体类型与州、成立文件、历史转让记录 |
| 估值报告 | 是 | 资质评估师、as-of date、DCF/市场/资产法、折扣分解与可比交易 |
| 赠与税余额 | 是 | 累计 adjusted taxable gifts、DSUE、2026 免税额与年排除额（$19,000，逐年核对） |
| 利率假设 | 是 | 当月 §7520 rate（GRAT）与 AFR（IDGT note，按期限） |
| 信托草案 | 是 | 独立受托人、受益人、grantor trust 条款、swap 权、分配标准 |
| 现金流 | 是 | 实体分配能力、note 还款来源、DSCR、再融资安排 |
| 家族与继承 | 是 | 受益人年龄/特殊需求、配偶先逝、离婚与再婚、跨州 |
| 现有寿险/ILIT | 是 | 持有人、被保人、保额、CSV、贷款、受益人、§2035 三年回溯 |
| buy-sell 与协议 | 有则填 | 触发事件、定价方法、funding 来源、§101(j) 通知与同意 |
| 诉讼/担保/债权人 | 是 | 未决诉讼、个人担保、fraudulent transfer 与婚姻财产风险 |

## 核心流程

### 1. 量化「冻结多少」

```
冻结前遗产 V0 = 资产 FMV
保留价值 F = note 本金 + 累计利息（GRAT 为年金现值 + 保留权益）
转移增值 Δ = V_t − F_t
联邦遗产税潜在节省 ≈ Δ × 40%（未计州税、折扣、费用与纳入风险）
折扣后净值 = FMV × (1 − minority) × (1 − DLOM)
```

示例：$20M 资产、10 年 8% 增长至约 $43.2M；IDGT 用 $18M note 锁定，Δ≈$25M，40% 边际下潜在节省约 $10M。**但** grantor trust 资产通常不享 basis step-up（Rev. Rul. 2023-2；判例仍有分歧），继承人未来按 23.8% 资本利得税率缴税，$25M 增值对应约 $6M 税负，净效果必须由 CPA 建模。

### 2. 四条路径对比

| 结构 | 机制 | 典型参数 | 主要风险 | 适合 |
|---|---|---|---|---|
| IDGT installment sale | 赠与 seed 后把资产卖给 grantor trust，换 note | seed 10%、AFR note 9 年、利息年付 + balloon | §2036/2038、note 遗产纳入、无 step-up | 高增值、有稳定现金流 |
| GRAT | 保留年金，超额收益赠与 remainder | zeroed-out、2 年 rolling、年金年增 20%、§7520 门槛 | 死亡率风险、GST 不适用 | 波动大、可快速滚动 |
| FLP/LLC | 家族合伙持有资产，赠与/出售 LP 权益 | minority 10–30% + DLOM 15–35% | §2036(a)(1)、§2703/2704、bona fide sale | 地产/组合、需集中管理 |
| SCIN / private annuity | 自消债或私人年金替代 note | 期限≤预期寿命、溢价或利息补偿 | §72、寿命风险、遗产纳入 | note 期限不够、健康一般 |

### 3. IDGT 买卖执行

- seed gift：通常 ≥ 购买价 10%，$20M 资产 → 赠 $2M、卖 $18M；seed 用终身豁免或年排除额，超额部分申报 Form 709。
- note：利率不得低于 AFR（3–9 年用 mid-term，>9 年用 long-term，按月公布）；年利息 = 本金 × AFR；示例 $18M × 4% = $720,000/年。
- 还款：interest-only + balloon 或摊还；DSCR ≥ 1.25；担保/质押资产可能被视为 retained interest，律师先评估 §2036。
- 结构：独立受托人、无保留受益权、§675(4)(C) swap 权、grantor trust 条款；grantor 代缴所得税依 Rev. Rul. 2004-64 通常不构成额外赠与。
- 税务：卖给 grantor trust 不计 gain（Rev. Rul. 85-13），但 note 利息对 grantor 应税；低于 AFR 触发 §7872 推定赠与/所得。

### 4. GRAT 参数与算术

- zeroed-out：年金现值 = 出资额，赠与税使用接近 0；资产收益超过 §7520 rate 的部分才转移。
- 示例：$10M、2 年、§7520 5%、年金年增 20% → 第 1 年约 $4.90M、第 2 年约 $5.88M；若资产年增 8%，remainder ≈ $0.49M 免税转出。
- 公式：`remainder = FMV × (1+r)^n − Σ annuity_t × (1+r)^(n−t)`；r ≤ §7520 时 remainder 为 0，且损失交易成本。
- 关键：2 年短 rolling 降低死亡率与市场反转风险；GRAT 不适合 GST/孙辈传承，需另配 GST 豁免信托。

### 5. FLP/LLC 折扣与 IRS 风险

- 折扣叠加：`FMV × (1 − minority 10–30%) × (1 − DLOM 15–35%)`；合计常见 20–45%，>45% 需强证据，冲突时以评估师报告为准。
- §2036(a)(1)：保留享用或收益的默示协议是最大杀手——免费使用实体房产、个人开支由实体支付、非比例分配、无正式合伙运营，都可能把资产拉回遗产；bona fide sale 例外（Estate of Bongard）要求真实非税目的与相称对价。
- §2703：限制/期权条款若只是转移给家族的工具则被忽略；§2704：家族控制的失效投票权/分红权按零估值。
- 证据包：operating agreement、capital accounts、分配记录、会议纪要、独立 GP、无个人使用、年度估值更新。

### 6. 保险 funding 与 estate / buy-sell 协同

| 目标 | 工具 | 关键限制 |
|---|---|---|
| 遗产税流动性 | ILIT 持有的 survivorship 保单 | 核保、§2035 三年回溯、incidents of ownership |
| 买断冻结权益 | cross-purchase / redemption + 保险 | §101(j) 通知、定价与协议一致、无重复计算 |
| 保费来源 | private financing、家族贷款、split-dollar | AFR/§7872、抵押与追缴、受托人借款权限 |
| note 偿还 | 公司分配、保险、再融资 | DSCR、分配限制、§2036 保留控制 |

- ILIT：独立受托人、受益人条款、Crummey 通知、年排除额 $19,000/受益人；保单在 ILIT 内通常不计遗产，但三年内身故仍回溯。
- private financing：家族/第三方按 AFR 贷款给 ILIT，书面 note、抵押、利率与期限齐全；grantor 担保可能构成赠与或保留权益，律师/CPA 先定。
- 与 buy-sell：冻结 note 与买卖义务的估值日期、定价方法必须一致；同一笔身故金不得同时用于遗产税与 buy-sell；employer-owned 保单走 §101(j)。
- 顺序：先定信托与实体 → 再定估值与交易 → 最后定保额与 funding；任何结构变更后重跑本表。

## 检查清单

- [ ] 估值 as-of date、方法、折扣分解、可比交易齐全，评估师资质可复核
- [ ] seed gift 比例、资金来源、Form 709 申报时间（次年 4/15）已安排
- [ ] note 利率 ≥ AFR、期限/担保/DSCR/加速条款书面化，无低于市场利率
- [ ] 信托独立受托人、无保留受益权、swap 权与 grantor 条款经律师复核
- [ ] §2036/2038/2703/2704 风险逐项列明，实体有真实非税目的与运营证据
- [ ] 保险：持有人/受益人/ILIT、三年回溯、§101(j)、transfer-for-value、MEC 全查
- [ ] buy-sell 与冻结结构定价一致，身故金未重复计算
- [ ] grantor 付税、无 step-up、州所得税与州遗产税已由 CPA 测算
- [ ] 客户已知情失去控制权/流动性，且未记录 PII

## 输出
```json
{
  "asOf": "2026-12-11",
  "assumptions": {"state": "WA", "federalExemption": 15000000, "exemptionNote": "2026, verify annually", "annualExclusion": 19000, "federalEstateRate": 0.4, "capitalGainRate": 0.238, "section7520Rate": 0.05, "afrMidTerm": 0.04},
  "freeze": {"assetValue": 20000000, "growthRate": 0.08, "horizonYears": 10, "projectedValue": 43178500, "retainedValue": 18000000, "valueShifted": 25178500},
  "structures": [
    {"id": "idgtSale", "seedGift": 2000000, "notePrincipal": 18000000, "afr": 0.04, "annualInterest": 720000, "termYears": 9, "exemptionUsed": 2000000, "estateInclusionRisk": "medium", "incomeTaxFlags": ["no step-up", "grantor pays income tax", "note interest taxable"], "fit": "high growth with stable cash flow"},
    {"id": "grat", "funding": 10000000, "termYears": 2, "section7520Rate": 0.05, "annuityYear1": 4900000, "annuityYear2": 5880000, "growthAssumption": 0.08, "remainder": 492000, "exemptionUsed": 0, "estateInclusionRisk": "low", "fit": "volatile assets and rolling strategy"},
    {"id": "flpLlc", "entityValue": 15000000, "minorityDiscount": 0.2, "dlom": 0.25, "combinedDiscount": 0.4, "discountedValue": 9000000, "estateInclusionRisk": "high", "fit": "real estate and marketable portfolio"},
    {"id": "scinPrivateAnnuity", "principal": 8000000, "termYears": 12, "afr": 0.04, "estateInclusionRisk": "medium", "fit": "note term shorter than life expectancy"},
    {"id": "ilitPrivateFinancing", "face": 10000000, "premium": 1800000, "loanToPremium": 0.8, "loanRate": 0.05, "owner": "ILIT", "estateInclusionRisk": "low", "fit": "estate liquidity and buy-sell funding"}
  ],
  "estateBuySell": {"buySellForm": "cross-purchase", "buySellObligation": 6000000, "existingCoverage": 3500000, "fundingGap": 2500000, "freezeNoteVsBuySell": "align valuation date and pricing method", "doubleCountingCheck": "death benefit counted once"},
  "implementation": [
    {"phase": 1, "month": 1, "actions": ["assemble attorney, CPA, appraiser, carrier", "confirm goals and exemption budget"], "owner": "lead advisor"},
    {"phase": 2, "month": 2, "actions": ["engage qualified appraiser", "draft trust and entity documents"], "owner": "attorney and appraiser"},
    {"phase": 3, "month": 3, "actions": ["fund seed gift", "execute sale and note", "confirm AFR and DSCR"], "owner": "attorney and CPA"},
    {"phase": 4, "month": 4, "actions": ["underwrite ILIT policy", "arrange private financing", "verify 3-year lookback"], "owner": "carrier and advisor"},
    {"phase": 5, "month": 5, "actions": ["file Form 709 when due", "document entity operations", "update buy-sell"], "owner": "CPA and attorney"},
    {"phase": 6, "month": 12, "actions": ["annual valuation refresh", "in-force review", "audit-readiness file"], "owner": "appraiser and advisor"}
  ],
  "risks": ["section 2036 implied agreement", "valuation discount challenge", "no basis step-up", "note inclusion at death", "mortality during GRAT term", "private financing collateral call", "double counting death benefit"],
  "professionalReview": ["estate planning attorney", "tax CPA", "qualified appraiser", "carrier underwriting", "trustee"],
  "disclaimer": "Illustration only; not legal, tax, valuation, or underwriting advice. Execution depends on attorney-drafted documents, CPA modeling, a qualified appraisal, and carrier underwriting."
}
```

## 合规与边界

- **不是法律、税务或估值意见**：信托、note、operating agreement 由 estate planning attorney 起草；706/709 与所得税由 CPA 申报；估值由独立 qualified appraiser 出具，口径按 §2031，GRAT 与折扣分析按 §2701/§2704。
- 不承诺承保、保费、省税金额或投资收益；保额、费率与身故金以 carrier 核保结果和保单条款为准，illustration 非保证。
- 折扣幅度取决于事实与判例，不保证 IRS 接受；审计抗辩由律师处理，本技能只做证据清单与风险提示。
- 不协助虚假折扣、虚假估值、隐藏资产、规避债权人或 fraudulent transfer；只处理脱敏数据，不记录 PII、保单号与账户号。
- 州法（community property、州所得税/遗产税）、跨境与婚姻财产问题另交当地律师；GST 与慈善结构需单独规划。
- 客户在放弃控制权与流动性前须书面知情；结构变更、身故、离婚或诉讼后必须重跑本表。

## 相关技能

- `estate-tax-liquidity`：遗产税缺口与 §6166 / §303 资金来源
- `estate-planning-coordination`：ILIT、持有人与受益人协调
- `buy-sell-planning`：买卖协议、funding 与 §101(j)
- `business-valuation`：估值区间、折扣与评估师报告
- `premium-financing`：大额保费融资、抵押与压力测试
- `business-owner-exit`：退出交易、继承与遗产结构协同
