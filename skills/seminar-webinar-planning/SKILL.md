---
name: seminar-webinar-planning
version: 1.27.0
description: Use when planning a client seminar, webinar or lunch-and-learn to generate leads or educate clients. Produces a six-week timeline, run of show, invitation copy, follow-up sequence and compliance checks.
---

# Seminar / Webinar Planning — 讲座与线上会

一场活动成败在**邀约名单与跟进**，不在现场 PPT。目标：20–40 人精准到场，转化 5–10 个约见。

## 何时用

- 需要短期获客（配合 `client-acquisition-campaign`）
- 客户教育（社保、Medicare、退休、遗产）
- 与 CPA/律师/房产经纪联合办会
- AEP 前 Medicare 说明会（注意 CMS 规则）

## 输入

| 字段 | 说明 |
|---|---|
| 受众 | 企业主/退休人群/专业人士 |
| 主题 | 一个痛点，不要讲全 |
| Offer | 免费检视/测算/资料 |
| 形式 | 线下午餐会 / Zoom 线上 |
| 预算 | 场地、餐饮、广告、材料 |
| 合规 | Medicare/CMS、州广告、carrier 审核 |

## 六周时间线

| 周 | 动作 |
|---|---|
| W-6 | 定主题/受众/offer；锁定场地或 Zoom |
| W-5 | 写邀约文案与 landing page；名单 100–200 人 |
| W-4 | 第一轮邀约（邮件/短信/微信）；合作方转发 |
| W-3 | 第二轮邀约 + 电话跟进确认 |
| W-2 | 定稿 PPT/讲义；彩排 30 分钟 |
| W-1 | 最终确认、提醒、准备签到与资料 |
| W0 | 活动 + 24 小时内跟进 |

## Run of show（60 分钟）

| 时间 | 内容 |
|---|---|
| 0–5 | 欢迎、议程、合规声明 |
| 5–35 | 主题内容（3 个要点，每点 10 分钟） |
| 35–45 | 案例（脱敏）+ 常见误区 |
| 45–55 | Q&A |
| 55–60 | 下一步：免费检视/资料领取（扫码） |

## 邀约文案（英文示例）

> **Retire Without Guessing: 3 Numbers Every Business Owner Should Know**
>
> Most owners don't know what their business is worth, what they need to retire, or who buys them out. In 45 minutes we'll cover the three numbers — no sales pitch, no products.
>
> {{date}} · {{location/zoom}} · seats limited to 25.

## 跟进序列

| 时间 | 动作 |
|---|---|
| +24h | 感谢 + 资料 + 约 20 分钟检视 |
| +72h | 未回复者电话一次 |
| +7d | 发送相关文章/案例，再邀约 |
| +14d | 标记冷线索，进入 `retention-nurture` 节奏 |

## 输出

```json
{
  "event": {"type": "webinar", "topic": "business owner retirement", "date": "2027-01-14"},
  "targets": {"invited": 150, "registered": 40, "attended": 28, "appointments": 8},
  "budget": {"venue": 0, "ads": 300, "materials": 50},
  "timeline": [{"week": -6, "action": "lock topic and venue"}],
  "compliance": ["CMS rules if Medicare", "state ad review", "TCPA for SMS invites"]
}
```

## 衡量

- 到场率（target ≥60% of registrations）
- 每次约见成本 = 总成本 ÷ 约见数
- 活动后 30 天成交数

## 合规与边界
- Medicare 相关活动遵守 CMS 营销规则（不得提供不合规餐食/礼品、需 TPMO 声明）。
- 邀请短信/电话遵守 TCPA；邮件可退订。
- 材料不得承诺收益/承保；案例脱敏。

## 相关技能

- `client-acquisition-campaign`：整体获客
- `notebooklm-ppt`：课件制作
- `medicare-planning`：AEP 内容
- `retention-nurture`：冷线索跟进
