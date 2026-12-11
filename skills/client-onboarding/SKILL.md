---
name: client-onboarding
version: 1.26.0
description: Use when a new client has just signed or a policy has been issued and needs delivery, document collection, portal setup and a 30-60-90 follow-up plan. Produces a welcome packet, delivery meeting agenda and follow-up schedule.
---

# Client Onboarding — 新客户入职与保单交付

成交只是开始。前 90 天的体验决定续保、加保和转介绍。

## 何时用

- 新客户签单 / 保单获批
- 保单交付（delivery）会议
- 客户从其他 agent 转来（book transfer）
- 团体福利新雇主上线

## 交付前：文档清单

| 文档 | 状态 |
|---|---|
| 保单/合同副本 | ☐ |
| 保障摘要（coverage summary，1 页） | ☐ |
| 受益人指定表（含 contingent） | ☐ |
| 自动扣款授权 / 首期保费凭证 | ☐ |
| 客户门户/APP 注册指引 | ☐ |
| 理赔与服务联系方式 | ☐ |
| 年度检视预约 | ☐ |

## 交付会议（30 分钟）

1. **确认保障**：保额、保费、缴费期、等待期、除外责任（5 分钟）
2. **受益人**：primary/contingent 是否正确，是否需信托（5 分钟）
3. **资金**：扣款账户、首期是否到账、避免 lapse（5 分钟）
4. **服务**：理赔流程、portal、联系人（5 分钟）
5. **下一步**：年度检视日期、加保/交叉销售窗口（5 分钟）
6. **转介绍**：满意时自然开口（5 分钟，见 `referral-program`）

## 30-60-90 跟进

| 时间 | 动作 | 目的 |
|---|---|---|
| 第 3 天 | 短信/邮件：确认收到保单与 portal 登录 | 降低早期焦虑 |
| 第 30 天 | 电话：扣款是否正常、有无疑问 | 防止首期失败/lapse |
| 第 60 天 | 发送保障摘要 + 受益人确认 | 建立专业感 |
| 第 90 天 | 约年度检视；询问家庭/收入变化 | 加保与转介绍 |

## 邮件模板（英文）

> Subject: Your policy is delivered — next steps
>
> Hi {{first_name}},
>
> Your {{product}} policy ({{policy_number}}) is now active. Attached is a one-page summary of your coverage, beneficiaries and premium schedule.
>
> Two things to confirm this week:
> 1. Your first premium draft date is {{date}}.
> 2. Your beneficiaries are {{beneficiaries}} — reply if anything changed.
>
> I'll check in on day 30 to make sure everything runs smoothly. You can reach me at {{phone}}.
>
> — {{agent_name}}

## 输出

```json
{
  "client": {"name": "...", "policyNumber": "...", "product": "..."},
  "deliveredOn": "2026-12-11",
  "checklist": {"policyCopy": true, "summary": true, "beneficiary": false, "autopay": true, "portal": false},
  "followUps": [{"day": 3, "channel": "sms", "status": "pending"}],
  "reviewDate": "2027-12-11",
  "referralAsk": false
}
```

## 衡量

- 保单交付及时率（issued → delivered ≤7 天）
- 首期扣款成功率、90 天失效率
- 交付会到年度检视的转化率、转介绍数

## 合规与边界
- 遵守 free-look 期限与 delivery receipt 要求。
- 替换保单需完成 replacement 披露。
- 不代客户签署；受益人变更走正式表单。

## 相关技能

- `client-annual-review`：90 天后的下一次触点
- `referral-program`：交付满意度最高时开口
- `client-audit-sop`：批量检查交付质量

## 输入

| 字段 | 说明 |
|---|---|
| 客户 | 姓名/联系方式/偏好 |
| 保单 | 产品/保额/保费/生效日 |
| 受益人 | primary/contingent |
| 交付 | 扣款/portal/文档 |
