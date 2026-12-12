---
name: underwriting-market-match
version: 1.28.0
description: 承保市场匹配。风险画像 + 客户偏好 → 调 the policy portal portal / E&S market 候选 carriers → 排序 + 对比表 + 转介理由。触发词：market match、carrier match、放置市场、admitted vs E&S、carrier ranking、market fit。. Also covers impaired health, diabetes, hypertension, carrier matching, underwriting guideline. Also covers diabetes, high blood pressure, lenient underwriting, submit application.
---

# Underwriting Market Match

把承保风险评分 + 客户偏好，转成「**应该把这些候选 carriers 投给谁、为什么、转介理由怎么讲**」的市场匹配清单。**核心依赖 the policy portal portal**（upstream `underwriting-risk-questionnaire` 给评分，本 skill 给 carriers）。

## 输入

```json
{
  "submissionId": "string (来自 upstream underwriting-risk-questionnaire)",
  "risk": {
    "score": "number (0-100)",
    "tier": "preferred | standard | substandard | declined | uninsurable",
    "redFlags": ["string"],
    "missingFields": ["string"]
  },
  "coverage": {
    "productLine": "string",
    "faceAmount": "number|null",
    "policyTerm": "number|null"
  },
  "applicant": {
    "state": "string (USPS)",
    "occupation": "string|null",
    "smokerStatus": "string|null"
  },
  "preferences": {
    "maxPremiums": "number|null",
    "ratingRegion": "US | US-TX | US-CA | US-NY | ...",
    "carrierTierPreference": "admitted-only | admitted-preferred | E&S-acceptable | surplus-only | captive",
    "excludedCarriers": ["string"]
  },
  "marketChannels": ["the policy portal", "the CRM-aggregators", "manual-reference"],
  "language": "en-US | zh-CN"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `risk.score` + `risk.tier` | ✅ | 上游评分；本 skill 不重算 |
| `coverage.productLine` | ✅ | 决定 carriers 池 |
| `applicant.state` | ✅ | 决定 admitted-only 还是允许 E&S |
| `preferences.carrierTierPreference` | ❌ | 默认 `admitted-preferred` |
| `marketChannels` | ❌ | 默认 `["the policy portal"]` |
| `language` | ❌ | 默认 `en-US` |

## 输出

### 1. Carrier 排序（Markdown，含 reasoning）

```markdown
# Market Match · {submissionId}

> Product: {productLine} | State: {state} | Risk tier: {tier}
> Risk score: {risk.score}/100 | Effective tier preference: {effectiveTier}
> Generated at: {generatedAt}

## Carriers (ranked)

### #1 — {carrierName} ({segmentLabel: admitted | E&S | surplus})
- **Match confidence**: {high | medium | low}
- **Why top choice**: 2-3 bullets keyed to risk + state + productLine
- **Premium range**: ${lo} – ${hi} (driven by quoted-rate-spread; placeholder when no quote yet)
- **Appetite tags**: {occupationFlagsSupported} | {geographyCoverageState} | {amountMin}-{amountMax}
- **Action**: {submit | request-quote | fallback}

### #2 — {carrierName} ...
### #3 — {carrierName} ...

## What we deliberately excluded

- {carrierName} — reason (appetite mismatch / poor fit / not used in this segment)
- ...

## E&S / Surplus recommendation

{If risk.tier ∈ {substandard, declined-likely} OR needs high-risk occupation:
  Recommend {surplusLineBroker} per {state} surplus lines regulations; required binder docs: {list}.
}
{Else: Not applicable — recommend admitted.}

## Direct submission packet

When ready to submit, attach:
1. ACORD application form
2. Risk questionnaire output (from underwriting-risk-questionnaire)
3. Loss runs (5-year)
4. {productLine-specific docs}
```

### 2. 对比表（Markdown）

```markdown
| Rank | Carrier | Segment | Appetite (state) | Appetite (occupation) | Amount limits | Premium range | Speed to quote | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | {carrier} | admitted | ✅ {state} | ✅ matches | {min}-{max} | ${lo}-${hi} | fast | best fit |
| 2 | {carrier} | E&S | ✅ | ⚠️ conditional | {min}-{max} | ${lo}-${hi} | medium | if price matters most |
| 3 | {carrier} | admitted | ❌ excludes {state} | ✅ | ... | ... | ... | exclude |
```

- **Segment**：admitted / E&S / surplus / captive
- **Appetite (state)**：✅ / ⚠️ conditional / ❌ excludes
- **Appetite (occupation)**：✅ / ⚠️ conditional / ❌ excludes
- **Amount limits**：min / max faceAmount 该 carrier 愿意接受
- **Speed to quote**：fast(≤ 7d) / medium(8-21d) / slow(> 21d)

### 3. 转介话术（Talking Points，对经纪）

```markdown
## 转介给 {carrier} 的理由（给经纪人 / 直客）

- 他们的 appetite 与本案最匹配：{state + occupation + amount}
- 他们的 severity rating 在我们见过的同类案件中 ... （这是经验值，不是 carrier 官方）
- 他们的 service team 在 ... 区域有 distribution（仅当可验证时）

## 转介前要准备

