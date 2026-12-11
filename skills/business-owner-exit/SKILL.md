---
name: business-owner-exit
version: 1.19.0
description: Use when a business owner is preparing to retire or sell within 12–24 months and needs a coordinated readiness, valuation-gap, buy-sell, succession, estate and tax-structure plan.
---

# 企业主退出 Capstone — Business Owner Exit

企业主退出的目标不是“卖最高价”，而是在**净到手现金、退休收入、员工与 legacy、税务与法律风险**之间取得平衡。本技能把估值、协议、接班、客户、运营、个人财务六条线收束为一份 12–24 个月退出方案。

## 何时用
- 企业主 55+，计划 1–3 年内退休、出售或引入合伙人
- 收到外部收购意向，需要判断“卖不卖、怎么卖、卖完够不够”
- 已有 buy-sell / succession / estate 文件，但彼此不一致或未 funding
- 家族企业面临二代接班、员工持股或管理层收购（MBO）
- 需要把企业价值转化为退休收入与 legacy，而非只做单张保单

## 输入（表格）
| 字段 | 必填 | 说明与口径 |
|---|---|---|
| 企业实体与股权 | 是 | LLC / S corp / C corp / partnership；股东、持股、vesting、投票权 |
| 近 3 年财务 | 是 | 收入、EBITDA、所有者薪酬、一次性费用、D&A、维护性 capex |
| 估值与协议 | 是 | 评估报告或规划区间；buy-sell、operating、continuity、carrier 合同 |
| 接班梯队 | 是 | 内部候选人、执照/委任、客户关系、留任意愿 |
| 客户与运营 | 是 | 前 5/10 客户占比、续约率、carrier 集中度、recapture；SOP、CRM、关键账号、租约 |
| 个人财务与家族 | 是 | 退休支出、社保、401(k)/IRA、负债、遗产规模、慈善意愿 |
| 交易偏好 | 否 | 现金 / earn-out / 分期 / 保留少数股权 / 时间窗 |

## 核心流程

### 1. 六维 exit readiness 评分（0–5 分，加权）
| 维度 | 权重 | 核心问题 | 5 分信号 |
|---|---:|---|---|
| 估值 | 20% | 24 个月内是否有可复核的估值区间？ | 独立评估 + 年度更新 |
| 协议 | 20% | buy-sell/continuity 是否签署、定价、funded？ | 触发事件与资金来源齐全 |
| 接班 | 20% | 接班人是否持牌、被 carrier 认可、客户接受？ | 已联合拜访 ≥6 个月 |
| 客户 | 15% | 前 5 客户占比是否 <30%？转移是否需同意？ | 集中度低且有过渡条款 |
| 运营 | 15% | 离开 90 天能否不停转？ | SOP/CRM/权限可交接 |
| 个人财务 | 10% | 净 proceeds 能否覆盖退休缺口？ | 缺口有独立储备/保险 |

```
加权分 = Σ(维度分 × 权重)
≥4.0 可启动交易；3.0–3.9 需 12–24 个月补强；<3.0 先修复再谈退出
```
### 2. 明确三类目标并量化
- **退休收入**：`所需资本 = (税后年支出 − 社保/年金等保证收入) ÷ 可持续提取率`；4% 口径约等于缺口 × 25。
- **legacy**：留给家族/慈善的税后金额，需与遗产税流动性一起测算。
- **员工与客户**：留任比例、岗位保留期、客户服务不中断的最低条件。

### 3. 估值与价值缺口
```
SDE = 净利润 + 所有者薪酬 + 一次性费用 + D&A − 维护性 capex
企业价值 = SDE × 行业倍数（小型企业常见 2–4x，按规模/增长/集中度调整）
净 proceeds ≈ 企业价值 − 有息负债 − 交易费用（小型交易常见 8–12%）− 税费
价值缺口 = 目标净 proceeds − 当前估值中值对应的净 proceeds
```
- 客户集中度折价 10–30%；可销售性/少数股权折价 20–35%，协议可另行约定。
- 先算“净到手”，再谈“倍数”；earn-out 只按保守情景计入退休测算。

