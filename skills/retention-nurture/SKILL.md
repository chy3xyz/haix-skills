---
name: retention-nurture
version: 1.25.0
description: Use when clients have gone quiet, when a book-of-business audit flags at-risk accounts, or when an agent needs a 90-day nurture cadence that protects renewals and opens reviews without pressure.
---

# Retention Nurture — 90 天养客与留存

目标不是「多打电话」，而是用**有价值的三次触达**把沉默客户重新带回年度检视。

## 何时用

- 客户 90 天以上无有效联系
- `book-of-business-audit` 标记为高风险（分数 ≥4）
- 保单 60–90 天内续保/到期
- 理赔结案后、服务投诉后、保费断缴后
- 孤儿保单（原 agent 离职/退休）

## 分层节奏

| 分层 | 频率 | 方式 | 目标 |
|---|---|---|---|
| A（高价值） | 每月 1 次 | 电话 + 个性化内容 | 年度检视 + 转介绍 |
| B（中间） | 每 6 周 1 次 | 短信/邮件 + 季度电话 | 续保 + 交叉销售 |
| C（低触达） | 每季度 1 次 | 邮件/节日问候 | 保持联系，低成本 |

## 90 天计划（B 类示例）

| 周 | 触点 | 内容 | 目的 |
|---|---|---|---|
| W1 | 电话 | 「看到您保单 X 月续保，想确认扣款和保障没变化」 | 确认续保 |
| W3 | 短信/邮件 | 一页「家庭保障年度检查清单」 | 提供价值 |
| W5 | 微信/邮件 | 客户所在行业/州的新规或理赔案例（不推销） | 建立专业感 |
| W7 | 电话 | 邀请 20 分钟年度检视 | 约会议 |
| W9 | 会后跟进 | 检视摘要 + 待办 | 推进动作 |
| W11 | 转介绍 | 满意时自然开口（见 `referral-program`） | 新客 |

## 话术（低压力）

英文：
> "Hi {{name}}, this is {{agent}}. I'm reviewing policies renewing this quarter and wanted to make sure your draft date and beneficiaries are still correct. Is now a bad time for a two-minute check?"

中文：
> 「您好 {{name}}，我是 {{agent}}。这季度有几张保单要续保，我想确认一下扣款账户和受益人没变。现在方便聊两分钟吗？」

**原则**：先服务、后邀约、不制造焦虑；客户说忙就约具体时间，不追问。

## 追踪表

| 客户 | 分层 | 上次联系 | 下次触点 | 渠道 | 结果 | 下一步 |
|---|---|---|---|---|---|---|
| A 先生 | B | 2026-09-01 | 2026-12-15 | 电话 | 已约检视 | 12/18 会议 |

## 输出

```json
{
  "period": "2026-12-11 ~ 2027-03-11",
  "clients": [{"id": "...", "tier": "B", "riskScore": 4, "touches": [{"week": 1, "channel": "call", "status": "pending"}]}],
  "targets": {"appointments": 12, "reviews": 8, "retained": 10},
  "guardrails": ["respect opt-out", "no repeated calls within 48h"]
}
```

## 合规与边界
- 遵守 TCPA/DNC 与州电话营销规则；短信需有 opt-in/opt-out。
- 不冒充 carrier/政府；不制造「不买就亏」的紧迫感。
- 医疗/理赔信息只在必要范围沟通，注意隐私。

## 相关技能

- `book-of-business-audit`：生成风险名单
- `client-annual-review`：把触点转成检视
- `referral-program`：满意后开口

## 输入

| 字段 | 说明 |
|---|---|
| 客户 | 分层/风险分/最近联系 |
| 保单 | 续保日/状态 |
| 渠道 | 电话/短信/邮件/微信 |
| 合规 | opt-out/DNC |
