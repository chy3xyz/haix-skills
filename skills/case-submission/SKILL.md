---
name: case-submission
version: 1.27.0
description: Use when a client is ready to apply and the case must be submitted to a carrier, or when an application keeps getting requirements. Assembles a carrier-ready submission package, checks required documents and produces the underwriter cover note.
---

# Case Submission — 核保材料打包与提交

把「资料交上去又被退回补件」变成一次提交、可追踪的核保案件。

## 何时用

- 客户确认投保，准备提交申请
- 收到 carrier 补件通知（requirements）
- 大额保单需要财务核保材料
- 替换现有保单（replacement）

## 提交包结构

| # | 材料 | 说明 |
|---|---|---|
| 1 | Application | 完整、签名、日期正确 |
| 2 | Needs analysis 摘要 | 保额依据（见 `needs-analysis`） |
| 3 | 身份/地址证明 | 按 carrier 要求 |
| 4 | 医疗信息授权（HIPAA） | 有效期与签名 |
| 5 | 财务核保材料 | 大额保单：收入证明、税表、净资产 |
| 6 | 替换披露（如适用） | Replacement notice + 客户签字 |
| 7 | 州特定表单 | 如 CA/NY/FL 的补充披露 |
| 8 | 受益人指定 | primary + contingent，含比例 |
| 9 | 保费/付款方式 | 首期凭证、自动扣款授权 |
| 10 | Producer cover note | 风险亮点、展业背景、期望结论 |

## 提交前检查（逐项打勾）

- [ ] 所有签名/日期齐全，无空白必填项
- [ ] 保额与 needs analysis 一致
- [ ] 受益人比例合计 100%，含 contingent
- [ ] 健康告知与既有病历一致（不隐瞒、不代答）
- [ ] 替换保单已披露并留存客户签字
- [ ] 州特定表单齐全
- [ ] 付款方式可用，首期金额正确
- [ ] 文件命名规范：`<client>_<form>_<date>.pdf`

## Carrier 选择

先跑 `underwriting-market-match`，按以下维度选 1–2 家：

| 维度 | 权重 |
|---|---|
| 健康/风险匹配 | 高 |
| 保额与产品可用性 | 高 |
| 核保速度与补件习惯 | 中 |
| 佣金/渠道政策 | 中 |
| 客户服务体验 | 低 |

## Cover note 模板（英文）

> Re: {{client}} — {{product}} {{face_amount}}
>
> Please find the submission for {{client}}, age {{age}}, {{state}}. Key context:
> - Purpose: {{income replacement / estate / business}}
> - Health: {{summary, stable conditions, no pending treatment}}
> - Financial: {{income, net worth, justification for face amount}}
> - Existing coverage: {{amount, carrier}}
> - Requested handling: {{standard / table shave / informal inquiry}}
>
> Happy to provide anything else needed. — {{agent}}

## 补件处理

1. 记录 carrier requirement（类型/截止日/负责人）。
2. 24 小时内向客户说明需要什么、为什么。
3. 提交后更新案件状态；超过 5 个工作日无进展则跟进。

## 输出

```json
{
  "caseId": "...",
  "client": "...",
  "carrier": "...",
  "product": "IUL",
  "faceAmount": 750000,
  "premium": 9000,
  "documents": [{"name": "application", "status": "signed"}],
  "missing": ["financial statement 2025"],
  "riskFlags": ["replacement", "large face financial underwriting"],
  "submittedAt": null,
  "nextAction": "collect 2025 tax return"
}
```

## 合规与边界
- 健康与财务问题必须由客户如实回答，agent 不代填/不引导隐瞒。
- 替换保单必须完成州法要求的披露与冷静期。
- HIPAA 授权不得超出核保所需范围。
- 不向 carrier 提供与核保无关的客户敏感信息。

## 相关技能

- `underwriting-risk-questionnaire`：预核保风险
- `underwriting-market-match`：选 carrier
- `needs-analysis`：保额依据
- `heysen-acord-forms`：ACORD 表单
- `compliance-auditor`：替换/披露检查

## 输入

| 字段 | 说明 |
|---|---|
| 申请人 | 健康/财务/职业 |
| 保障 | 产品/保额/受益人 |
| 材料 | 申请/授权/财务/州表单 |
| carrier | 目标公司与产品 |
