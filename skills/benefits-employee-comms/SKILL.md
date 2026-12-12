---
name: benefits-employee-comms
version: 1.28.0
description: 团体福利员工沟通。福利变更 + 生效日期 → 多语言 Open Enrollment 信件 / FAQ / 一页纸摘要，**必出** PDF 一页纸。触发词：open enrollment、员工信、OE letter、福利通知、员工公告、one-pager、open enrollment packet。. Also covers employee benefits, open enrollment, renewal communication, multilingual notice.
---

# Benefits Employee Communications

把一次福利变更转成给员工看的三套多语言成品：**通知信**、**FAQ**、**一页纸**。所有语言版本同源生成、同一份事实；一页纸最终落 PDF。

## 输入

```json
{
  "client": {
    "name": "string",
    "effectiveDate": "ISO8601",
    "headcount": "number",
    "locations": ["string"]
  },
  "change": {
    "summary": "string (≤ 200 字)",
    "categories": [
      "newPlan | carrierChange | premiumChange | deductibleChange | networkChange | newLine | terminatedLine | eligibilityChange | enrollmentWindow | other"
    ],
    "details": "string",
    "openEnrollment": {
      "active": "bool",
      "windowStart": "ISO8601",
      "windowEnd": "ISO8601"
    }
  },
  "audience": {
    "languages": ["en-US", "zh-CN", "es-MX"],
    "deliveryChannels": ["email", "lark", "print", "intranet", "carrier-portal"],
    "tone": "formal | warm | executive"
  },
  "language": "fallback language if audience.languages empty = en-US"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `change.summary` | ✅ | 一句话讲清发生了什么（"Medical plan moving from Anthem to Aetna, deductible up by $500"） |
| `change.effectiveDate` | ✅ | 决定通知信倒计时 |
| `audience.languages` | ✅ | 至少 1 个；缺省只产出该语言版 |
| `audience.tone` | ❌ | 默认 `warm`（=既不过于客服也不过于法务） |

## 输出：3 套产物

### 产物 A · 通知信 / OE Letter（每种语言一份）

```markdown
## Subject
{Benefits Update for {clientName} | Effective {effectiveDate}}

## Body
Hi {firstName or "team"},

We are writing to let you know that {clientName}’s employee benefits
program will change, effective **{effectiveDate}**.

{change.summary}

### What is changing
- {bullet 1}
- {bullet 2}
- {bullet 3}

### What you need to do
{list per change.category — e.g. "If you take the medical plan, re-enroll between {windowStart} and {windowEnd}."}
{If no action required: "No action is required — your current elections will continue."}

### Where to get help
- FAQ · {FAQ 链接}
- One-pager · {一页纸 PDF 链接 / attachment}
- HR contact · {name + email + phone}
- {If OE active: "Open Enrollment: {windowStart} – {windowEnd}"}

### Languages
{为多语言提供切换链接 / 引用所有语言版本}

— {clientName} Benefits Team
```

**所有语言版本同源**：同一份事实、同一组 bullets；语言切换不改变承诺与时间表。

### 产物 B · FAQ（每种语言一份，结构化 Q&A）

```markdown
# Benefits FAQ · {clientName}

## Q1. {What is changing and why?}
A: ...

## Q2. {When does it take effect?}
A: {effectiveDate}. {If OE: "Open Enrollment runs from {windowStart} through {windowEnd}."}

## Q3. {Do I need to re-enroll?}
A: {yes / no / only if you take the medical plan / etc.}

## Q4. {Will my premium change?}
A: {If known: ranges only, never single-point promises.}
   {If not finalized: "Your new per-paycheck cost will be shared in the updated one-pager before {effectiveDate}."}

## Q5. {Will my doctor still be in network?}
A: ...

## Q6. {What happens if I miss the enrollment window?}
A: ...

## Q7. {Who can I contact?}
A: ...
```

每次输出**至少 6 条 Q&A**；超出按需追加；**严格避免**对承诺做单点答复。

### 产物 C · PDF 一页纸（One-pager）

每个语言版本出一份 **单页 A4 / Letter PDF**。规格：

```
- 一页（no spillover）
- 字号 ≥ 10pt（多语言混排时，中/西需 ≥ 10pt；拉丁扩展语 ≥ 9pt）
- 顶部：Logo 占位 + 标题（"Benefits Update · {effectiveDate}"）
- 主题块（≤ 3 行）：变化 + 生效日
- 双栏布局：
    左栏：What is changing（3-5 bullets）
    右栏：What you need to do（3-5 steps + 截止日）