### 4. buy-sell / succession / estate 三线协同
| 线 | 要解决的问题 | 与其他线的接口 |
|---|---|---|
| Buy-sell | 股东死亡/残疾/退休时的强制买卖与定价 | 估值方法、保险 funding、101(j) 通知 |
| Succession | 谁接班、何时交、怎么交 | 客户转移、carrier 委任、留任激励 |
| Estate | 遗产税流动性、信托持有、受益人 | 保单持有人/受益人、估值日期、赠与额度 |
- 义务：`每股东买断义务 = 估值 × 持股比例`；`缺口 = 义务 − 现有保险 − 公司可用储备`。
- 保单结构须与协议一致：cross-purchase 与 redemption 的持有人、受益人、basis 处理不同。
- 雇主为员工投保 >$50k 的寿险，通常需书面通知与同意，否则身故金可能应税（由律师/CPA 确认）。
### 5. 税务与交易结构（只做问题清单，不下结论）
| 结构 | 常见影响 | 必须确认 |
|---|---|---|
| Asset sale | 买方拿 step-up basis；卖方按资产类别课税 | 商誉/设备/地产分配、销售税 |
| Stock/equity sale | 卖方通常资本利得；买方继承历史负债 | 陈述保证、赔偿条款、escrow |
| Installment sale | 递延税务但承担买方信用风险 | 利息、担保、加速条款 |
| Earn-out | 绑定未来业绩，降低前期价格 | 指标定义、审计权、上限 |
| ESOP/MBO | 员工或管理层接盘，保留 legacy | 估值、融资、治理、repurchase obligation |

### 6. 团队与 12–24 个月时间线
| 角色 | 负责 | 交付物 |
|---|---|---|
| M&A attorney | 交易文件、股权/资产转让、竞业与赔偿 | LOI、SPA/APA、escrow 条款 |
| CPA | 税务结构、proceeds 测算、实体与申报 | 税负情景表、交易后申报计划 |
| 资质评估师 | 正式估值/公平意见 | 估值报告、日期与假设 |
| 财富/保险与 carrier transition | 退休现金流、estate 流动性、funding、委任转移 | 缺口表、保单/信托协调、转移时间表 |

| 阶段 | 月份 | 关键动作 |
|---|---|---|
| 准备 | M1–3 | 六维评分、估值、目标量化、选路径 |
| 补强 | M4–9 | 补协议/接班人/运营文件；启动估值更新 |
| 交易 | M10–15 | LOI、尽调、SPA、融资/保险核保 |
| 交接与收尾 | M16–24 | 客户联合拜访、委任转移、系统/员工交接；尾款/earn-out、保留期、复核 |
## 检查清单
- [ ] 六维评分有证据，低于 3.0 的维度有负责人和截止日
- [ ] 估值方法、日期、调整项、折扣假设写清，且与协议定价方法一致
- [ ] 净 proceeds、税负、交易费用、债务偿还四项已计入退休缺口
- [ ] buy-sell 触发事件、定价、支付期限、funding 来源齐全
- [ ] 接班人持牌/委任/客户接受度已验证，关键客户有过渡沟通计划
- [ ] estate 文件与保单/受益人一致，遗产税流动性有测算；交易结构已由律师/CPA 复核
- [ ] carrier 书面要求已取得；员工留任、竞业、E&O tail、租约/供应商合同已列入交接
- [ ] earn-out 只按保守情景进入个人退休测算

