---
name: business-valuation
version: 1.19.0
description: Use when a business owner needs a valuation range for a buy-sell agreement, partner exit, estate planning or key-person analysis. Normalizes owner compensation and compares income, market and asset approaches with clear assumptions.
---

# Business Valuation — 企业估值（规划口径）

buy-sell、遗产规划、key person 都绕不开「公司值多少」。这里给的是**规划用估值区间**，不是正式评估报告。

## 何时用

- 起草/更新 buy-sell 协议
- 合伙人退出、离婚、遗产分配
- 遗产税/赠与规划需要估值依据
- key person 保额测算

## 输入

| 字段 | 说明 |
|---|---|
| 近 3 年财务报表 | 收入、EBITDA、所有者薪酬 |
| 行业/NAICS | 决定倍数区间 |
| 客户集中度 | 单客户 >20% 要折价 |
| 资产/负债 | 房产、设备、存货、债务 |
| 增长与利润趋势 | 稳定/增长/下滑 |
| 关键人依赖 | 老板是否就是业务 |
| 现有协议 | 约定的估值方法/倍数 |

## 三种方法

### 1. 收益法（最常用）

```
SDE = 净利润 + 所有者薪酬 + 一次性费用 + 折旧/摊销 − 维护性资本支出
估值 = SDE × 行业倍数（小型企业常见 2–4x，需按行业/规模调整）
或 EBITDA × 倍数（较大企业）
```

### 2. 市场法

- 可比交易/行业并购数据（收入或 EBITDA 倍数）。
- 适合有公开可比公司的行业；小企业数据有限。

### 3. 资产法

```
调整后净资产 = 资产公允价值 − 负债
适合重资产/地产公司；轻资产服务公司会低估商誉
```

## 关键调整

- **所有者薪酬正常化**：老板少拿/多拿工资会扭曲利润。
- **一次性/非经营性费用**：个人车辆、旅行、诉讼。
- **关联方租金**：按市场租金调整。
- **客户集中度折价**：10–30%。
- **可销售性/少数股权折价**：非上市公司常见 20–35%（协议可约定不折价）。

## 输出

| 方法 | 估值低 | 估值中 | 估值高 | 权重 |
|---|---|---|---|---|
| 收益法（SDE 2.5x） | 1,500,000 | 1,750,000 | 2,000,000 | 60% |
| 市场法 | 1,400,000 | 1,700,000 | 2,100,000 | 30% |
| 资产法 | 900,000 | 950,000 | 1,000,000 | 10% |
| **加权** | | **1,680,000** | | |

```json
{
  "business": {"industry": "dental practice", "revenue": 1800000, "sde": 700000},
  "range": {"low": 1500000, "mid": 1750000, "high": 2000000},
  "methods": [{"name": "income", "multiple": 2.5, "weight": 0.6}],
  "adjustments": ["owner comp normalized to 180k", "related-party rent at market"],
  "discounts": ["customer concentration 20%"],
  "questions": ["is real estate included?", "any pending litigation?", "does agreement fix the method?"]
}
```

## 在 buy-sell / 遗产中的用法

- 协议里固定**估值方法 + 更新频率**（如每 2 年或重大事件）。
- 用估值中值 × 持股比例 = 每位股东的退出义务（见 `buy-sell-planning`）。
- 保险保额覆盖义务与税负；不要用保险反过来「定」估值。

## 合规与边界

- **不是正式评估**：交易、遗产税申报、诉讼需要 ASA/ABV/CVA 等资质评估师。
- 不提供税务/法律结论；IRS 估值标准与州法由 CPA/律师处理。
- 倍数区间必须标注来源与年份，不虚构可比交易。

## 相关技能

- `buy-sell-planning`：估值 → 资金缺口
- `estate-planning-coordination`：遗产税与赠与
- `needs-analysis`：key person 保额
