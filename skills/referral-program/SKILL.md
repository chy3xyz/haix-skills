---
name: referral-program
version: 1.28.0
description: Use when an agent wants more qualified referrals, designs a referral program, or prepares the referral ask after a claim, review or policy delivery. Produces talking scripts, partner targets, a tracking table and a 30-day plan. Also covers referral program, client introductions, rewards, referral compliance.
---

# Referral Program — 转介绍体系

转介绍不是「顺便问一句」，而是一个有触发点、有话术、有追踪的流程。

## 何时用

- 理赔结案、保单交付、年度检视之后（满意度最高）
- 客户主动夸奖服务时
- 需要设计季度增长计划
- 与 CPA / 律师 / 房产经纪 / P&C agent 建合作

## 转介绍来源

| 来源 | 为什么有效 | 首次接触方式 |
|---|---|---|
| 满意客户 | 信任已建立 | 服务节点后直接开口 |
| CPA / 税务师 | 客户有税务与遗产规划需求 | 提供「客户教育」而非推销 |
| 遗产/家庭律师 | 遗产规划与寿险天然互补 | 联合工作坊 |
| 房产经纪 | 购房后需要 mortgage protection | 成交后 30 天触点 |
| P&C agent | 车房险客户缺寿险 | 互推协议 |
| 雇主/HR | 团体福利转个人 | 开放投保期 |

## 开口时机与话术

**原则**：先确认满意度，再具体化「谁」，最后降低对方成本。

英文：
> "I'm glad this is handled. Most of my clients come from people like you. Is there one person — a family member, a coworker, or a friend — who has asked you about life insurance or retirement planning? I'll take it from there and keep you posted."

中文：
> 「这次的事情处理完了。我大部分客户都是像您这样的老客户介绍来的。您身边有没有家人、同事或朋友问过寿险/退休规划？您把名字给我就好，我来跟进，也会告诉您进展。」

**具体化技巧**：
- 不要问「有没有人介绍」，问「谁最近问过你保险」。
- 给类别：新手父母、买房、换工作、企业主。
- 不要求对方先打电话；只要名字 + 一句背景。

## 30 天计划

| 周 | 动作 |
|---|---|
| 1 | 列出最近 90 天满意的 20 位客户，逐个发个性化消息 |
| 2 | 联系 5 位 CPA/律师/房产经纪，约 20 分钟咖啡 |
| 3 | 给已转介绍客户发感谢 + 进展更新 |
| 4 | 复盘转化率，调整话术与目标名单 |

## 追踪表

| 日期 | 介绍人 | 被介绍人 | 关系 | 需求 | 状态 | 下一步 |
|---|---|---|---|---|---|---|
| 2026-12-11 | 客户 A | B 先生 | 同事 | 房贷保障 | 已联系 | 约下周一面谈 |

状态：`new → contacted → appointment → quoted → closed / lost`。

## 感谢与合规

- 感谢可以是手写卡、咖啡券或慈善捐赠；**先确认州法与公司政策**。
- 多数州禁止向未持牌方支付佣金/推荐费；不要承诺分成。
- 医疗/Medicare 相关转介绍受额外限制，避免诱导。
- 不索取客户病历或 PII；只拿联系方式与需求背景。
- 被介绍人首次联系时披露「是谁介绍」并取得联系许可。

## 输出

```json
{
  "period": "2026-12",
  "asks": 20,
  "referrals": 6,
  "appointments": 4,
  "closed": 2,
  "partners": [{"type": "CPA", "name": "...", "status": "met"}],
  "nextActions": ["send thank-you to 3 referrers", "schedule CPA workshop"]
}
```

## 相关技能

- `client-annual-review`：检视后自然开口
- `client-onboarding`：交付时埋下转介绍
- `sales-agent-coach`：话术演练

## 输入

| 字段 | 说明 |
|---|---|
| 来源 | 客户/CPA/律师/房产 |
| 触发 | 理赔/交付/检视后 |
| 目标 | 本月请求数与转化 |
| 合规 | 州推荐费规则 |

## 合规与边界

- 多数州禁止向未持牌方支付佣金/推荐费。
- 推荐奖励需符合州法与公司政策。
- 不索取客户病历/PII；被介绍人需同意联系。