## 输出（JSON）
```json
{
  "asOf": "2026-12-11",
  "owner": {"age": 61, "targetExitDate": "2028-12-31", "goals": {"retirementIncome": {"annualAfterTaxNeed": 180000, "guaranteedIncome": 62000, "withdrawalRate": 0.04, "capitalNeeded": 2950000, "otherRetirementAssets": 750000}, "legacy": {"targetAfterTax": 1500000, "estateLiquidityNeed": 600000}, "employees": {"retentionTarget": 0.85, "transitionMonths": 12}}},
  "company": {"entity": "S corp", "industry": "commercial insurance agency", "revenue": 4200000, "sde": 920000, "employees": 18, "realEstateIncluded": false},
  "readiness": {"dimensions": [
    {"id": "valuation", "weight": 0.2, "score": 4, "evidence": "independent appraisal within 12 months"}, {"id": "agreements", "weight": 0.2, "score": 3, "evidence": "buy-sell signed, funding partial"},
    {"id": "succession", "weight": 0.2, "score": 2, "evidence": "one internal candidate, not yet licensed"}, {"id": "clients", "weight": 0.15, "score": 3, "evidence": "top 5 clients 34% of revenue"},
    {"id": "operations", "weight": 0.15, "score": 3, "evidence": "CRM in place, key-person tasks undocumented"}, {"id": "personalFinance", "weight": 0.1, "score": 4, "evidence": "retirement gap modeled"}
  ], "weightedScore": 3.1, "band": "prepare-12-24-months"},
  "valuation": {"methods": [
    {"name": "income", "metric": "SDE", "multiple": 3.0, "value": 2760000, "weight": 0.6}, {"name": "market", "metric": "revenue", "multiple": 0.65, "value": 2730000, "weight": 0.3},
    {"name": "asset", "metric": "adjustedNetAssets", "value": 850000, "weight": 0.1}
  ], "range": {"low": 2450000, "mid": 2600000, "high": 2800000}, "adjustments": ["owner compensation normalized to 220000", "customer concentration discount 15%"], "netProceeds": {"mid": 1620000, "debt": 300000, "transactionCost": 260000, "estimatedTax": 420000}},
  "valueGap": {"targetNetProceeds": 2200000, "currentMidNetProceeds": 1620000, "gap": 580000},
  "structures": {
    "buySell": {"form": "cross-purchase", "obligation": 1300000, "existingCoverage": 750000, "fundingGap": 550000},
    "succession": {"path": "internal sale to junior partner", "transitionMonths": 18, "clientConsentRequired": true},
    "estate": {"documentStatus": "trust and wills dated 2024, review needed", "liquidityNeed": 600000, "policyOwnership": "ILIT review"},
    "deal": {"form": "asset sale with 20% earn-out", "escrowRate": 0.1, "earnOutMonths": 24}
  },
  "timeline": [
    {"month": 1, "actions": ["update valuation", "confirm goals with CPA", "score readiness"], "owner": "lead advisor"}, {"month": 4, "actions": ["license successor", "fund buy-sell", "document SOPs"], "owner": "owner and attorney"},
    {"month": 10, "actions": ["sign LOI", "run diligence", "negotiate SPA"], "owner": "M&A attorney"}, {"month": 16, "actions": ["joint client visits", "carrier appointment transfer", "retention letters"], "owner": "successor"},
    {"month": 22, "actions": ["close escrow", "track earn-out", "annual review"], "owner": "CPA and advisor"}
  ],
  "team": [
    {"role": "M&A attorney", "deliverable": "LOI, APA/SPA, escrow and non-compete terms"}, {"role": "CPA", "deliverable": "tax scenarios, net proceeds, post-close filings"},
    {"role": "qualified appraiser", "deliverable": "valuation report with assumptions"}, {"role": "wealth and insurance advisor", "deliverable": "retirement cash-flow and estate liquidity plan"},
    {"role": "carrier transition representative", "deliverable": "appointment transfer and client consent timeline"}
  ],
  "risks": ["carrier approval delay", "client attrition above 15%", "earn-out shortfall", "key-person dependence", "estate liquidity gap"],
  "openQuestions": ["is real estate sold separately?", "does buy-sell formula match appraisal?", "will successor use bank debt or seller note?"],
  "disclaimer": "Planning illustration only; not legal, tax, valuation or underwriting advice. Final terms depend on carrier underwriting, policy contracts, and review by licensed professionals."
}
```
## 合规与边界
- 本技能不是法律、税务、估值或投资建议；交易文件由 M&A attorney 起草，税务由 CPA 复核，正式估值由资质评估师出具。
- 不承诺承保结果、估值倍数或投资收益；寿险以 carrier 核保与保单条款为准，illustration 非保证。
- 不替代 estate planning attorney 的信托/遗嘱意见；遗产税与赠与税按现行联邦/州法由专业人士测算。
- 客户与员工信息仅在授权范围内使用；转移客户数据须符合隐私政策、carrier 合同与州委任规则。
- 涉及证券、ESOP、跨境税务或诉讼时，停止给结论并转交对应专业人士。

## 相关技能
- `business-valuation`：估值区间与调整项
- `buy-sell-planning`：买卖协议与 funding 缺口
- `agency-succession-planning`：book 交接与 continuity
- `estate-planning-coordination` / `estate-tax-liquidity`：信托、遗产与受益人协调；遗产税流动性测算
- `key-person-insurance`：关键人保障与企业价值保护
