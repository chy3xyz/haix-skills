---
name: claims-fnol-intake
version: 1.28.0
description: 理赔第一现场报案受理（FNOL）。把来电录音/笔记/口述转成结构化 FNOL 记录。触发词：报案、FNOL、第一现场、出险。. Also covers first notice of loss, FNOL, accident, hospital, phone intake. Also covers car accident, hospital stay, report a claim by phone, intake notes.
---

# Claims FNOL Intake

把客户报案信息结构化成标准 FNOL 字段。必须输出 JSON，不允许漏字段。

## 输入

- 来电录音转写文本（最佳）
- 笔记 / 速记
- 口述摘要
- 保单号（强烈建议）

## 输出 schema

```json
{
  "policyNumber": "string",
  "reportedAt": "ISO8601",
  "lossType": "auto | home | life | health | other",
  "lossDate": "ISO8601",
  "lossLocation": "string",
  "reporter": { "name": "string", "phone": "string", "relationship": "self | spouse | child | other" },
  "description": "string（200 字以内）",
  "injuries": "none | minor | major",
  "thirdParty": { "involved": "bool", "details": "string" },
  "policeReport": { "filed": "bool", "number": "string|null" },
  "priority": "low | medium | high | urgent",
  "nextSteps": ["string"]
}
```

## 流程

1. 缺保单号 → 先调 `the CRM` 用姓名 + 出生日期反查，**不要**追问客户。
2. 描述缺失关键事实（地点/时间/第三方）→ 在 `nextSteps` 里给「理赔专员需补充」清单，不要阻塞结构化输出。
3. `priority` 推断规则：人身伤害=urgent；盗窃/火灾=high；车辆剐蹭且无人伤=medium；其他=low。
4. 输出 JSON 后，紧接着给一句中文总结 + 提示「已自动开案 claim-{timestamp}」。

## 依赖

- `the CRM`（保单反查）
- `CRM 录入`（可选，录音场景）

## 何时用

- 客户来电/短信/语音描述出险，需要第一现场记录
- 转交 carrier 前需要结构化 FNOL
- 需要判断是否属于保单责任范围

## 合规与边界

- 不承诺赔付；以保单条款与 carrier 结论为准。
- 如实记录客户陈述，不引导/代答。
- 录音需客户同意；PII 最小化，仅收集理赔必要信息。
- 注意州理赔时限与 carrier 报案窗口。

## 相关技能

- `claims-documentation-pack`：材料清单
- `claims-status-tracker`：进度跟踪
- `claims-settlement-narrative`：结案说明
- `compliance-auditor`：披露与合规检查
