---
name: underwriting-decision-letter
version: 1.23.0
description: 承保决定信。承保结论（接受 / 附条件 / 拒保） + 风险点 → **3 版**核保决定信（accept / modified / decline），**每版出 2 个版本**（合规版 + 客情版）。触发词：核保决定、UW decision、accept、modified、declined、quote letter、declination letter。
---

# Underwriting Decision Letter

把承保结论转成客户能看懂 + 合规能过关的双轨决定信。一份事实 → **3 × 2 = 6 份产物**（3 个决定 × 2 个版本）。

## 输入

```json
{
  "submissionId": "string",
  "client": {
    "name": "string",
    "address": "string",
    "languagePreference": "en-US | zh-CN | es-MX"
  },
  "coverage": {
    "productLine": "string",
    "carrier": "string",
    "faceAmount": "number|null",
    "premiumAnnual": "number|null",
    "policyTerm": "number|null",
    "effectiveDate": "ISO8601|null"
  },
  "decision": "accept | modified | declined",
  "decisionDriver": {
    "primaryReason": "string",
    "supportingFactors": ["string"],
    "redFlagsResolved": ["string"],
    "redFlagsRemaining": ["string"]
  },
  "conditions": [
    { "type": "exclusion | rider | waitingPeriod | premiumLoading | reducedBenefit | other", "text": "string" }
  ],
  "appealWindowDays": "number (default 30)",
  "language": "en-US | zh-CN | es-MX"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `decision` | ✅ | 三选一，决定走哪份模板 |
| `coverage.carrier` | ✅ | 信抬头用它 |
| `decisionDriver.primaryReason` | ✅ | 用作决定信主段落的关键依据 |
| `conditions` | ❌ | `decision=modified` 时通常必填；其他可省 |
| `appealWindowDays` | ❌ | 默认 30；decline 必须 ≥ 30（合规硬约束） |
| `language` | ❌ | 默认 `en-US`；与 client.languagePreference 不同时给双版 |

## 输出：6 份产物

### 矩阵

| decision \ view | 合规版（regulator + formal） | 客情版（customer 友好） |
|---|---|---|
| `accept` | A-c · Accept Letter (Compliance) | A-x · Accept Letter (Customer) |
| `modified` | M-c · Modified Offer Letter (Compliance) | M-x · Modified Offer Letter (Customer) |
| `declined` | D-c · Decline Letter (Compliance) | D-x · Decline Letter (Customer) |

每份都必须过 `compliance-guardrails`——通过才出件，BLOCK 拦截并把违规条款告知 broker。

### 1A-c · Accept Letter (Compliance)

```markdown
# {carrier} — Underwriting Acceptance

**Date:** {ISO8601}
**Reference:** {submissionId}

Dear {clientName},

We are pleased to inform you that your application for {productLine} coverage
has been reviewed, and on {decisionDate} we have determined it meets our
underwriting criteria.

**Coverage terms**
- Product: {productLine}
- Face amount / Benefit: {faceAmount}
- Premium (annual): {premiumAnnual}
- Effective date: {effectiveDate}
- Policy term: {policyTerm}

**Basis of decision**

This decision is based on the information provided in your application
of {applicationDate}, including your statements regarding {decisionDriver.primaryReason}.
All material representations relied upon are retained in our underwriting file.

**Conditions & representations**

[List any conditions — for accept, usually empty or "standard conditions only"]
{If empty: "Standard issue conditions apply per policy form."}

**Right to review**

You may request a review within {appealWindowDays} days of this notice by
contacting our underwriting services using the reference above.

Sincerely,
{carrier} Underwriting
```

### 1A-x · Accept Letter (Customer)

**与 1A-c 区别**：
- **不**列具体 underwriting basis（避免给客户反向 engineering 提示）
- **突出**：下一步动作（签合同 / 付款方式 / 保单生效倒计时）
- **语气**：warm + 直接，去掉法律套语

### 1M-c · Modified Offer Letter (Compliance)

```markdown
# {carrier} — Underwriting Decision: Modified Offer

**Date:** {ISO8601}
**Reference:** {submissionId}

Dear {clientName},

