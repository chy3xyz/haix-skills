---
name: policy-service-request
version: 1.25.0
description: Use when a client asks to change a beneficiary, address, bank draft, premium mode, ownership or loan, or needs a reinstatement, surrender or policy copy. Triages the request, lists forms and authority checks, and tracks the carrier ticket.
---

# Policy Service Request — 保单服务请求

日常服务最耗时的不是产品，而是**受益人变更、扣款失败、地址/姓名变更、保单副本**这些小事。

## 何时用

- 客户要改受益人/地址/姓名/电话
- 扣款失败、换银行卡、改缴费频率
- 保单贷款/部分提款/退保咨询
- 丢失保单、需要 in-force illustration
- 保单复效（reinstatement）

## 请求分诊

| 请求 | 表单/渠道 | 授权 | 注意 |
|---|---|---|---|
| 受益人变更 | carrier form/portal | 持有人签字 | contingent 比例合计 100% |
| 地址/电话 | portal/电话 | 持有人 | 防范身份盗用 |
| 姓名变更 | 法定文件（结婚证/法院令） | 持有人 | 与税务/社保一致 |
| 银行扣款变更 | 银行授权表/portal | 持有人 | 首期扣款时间 |
| 缴费频率 | portal/form | 持有人 | 可能影响佣金/保单价值 |
| 保单贷款/提款 | form | 持有人 | 利息、lapse 风险（见 `policy-loan-analysis`） |
| 退保 | form | 持有人 | 税务、退保费用、替代方案 |
| 复效 | form + 健康证明 | 持有人 | 可能重新核保 |
| 保单副本 | portal/客服 | 持有人 | 费用与时效 |

## 处理流程

1. **核身**：确认来电人身份与持有人关系（POA/受托人需文件）。
2. **授权**：仅持有人/合法授权人可变更；第三方需书面授权。
3. **表单**：用 carrier 最新版本，检查签名/日期/州要求。
4. **提交**：portal 或邮件，保留 confirmation。
5. **跟踪**：记录 ticket、SLA、客户告知。
6. **确认**：收到 carrier 确认后通知客户，更新 CRM。

## 客户沟通模板

> 已收到您的受益人变更请求。需要您签署 attached 表格（第 2 页签名/日期），并确认新受益人比例合计 100%。收到后我会在 1 个工作日内提交 carrier，并告知处理编号。

## 输出

```json
{
  "ticketId": "...",
  "client": "...",
  "policyNumber": "...",
  "request": "beneficiary_change",
  "authority": "owner",
  "forms": ["beneficiary form v2026"],
  "status": "awaiting_signature",
  "carrierTicket": null,
  "slaDays": 5,
  "nextAction": "send form + confirm percentages"
}
```

## 常见风险

- 受益人写「per stirpes」 vs 「per capita」理解错误。
- 离婚后未更新受益人 → 前配偶领取。
- 扣款失败未及时处理 → 保单失效/复效需核保。
- 退保未提示税务/替代方案 → 客户后悔。

## 合规与边界

- 不代签、不伪造授权；POA/信托文件需核验。
- 退保/贷款/替换需披露并遵守州规则。
- 不向非授权第三方透露保单信息。
- 税务问题交 CPA；法律文件交律师。

## 相关技能

- `client-onboarding`：首次交付时的信息基线
- `policy-loan-analysis`：贷款/提款评估
- `client-annual-review`：年度核对受益人/扣款
- `claims-status-tracker`：理赔类请求

## 输入

| 字段 | 说明 |
|---|---|
| 请求 | 受益人/地址/扣款/贷款等 |
| 授权 | 持有人/POA/受托人 |
| 保单 | 号码/状态 |
| 表单 | carrier 最新版本 |
