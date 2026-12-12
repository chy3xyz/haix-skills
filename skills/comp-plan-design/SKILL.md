---
name: comp-plan-design
version: 1.28.0
description: Use when an agency or team leader designs or revises producer compensation, compares 1099 versus W2, or models split, base plus commission, subsidy, renewal trail, vesting, override, chargeback, and break-even cost for a plan comparison.
---

# 团队报酬方案设计 — Producer Compensation Plan Design

把 producer 报酬当**成本模型**算，而非一次谈判：先定分类（1099/W2），再定结构（split/base/subsidy），最后算 break-even 与 vesting、chargeback 的尾部风险。

## 何时用

- 新团队成立，写第一份 producer 协议
- 招 senior producer 或带 book 加入；现有 split 导致 top producer 流失或 agency 亏损
- 设计 team leader 的 override 与晋升路径
- 评估 1099 ↔ W2 转换，或做年度固定成本预算

## 输入

| 字段 | 说明 | 缺失时 |
|---|---|---|
| Producer 画像 | 执照/委任、年限、自带 book、产品线 | 按新人/成熟两档给区间 |
| 预期 production | 未来 12 个月 FY commission（非保费） | 过去 12 个月实际 × 增长率 |
| Carrier 合同 | FY/RY 佣金率、advance、chargeback | 标注待核对，不编数 |
| 现行报酬与归属 | base、split、subsidy、bonus、trail 归属、离职与 cause 处理 | 按市场区间并标注假设，建议 5 年 vesting |
| 固定成本 | 办公、工具、执照、E&O、分摊管理费 | 按人头估算，现金储备 ≥ 6 个月 |
| 州与分类意图 | 所在州、拟用 1099 还是 W2 | 必须由用户与律师确认 |

**不要编造佣金率或法定结论**：carrier 合同、州法、税务由用户/律师/CPA 提供。

## 核心流程

### 1. 先定分类：1099 vs W2

| 维度 | 1099 contractor | W2 employee |
|---|---|---|
| 控制权 | 结果导向，少管过程 | 可规定工时、流程、排班 |
| 收入 | 纯 commission，1099-NEC | base + commission，预扣税 |
| 福利 | 自付 | 可能含 health/401k/PTO |
| 雇主成本 | 无 payroll tax 与福利 | 约 base 的 1.15–1.30× |
| 主要风险 | 分类错误补税与罚金 | 最低工资、加班、最终工资 |

分类看**行为控制、财务控制、关系性质**；部分州用 ABC test。只列因素，**不替用户下结论**。

### 2. 选结构与 split

| 结构 | 公式 | 适合 | 风险 |
|---|---|---|---|
| 纯 commission | FY×split + RY×trail% | 成熟、自带 book | 新人流失 |
| base + commission | base + FY×split | 新人、需管理动作 | base 变固定成本 |
| subsidy / draw | 月补贴，达标免还 | 抢 senior | 追偿争议 |

split 参考（按产品/渠道校准）：新人 30–50%，成熟 50–70%，自带 book 70–80%；agency 留存 ≈ 1 − split − override。

### 3. subsidy、renewal trail 与 vesting

```
subsidy 总额 = 月补贴 × 月数（例：3,000 × 6 = 18,000）
免还：在职 ≥ 12 个月 且 FY commission ≥ 补贴 × 2；否则按未服务月数比例返还
扣减：单月 ≤ 应付佣金 30%；离职后从 trail 抵扣
```

| 在职年数 | 已 vest | 离职后 |
|---|---|---|
| < 1 年 | 0% | 不带走 |
| 1–2 年 | 25% | 仅已 vest |
| 3 年 | 50% | 仅已 vest |
| 4 年 | 75% | 仅已 vest |
| ≥ 5 年 | 100% | 按合同终身 trail |

trail 常见为续期保费的 2–5%；必须写清 **cause 解约是否清零** 与离职后由谁服务。

### 4. bonus、override 与 chargeback

- Bonus 阶梯（年 FY commission）：100% → 2%；120% → 4%；150% → 6%，须封顶。
- Override：直属下线佣金 3–5%，二代 1–2%，只对已 vest 且在职的下线计提。
- Chargeback：首 12 个月 100%，13–24 个月按未到期比例；单月追回 ≤ 应付佣金 30%。
- Advance 按贷款记账，未赚回可追偿；不得设计成事实上的保证收入。

### 5. 成本建模与盈亏平衡

```
producer 年成本 C = base × (1 + 雇主负担率) + subsidy + bonus + override + 分摊固定成本
agency 每 $1 FY 留存 m = 1 − split − override% − chargeback 准备金%
break-even FY 佣金 P* = C / m
```