Thank you for your application for {productLine} coverage. After
underwriting review completed on {decisionDate}, we are able to extend
an offer subject to the modifications listed below.

**Offer summary**
- Product: {productLine}
- Face amount: {faceAmount}    {if reduced: "reduced from {requested} requested"}
- Premium (annual): {premiumAnnual}
- Effective date: {effectiveDate}

**Modifications**

{for each condition:
  - **{condition.type}** — {condition.text}
}

**Basis for offer**

The modifications reflect our standard underwriting assessment based on
{decisionDriver.primaryReason} and any supporting factors in your file.

**Right to review**

You have {appealWindowDays} days from this notice to:
(i) accept this offer,
(ii) decline and request reconsideration, or
(iii) submit additional information for a new review.

Sincerely,
{carrier} Underwriting
```

### 1M-x · Modified Offer Letter (Customer)

**与 1M-c 区别**：
- 用通俗语言解释"这意味着什么"（如：deductible 增加 → 实际看医生自付部分增加多少）
- 三个选项（接受 / 拒绝 / 补料）分开列给客户
- **不**列 underwriting basis（合规版的那部分）

### 1D-c · Decline Letter (Compliance)

```markdown
# {carrier} — Underwriting Decision: Decline

**Date:** {ISO8601}
**Reference:** {submissionId}

Dear {clientName},

Following underwriting review completed on {decisionDate}, we regret to
inform you that we are unable to extend an offer of {productLine} coverage
at this time.

**Reason**

The decision is based on the following underwriting considerations:

{decisionDriver.primaryReason}
{supportingFactors as bullets}

**Right to appeal and additional information**

You have the right to:
1. **Appeal** this decision within {appealWindowDays} days from this notice.
   To appeal, submit a written request to the address below with any
   additional medical or financial information you wish considered.
2. **Request an independent review** through your state's department of
   insurance (contact information provided as required by state regulation).
3. **Authorise** a representative to act on your behalf with written consent.

**Non-discrimination statement**

This decision is based solely on underwriting criteria applied uniformly
and does not constitute discrimination on the basis of race, color,
national origin, sex, religion, age, disability, sexual orientation,
gender identity, genetic information, or any other class protected by
applicable law.

**Retention of records**

Your application and supporting information will be retained in our
underwriting file for {retentionYears, default 7} years from the date
of this notice.

