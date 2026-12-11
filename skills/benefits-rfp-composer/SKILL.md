---
name: benefits-rfp-composer
version: 1.27.0
description: 团体福利 RFP 撰写。把客户行业 / 规模 / 预算 / 现有 plan 转成 carrier 可直接评审的 Request for Proposal 全文 + 评估矩阵模板。触发词：RFP、询价、提案邀请、benefits bid、carrier quote、方案征集。
---

# Benefits RFP Composer

把一次「我们需要给某团体做福利询价」转成 carrier 收到就能答的标准化 RFP 包。每份产物结构化、可复用、合规。

## 输入

```json
{
  "client": {
    "name": "string",
    "industry": "string (NAICS 优先)",
    "headcount": {
      "total": "number",
      "eligible": "number",
      "fullTime": "number",
      "partTime": "number"
    },
    "locations": ["string (state / city)"],
    "currentPlans": [
      {
        "carrier": "string",
        "productLine": "medical | dental | vision | life | std | ltd | voluntary",
        "effectiveDate": "ISO8601",
        "expirationDate": "ISO8601",
        "currentPEPM": "number",
        "enrollmentPct": "number",
        "lossRatio": "number (0-1)"
      }
    ],
    "budget": {
      "employerContributionPct": "number (0-1)",
      "monthlyTotalCap": "number|null",
      "preferences": ["lowestPEPM | richestPlan | networkPreservation | carrierFamiliarity"]
    },
    "censusHighlights": ["string (年龄段 / 家庭结构 / 高风险职业条目)"]
  },
  "linesToBid": ["medical | dental | vision | life | std | ltd | voluntary ..."],
  "renewalEffectiveDate": "ISO8601",
  "submissionDeadline": "ISO8601",
  "complianceNotes": ["ERISA", "Section 125", "ACA", "state-CA", "state-NY", ...],
  "language": "zh-CN | en-US"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `client.industry` | ✅ | NAICS 码最好；NAICS 决定 carrier appetite 范围 |
| `client.headcount.eligible` | ✅ | 实际可参保员工，FTE 等价值 |
| `client.currentPlans` | ✅ | 至少 1 条；现有 carrier + 续保日用于续保 RFP 场景 |
| `linesToBid` | ✅ | 至少 1 条；不同 line 用同一份 RFP 框架 + 单独章节 |
| `language` | ❌ | 默认 `en-US`；合同 / RFP 默认英文，"双语合规"在 `complianceNotes` 里指定 |

## 输出：4 份产物

### 1. RFP 全文（主产物）

**结构**（每节都按 carriers 答卷习惯对齐）：

1. **Cover Letter** — 公司抬头、致 carrier underwriting 团队、截标日期、联系人
2. **Client Profile** — 行业、规模、地理、增长趋势、近期重大变更
3. **Census Summary** — 表格（年龄段 / 家庭结构 / 关系）+ 高风险注释
4. **Current Program** — 现有 plan、保费历史、loss ratio 历史、carrier/service 痛点
5. **Scope of Bid** — 哪些 line 询价、哪些员工分组、希望 carrier 给出哪些产品层级
6. **Required Quote Format** — carrier 必须按统一表格回答（PEPM、tiered rates、commission schedule、network ID、deductibles、out-of-pocket max 等）
7. **Underwriting Information Required** — risk questionnaire + loss runs 要求
8. **Service Requirements** — service team、SLA、reporting cadence、open enrollment 支持
9. **Implementation / Account Management** — onboarding 时间线、account team、续保流程
10. **Compliance & Legal** — ACA / ERISA / Section 125 / 州专项要求（依 `complianceNotes` 列表）
11. **Submission Instructions** — 提交格式（PDF + 附表 Excel）、截标、决策时间表
12. **Appendix** — 高风险条目脱敏摘要、附件清单

**长度档位**（`length` 控制）：

```
short   : ≤ 4 页   — Cover + Profile + Scope + Quote Format（适合 brokers 自用 / 简短询价）
medium  : 8-12 页  — 上述全部 12 节完整版（默认）
long    : 16-25 页 — 加 Actuarial Section、Service Level KPI、Reporting Templates
```

### 2. 评估矩阵模板（Excel 可直接套用）

```csv
carrier,{carrier_name}
productLine,{product_line}
quoteDate,{ISO8601}
overallScore,"=weighted avg of dimensions"

