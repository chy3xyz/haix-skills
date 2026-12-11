---
name: annuity-income-planning
version: 1.27.0
description: Use when a client needs guaranteed retirement income, is comparing MYGA/FIA/VA/RILA products, or wants to turn savings into a paycheck. Builds an income gap, compares annuity structures and flags tax, fee and suitability issues.
---

# Annuity Income Planning — 年金与退休收入

年金不是「收益产品」，而是**把资产转成可预测现金流**的工具。先算缺口，再谈产品。

## 何时用

- 客户临近退休，担心「钱够不够花到 90 岁」
- 已有 401k/IRA，但不知道如何转成收入
- 客户被推荐 FIA/VA/RILA，需要独立评估
- IUL 贷款方案不可行时的替代方案

## 输入

| 字段 | 说明 |
|---|---|
| 年龄、配偶年龄 | 决定起领时间与 joint life |
| 退休资产 | 401k/IRA/ Roth/ 应税账户 |
| 社保与其他固定收入 | 缺口计算基础 |
| 年支出 | 必需 vs 可选 |
| 健康/家族寿命 | 影响 longevity 与产品选择 |
| 风险承受度 | 是否接受市场波动 |
| 流动性需求 | 应急金、大额支出 |

## 收入缺口

```
年支出（必需）= 住房 + 医疗 + 生活 + 保险
固定收入 = 社保 + 养老金 + 租金
缺口 = 年支出 − 固定收入
所需本金 ≈ 缺口 ÷ 安全提取率（4% 仅作起点，需按期限/回报调整）
```

## 产品类型对比

| 类型 | 适合 | 注意 |
|---|---|---|
| MYGA（多年度保证） | 短期保证利率、类 CD | 到期再投风险、退保罚金 |
| FIA（固定指数年金） | 保本 + 指数参与 + 收入 rider | 上限/参与率、 rider 费用、复杂性 |
| VA（可变年金） | 愿意承担市场风险、要增长 | 费用高、需 Reg BI 适当性 |
| RILA（注册指数挂钩） | 保本 + 缓冲/上限 | 结构复杂、期限长 |
| Income annuity（SPIA/DIA） | 纯终身收入 | 不可逆、通胀侵蚀 |

## 关键条款（逐项问清）

- 保证收入 rider：GLWB/GMIB 的 roll-up 利率、给付率、费用、step-up 规则。
- 退保费用期与免费提款额（通常 10%/年）。
- 死亡给付：返还保费/剩余现金价值/无。
- 通胀调整：COLA 选项与成本。
- 共同寿命/遗属给付：joint & survivor 比例。
- carrier 评级与州 guaranty association 限额。

## 税务

- **qualified**（IRA/401k）：整笔给付按普通收入；59½ 前可能 10% 罚金；RMD 规则。
- **non-qualified**：exclusion ratio（本金部分免税），年金化后按比例。
- 1035 交换可延税，但需符合规则。
- 遗产：年金死亡给付是否计入遗产，看持有人与受益人安排。

## 输出

```json
{
  "client": {"age": 64, "spouseAge": 62, "retirementAssets": 900000},
  "incomeGap": {"essentialSpend": 78000, "fixedIncome": 42000, "gap": 36000},
  "options": [
    {"type": "FIA+GLWB", "guaranteedIncome": 38000, "cost": "rider fee 1.0%/yr", "liquidity": "10%/yr"},
    {"type": "SPIA", "guaranteedIncome": 52000, "cost": "irreversible", "liquidity": "none"},
    {"type": "systematic withdrawal", "guaranteedIncome": 0, "cost": "market risk", "liquidity": "full"}
  ],
  "taxNotes": ["qualified assets taxed as ordinary income"],
  "suitability": ["liquidity need within 5 years?", "comfortable with surrender period?"]
}
```

## 适当性（Reg BI / 州规则）

- 记录客户需求、替代方案、费用对比与选择理由。
- 高龄客户（尤其 80+）购买长退保期产品需额外审查。
- 不把年金说成「存款」或「保证不亏且高收益」。
- 比较「有保证收入」与「保留流动性」的真实取舍。

## 合规与边界

- 不是税务/法律建议；税务由 CPA 确认。
- 不承诺指数收益或 rider 给付；以合同为准。
- 州 guaranty association 不是联邦存款保险，限额有限。

## 相关技能

- `policy-loan-analysis`：IUL 贷款 vs 年金的现金流对比
- `needs-analysis`：家庭整体保障
- `estate-planning-coordination`：受益人/遗产安排
- `client-annual-review`：年度收入复核
