---
name: client-acquisition-campaign
version: 1.21.0
description: Use when an agent needs new clients within 30 days, is launching a niche campaign, or wants a tracked multi-channel plan with budget, weekly actions and cost per appointment. Produces a 30-day campaign calendar and scoreboard.
---

# Client Acquisition Campaign — 30 天获客战役

不要同时做五个渠道。选**一个细分人群 + 一个明确 offer**，用 30 天跑出可复用的获客动作。

## 何时用

- 新客户不足，需要短期 pipeline
- 进入新细分（医生、企业主、某族裔社区）
- 活动/讲座后需要跟进转化
- 年度计划里获客活动量不足

## 输入

| 字段 | 说明 |
|---|---|
| 细分人群 | 越具体越好（如「洛杉矶 5–20 人牙科诊所」） |
| Offer | 免费保障检视/企业主退休测算/教育讲座 |
| 预算 | 广告、活动、材料、时间 |
| 渠道 | 转介绍、LinkedIn、社区、邮件、直邮、合作方 |
| 产能 | 每周能接几个约见 |

## 30 天节奏

| 周 | 重点 | 动作 |
|---|---|---|
| W1 | 名单与素材 | 建 100 人名单；写 1 页 offer；准备 3 条内容 |
| W2 | 内容与活动 | 发 2 条内容；办 1 场 20 人小讲座/线上会 |
| W3 | 主动触达 | 电话/邮件/微信分层触达；合作方引荐 |
| W4 | 跟进与复盘 | 约见转化；统计成本/约见；写下月复用清单 |

## 渠道组合（按预算）

| 渠道 | 成本 | 适合 | 追踪 |
|---|---|---|---|
| 转介绍 | 低 | 现有客户满意度高 | 介绍人/被介绍人 |
| 合作方（CPA/律师/房产） | 低 | 高净值/企业主 | 联合活动到场 |
| 社区/教会/商会 | 中 | 族裔社区、本地 | 到场/扫码 |
| LinkedIn/邮件 | 低 | 专业人士 | 回复/约见 |
| 付费广告 | 高 | 有落地页与跟进能力 | CPL/CPA |
| 直邮 | 中 | 特定 ZIP/企业主 | 响应码 |

## 内容与话术

1. **痛点内容**：「企业主退休前必须检查的 3 件事」。
2. **案例（脱敏）**：同行业客户如何解决 key person 缺口。
3. **低门槛 offer**：20 分钟保障检视，不推销。
4. **明确 CTA**：选时间链接/回复「1」。

## 追踪表

| 日期 | 渠道 | 名单数 | 触达 | 回复 | 约见 | 成本 | 备注 |
|---|---|---|---|---|---|---|---|
| 12/12 | 邮件 | 100 | 100 | 8 | 3 | $0 | 牙科诊所 |

## 输出

```json
{
  "niche": "dental practice owners, LA",
  "offer": "20-min key-person & retirement review",
  "budget": 800,
  "weeks": [{"week": 1, "focus": "list", "tasks": ["build 100 leads"]}],
  "channels": [{"name": "email", "target": 200, "cost": 0}],
  "kpis": {"leads": 100, "appointments": 10, "costPerAppointment": 80},
  "compliance": ["TCPA opt-in for SMS", "CAN-SPAM unsubscribe", "state ad review"]
}
```

## 复盘问题

- 哪个渠道的「约见/触达」最高？下月加倍。
- 哪个 offer 回复最好？固定下来。
- 哪个环节流失最多（回复→约见→到场）？
- 单次约见成本是否低于预期佣金的一定比例（如 10%）？

## 合规与边界
- 电话/短信遵守 TCPA 与 DNC；邮件遵守 CAN-SPAM（退订、真实地址）。
- 保险广告需符合州法与 carrier 审核；不承诺收益/承保。
- 活动收集个人信息需告知用途与隐私政策。

## 相关技能

- `prospect-research`：名单调研
- `outbound-strategist` / `deal-strategist`：触达与转化
- `referral-program`：低成本渠道
- `annual-business-plan`：活动量目标