dimension,weight,score_1,score_2,score_3,notes
PRICE_PEPM_FAMILY,0.30,,,,
PRICE_PEPM_EMPLOYEE,0.15,,,,
NETWORK_PRESERVED,0.10,,,,
PLAN_RICHNESS_DEDUCTIBLE,0.10,,,,
PLAN_RICHNESS_OOP_MAX,0.05,,,,
RATING_STABILITY_3YR,0.08,,,,
SERVICE_TEAM_REPUTATION,0.07,,,,
IMPLEMENTATION_TIMELINE,0.05,,,,
REPORTING_TRANSPARENCY,0.05,,,,
COMPLIANCE_DOCS_COMPLETENESS,0.05,,,,
```

- 权重随客户 `budget.preferences` 自动调整
- `lowestPEPM` 偏好 → PRICE 权重上浮 50%
- `richestPlan` 偏好 → PLAN_RICHNESS 权重上浮 50%
- `networkPreservation` 偏好 → NETWORK_PRESERVED 权重上浮至 25%

### 3. Census Summary Block（可粘贴）

```markdown
| Category | Count |
|---|---|
| Total headcount | {total} |
| Eligible employees | {eligible} |
| Full-time | {fullTime} |
| Part-time | {partTime} |
| Average age | {avgAge} |
| Family-tier mix (% EE+spouse, EE+children, family) | {mix} |
| High-risk occupations | {count} |
| Remote workers (out-of-state) | {count} |
```

- 脱敏：不出现姓名 / SSN / 出生日期；只用聚合数据
- 留 hook 接入 the CRM/the policy portal 真实 census（如 `censusSummary` 字段已经传入则直接使用）

### 4. JSON 状态（下游 `underwriting-market-match` 用）

```json
{
  "rfpId": "string",
  "clientName": "string",
  "linesToBid": ["string"],
  "renewalEffectiveDate": "ISO8601",
  "submissionDeadline": "ISO8601",
  "currentCarrier": "string|null",
  "budgetAnchor": "PEPM | totalSpend",
  "preferences": ["string"],
  "complianceFlags": ["string"],
  "language": "zh-CN | en-US",
  "generatedAt": "ISO8601"
}
```

## 流程

1. **校验输入**：缺 `client.headcount.eligible` 或 `linesToBid` → 在 `nextSteps` 给清晰字段要求，**不阻塞**结构化输出。
2. **NAICS → carrier appetite 预筛**：基于 `client.industry` 列出该 NAICS 在 admitted market 常见的 carriers（不绑定具体 carrier，仅做集合）；这一步**只**给候选集合，不排名。
3. **Census 推导**：`censusHighlights` 缺聚合数 → 用提示词模板列在 RFP 附录里让客户补，不阻塞。
4. **撰写 RFP 全文**：按 12 节模板产出；语言走 `language`，默认 en-US。
5. **生成评估矩阵 CSV**：权重按 `preferences` 分配；矩阵只**留列头**，等 carrier 实际 bid 回来再填分数。
6. **落 JSON 状态**：给 `underwriting-market-match` 消费，方便后续 carrier 排序时引用同份 RFP 元数据。

## 规则

- RFP 全文必须**不出现**真实员工姓名、SSN、DOB；census 仅用聚合。
- 引用 ACA / ERISA / Section 125 等条款时**只引用章节号 + 一句中文/英文释义**，**不**写法律意见（具体法律问题留给客户法务 / `compliance-auditor`）。
- `complianceNotes` 列出州专项（如 CA / NY）→ RFP 第 10 节**必须**留该州专项小节，不允许跳过。
- 任何"保证 carrier 接受" / "保证特定保费"承诺**禁止**写入 RFP（合规硬约束）。
- `language=zh-CN` 时 RFP 全文用中文；如客户实际询价到美国 carrier，Cover Letter 提醒用双语递交。

## 依赖

- `compliance-guardrails`（撰写后产出检查 — 财务数字 / 承诺措辞 / 隐私数据）
- `the CRM`（如已有 census / 当前 plan 数据，从这里读现有 plan + loss ratio）
- `pdf` skill（生成 RFP PDF 交付件）
- `docx` skill（生成 carrier-side 可编辑 Word / Excel 评估矩阵）

## 何时用

- 新雇主客户需要多家 carrier 询价
- 续保前重新招标
- 需要标准化 census/plan design 提交包

## 合规与边界

- census 数据需雇主授权并脱敏；不对外泄露。
- 费率/福利为待报价，不承诺承保或价格。
- carrier 条款、网络与处方集以正式文件为准。

## 相关技能

- `benefits-renewal-strategy`：续保决策
- `benefits-employee-comms`：员工沟通
- `case-submission`：提交材料规范
