---
name: estate-tax-liquidity
version: 1.28.0
description: Use when a client's estate tax bill may exceed ready cash, when illiquid real estate or closely held business interests dominate the balance sheet, or when life insurance, an ILIT, Section 6166 deferral or a buy-sell agreement must fund that tax. Produces a liquidity gap table and a funding plan JSON. Also covers estate tax liquidity, high net worth, death tax, cash need, illiquid estate. Also covers net worth, federal estate tax, liquidity planning, survivorship cash need.
---

# 遗产税流动性测算 — Estate Tax Liquidity Analysis

身故后 9 个月要交的税，必须用能变现的钱交。**资产多 ≠ 有钱交税**：本表把「应缴税款」与「9 个月内可动用现金」并排放，量化缺口与强制变卖风险，并排出寿险/ILIT、§6166 与 buy-sell 的资金方案。

## 何时用

- 净资产接近或超过联邦免税额（2026 联邦 $15M/人，逐年核对；夫妻靠 portability 叠加）
- 资产集中在不动产、私营股权、农场、收藏品，现金占比低；或已有寿险但保额/持有人不清
- 企业主：遗产税、buy-sell、key person 要用同一套资金；或有州遗产税/跨州资产

## 输入

| 字段 | 必填 | 说明 |
|---|---|---|
| gross estate 明细 | 是 | 现金、证券、房产、股权、退休账户、寿险、其他逐项列示 |
| 可变现性 | 是 | 每项的预估变卖天数与处置折价（haircut） |
| 负债与费用 | 是 | 房贷、经营贷、葬礼、律师、executor 费用 |
| 扣除与文件 | 是 | marital / charitable deduction；遗嘱/信托、谁先逝、特殊需求受益人 |
| 州与居民身份 | 是 | 州遗产税阈值、跨州与非居民资产 |
| 现有寿险 | 是 | 持有人、被保人、受益人、保额、现金值、是否在 ILIT 内 |
| buy-sell / 赠与历史 | 有则填 | 触发事件、定价方法、是否 funded；adjusted taxable gifts、DSUE |

## 核心流程

### 1. 估算联邦与州遗产税

```
adjusted gross estate = gross estate − debts − administration expenses
taxable estate        = adjusted gross estate − marital − charitable
tentative tax         = 40% × (taxable estate + adjusted taxable gifts − exemption)
federal tax           = tentative tax − unified credit − prior gift tax paid
```

- 2026 联邦免税额取 **$15,000,000/人**（OBBBA 后永久化、随通胀调整，逐年核对，以当年 Rev. Proc. 为准）；超出部分边际税率 40%，已缴州税按 §2058 在联邦扣除；Form 706 于身故后 **9 个月**申报、可延 6 个月，portability 逾期未申报则 DSUE 作废。

| 州（示例） | 起征点（约） | 最高税率 | 流动性陷阱 |
|---|---|---|---|
| MA | $2M | 16% | 超起征点后**全额**计税（cliff） |
| OR | $1M | 16% | 阈值极低，几乎必触发 |
| WA | $3M | 10–35% | 2025 年起上调，房产重仓客户高发 |
| NY | $7.16M | 16% | 超过阈值 105% 即全额计税 |
| IL | $4M | 16% | 无 portability |

阈值与税率逐年变化，测算前用州税务局当年计算器核定。

### 2. 建流动性缺口表并评估强制变卖风险

| 项目 | 金额 | 变卖天数 | 折价 | 可用净值 | 9 个月内可用 |
|---|---|---|---|---|---|
| 现金/货币基金 | 500,000 | 1 | 0% | 500,000 | 500,000 |
| 上市证券 | 1,200,000 | 5 | 10% | 1,080,000 | 1,080,000 |
| 自住房 | 2,500,000 | 90–180 | 15% | 2,125,000 | 0 |
| 商业地产 | 5,000,000 | 180–360 | 25% | 3,750,000 | 0 |
| 私营企业股权 | 12,000,000 | 360+ | 35% | 7,800,000 | 0 |
| 退休账户（IRD） | 2,800,000 | 30 | 35% 税负 | 1,820,000 | 1,820,000 |
| 寿险身故金（ILIT） | 2,000,000 | 30–60 | 0% | 2,000,000 | 2,000,000 |
| **合计** | **26,000,000** | — | — | **19,075,000** | **5,400,000** |

```
需求 = 联邦税 + 州税 + 债务 + 管理费用 + 葬礼 + IRD 所得税 + 应急缓冲（10%）
quick ratio    = 9 个月内可用 / 流动性需求
combined ratio = 全部折价后净值 / 流动性需求
≥1.25 低风险 | 1.00–1.25 关注 | 0.75–1.00 高风险 | <0.75 严重缺口
```

示例需求 9,042,000：quick ratio 0.60（严重）、combined ratio 2.11 → 资产够但时间不够，典型「富有的流动性穷人」。

强制变卖风险：

- 税款 9 个月到期，遗产清算常 12–24 个月 → **时间错配本身就是缺口**。
- 时间压力下折价：上市证券 10–20%，商业地产 15–30%，私营股权 25–50%（DLOM + 买家稀缺），农场/土地 10–25%；折价只压低成交价，**不会减少已核定的税**，还会触发资本利得与家族控制权争端。
- 高危信号：单一资产 >60%、股权不可分割、继承人不配合、市场下行期。

### 3. 设计资金来源，与 estate / buy-sell 协同