例：base 48,000 + 负担 22% + 分摊 12,000 → C = 70,560；split 45%、override 3%、chargeback 5% → m = 0.47；P* ≈ **150,128**。低于此值需降 base 或降 split。

### 6. 合同与合规要点

- 书面写明 split、支付周期、trail、vesting、chargeback、终止与 cause、不招揽/竞业（可执行性因州而异）。
- 1099 保留控制权证据（自备工具、自主时间、自有客户接触方式），不按固定工资式报销。
- W2 佣金属于工资，遵守州支付时点与最终工资规则，扣减受 wage law 限制。
- 执照、委任、E&O 展业前到位；方案不得激励不适当销售。

## 检查清单

- [ ] 1099/W2 分类有事实依据并交律师复核
- [ ] split、override、bonus 有公式与支付时点
- [ ] subsidy 免还条件、追偿比例、扣减上限明确
- [ ] trail、vesting 阶梯、cause 清零、chargeback 触发与追回上限写进合同
- [ ] break-even 用真实成本算过，现金储备 ≥ 6 个月
- [ ] 至少比较 2 套方案（纯 split vs base+commission）
- [ ] 输出无 PII，producer 用代号

## 输出

先给对比表再给 JSON：

| 方案 | 结构 | 年成本 | break-even FY | 风险 |
|---|---|---|---|---|
| A | 纯 split 60% | 0 | 0 | 新人流失 |
| B | base 48k + split 45% | 70,560 | 150,128 | 固定成本 |
| C | base 36k + subsidy 3k×6 | 73,920 | 176,000 | 追偿争议 |

```json
{
  "asOf": "2026-12-11",
  "currency": "USD",
  "producerTypes": [{"type": "1099", "base": 0, "employerBurdenRate": 0, "classificationReview": "required"}, {"type": "W2", "base": 48000, "employerBurdenRate": 0.22, "classificationReview": "required"}],
  "assumptions": {"splitNew": 0.4, "splitMature": 0.6, "renewalTrailRate": 0.03, "overrideRate": 0.03, "chargebackReserve": 0.05},
  "plans": [
    {"id": "A", "structure": "commission_only", "split": 0.6, "annualCost": 0, "breakEvenFyCommission": 0, "retentionRisk": "high"},
    {"id": "B", "structure": "base_plus_commission", "base": 48000, "split": 0.45, "annualCost": 70560, "breakEvenFyCommission": 150128, "retentionRisk": "medium"},
    {"id": "C", "structure": "base_plus_subsidy", "base": 36000, "split": 0.5, "subsidyMonthly": 3000, "subsidyMonths": 6, "annualCost": 73920, "breakEvenFyCommission": 176000, "retentionRisk": "low"}
  ],
  "costModel": {"retainedPerFyDollar": 0.47, "fixedCostAnnual": 70560, "breakEvenFyCommission": 150128},
  "vesting": [{"year": 1, "vested": 0}, {"year": 2, "vested": 0.25}, {"year": 3, "vested": 0.5}, {"year": 4, "vested": 0.75}, {"year": 5, "vested": 1}],
  "chargeback": {"windowMonths": 12, "firstYearRate": 1, "months13to24Rate": 0.5, "monthlyRecoveryCap": 0.3},
  "bonusTiers": [{"attainment": 1, "rate": 0.02}, {"attainment": 1.2, "rate": 0.04}, {"attainment": 1.5, "rate": 0.06}],
  "override": {"firstGeneration": 0.04, "secondGeneration": 0.015},
  "complianceFlags": ["classification requires counsel review under the producer's state test", "W2 commission timing follows state wage law", "chargeback deductions for W2 producers need a wage-law check"],
  "missingInputs": ["carrier commission schedule", "state classification test"],
  "disclaimer": "Estimates only; carrier underwriting and policy terms control; not legal or tax advice."
}
```

## 合规与边界

- 不承诺承保、收入或收益；以 carrier 核保与保单条款为准。
- 1099/W2 分类、竞业/不招揽可执行性、chargeback 效力交律师判断，只列风险。
- 税务（1099-NEC、预扣、advance、跨州）交 CPA；W2 佣金扣减与最终工资按州法核对，不做统一全国假设。
- 不激励不适当销售；输入输出用代号，不写客户 PII、保单号或内部系统名。

## 相关技能

- `commission-forecast`：split 与 trail 假设落到 12 个月现金流
- `team-recruiting`：招人画像与爬坡，决定 base 是否值得
- `annual-business-plan` / `heysen-commission-calc`：产能目标与单笔佣金计算
- `compliance-guardrails`：激励方案与展业合规检查