- 底部：联系人 + OE 窗口（如有）+ 数据源声明
- 颜色：每种 change.category 一个固定色（如 medical=绿 / dental=蓝）
- 不放：图片 logo 占位、装饰图、QR 码（避免不同 cultures 渲染差异）
```

**生成路径**：调 `pdf` skill，使用 `reportlab` 或 `weasyprint`；模板放在 `resources/templates/benefits-employee-comms/onepager-{locale}.html`（按 locale 维护）。HTML→PDF 渲染时强制：

- `page-size: A4` + `page-size: Letter` 双 fallback（按 client 地区偏好）
- `margin: 0.6in`
- `-webkit-print-color-adjust: exact` + `@page { size: A4 }` 保色
- 内嵌字体（避免中 / 西 fallback）
- 中 / 西混排：`<html lang>` 设正确 locale，渲染时浏览器自动选字体

### 4. JSON 状态（机器可读）

```json
{
  "commsId": "string",
  "clientName": "string",
  "effectiveDate": "ISO8601",
  "languagesProduced": ["string"],
  "lettersProduced": ["string (path or markdown id)"],
  "faqsProduced": ["string"],
  "onePagersProduced": ["string"],
  "deliveryChannels": ["string"],
  "toneUsed": "formal | warm | executive",
  "generatedAt": "ISO8601"
}
```

## 多语言规则

**支持的语言**（按编撰优先级与覆盖率）：

```
en-US   (English)         — 默认 + 全场景
zh-CN   (简体中文)        — 华人员工
es-MX   (Español LATAM)   — 拉美员工，西半球最大西语群体
扩展（按需启用，由调用方显式列在 audience.languages）：
  zh-TW / zh-HK / 繁体  → 文本派生自 zh-CN，但术语用繁体（如 "保險"）
  es-ES / es-AR            → 文本派生自 es-MX，调整 voseo / 动词变位
  vi / ko / tl             → 仅在 audience.languages 显式包含时启用
```

**严格同源**：所有语言版本共享**同一份事实表**（change 字段）；不允许某语言版有别的承诺。

**关键术语一致**（跨语言不允许飘移）：

| en-US | zh-CN | es-MX |
|---|---|---|
| Open Enrollment | 公开投保 / 开放投保期 | Período de Inscripción Abierta |
| Deductible | 自付额（免赔额） | Deducible |
| Copay | 共付额 | Copago |
| Coinsurance | 共保比例 | Coseguro |
| Out-of-Pocket Maximum | 自付上限（最高自付） | Máximo de Gastos de Bolsillo |
| Effective Date | 生效日期 | Fecha de Vigencia |

**数字 / 货币**：始终 USD + `$` 符号；不在金额后跟"USD"，避免冗余。

**日期格式**：
- en-US：`July 1, 2026`
- zh-CN：`2026 年 7 月 1 日`
- es-MX：`1 de julio de 2026`

**法务 / 文化适配**：
- 含 ACA 引用时，西班牙语版保留 "Affordable Care Act (ACA)"原文 + 括号注 "Ley de Cuidado de Salud Asequible"。
- 含 HIPAA 引用时同处理。

## 流程

1. **校验输入**：缺 `change.summary` 或 `effectiveDate` → 在 `recommendedNextSteps` 列出，**不阻塞**结构化输出。
2. **语言列表解析**：`audience.languages` 为空 → 默认 `["en-US"]`；超过 1 个 → 并行产所有语言版。
3. **同源事实表**：把 `change` 拆成"事实表"（key=value），所有语言版本以此为唯一数据源（避免无意间承诺不一致）。
4. **撰写每种语言**：每种语言版本都经过 `compliance-guardrails` 单跑（PASS / MODIFY / BLOCK），通过后保留。
5. **FAQ 派生**：通知信 → FAQ 是其衍生物；保持同源事实，不增承诺。
6. **PDF 一页纸**：调 `pdf` skill，把每语言 HTML 模板 + 事实表 → PDF；输出文件路径登记进 JSON。
7. **JSON 落档**：所有产物路径塞进状态 JSON，给 `internal-comms` / LMS / Lark 推送自动消费。

## 规则

- **不**写"保证承保" / "100% 覆盖" / "guaranteed acceptance"——任何单点承诺拦截（合规硬约束）。
- **不**在通知信 / FAQ 写出真实员工姓名、SSN、DOB；只能引用 clientName（公司/组织）。
- **必出 PDF 一页纸**：哪怕 `audience.languages` 只有 `zh-CN`，也要出一份 zh-CN PDF——这不是可选增量。
- **同源一致**：所有语言版本在 Q1-Q5 的答案**必须**等价，不允许"西语版说 premium $X、中文版说 premium $Y"。
- **预约时间窗口**：`audience.deliveryChannels` 含 `lark` / `intranet` → 在 JSON 状态标注"待群组推送"，给 `internal-comms` 触发钩子。
- 含 PHI / 个人健康信息 → **禁止**写入通知信；PHI 只能给 HR 单独通道，本 skill 拒出。

## 依赖

- `pdf` skill（生成 PDF 一页纸）
- `docx` skill（可选：Word 版 OE packet 给 HR 修改）
- `compliance-guardrails`（每语言产物逐一过）
- `internal-comms`（推送通道 / 留底）
- `the CRM`（读 census / 既有 OE 模板偏好）

## 何时用

- 开放投保期（OE）通知
- 续保/计划变更/费率调整需要通知员工
- 多语言、多渠道（邮件/微信/海报）沟通

## 合规与边界

- 遵守 ERISA/ACA 等披露要求；材料需 carrier 审核。
- 不承诺费率或福利；明确生效日期与除外责任。
- 员工个人信息仅用于福利管理，注意隐私。

## 相关技能

- `benefits-renewal-strategy`：续保策略
- `benefits-rfp-composer`：RFP
- `internal-comms`：内部沟通写法
