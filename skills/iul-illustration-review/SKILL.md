---
name: iul-illustration-review
version: 1.28.0
description: Use when reviewing an in-force IUL illustration, checking whether premiums are adequate, comparing guaranteed vs illustrated values, or explaining why a policy may lapse. Audits charges, crediting assumptions, loans and death benefit options. Also covers IUL illustration, 7702, MEC, policy loan, non-guaranteed columns. Also covers review illustration table, policy charges, guaranteed versus non-guaranteed.
---

# IUL Illustration Review — 保单演示审阅

IUL 的问题通常不在「产品好不好」，而在**演示假设是否现实、保费是否够、贷款是否安全**。

## 何时用

- 客户拿到 in-force illustration，问「这保单还行吗」
- 年度检视发现现金价值低于预期
- 客户想用保单贷款/提款
- 对比新单 vs 旧单（替换前）

## 输入

| 材料 | 用途 |
|---|---|
| In-force illustration（保证/非保证/中间） | 三类列对比 |
| 当前保费与缴费计划 | 是否足够 |
| 费用明细 | COI、admin、premium load、rider |
| 指数策略 | cap/par/floor、参与率、历史 credited rate |
| 贷款余额与利率 | 净现金价值 |
| 身故金选项 | A（固定）vs B（递增） |

## 审阅清单

| # | 检查 | 危险信号 |
|---|---|---|
| 1 | 保证列是否 lapse | 90 岁前保证失效 |
| 2 | 保费是否足够 | 演示依赖「假设高 credited rate」 |
| 3 | 费用 | COI 随年龄快速上升、rider 费高 |
| 4 | 指数假设 | 用历史最高 cap、忽略 cap 下调 |
| 5 | 贷款 | 贷款 > 现金价值 70%，利率浮动 |
| 6 | 身故金选项 | Option B 递增 COI，长期侵蚀现金价值 |
| 7 | 退保费用 | 前 10–15 年退保罚金 |
| 8 | MEC 状态 | 缴费过高触发 MEC（税务） |

## 三类列对比

| 年份 | 年龄 | 保证 CV | 中间 CV | 演示 CV | 贷款 | 保证净 DB |
|---|---|---|---|---|---|---|
| 2036 | 70 | 120,000 | 210,000 | 260,000 | 50,000 | 480,000 |

**判断原则**：如果「保证列」在客户预期寿命前失效，方案就不安全；演示列只能当参考。

## 输出

```json
{
  "policy": {"type": "IUL", "face": 750000, "premium": 12000, "option": "A"},
  "illustration": {"guaranteedLapseAge": 78, "midLapseAge": null, "illustratedLapseAge": null},
  "charges": {"coiTrend": "rising", "premiumLoad": 0.06, "riderCost": 0.01},
  "crediting": {"assumedRate": 0.06, "currentCap": 0.09, "floor": 0.0},
  "loan": {"balance": 50000, "rate": 0.06, "risk": "medium"},
  "flags": ["guaranteed lapse before life expectancy", "premium assumes max cap"],
  "options": ["increase premium", "reduce face", "repay loan", "1035 review"],
  "questions": ["cap history for this policy?", "is loan fixed or variable?", "MEC status?"]
}
```

## 客户沟通

用一句话说清：
> 「在保证假设下，这份保单预计在 78 岁失效；如果指数表现不如演示，风险更早。我们可以通过加保费/降保额/还贷款来修正。」

不夸大、不制造恐慌；给可执行选项。

## 合规与边界

- 只看 carrier 出具的 illustration，不自行编造 projection。
- 区分保证 vs 非保证；不承诺 credited rate。
- 替换旧单需州 replacement 披露；税务（贷款/lapse/MEC）交 CPA。
- 不贬低其他 agent 的保单；只陈述事实与选项。

## 相关技能

- `policy-loan-analysis`：贷款与 lapse 压力测试
- `client-annual-review`：年度检视触发
- `compliance-auditor`：替换披露
