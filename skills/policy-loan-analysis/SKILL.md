---
name: policy-loan-analysis
version: 1.19.1
description: Use when a client has an IUL or whole life policy with a loan, is considering borrowing for retirement or business, or worries about a policy lapsing. Projects net cash value, death benefit and lapse risk under rate stress and lists remediation options.
---

# Policy Loan Analysis — 保单贷款与失效风险

保单贷款不是「免费的钱」：贷款利息、 credited rate、COI 上升三者叠加，可能在客户不知情时把保单拖到 lapse。

## 何时用

- 客户想用 IUL/WL 现金价值做退休收入或生意周转
- 已有贷款余额，想确认保单是否健康
- carrier 发来 lapse/grace 通知
- 年度检视发现现金价值增长不及预期

## 输入

| 字段 | 说明 |
|---|---|
| 产品类型 | IUL / Whole Life / GUL / VUL |
| 保额、现金价值、贷款余额 | 来自 in-force illustration |
| 贷款利率（固定/可变） | 合同或 carrier 当前值 |
| 当前 credited rate / 保证下限 | 区分保证与非保证 |
| 年缴保费、缴费年限 | 是否继续缴费 |
| 年龄、健康、风险等级 | COI 随年龄上升 |
| 退保费用/ surrender charge 期 | 前 10–15 年 |

**必须使用 carrier 的 in-force illustration**；不要用初始演示代替当前保单状态。

## 核心公式

```
NetCashValue = CashValue − LoanBalance
NetDeathBenefit ≈ DeathBenefit − LoanBalance（以合同为准）
年贷款利息 = LoanBalance × LoanRate
现金价值增长 = (CashValue − Loan) × CreditedRate − COI − 费用
```

### 压力场景

| 场景 | 假设 |
|---|---|
| Base | 当前 credited rate、当前 loan rate |
| Slow credit | credited rate −2% |
| High loan cost | loan rate +2% |
| Combined | 两者同时发生 |

逐年模拟 10–20 年，找出 **NetCashValue ≤ 0** 或现金价值不足以覆盖 COI 的年份。

## 输出

| 年份 | 年龄 | 现金价值 | 贷款 | 净现金价值 | 当年利息 | 净身故金 |
|---|---|---|---|---|---|---|
| 2027 | 62 | 210,000 | 80,000 | 130,000 | 4,800 | 670,000 |

```json
{
  "policy": {"type": "IUL", "face": 750000, "cashValue": 210000, "loan": 80000, "loanRate": 0.06},
  "assumptions": {"creditedRate": 0.055, "premiumYearsLeft": 5},
  "projection": [{"year": 2027, "netCashValue": 130000, "netDeathBenefit": 670000}],
  "lapseYear": {"base": null, "slowCredit": 2041, "combined": 2038},
  "risk": "high",
  "remediation": ["repay 20k from outside funds", "reduce loan rate via wash loan", "1035 exchange review"],
  "carrierQuestions": ["is loan rate fixed or variable?", "grace period and lapse notice?", "can partial repayment reduce interest?"]
}
```

## 风险与选项

**高风险信号**：贷款占现金价值 >70%、credited rate 接近保证下限、客户停止缴费、年龄 >70、COI 快速上升。

| 选项 | 适用 | 代价 |
|---|---|---|
| 外部资金还贷 | 有流动资金 | 牺牲流动性 |
| 部分还贷/降低贷款 | 中等风险 | 减少可用现金 |
| 降低保额（若允许） | 保额过高 | 保障下降，可能触发税务 |
| 1035 交换到低成本产品 | 长期不可持续 | 重新核保、退保费用 |
| 退保 | 已无挽救价值 | 贷款可能成为应税收入 |

## 合规与边界

- **不是税务/法律建议**；lapse/退保可能导致贷款金额被计入应税收入，必须让 CPA 复核。
- 不承诺 credited rate；区分保证 vs 非保证。
- 涉及替换保单时遵守州 replacement 规则。
- 用 in-force illustration，不篡改 carrier 数据。

## 相关技能

- `client-annual-review`：年度检视发现贷款问题
- `needs-analysis`：保障缺口重算
- `compliance-auditor`：替换与披露检查
