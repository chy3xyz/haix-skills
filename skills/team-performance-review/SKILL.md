---
name: team-performance-review
version: 1.28.0
description: Use when running monthly or quarterly reviews for producers and staff, addressing underperformance, or designing a scorecard that connects activity to results. Produces a scorecard, 1:1 agenda, improvement plan and documentation trail. Also covers team production, performance review, agent metrics, coaching plan.
---

# Team Performance Review — 团队产能与 1:1

团队管理的关键不是「盯人」，而是**用同一套记分卡让每个人知道什么算好**。

## 何时用

- 月度/季度绩效沟通
- 新人 30/60/90 天评估
- 产能下滑、态度问题、客户投诉
- 晋升/加薪/淘汰决策

## 记分卡（示例）

| 类型 | 指标 | 目标 | 权重 |
|---|---|---|---|
| 活动（leading） | 有效对话/周 | 15 | 20% |
| 活动 | 约见/周 | 4 | 20% |
| 结果（lagging） | 成交件数/月 | 4 | 25% |
| 结果 | 首年佣金/月 | $8,000 | 20% |
| 质量 | 续保率/客户满意度 | ≥90% | 10% |
| 合规 | 投诉/退保异常 | 0 | 5% |

新人前 90 天只看活动与学习里程碑，不看过早的业绩。

## 1:1 结构（30 分钟）

1. **Wins**：过去一个月做对了什么（3 分钟）。
2. **Scorecard**：数字对照目标，偏差原因（10 分钟）。
3. **Blockers**：缺技能/资源/动力（7 分钟）。
4. **Next month**：3 个可衡量目标 + 支持（7 分钟）。
5. **Close**：确认理解与记录（3 分钟）。

## 绩效分层

| 层级 | 表现 | 动作 |
|---|---|---|
| A | 持续超目标 | 晋升/加薪/更大客户 |
| B | 达标，有波动 | 教练 + 明确目标 |
| C | 连续 2 期低于 70% | 30/60/90 改进计划 |
| D | 合规/诚信问题 | 立即处理，必要时终止 |

## 改进计划（PIP）

| 项 | 内容 |
|---|---|
| 差距 | 具体指标与差距 |
| 目标 | 30/60/90 天可衡量目标 |
| 支持 | 培训、joint call、名单、工具 |
| 检查 | 每周 1:1 + 书面记录 |
| 后果 | 未达成 → 调整角色/终止（按合同/法律） |

## 输出

```json
{
  "member": {"name": "...", "role": "producer", "tenureMonths": 14},
  "scorecard": {"conversations": {"target": 60, "actual": 42}, "closes": {"target": 4, "actual": 3}},
  "tier": "B",
  "actions": ["joint call 2x/week", "focus on referral asks"],
  "nextReview": "2027-01-15",
  "pip": null
}
```

## 团队会议节奏

- 周会（30 分钟）：记分卡、一个案例复盘、一个表扬。
- 月会：目标进度、培训、跨部门协作。
- 季度：策略调整、晋升/改进计划。

## 合规与边界

- 区分 employee vs independent contractor：考核方式不能构成事实雇佣。
- 记录客观、可验证；避免歧视性语言。
- 终止/降级遵循合同与州劳动法；必要时咨询律师。

## 相关技能

- `team-recruiting`：招人与 90 天入职
- `annual-business-plan`：团队目标来源
- `commission-forecast`：产能与收入预测

## 输入

| 字段 | 说明 |
|---|---|
| 角色 | producer/staff |
| 指标 | 活动/成交/续保/合规 |
| 周期 | 月/季 |
| 目标 | 本期目标与权重 |
