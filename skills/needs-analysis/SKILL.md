---
name: needs-analysis
version: 1.28.0
description: Use when a client asks how much life insurance they need, when preparing a needs-based sales conversation, or when reviewing existing coverage for a gap. Calculates DIME and human-life-value ranges and turns them into a coverage recommendation. Also covers life insurance needs analysis, coverage calculation, mortgage, income replacement.
---

# Needs Analysis — 寿险保障缺口分析

把客户的家庭财务事实转成**可解释的保额区间**，而不是抛一个产品。适用于个人寿险、定期寿险、IUL 的前置分析，也用于老客户加保。

## 何时用

- 新客户第一次面谈 / 报价前
- 老客户年度检视发现保障不足
- 客户问「我到底需要多少保额」
- 家庭结构变化：结婚、生子、买房、换工作、收入上升

## 输入清单

| 字段 | 必填 | 说明 |
|---|---|---|
| 年龄 / 性别 / 州 | 是 | 影响费率与可保性 |
| 年收入（税前） | 是 | DIME 的 Income 与 HLV 基础 |
| 配偶收入 | 否 | 双收入家庭要合并计算 |
| 债务：房贷 / 车贷 / 信用卡 / 学生贷 | 是 | DIME 的 Debt |
| 子女数量与年龄 | 是 | 教育金期限 |
| 现有寿险保额与现金价值 | 是 | 用于抵扣缺口 |
| 流动资产 / 退休账户 | 否 | 决定自保能力 |
| 家庭年支出 | 否 | 替代 HLV 的收入法 |
| 健康 / 吸烟 / 职业风险 | 否 | 影响核保与产品方向 |

缺数据时不要编造：列出缺口，先给区间并标注假设。

## 计算框架

### DIME（推荐默认）

| 组成 | 公式 | 说明 |
|---|---|---|
| **D**ebt | 房贷 + 车贷 + 信用卡 + 学生贷 + 其他负债 | 清偿所有债务 |
| **I**ncome | 年收入 × 5 ~ 10 | 收入替代期，默认 10 年 |
| **M**ortgage | 若房贷已计入 Debt，不重复；否则单列 | 避免重复计算 |
| **E**ducation | 每个子女 $50k ~ $150k（按公立/私立） | 到 18 岁的教育金 |

### HLV（交叉校验）

```
HLV = 年收入 × 剩余工作年限 × 折现系数
折现系数默认 0.7（通胀与投资回报抵消的简化）
```

### 缺口

```
Gap = max(DIME, HLV) − 现有寿险 − 可变现资产（可选）
建议保额 = Gap 向上取整到 $50k，并给 ±20% 区间
```

## 输出
先给结论表，再给假设与敏感性：

```json
{
  "client": {"age": 38, "state": "CA", "income": 120000, "dependents": 2},
  "dime": {"debt": 420000, "income": 600000, "education": 200000, "total": 1220000},
  "hlv": 756000,
  "existingCoverage": 500000,
  "gap": {"low": 560000, "recommended": 720000, "high": 880000},
  "assumptions": ["income replacement 5-10 years", "public in-state education"],
  "openQuestions": ["spouse income", "group life at work"]
}
```

## 建议与产品方向（不下结论）

- 预算有限：先补 **term** 到缺口下限，再考虑永久险。
- 有遗产/税务需求：讨论 **IUL / GUL / survivorship**，但需 CPA/律师协同。
- 健康一般：先做预核保（见 `underwriting-risk-questionnaire`）。
- 已有保单：核对受益人、保额、现金价值与贷款（见 `client-annual-review`）。

## 合规与边界

- 这是**保障测算**，不是投资/税务/法律建议；最终以 carrier 核保与保单条款为准。
- 不许诺收益或「一定承保」。
- 每个州对替换保单（replacement）有额外披露要求；涉及替换时提醒客户并走 `compliance-auditor`。
- 使用客户真实数据时遵守隐私政策，不把 PII 写进示例。

## 相关技能

- `ip-form-elicitation` / `ip-analyzer`：更完整的客户画像
- `underwriting-risk-questionnaire`：承保前风险问卷
- `client-annual-review`：每年重算缺口
