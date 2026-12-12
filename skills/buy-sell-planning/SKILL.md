---
name: buy-sell-planning
version: 1.28.0
description: Use when a business has multiple owners and needs a funded buy-sell agreement, when a partner is retiring or dying, or when an existing agreement is unfunded. Compares cross-purchase, redemption and wait-and-see structures and quantifies the funding gap. Also covers buy sell agreement, partners, equity buyout, insurance funding.
---

# Buy-Sell Planning — 企业主合伙退出与保障

合伙人的退出（死亡/残疾/退休/离婚）如果没有资金安排，公司会被迫卖资产、合伙人会内斗，家属拿不到钱。

## 何时用

- 2 个以上股东/合伙人，无书面 buy-sell
- 有协议但没有资金（无保险/无储备）
- 合伙人接近退休或健康变化
- 新合伙人加入、股权变更、估值更新

## 输入

| 字段 | 说明 |
|---|---|
| 实体类型 | LLC / S corp / C corp / partnership |
| 股东与持股比例 | 含年龄、健康、家庭 |
| 估值 | 最近评估或行业倍数（标注来源） |
| 现有协议 | 触发事件、定价方法、支付期限 |
| 现有保险 | 持有人、被保人、保额、受益人 |
| 残疾/退休条款 | 是否有 funded disability buy-out |

## 三种结构

| 结构 | 谁持有保单 | 优点 | 注意 |
|---|---|---|---|
| Cross-purchase | 各股东互保 | 身故金通常 step-up basis；退出干净 | 股东多时保单数量爆炸（n×(n−1)） |
| Entity redemption | 公司持有 | 管理简单、一张保单 | 无 basis step-up；公司替代最低税/101(j) 合规 |
| Wait-and-see | 公司或股东 | 灵活选择 | 需明确选择机制与期限 |

### 101(j) 提醒

雇主为员工投保 >$50k 的寿险，通常需要**书面通知与员工同意**，否则身故金可能应税。必须由律师/CPA 处理。

## 资金缺口

```
每股东义务 = 估值 × 持股比例（按协议定价方法）
缺口 = 义务 − 现有保险 − 可用公司储备
```

| 股东 | 持股 | 估值份额 | 现有保险 | 缺口 |
|---|---|---|---|---|
| A | 60% | 1,800,000 | 750,000 | 1,050,000 |
| B | 40% | 1,200,000 | 500,000 | 700,000 |

## 实施步骤

1. 与律师/CPA 确认估值方法与协议条款。
2. 量化每位股东的退出义务与缺口。
3. 选结构（cross-purchase / redemption / wait-and-see）。
4. 保险设计：保额、产品、持有人、受益人、残疾 rider。
5. 核保与提交（`underwriting-*` / `case-submission`）。
6. 签署协议与保单交付；建立年度复核。

## 输出

```json
{
  "business": {"entity": "S corp", "owners": 2, "valuation": 3000000},
  "structure": "cross-purchase",
  "gaps": [{"owner": "A", "obligation": 1800000, "coverage": 750000, "gap": 1050000}],
  "funding": [{"policyOn": "A", "owner": "B", "face": 1100000}],
  "actions": ["attorney review agreement", "CPA confirm 101(j) notice", "submit applications"],
  "openQuestions": ["disability buy-out terms", "valuation update cadence"]
}
```

## 合规与边界
- 不是法律/税务建议；协议必须由律师起草，税务由 CPA 确认。
- 101(j) 通知/同意、国家与州保险法规、证券法（如涉及）需专业复核。
- 不承诺估值或承保结果；避免用保险规避债务/欺诈。

## 相关技能

- `prospect-research`：企业主会前调研
- `needs-analysis`：个人保障缺口
- `policy-loan-analysis`：现有保单资金效率
- `case-submission`：大额保单提交
