---
name: key-person-insurance
version: 1.21.0
description: Use when a business depends on one or a few people and needs to quantify the economic loss, size coverage, choose an ownership structure, document 101(j) notice and consent, and coordinate with buy-sell and estate plans.
---

# 关键人保险 — Key Person Insurance

关键人保险（key person / key man insurance）不是给"重要的人"买寿险，而是给企业一张**资产负债表**：用保额覆盖某个人死亡导致的可量化利润中断。金额、持有人、受益人、税务都要能对上账。

## 何时用

- **单一核心人物**：创始人/CEO 一人掌握客户、技术、供应商关系或牌照；无人可替代或 6 个月内无法替代。
- **贷款 covenant**：银行贷款、SBA 或 PE 融资协议要求 key person coverage（常见 = 未偿余额的 100%），并作为 collateral assignment。
- **客户关系集中**：单一客户 >25% 收入，或关键客户只认某一位销售/合伙人。
- **利润集中**：单一人的利润贡献 >30% of EBITDA，或企业估值高度依赖其在场。
- **正在做 buy-sell / estate 规划**：需要把"人走之后的资金"和"股权转移的资金"分开算。
- **已有保单但结构混乱**：公司付保费、个人是受益人，或从未做过 101(j) 通知与同意。

## 输入

| 字段 | 说明与来源 |
|---|---|
| 实体类型 | LLC / S corp / C corp / partnership；决定 101(j)、AMT、E&P 影响 |
| 关键人清单 | 角色、年龄、健康、任期、可替代性（1–5 分） |
| 薪酬与福利 | W-2 / K-1 总薪酬，用于财务核保倍数校验 |
| 归属收入与利润贡献 | 该人负责的客户/产品线收入、毛利率、分摊费用 |
| 客户集中度 | 前 3 大客户占比；>25% 需在核保中说明 |
| 债务条款 | 贷款余额、covenant 原文、是否要求 collateral assignment |
| 现有保单 | 持有人、被保人、受益人、面额、现金价值、贷款余额（不含保单号） |
| 估值与安排 | 最近估值或 `business-valuation` 区间；现有 buy-sell / ILIT |

## 核心流程

### 1. 识别依赖点并排序

按"损失 × 不可替代性"排序，只对前 1–3 人做方案。判定信号：客户点名要找他、收入在他个人名下、供应商/牌照依附于他、6 个月内招不到同级替代者。

### 2. 量化损失（三口径取并集，不取平均掩盖分歧）

```
利润贡献 = 归属收入 × 毛利率 − 直接成本 − 该人总薪酬与福利
替换成本 = 猎头费(20–30% 年薪) + 空窗期利润损失 + ramp 期损失(第1年 50%、第2年 25%)
收入倍数 = 归属收入 × 0.5–1.0（客户关系型取高值）
```

恢复期加权（合计 2.75 年，即 2–3x 年利润贡献）：

| 年份 | 损失比例 | 含义 |
|---|---|---|
| 第 1 年 | 100% | 空窗与交接，利润几乎全失 |
| 第 2 年 | 75% | 新人上手，客户仍流失 |
| 第 3 年 | 50% | 部分恢复 |
| 第 4–5 年 | 25% | 长尾客户与关系修复 |

示例（Key Person A：薪酬 240,000，归属收入 3,600,000，毛利率 30%，分摊费用 180,000）：

| 口径 | 计算 | 结果 |
|---|---|---|
| 利润贡献法 | (3,600,000×30%−180,000−240,000)×2.5 | 2,250,000 |
| 收入倍数法 | 3,600,000×0.6 | 2,160,000 |
| 替换成本法 | 72,000+675,000+225,000 | 972,000（作下限校验） |
| 贷款 covenant | 未偿余额×100% | 2,000,000 |

### 3. 保额公式

```
建议保额 = max(利润贡献法, 收入倍数法, 贷款 covenant 要求) + 未覆盖的替换成本 − 企业可动用储备
校验：建议保额 ÷ 年薪酬 ≤ 20–30x（carrier 财务核保常规上限，非承诺）
```

单一 carrier 的自动容量有限，超过约 10M–25M 通常要多家分保或再保险；先做 capacity check 再提交。最终以 carrier 核保、财务核保与保单条款为准。

### 4. 持有人结构

| 结构 | 保单持有人 / 受益人 | 资金流向 | 适用与注意 |
|---|---|---|---|
| Company-owned（COLI） | 公司 / 公司 | 身故金进公司，补利润、回购股权、还贷 | 最常用；触发 101(j)；C corp 注意 AMT/E&P |
| Individual / ILIT | 个人或信托 / 家属或信托 | 不进公司，属个人遗产规划 | 公司不出钱；放 ILIT 有 3 年回溯（§2035） |
| Split-dollar（endorsement） | 公司或信托 / 公司先收回成本 | 公司收回保费或现金价值，余额给家属 | 需书面 split-dollar 协议；按经济收益或贷款口径计税 |

### 5. 101(j)：通知与同意

- 适用于 2006-08-17 之后签发的 **employer-owned** 保单（公司直接或间接持有、身故金付给公司）。
- 承保前必须：**书面通知**被保员工（最高面额、公司为受益人、离职后仍可能被保最长 1 年）+ **书面同意**（签署于承保前）。
- 还需年申报（Form 8925：保单数量、面额、被保人数）。
- 免税还要求范围条件：被保险人死亡前 12 个月内为员工，或签发/死亡时为 director / highly compensated employee 等。
- 未满足时，超过已付保费的身故金通常计入公司应税收入；金额与申报口径由 CPA 判定。

