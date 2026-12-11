---
name: disability-income-planning
version: 1.26.0
description: Use when a professional or business owner needs individual disability income coverage, when group LTD leaves a gap, or when a client asks how they would pay bills if they could not work. Calculates the income gap and compares DI policy design tradeoffs.
---

# Disability Income Planning — 失能收入保障

寿险保「身故」，失能险保「活着但不能工作」。美国经纪人最常漏掉、但对专业人士/企业主现金流最关键的一块。

## 何时用

- 医生、律师、会计、企业主等高收入专业人士
- 只有 group LTD（通常 60% 收入、上限低、definition 严）
- 客户问「如果我病了，房贷/学费怎么办」
- 企业主：business overhead、key person disability buy-out

## 输入

| 字段 | 说明 |
|---|---|
| 年收入（W-2 / 1099 / K-1） | 决定可保额度 |
| 固定支出 | 房贷、学费、生活费、保费 |
| 现有保障 | group LTD、雇主 sick leave、个人 DI |
| 职业 | 决定 occupation class 与 own-occ 可用性 |
| 州 | 部分州有法定 DI 或规则 |
| 健康/爱好 | 核保风险 |

## 收入缺口

```
目标替代收入 = 年收入 × 60%–70%（税后口径按客户情况调整）
缺口 = 目标替代收入 − group LTD 实际给付 − 其他收入
可保上限：carrier 通常按收入比例，超过部分不承保
```

## 保单设计关键项

| 维度 | 选项 | 取舍 |
|---|---|---|
| Definition | own-occupation / any-occupation / hybrid | own-occ 贵但专业人士必需 |
| 等待期 | 30/60/90/180 天 | 越短越贵；匹配现金储备 |
| 给付期 | 2/5 年至 65 岁 | 越久越贵 |
| COLA | 有/无 | 抗通胀 |
| Residual | 部分失能按比例赔 | 高收入者重要 |
| Future increase | 保额随收入增长 | 年轻客户建议 |
| 不可撤销/保证续保 | 有/无 | 长期稳定性 |
| 保费豁免 | 有/无 | 失能期间免缴 |

## 企业主附加

- **Business overhead expense (BOE)**：支付租金/工资/水电，通常 12–24 个月。
- **Disability buy-out**：资助合伙人回购失能股东股权。
- **Key person disability**：补偿关键人失能的利润损失。
- 保费结构：个人付保费 → 给付通常免税；雇主付 → 给付应税。

## 输出

```json
{
  "client": {"age": 42, "occupation": "dentist", "income": 260000, "state": "CA"},
  "targetMonthlyBenefit": 13000,
  "existing": {"groupLtdMonthly": 6000, "sickLeaveMonths": 1},
  "gapMonthly": 7000,
  "design": {"definition": "own-occ", "eliminationDays": 90, "benefitPeriod": "to65", "cola": true, "residual": true},
  "taxNote": "individual-paid premium, benefits generally tax-free",
  "carrierQuestions": ["own-occ for this occupation class?", "max issue limits?", "residual definition?"]
}
```

## 核保与提交

- 先做预核保（`underwriting-risk-questionnaire`），职业类别与健康决定可保性。
- 收入证明：税表、W-2、K-1；自雇需 CPA 信。
- 高保额需财务核保，提前准备材料（`case-submission`）。

## 合规与边界

- 不承诺承保或理赔；以保单定义与 carrier 核保为准。
- 税务处理（保费/给付）由 CPA 确认。
- 州法定 DI 计划与私人保单可能冲突，需核对。
- 不把 group LTD 说成「够用」；用数字展示缺口。

## 相关技能

- `needs-analysis`：家庭整体保障
- `buy-sell-planning`：合伙人失能回购
- `underwriting-risk-questionnaire` / `case-submission`：核保与提交
- `client-annual-review`：收入变化时复算
