---
name: client-annual-review
version: 1.24.0
description: Use when preparing an annual policy review, a renewal or coverage-check meeting, or a retention conversation for an existing client. Produces a review agenda, coverage gap findings, cross-sell signals and a follow-up plan.
---

# Client Annual Review — 年度保单检视

把「每年见一次客户」变成有产出、可追踪的留存动作：发现保障缺口、受益人错误、缴费风险与加保机会。

## 何时用

- 保单周年日前 30–60 天
- 客户主动问「我的保单还好吗 / 要不要换」
- 家庭或收入变化（结婚、生子、换工作、买房）
- 续保、转换（convertible term）、降息/加息周期

## 输入

| 数据 | 来源 |
|---|---|
| 客户与保单清单 | 业务看板 / 保单数据 |
| 现有保额、产品、保费、现金价值、贷款 | 保单文件 |
| 受益人信息 | 保单 / 客户确认 |
| 过去 12 个月服务记录 | CRM / 会话记录 |
| 客户目标变化 | 本次访谈 |

数据不全时先列缺失项，不臆造。

## 七项检视清单

| # | 检查项 | 危险信号 | 动作 |
|---|---|---|---|
| 1 | 保额是否仍匹配收入/负债 | 收入上涨但保额未变；新增房贷 | 用 `needs-analysis` 重算 |
| 2 | 受益人是否正确 | 前任配偶、已故、未指定 contingent | 提交 beneficiary change |
| 3 | 保费与缴费方式 | 银行卡过期、自动扣款失败、保费上涨 | 更新付款方式，避免 lapse |
| 4 | 保单贷款/提款 | 未还贷款、现金价值下降、可能 lapse | 制定还款或调整计划 |
| 5 | 附加险/条款 | 缺 waiver、child rider、accelerated death benefit | 评估是否补充 |
| 6 | 产品与期限 | term 即将到期、convertible 窗口关闭 | 提前 6 个月提醒转换 |
| 7 | 整体规划 | 退休、教育金、遗产目标变化 | 转 `client-annual-review` / CPA 协同 |

## 交叉销售信号

- 有房贷无 mortgage protection
- 有孩子无 education funding / juvenile policy
- 企业主无 buy-sell / key person
- 只有 group life（离职即失效）→ 个人补充
- 配偶无保障 → 家庭双收入缺口

只列信号，不硬推；每个信号给一句「为什么现在值得谈」。

## 会议议程（30 分钟）

1. 复盘过去一年：理赔/服务/家庭变化（5 分钟）
2. 保单体检结果：3 个最重要发现（10 分钟）
3. 客户目标与预算确认（5 分钟）
4. 下一步：需要客户提供的材料 / 下次会议（5 分钟）
5. 转介绍与满意度（5 分钟，见 `referral-program`）

## 输出

```json
{
  "clientId": "...",
  "reviewDate": "2026-12-11",
  "policies": [{"policyNumber": "...", "product": "IUL", "face": 500000, "premium": 6000, "cashValue": 42000, "loan": 0}],
  "findings": [{"severity": "high", "finding": "beneficiary is ex-spouse", "action": "submit change form"}],
  "gaps": [{"area": "income replacement", "shortfall": 300000}],
  "opportunities": ["mortgage protection", "child rider"],
  "nextSteps": [{"owner": "agent", "task": "send beneficiary form", "due": "2026-12-18"}],
  "referralAsk": true
}
```

同时给客户一封 150 字以内的总结邮件：3 个发现 + 1 个下一步，不堆术语。

## 衡量

- 年度检视完成率、保单失效率（lapse rate）
- 加保/交叉销售转化率
- 转介绍数量（见 `referral-program`）

## 合规与边界
- 涉及替换保单时必须做 replacement notice，遵守州法。
- 现金价值/收益表述用「假设/非保证」，不承诺回报。
- 不代替 CPA/律师给出税务或法律结论。

## 相关技能

- `needs-analysis`：保障重算
- `policy-loan-analysis`：贷款与 lapse
- `retention-nurture`：低触达客户
- `referral-program`：检视后转介绍