### 6. 税务要点（不构成结论）

- 保费一般**不可抵税**（§264(a)(1)）；身故金一般**免所得税**（§101(a)），但受 101(j) 约束。
- 公司持有保单会抬高账面价值与 E&P，C corp 可能影响 AMT/ACE；现金价值增长在保单内递延。
- 保单转让给个人/信托可能触发 **transfer-for-value**（§101(a)(2)），转让前必须让律师/CPA 确认例外。
- Split-dollar 经济收益按 Table 2001 或 insurer term rate 计入被保人收入；贷款口径按 AFR 计息；贷款不还会减少身故金并导致 lapse。

### 7. 与 buy-sell / estate 协同

- **buy-sell**：保额 = 股权退出义务（估值 × 持股比例），由 `buy-sell-planning` 定结构；key person 保额 = 利润中断，两者不重复计算。
- **estate**：个人保单进 ILIT 需提前 3 年规划；公司保单价值通过企业估值间接进遗产。
- **disability**：死亡有保险、残疾没有 = 常见缺口，需 concurrent disability buy-out 或 key person disability。
- 每年复核：估值、贷款余额、股权比例、受益人、101(j) 文件是否仍有效。

## 检查清单

- [ ] 关键人已按"损失 × 不可替代性"排序，覆盖前 1–3 人
- [ ] 三种口径都算过，差异已解释（不取平均）
- [ ] 保额 ≥ 贷款 covenant 要求，并确认 collateral assignment
- [ ] 建议保额 ÷ 年薪酬在 carrier 财务核保区间，容量已核
- [ ] 持有人/被保人/受益人与 insurable interest 一致
- [ ] 101(j) 通知、书面同意、Form 8925 责任人与时间表明确
- [ ] 与 buy-sell、遗产、残疾方案无重复或冲突（COLI 与 buy-sell 分开设计，不用一张保单承担两用）

## 输出

```json
{
  "caseId": "KP-2026-014",
  "asOf": "2026-12-11",
  "business": {"entity": "S corporation", "industry": "industrial services", "revenue": 4200000, "ebitda": 850000, "owners": 3},
  "keyPeople": [
    {"label": "Key Person A", "role": "founder and CEO", "age": 54, "annualComp": 240000, "attributableRevenue": 3600000, "profitContribution": 900000, "replacementCost": 972000, "customerConcentrationPct": 30, "covenantFace": 2000000, "existingCoverage": 1250000, "recommendedFace": 2250000, "gap": 1000000},
    {"label": "Key Person B", "role": "head of sales", "age": 47, "annualComp": 180000, "attributableRevenue": 2100000, "profitContribution": 420000, "replacementCost": 610000, "customerConcentrationPct": 45, "covenantFace": 0, "existingCoverage": 500000, "recommendedFace": 1260000, "gap": 760000}
  ],
  "sizingBasis": [{"method": "profitContribution", "multiple": 2.5, "face": 2250000}, {"method": "revenueMultiple", "multiple": 0.6, "face": 2160000}, {"method": "loanCovenant", "multiple": 1.0, "face": 2000000}],
  "ownership": {"structure": "company-owned", "policyOwner": "company", "insured": "Key Person A", "beneficiary": "company", "splitDollar": null},
  "section101j": {"applies": true, "noticeDelivered": true, "consentSigned": false, "form8925Required": true, "form8925Filed": false},
  "taxNotes": ["premiums generally not deductible under IRC 264", "death benefit generally income tax free under IRC 101(a) subject to 101(j)", "confirm C corp AMT and E&P impact with CPA", "avoid transfer-for-value when re-assigning the policy"],
  "coordination": {"buySell": "funded separately, no double counting", "estate": "no ILIT in place, review 2035 before any transfer", "disability": "no funded disability buy-out yet"},
  "actions": ["collect 3 years business and personal financials", "confirm loan covenant wording with lender", "have counsel prepare 101(j) notice and consent", "run capacity check with two carriers", "schedule annual review"],
  "openQuestions": ["is the buy-sell agreement current?", "any pending litigation or key client renewal?", "who bears split-dollar cost if personal coverage is added?"]
}
```

## 合规与边界

- 不承诺承保、费率或收益；是否能保、保多少、以何条件承保，以 carrier 核保与保单条款为准。
- 不给出法律或税务结论；101(j) 文件、split-dollar 协议、buy-sell 条款、估值与遗产规划交律师/CPA。
- 不得使用虚构的财务数据或客户信息；量化口径必须标注来源与年份。
- insurable interest 必须真实存在，不得用保单规避债务或转移资产；遵守州保险法与 carrier 规定（employer-owned 保单的州级限制、保费税、suitability）。
- 涉及证券、MEC、transfer-for-value 的情形，暂停并由合规与 CPA 复核后再推进。

## 相关技能

- `business-valuation`：估值区间，用于 buy-sell 义务与 101(j) 财务核保
- `buy-sell-planning`：股权退出结构与资金缺口
- `estate-planning-coordination` / `estate-tax-liquidity`：ILIT、赠与、遗产与流动性协同
- `premium-financing` / `case-submission`：大额保费融资、提交与分保
- `advanced-underwriting-negotiation` / `underwriting-risk-questionnaire`：核保预判与提交
- `disability-income-planning`：关键人残疾缺口