Sincerely,
{carrier} Underwriting
```

**合规硬约束**：
- `appealWindowDays ≥ 30`，否则直接拦截 + 标 BLOCK
- 必须含 `Non-discrimination statement`（联邦 + 州双轨）
- 必须**仅以 underwriting 因素**叙述原因，**绝不**说"we suspect you" / "we believe you misrepresented"
- 必须保 appeal 路径 + 监管部门联系方式

### 1D-x · Decline Letter (Customer)

**与 1D-c 区别**：
- **不**复述 underwriting 详细 basis（合规版的那部分）
- **突出**：可走的三个选项（申诉 / 补料 / 州监管）；不夸张也不劝服
- 语气**克制**（克制 ≠ 冷漠；先承认情绪再讲程序）
- "我们" 改成 carrier 名（不直说"我们认为你..."）

### 2. JSON 状态

```json
{
  "decisionId": "string",
  "submissionId": "string",
  "decision": "accept | modified | declined",
  "versions": [
    {
      "versionId": "A-c | A-x | M-c | M-x | D-c | D-x",
      "purpose": "compliance | customer",
      "language": "en-US | zh-CN | es-MX",
      "complianceCheck": {
        "result": "PASS | MODIFY | BLOCK",
        "triggerRules": ["string"],
        "explanation": "string"
      },
      "contentPath": "string (template path or id)"
    }
  ],
  "appealWindowDays": "number",
  "generatedAt": "ISO8601"
}
```

## 多语言版

- 客户语言偏好 → 出该语言版 A-x / M-x / D-x；
- 监管 / 内部归档 → 默认出 en-US 版的 A-c / M-c / D-c；
- `language="zh-CN"` 且 client 在加州 / 纽约 → 同时给 en-US 监管版（NY/CA 监管要求英文归档）。
- 双语输出**不**做"每个版本两份语言"，而是 "监管版 + 客户版各 1 份"。

## 合规护栏（核心依赖 `compliance-guardrails`）

每份产物**强制过 compliance-guardrails**：

```
A-c / M-c / D-c   → 完整规则集（regulator-mode）
A-x / M-x / D-x   → 客户可见子集：禁用"我行我素"建议、禁用绝对承诺、必须 mention appeal 时仍正确
```

### 必须 PASS 才出的硬规则

- D-c 任何 "永远不会再受理"/"从此结束" 等夸张性陈述 → **BLOCK**
- 任一版本写到 "we believe you lied" / "we suspect fraud" 等指控 → **BLOCK**
- 任一版本泄露其他申请人信息 / 比较 → **BLOCK**
- D-c 缺失 appeal path / 监管路径 → **BLOCK**
- M-c 缺 modification list 的条件清单 → **MODIFY**（自动加白）
- 任一版本提到具体 medical condition 而不是 underwriting class → **MODIFY**
- A-x / M-x / D-x 写"100% covered" / "guaranteed acceptance" / "no exam needed" → **BLOCK**

### PASS / MODIFY / BLOCK 三种结果

- **PASS**：原样输出
- **MODIFY**：自动改写，输出改后版本并解释改动（如"我们将 'you lied' 改为 'based on application of underwriting criteria'"）
- **BLOCK**：拒绝出件，把违规条款 + 替代措辞建议给 broker，让 broker 决定是否人工改稿

## 流程

1. **校验输入**：缺 `decision` / `coverage.carrier` → 不出件，要求补。
2. **决定模板拼装**：根据 `decision` 选其中一组（A / M / D），每组**一定**出 2 份。
3. **首版草稿（中性）**：用事实字段填，**先**出 neutrally-phrased 版本（tone 不预设）。
4. **按 `viewer` 调版本**：
   - `compliance` 视角 → 补全 underwriting basis + Non-discrimination statement + 监管引用
   - `customer` 视角 → 用通俗语言 + 突出客户可走的动作
5. **过 compliance-guardrails**：6 份都过；PASS / MODIFY 走；BLOCK 标出 + 等 broker 决定。
6. **多语言**：按 `language` 派生；术语表（见下）保术语不飘移。
7. **落 JSON 状态**：每份带 `complianceCheck` 子对象（结果 + 触发规则 + 解释）。

## 规则

- **决定一旦发出后不可改 primary reason**：除非 broker 出新证据，**不可以**在 D-x 上改动 decisionDriver.primaryReason 的措辞；只允许在合规 review 阶段调整语气与法律条款。
- **decline 必须保 30 天申诉期**：appealWindowDays < 30 → BLOCK，不出件。
- **不在客户版写"我们怀疑"**：所有"we believe" / "we suspect" 措辞仅合规版允许，客户版禁用。
- **不混通道**：本 skill **不**与 `claims-settlement-narrative` 共享模板——后者是理赔语境（decision 后跟结案动作），本 skill 是承保语境（decision 是入场动作）。
- **dual versioning 必出**：哪怕 broker 只想看客户版（或合规版），6 份都生成；输出选不选是 broker 的事。

## 依赖

- `compliance-guardrails`（**核心**：每份产物过一遍）
- `underwriting-risk-questionnaire`（上游 primary reason 来源）
- `underwriting-market-match`（carrier 抬头 + tier 信息）
- `heysen-state-compliance`（state 监管引用、申诉路径、retention 要求）
- `claims-settlement-narrative`（风格对齐 — 客户共情先行的语气借用，本 skill 不复用其模板）
- `pdf` skill（生成最终 PDF 信函附件）
- `internal-comms`（decline 信发出后，内部归档走另一通道，不与客户可见版混）

## 何时用

- carrier 给出接受/附条件/拒保结论
- 需要向客户解释核保结果
- 需要向 carrier 申诉或补充材料

## 合规与边界

- 不改变/曲解 carrier 结论；原文引用关键条款。
- 不承诺"再申请一定通过"；申诉需新证据。
- 客户沟通留痕；拒保信不得含歧视性表述。

## 相关技能

- `underwriting-market-match`：换 carrier
- `advanced-underwriting-negotiation`：谈判/申诉
- `compliance-auditor`：披露检查
