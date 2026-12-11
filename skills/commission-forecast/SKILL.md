---
name: commission-forecast
version: 1.22.0
description: Use when an agent wants to forecast the next 12 months of commission income from the current policy book, plan cash flow, or test how lapse and product mix change revenue. Builds a month-by-month forecast from policies plus carrier commission assumptions.
---

# Commission Forecast — 佣金收入预测

把保单结构转成**未来 12 个月的现金流**，用于收入规划、招聘决策和产品组合调整。

## 何时用

- 年度/季度收入规划
- 考虑换公司、增员、减少某类产品
- 大额保单进入续期，想估算续期收入
- 客户流失后评估收入影响

## 输入

| 数据 | 说明 |
|---|---|
| 保单清单 | 产品、保额、年化保费、缴费方式、生效日、状态 |
| 佣金规则 | 首年 %、续期 %、续期年限、是否 advanced、chargeback 规则 |
| 现有收入 | 过去 12 个月实际佣金（用于校准） |
| 流失假设 | 基础/保守场景的退保率 |

**不要编造佣金比例**：不同 carrier、产品、州、渠道差异很大；必须由用户提供或从合同读取。缺失时给公式与占位，不输出假数字。

## 计算模型

```
年化保费 AP = 月缴 × 12（或年缴金额）
首年佣金 FY = AP × FY%
续期佣金 RY(n) = AP × RY% × 仍有效的第 n 年
月度归属：按保单周年日/保费扣款日拆分（月缴则按月）
```

### 场景

| 场景 | 假设 | 用途 |
|---|---|---|
| 基础 | 现有退保率（如 8%/年） | 预算 |
| 保守 | 退保率 +50%，新单为 0 | 压力测试 |
| 增长 | 基础 + 每月 2 张新单（按平均保费） | 扩张计划 |

### 风险项

- 大单集中：单一客户/单一保单占比 > 30% 时单独标注。
- Chargeback：首年退保可能追回佣金，保守场景要扣减。
- 续期断档：term 到期、产品停售、carrier 降佣。

## 输出

先给 12 个月表格，再给年度汇总与风险：

| 月份 | 首年 | 续期 | 合计 | 备注 |
|---|---|---|---|---|
| 2026-12 | 3,200 | 1,850 | 5,050 | 2 张新单 |

```json
{
  "asOf": "2026-12-11",
  "currency": "USD",
  "assumptions": {"fyRate": 0.9, "ryRate": 0.04, "ryYears": 10, "lapseRate": 0.08},
  "months": [{"month": "2026-12", "firstYear": 3200, "renewal": 1850, "total": 5050}],
  "annual": {"firstYear": 28000, "renewal": 22000, "total": 50000},
  "byProduct": [{"product": "IUL", "share": 0.55}],
  "concentration": [{"client": "...", "share": 0.34}],
  "risks": ["top client is 34% of income"],
  "missingInputs": ["carrier renewal schedule for policy X"]
}
```

## 使用建议

- 续期占比过低 → 产品结构偏短期限，优先做留存与加保。
- 首年波动大 → 建立 3–6 个月现金储备。
- 单一 carrier 依赖高 → 分散承保渠道（见 `underwriting-market-match`）。

## 合规与边界

- 这是**估算**，不是 carrier 结算单；以实际 statement 为准。
- 不承诺收入；税务处理咨询 CPA。
- 客户姓名/保单号在输出中脱敏或使用内部编号。

## 相关技能

- `book-of-business-audit`：找出高流失风险客户，校准退保假设
- `heysen-commission-calc`：单笔佣金计算
- `client-annual-review`：续期前的客户触点
