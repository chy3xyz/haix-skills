---
name: underwriting-risk-questionnaire
version: 1.25.0
description: 团体 / 个人险承保风险问卷。按险种 / 额度 / 职业动态产出定制问卷 + 风险评分（0-100）。触发词：risk questionnaire、问卷、风险评分、underwriting intake、submission questionnaire、UW 问卷。
---

# Underwriting Risk Questionnaire

把「我要给一个客户做核保」转成 carrier underwriting 能直接批阅的**定制风险问卷 + 风险评分**。问卷按险种 / 额度 / 职业动态拼装，最后落一个综合 risk score 给下游 market-match 做候选 carrier 排序。

## 输入

```json
{
  "client": {
    "id": "string|null",
    "name": "string",
    "industry": "string (NAICS)",
    "headcount": "number|null",
    "revenueAnnual": "number|null",
    "yearsInBusiness": "number|null"
  },
  "applicant": {
    "age": "number",
    "gender": "M | F | X",
    "state": "string (USPS)",
    "occupation": "string (SOC 优先)",
    "smokerStatus": "never | former | current"
  },
  "coverage": {
    "productLine": "term-life | whole-life | iul | disability | group-medical | group-dental | group-life | commercial-package | commercial-auto | workers-comp | other",
    "faceAmount": "number|null",
    "incomeMultiple": "number|null",
    "policyTerm": "number|null (years)"
  },
  "existingCoverage": [
    {
      "carrier": "string",
      "productLine": "string",
      "faceAmount": "number",
      "effectiveDate": "ISO8601"
    }
  ],
  "language": "en-US | zh-CN"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `coverage.productLine` | ✅ | 决定问卷"险种层"内容；是组合的核心开关 |
| `applicant.age` + `state` | ✅ | 决定问卷"个人 / 地理层"内容 |
| `applicant.occupation` | ✅（life/disability）| life / disability 必填，决定"职业风险层"内容 |
| `coverage.faceAmount` | ❌ | 缺时按"健康问卷"档生成；终端填问卷时回填 |
| `language` | ❌ | 默认 `en-US` |

## 输出：3 份产物

### 1. 定制问卷（主产物 · Markdown）

按"层"拼装，每层独立开关 + 触发条件：

```
Layer 0 · Base Identification（永远启用）
Layer 1 · Product Specific（按 productLine）
Layer 2 · Amount / Schedule（按 faceAmount / policyTerm）
Layer 3 · Occupational（life / disability 类，按 occupation）
Layer 4 · Geographic / Climate（按 state）
Layer 5 · Lifestyle / Avocation（life 类，按 amount ≥ $1M）
Layer 6 · Financial Underwriting（life 类，按 amount ≥ $500K）
Layer 7 · Group Census（group-medical / group-dental / group-life）
Layer 8 · Commercial Risk（commercial-package / -auto / workers-comp）
Layer 9 · Existing Coverage / Replacement（任何有 existingCoverage 记录时）
```

#### Layer 1 — Product Specific 开关

| productLine | 启用 layer |
|---|---|
| `term-life` / `whole-life` / `iul` | 1a Life Medical History |
| `disability` (STD / LTD) | 1b Disability Income History |
| `group-medical` | 1c Group Health & Compliance |
| `group-dental` | 1d Group Dental Program |
| `group-life` | 1e Group Life Schedule |
| `commercial-package` | 1f Commercial Property Schedule |
| `commercial-auto` | 1g Commercial Auto Schedule |
| `workers-comp` | 1h Workers Comp Payroll |

#### Layer 5 — Lifestyle（life 类 amount ≥ $1M）

- Aviation exposure（私 / 商用 / 教练员）
- Aviation / pilot certificate（yes / no, hrs/year）
- Aviation passenger（≥ 250 hrs/year?）
- Motor vehicle violations (MVR)
- Hazardous sports (racing, skydiving, scuba > 100ft)
- Foreign travel（年度海外天数 ≥ 30）
- Substance use history (within 5y)
- Alcohol consumption（周均杯数）

#### Layer 6 — Financial（life 类 amount ≥ $500K）

- Earned income source（employment / self-employed / passive）
- Net worth bracket（>$1M / $500K-$1M / <$500K）
- Liquidity（cash + marketable securities）
- Bankruptcy history
- Outstanding loans against this policy（intent for replacement？）

#### Layer 8 — Commercial Risk（commercial-*）

- Operations description（≥ 80 词）
- Locations list（geographic spread）
- Property TIV（Total Insurable Value）
- Prior loss runs（5 年）
- Catastrophe exposure（wind / hail / flood / quake / brushfire zone）
- Safety program / OSHA recordables
- Vehicles owned / hired / non-owned（commercial-auto）
- Payroll by class code（workers-comp）
- Cyber exposure awareness（commercial-package）

### 2. 风险评分（0-100 + 维度细分）

```json
{
  "riskScore": {
    "overall": "number (0-100, 越高越 risk)",
    "tier": "preferred | standard | substandard | declined | uninsurable",
    "dimensions": {
      "mortality": "number",
      "morbidity": "number",
      "occupational": "number",
      "lifestyle": "number",
      "geographic": "number",
      "financial": "number",
      "groupCensus": "number|null",
      "commercialExposure": "number|null",
      "replacementConcern": "number|null"
    },
    "redFlags": [
      { "code": "string", "severity": "low | medium | high", "message": "string" }
    ],
    "missingFields": [ "string" ],
    "scoringRubricVersion": "v1"
  }
}
```

**风险评分规则（首版 v1）**：

- **维度加权**：`overall = Σ (dimension × weight)`，weight 依 productLine 切换：
  - life：`{mortality 0.35, morbidity 0.15, occupational 0.20, lifestyle 0.10, geographic 0.05, financial 0.10, replacement 0.05}`
  - disability：`{morbidity 0.40, occupational 0.30, lifestyle 0.10, geographic 0.05, financial 0.10, replacement 0.05}`
  - group-medical：`{groupCensus 0.55, geographic 0.10, commercialExposure 0.20, financial 0.15}`
  - commercial-*：`{commercialExposure 0.60, geographic 0.20, financial 0.20}`
- **维度内基线**：每维 0-100，未提供数据 → 该维度默认 50（中位）+ `missingFields` 累加
- **Tier 映射**：
  - `0-25` → preferred
  - `26-50` → standard
  - `51-75` → substandard
  - `76-90` → declined-likely
  - `91-100` → uninsurable（自动标 red flag）
- **红黄绿灯**：
  - 任一维度 ≥ 80 → 至少 1 个 high 红 flag
  - 维度 ≥ 60 → medium 红 flag
  - 缺失关键字段（occupation / smokerStatus / state）→ 所有维度默认 50 + 标 "incomplete-intake" 红 flag

### 3. JSON 状态（下游 `underwriting-market-match` 用）

```json
{
  "submissionId": "string",
  "clientName": "string",
  "productLine": "string",
  "riskScore": "number",
  "tier": "preferred | standard | substandard | declined | uninsurable",
  "layersEngaged": ["string"],
  "redFlags": ["string"],
  "missingFields": ["string"],
  "faceAmount": "number|null",
  "state": "string",
  "language": "en-US | zh-CN",
  "generatedAt": "ISO8601"
}
```

## 流程

1. **校验输入**：缺 `coverage.productLine` → 强制停下，要求调用方补。
2. **layer 拼装**：按上面开关表逐层决定**启用** / **跳过**；每层独立生成 markdown block。
3. **数据回填**：从 the CRM/the policy portal 调 applicant 既有信息（age / state / smokerStatus / occupation / existing policies）回填空字段；没数据则保留 `[待回填]` 占位，标 `missingFields`。
4. **问卷输出**：把所有层按顺序拼成一份 markdown，并明确分节，便于打印 / 转化 PDF。
5. **风险评分**：按 productLine 切权重，逐维度评估；总览 + tier。
6. **红黄绿灯**：每条 red flag 必须有 `code` + `severity` + `message`；保留空数组写法。
7. **落 JSON 状态**：给 `underwriting-market-match` 消费；至少包含 `tier` + `redFlags` + `missingFields`。

## 规则

- **PHI 隔离**：问卷内容**仅**写到 markdown / JSON，不写真实姓名 / SSN / DOB；用 `applicant.id` 引用。
- **问句语气**：all questions stay neutral（"Do you currently use tobacco products?"，**不**写 "Have you ever lied about..."）。
- **decline 不在问卷流程**：问卷阶段**不做**最终核保拒保判断；评分 ≥ 76 → 提示给 broker"建议走 E&S"，并不在问卷上落 "DECLINED" 字样。
- **多州合规**：`state` 触发时按 `heysen-state-compliance` 模块调州专项额外问句（如 NY 外州人员比例 / CA 女性健康专项 / FL hurricane exposure）。
- **替换条款警示**：`existingCoverage` 内任何 faceAmount > 1 个 productLine **且** 新 coverage 同 productLine → 自动加 replacement concern 红 flag，避免无意间诱导性替换（合规）。
- **语言**：所有问句翻译到目标语言后必须保持等价；术语不允许"扩译"，如 "MVR" 不译成"机动车记录"再换说法。

## 依赖

- `the CRM`（读 applicant 既有数据 / 现有保单 / 客户偏好）
- `heysen-acord-forms`（结构化 ACORD 表单联动，Intake → ACORD）
- `heysen-state-compliance`（state 专项叠加问句）
- `heysen-risk-assessment`（同源评分规则，对齐暴露评估）
- `compliance-guardrails`（生成后合规审查，避免诱导 / 歧义问句）

## 何时用

- 正式提交 carrier 前做预核保
- 客户健康/职业/爱好存在风险点
- 需要判断走标准体、加费还是 informal inquiry

## 合规与边界

- 不承诺承保结论；以 carrier 核保为准。
- 健康告知必须由客户如实回答，agent 不代答/不引导隐瞒。
- HIPAA 授权齐全；病历仅用于核保。

## 相关技能

- `underwriting-market-match`：选 carrier
- `impaired-risk-underwriting`：健康异常处理
- `case-submission`：正式提交
- `heysen-risk-assessment`：风险问卷
