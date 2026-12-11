---
name: long-term-care-planning
version: 1.23.0
description: Use when a client is worried about nursing home or home-care costs, is comparing traditional LTC, hybrid life/LTC or chronic illness riders, or needs a plan that does not rely on Medicaid. Estimates the care gap and compares funding options.
---

# Long-Term Care Planning — 长期护理规划

65 岁后约七成的人需要某种长期护理；Medicare 只覆盖短期 skilled care，Medicaid 有资产/收入门槛。

## 何时用

- 客户 50–75 岁，开始担心「以后谁照顾我」
- 父母需要护理，客户想避免同样处境
- 已有寿险，想加 chronic illness/LTC rider
- 客户以为 Medicare 会全包

## 输入

| 字段 | 说明 |
|---|---|
| 年龄、健康、家族史 | 核保与规划期限 |
| 州/地区 | 护理成本差异大 |
| 资产与收入 | 自付能力与 Medicaid 规划 |
| 家庭支持 | 是否有子女/配偶可协助 |
| 现有保障 | 寿险、LTC、VA benefits |
| 偏好 | 居家/社区/ assisted living/ memory care |

## 成本与缺口

用**当地**年度成本（标注来源与年份）：

| 护理类型 | 年成本（示例） |
|---|---|
| 居家护理（40h/周） | $60,000 |
| Assisted living | $70,000 |
| Memory care | $95,000 |
| 专业护理院（半私） | $110,000 |

```
护理缺口 = 年护理成本 × 预计年限 − 可用收入 − 专门资产
```

## 产品类型

| 类型 | 优点 | 注意 |
|---|---|---|
| 传统 LTC | 杠杆高、福利明确 | 用不上则不返还、可能涨保费 |
| Hybrid life/LTC | 保证保费、身故金返还、用不上留钱 | 杠杆较低、核保要求 |
| Chronic illness rider（寿险附加） | 便宜、可与寿险共用 | 触发条件（2/6 ADL 或认知）、给付上限 |
| 年金 + LTC rider | 用年金支付护理 | 费用、复杂性 |

## 关键条款

- 触发条件：通常 2 of 6 ADLs 或认知障碍，需医生证明。
- 等待期（elimination period）：0/30/90 天。
- 给付额与期限：每月上限 × 年数（2/3/5 年）。
- 通胀保护：简单/复利 3–5%，或未来购买选项。
- 共享护理池（配偶共用）。
- 保费豁免（领取护理金期间）。

## 资金来源（按顺序）

1. 自有收入/资产（最优先，保留选择权）。
2. LTC 保险/寿险 rider。
3. VA benefits（符合条件的老兵）。
4. Medicaid（最后手段；州规则复杂，需 elder law 律师）。

## 输出

```json
{
  "client": {"age": 62, "state": "CA", "assets": 800000},
  "careCosts": {"homeCare": 60000, "assisted": 70000, "nursingHome": 110000},
  "gap": {"years": 3, "total": 330000, "incomeOffset": 60000},
  "options": [
    {"type": "hybrid life/LTC", "premium": 8000, "benefitPool": 360000, "note": "return of premium"},
    {"type": "traditional LTC", "premium": 4500, "benefitPool": 450000, "note": "rate increase risk"},
    {"type": "self-fund", "premium": 0, "note": "set aside 200k liquid"}
  ],
  "actions": ["confirm ADL triggers", "review Medicaid rules with elder law attorney", "family care plan"]
}
```

## 家庭与照护计划

- 指定医疗/财务授权代理人（POA/healthcare proxy）。
- 与子女沟通「谁在什么情况下做什么」，避免临时决策。
- 居家改造、社区资源、护理协调员。

## 合规与边界

- 不提供法律/税务/Medicaid 规划结论；Medicaid 规则州别差异大，必须由 elder law 律师处理。
- 不承诺理赔；以保单定义与 carrier 核保为准。
- 不得建议转移资产以规避 Medicaid（可能构成欺诈）。
- 保费可能上涨（传统 LTC），需提前说明。

## 相关技能

- `estate-planning-coordination`：遗产与授权
- `needs-analysis`：家庭整体保障
- `underwriting-risk-questionnaire`：核保预判
- `client-annual-review`：每年复核护理成本与保障
