---
name: internal-comms
version: 1.26.0
description: Use when the user asks to write internal communications such as status reports, leadership updates, 3P updates, company newsletters, FAQs, incident reports, or project updates.
---

## When to use this skill
To write internal communications, use this skill for:
- 3P updates (Progress, Plans, Problems)
- Company newsletters
- FAQ responses
- Status reports
- Leadership updates
- Project updates
- Incident reports

## How to use this skill

To write any internal communication:

1. **Identify the communication type** from the request
2. **Load the appropriate guideline file** from the `examples/` directory:
    - `examples/3p-updates.md` - For Progress/Plans/Problems team updates
    - `examples/company-newsletter.md` - For company-wide newsletters
    - `examples/faq-answers.md` - For answering frequently asked questions
    - `examples/general-comms.md` - For anything else that doesn't explicitly match one of the above
3. **Follow the specific instructions** in that file for formatting, tone, and content gathering

If the communication type doesn't match any existing guideline, ask for clarification or more context about the desired format.

## Keywords
3P updates, company newsletter, company comms, weekly update, faqs, common questions, updates, internal comms

## 何时用

- 团队通知/政策更新
- 领导层汇报、项目复盘
- 跨部门协作说明

## 输入

| 字段 | 说明 |
|---|---|
| 受众 | 团队/管理层/合作方 |
| 目的 | 通知/说服/复盘 |
| 关键信息 | 事实、数据、截止日 |
| 语气 | 正式/轻松/紧急 |

## 输出

- 一版可直接发送的正文
- 2–3 个语气/长度变体
- 标题/摘要/行动项

## 合规与边界

- 不披露客户 PII/未公开财务信息。
- HR/法务敏感内容先审核。
- 不夸大/不承诺未确定事项。

## 相关技能

- `notebooklm-ppt`：汇报材料
- `compliance-guardrails`：对外内容检查
- `benefits-employee-comms`：员工沟通