- 优先 risk questionnaire 这份作为单 source of truth
- 缺项先补：{missingFields}
- 红 flag 必须主动披露：{redFlags} —— **不**让 carrier 在 submission 后才发现
- 提交后 expected time-to-decision: {days} 天
```

### 4. JSON 状态（下游 / persistence）

```json
{
  "matchId": "string",
  "submissionId": "string",
  "rankedCarriers": [
    {
      "rank": "number",
      "name": "string",
      "segment": "admitted | E&S | surplus | captive",
      "matchConfidence": "high | medium | low",
      "appetiteState": "ok | conditional | exclude",
      "appetiteOccupation": "ok | conditional | exclude | unknown",
      "amountMin": "number|null",
      "amountMax": "number|null",
      "premiumRange": { "lo": "number", "hi": "number", "currency": "USD" },
      "speed": "fast | medium | slow",
      "action": "submit | request-quote | fallback",
      "source": "the policy portal | the CRM-aggregators | manual-reference",
      "lastSeenQuoteAt": "ISO8601|null"
    }
  ],
  "excluded": [
    { "name": "string", "reason": "string" }
  ],
  "needsESurplus": "bool",
  "recommendedSurplusBroker": "string|null",
  "premiumRangeSummary": { "lo": "number", "hi": "number", "currency": "USD" },
  "dataFreshness": "fresh | stale | cached",
  "generatedAt": "ISO8601",
  "language": "en-US | zh-CN"
}
```

## the policy portal portal 集成（核心依赖）

### 调用模式

```
Step 1: 拿 risk score + tier + redFlags + missingFields
Step 2: 调 the policy portal
        - 若 the policy portal 在 authenticated session（Kevin 已登录）→ 走 portal DataTable 抓 carriers × productLine × state × amount range
        - 否则 → 退回 the policy portal ops 的 cached carriers table（按时效性标注 dataFreshness）
Step 3: 把 carriers 表与 risk profile 双向过滤
        - 在 appetites 中筛查 state / occupation / amount
        - 在 excludedCarriers 列表里剔除偏好 carrier
        - 用 risk.tier 切 admitted vs E&S
Step 4: 排序：综合 confidence × premium_range × speed
Step 5: 写对比表 + JSON 状态
```

### the policy portal portal 失败处理

- **Auth0 expired**：the policy portal 现有 workarounds（Kevin 在 browser 手输 / osascript 拉前台 / DevTools token paste）— 本 skill **不**自己改 portal auth，把 instructions 转给 client 操作者。
- **DataTable 抓取失败**：捕获 error message，记 JSON `dataFreshness = stale`，但**不**阻断——退回 cached carriers + 标 stale。
- **完全不可用**：标 `dataFreshness = unavailable`，carrier list 显示"参考性，需另询";**不**给"top 3"以免误投。

### the CRM-aggregators（次级）

`the policy portal` 不可用时，使用 `the CRM-aggregators`（如有的多-carrier 询价接口）；
若都没有，使用 `manual-reference`（已知 carrier table），并**强提示** broker 这些数据时效性差。

## 流程

1. **校验输入**：缺 `risk.score` 或 `coverage.productLine` → 强制要求重跑上游 questionnaire，**不**输出 carrier 列表。
2. **Tier 决定市场通道**：
   - `tier ∈ {preferred, standard}` → 以 admitted 为主
   - `substandard` → admitted 优先 + 至少 1 个 E&S 备份
   - `declined-likely` / `uninsurable` → 强制 E&S / surplus，建议 surplus broker 转介
3. **the policy portal portal 调用**：按上面 the policy portal portal 集成走。
4. **Carrier 排序**：按 match confidence × premium range × speed 给分；同分按历史客户体验（best-effort）tiebreak。
5. **生成对比表**：固定 schema；不允许跳列。
6. **生成转介话术**：每条 carrier 单独成段；**不**拼稿。
7. **JSON 落档**：保 status / data freshness / 候选 + 排除；等待 broker 投递后回填。

## 规则

- **风险评分 ≥ 76** → 必给 surplus broker 选项；**禁止**只列 admitted carriers。
- **未报价前** → premium range 给" ${lo} – ${hi} 区间" 给**示例**对照（如 "类比方案 (benchmark) seen in recent the policy portal quotes for similar profiles"），**禁止**说"这是 X carrier 的精确报价"。
- **state-file 风控**：`applicant.state` 是受 the policy portal 监管地图特别关注州（如 NY / CA / FL）→ 在对比表加 column "State File Required" (yes/no)，避免 broker 因合规漏报被退件。
- **不在本 skill 出 final underwriting 决定**：候选 carriers 只代表"市场可能感兴趣"，**不等同于** accept；broker 必须按 carrier 实批结果决定。
- **时间敏感性**：列在 the policy portal portal 的 appetite 表可能过时；JSON 必须 `dataFreshness`，UI 可视化"距最后询价 X 天"。

## 依赖

- `the policy portal`（**核心**：carrier 候选池 + appetite 表）
- `the policy portal`（portal ops / 缓存表 / 失败回退）
- `the CRM`（读 applicant 历史 / carrier 偏好）
- `underwriting-risk-questionnaire`（上游 risk score + red flags + missing fields）
- `heysen-state-compliance`（state-specific admitted / surplus 要求）
- `compliance-guardrails`（生成后合规审查 — 禁止"保证 carrier 接受"承诺）

## 何时用

- 客户风险/保额确定后，选择 1–2 家 carrier
- 被一家拒保/加费后寻找替代
- 需要平衡核保宽松度、速度与佣金

## 合规与边界

- 不做 carrier 排名承诺；匹配依据需可解释。
- 不因佣金高低牺牲客户利益（Reg BI/适当性）。
- carrier 规则会变化，提交前核对最新指南。

## 相关技能

- `underwriting-risk-questionnaire`：风险输入
- `impaired-risk-underwriting`：异常风险
- `case-submission`：提交材料
- `heysen-state-compliance`：州规则
