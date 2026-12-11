---
name: team-recruiting
version: 1.27.0
description: Use when an agent or agency wants to recruit licensed or pre-licensed producers, design an interview scorecard, or run a 90-day onboarding plan that reduces early turnover. Produces a candidate profile, interview flow and onboarding calendar.
---

# Team Recruiting — 增员与 90 天留存

增员失败通常不是「招不到人」，而是**画像不清、面谈只看意愿、前 90 天放养**。

## 何时用

- 产能不足、需要复制自己
-  succession / 交接计划
- 进入新市场（族裔社区、企业主、P&C 交叉）
- 现有团队留存差，想改招募标准

## 候选人画像（评分卡）

| 维度 | 权重 | 看什么 |
|---|---|---|
| 执照/考试进度 | 高 | 已持牌或 60 天内可考出 |
| 销售或服务经验 | 高 | 有客户面对经验，不一定是保险 |
| 本地网络 | 中 | 社区、行业、族裔资源 |
| 学习与受教性 | 高 | 接受反馈、愿意 joint call |
| 财务缓冲 | 中 | 能撑 6–12 个月爬坡 |
| 价值观/合规 | 高 | 不夸大、不误导、守时 |

评分 ≥ 70/100 再进入面谈；低于 60 不勉强。

## 招募渠道

- 客户/转介绍中的转行候选人
- 社区/商会/行业协会
- 离职代理人（合规背景调查）
- 校园/退伍军人项目
- 内容营销（学院/短视频）

## 面谈流程（4 步）

1. **15 分钟电话筛选**：动机、时间投入、财务缓冲、执照。
2. **60 分钟业务面谈**：收入预期、客户来源、能承受的拒绝、家庭支持。
3. **半天跟随（ride-along）**：看真实约见/服务，双向选择。
4. **最终面谈 + 书面计划**：90 天目标、培训安排、考核标准。

## 90 天入职计划

| 阶段 | 重点 | 里程碑 |
|---|---|---|
| 第 1–2 周 | 执照/合规培训、产品基础 | 通过合规测验 |
| 第 3–4 周 | 话术、CRM、陪同约见 | 完成 10 次 joint call |
| 第 5–8 周 | 独立约见、方案演练 | 提交 3 份方案 |
| 第 9–12 周 | 成交与复盘 | 首单成交或明确改进计划 |

**每周 1:1**：活动量、卡点、下周计划；**30/60/90 天**正式复盘。

## 报酬与合同（需专业确认）

- 独立 contractor vs 雇员：分类错误有法律风险。
- 佣金 split、补贴（subsidy）、 vesting、续期归属要写清。
- 不承诺「轻松高收入」；用真实爬坡数据沟通。

## 输出

```json
{
  "role": "producer",
  "scorecard": {"licensed": true, "network": 4, "coachability": 5, "runwayMonths": 9},
  "pipeline": [{"candidate": "...", "stage": "ride-along", "score": 78}],
  "onboarding": [{"week": 1, "focus": "compliance", "owner": "trainer"}],
  "kpis": {"jointCalls30d": 10, "proposals60d": 3, "firstCase90d": 1}
}
```

## 合规与边界
- 招募广告不得承诺收入；遵守州招聘与反歧视法。
- 背景调查需候选人授权（FCRA）。
- 新人展业前必须完成执照与 E&O。

## 相关技能

- `annual-business-plan`：先确认是否需要增员
- `training-quiz-maker` / `ai-training-annotator`：培训与考核
- `sales-agent-coach`：新人陪跑

## 输入

| 字段 | 说明 |
|---|---|
| 画像 | 执照/经验/网络/资金缓冲 |
| 渠道 | 转介绍/社区/校园 |
| 面试 | 评分卡与流程 |
| 入职 | 90 天计划与考核 |