| 资金来源 | 适用 | 代价 / 限制 |
|---|---|---|
| 现金、上市证券 | 首选，最快 | 直接占用传承资产 |
| 寿险身故金 | 缺口大、健康可变 | 需核保；持有人决定是否计入遗产 |
| ILIT | 身故金排除在遗产外 | 放弃所有权；§2035 三年回溯；赠与税申报 |
| §6166 递延 | 紧密持股企业 ≥ adjusted gross estate 的 35% | 仅递延企业对应税款；利息；处置即加速 |
| §303 redemption | 企业权益 > gross estate 的 35% | 上限 = 死亡税 + 葬礼 + 管理费用 |
| buy-sell 保险 | 有协议且已 funded | 与遗产税资金**不可重复计算** |
| 银行授信 / HELOC / 保单贷款 | 短期过桥 | 利率与还款压力，不宜长期 |

§6166：5 年只付息 + 最多 10 期年付（合计最长 14 年）；2% 优惠利率仅限通胀调整后的首段（近年约 $1.8–1.9M，按当年 Rev. Proc.）；其余利息为常规利率的 45%；须在及时申报的 Form 706 上选择，出售权益可能加速到期。

- 顺序：先定 estate 结构与持有人（个人 vs ILIT），再定 buy-sell 资金来源，最后定保额，避免重复投保或漏保。
- cross-purchase：买方以身故金买入股权，遗产取得现金 → 计入流动性来源；redemption：公司取得身故金、遗产取得赎回款，注意 §303 上限、§101(j) 通知同意、无 basis step-up。
- **同一笔身故金不得在 buy-sell 与遗产税两处重复计算**；信托、受益人或股权结构变更后重跑本表。

## 检查清单

- [ ] gross estate 含全部寿险、退休账户、赠与回加项与境外资产
- [ ] 关键假设（联邦免税额、州阈值、扣除）都有年度、来源与文件支撑
- [ ] 每项资产（含退休账户的 IRD 税负）都有变卖天数与折价假设，并注明来源
- [ ] 寿险持有人/受益人已确认；ILIT 三年回溯已评估
- [ ] §6166 的 35% 测试与 2% 首段金额已核对
- [ ] buy-sell 身故金未被重复计入
- [ ] quick ratio 与最坏情景（折价再 +30%）都测算过
- [ ] 结论已交 CPA/律师复核，未替客户下税务或法律结论

## 输出

```json
{
  "assumptions": {"state": "WA", "assumptionYear": 2026, "verifyAnnually": true, "federalExemption": 15000000, "federalMarginalRate": 0.4, "irdTaxRate": 0.35, "emergencyBuffer": 0.1},
  "estate": {"grossEstate": 26000000, "debtsAndExpenses": 900000, "maritalDeduction": 0, "charitableDeduction": 0, "adjustedGrossEstate": 25100000, "taxableEstate": 25100000},
  "tax": {"federal": 4040000, "state": 2300000, "irdIncomeTax": 980000, "total": 7320000},
  "liquidity": {"need": 9042000, "quickSources": 5400000, "forcedSaleSources": 13675000, "quickRatio": 0.6, "combinedRatio": 2.11, "month9Gap": 3642000, "worstCaseGap": 0},
  "assets": [
    {"type": "cash", "value": 500000, "daysToLiquidate": 1, "haircut": 0},
    {"type": "marketableSecurities", "value": 1200000, "daysToLiquidate": 5, "haircut": 0.1},
    {"type": "residence", "value": 2500000, "daysToLiquidate": 150, "haircut": 0.15},
    {"type": "commercialRealEstate", "value": 5000000, "daysToLiquidate": 270, "haircut": 0.25},
    {"type": "privateEquity", "value": 12000000, "daysToLiquidate": 360, "haircut": 0.35},
    {"type": "retirementAccounts", "value": 2800000, "daysToLiquidate": 30, "haircut": 0.35},
    {"type": "lifeInsurance", "value": 2000000, "daysToLiquidate": 45, "haircut": 0}
  ],
  "deferral": {"section6166": {"businessShareOfAge": 0.478, "eligible": true, "deferredFederalTax": 1931000, "twoPercentPortion": 1850000, "maxYears": 14}, "section303": {"eligible": true, "redemptionCap": 8220000}},
  "funding": [
    {"source": "lifeInsurance", "amount": 4000000, "owner": "ILIT", "status": "proposed"},
    {"source": "section6166", "amount": 1931000, "owner": "estate", "status": "counselReview"},
    {"source": "section303Redemption", "amount": 2300000, "owner": "corporation", "status": "counselReview"}
  ],
  "risks": ["business concentration: private equity 48% of adjusted gross estate", "timing mismatch: tax due in 9 months, sale likely 12+ months", "state cliff: confirm with state DOR"],
  "actions": ["CPA confirm federal and state tax", "attorney review ILIT and section 6166 timing", "carrier pre-screen additional coverage", "update buy-sell funding without double counting"],
  "professionalReview": ["CPA", "estate planning attorney", "business valuation professional"]
}
```

## 合规与边界

- **不是法律、税务或估值意见**：税额、递延资格、信托与协议效力由 CPA 与律师确认；本技能只做测算与资金来源整理。
- 不承诺承保、保费、身故金免税或投资收益；一切以 carrier 核保结果与保单条款为准。
- 免税额、利率、州阈值逐年变化，输出必须写明假设年度与来源。
- 不协助隐藏资产、规避债务、虚增折价或虚假变更州居民身份；不记录客户 PII 与保单号，示例使用占位符。

## 相关技能

- `estate-planning-coordination`：持有人、受益人与信托结构
- `buy-sell-planning`：股权退出与 funding 结构
- `business-valuation`：私营股权估值与折价假设
- `needs-analysis` / `policy-loan-analysis`：个人保障缺口与现有保单效率
- `case-submission`：大额保单核保与提交节奏（如需追加保额）
