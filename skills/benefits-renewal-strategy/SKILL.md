---
name: benefits-renewal-strategy
version: 1.24.0
description: 团体福利续保策略。当前 plan + 续保日期 + 理赔历史 + 利用率 → 输出续保建议（保/调/换）+ 对客话术 + 与原 carrier 谈判话术。触发词：续保、renewal、carrier change、switch carrier、negotiate、loss ratio。
---

# Benefits Renewal Strategy

把一份续保资料转成「该不该续、调什么、还是该换 carrier」三选一的决策包，并附**两套话术**：一套对外给客户、一套对内给 carrier 谈判。

## 输入

```json
{
  "client": {
    "name": "string",
    "effectiveDate": "ISO8601",
    "expirationDate": "ISO8601",
    "headcount": "number"
  },
  "currentPlan": {
    "carrier": "string",
    "lines": ["medical | dental | vision | life | std | ltd"],
    "ratingMethod": "community | experience | blended | manual",
    "currentPEPM": "number",
    "priorPEPM": "number",
    "currentPremium": "number",
    "minimumRequiredParticipationPct": "number (0-1)"
  },
  "experience": {
    "lossRatioCurrent": "number (0-1)",
    "lossRatioPrior": "number (0-1)",
    "lossRatio2yrAvg": "number (0-1)",
    "largeClaimsCount": "number",
    "stopLossAttachment": "number"
  },
    "utilization": {
      "preventiveVisitRate": "number (0-1)",
      "erVisitRate": "number (per 1k member-month)",
      "genericDrugRate": "number (0-1)",
      "chronicPrevalence": "number (0-1)"
    },
  "marketSignals": {
    "competitorQuotesCount": "number",
    "competitorQuoteLow": "number|null",
    "competitorQuoteAvg": "number|null"
  },
  "language": "zh-CN | en-US"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `client.expirationDate` | ✅ | 决定策略窗口；离到期 < 30 天 → 强提示「需立即开 RFP」 |
| `currentPlan.lines` | ✅ | 至少 1 条；每条独立评估 |
| `experience.lossRatioCurrent` | ❌ | 缺失 → 退回只基于 PEPM trend 的简化建议 |
| `marketSignals.competitorQuotesCount` | ❌ | 0 → 策略附「强烈建议同步 RFP」 |
| `language` | ❌ | 默认 `en-US` |

## 输出

### 1. 决策摘要（Markdown）

```markdown
# Renewal Decision · {clientName}

> Effective: {effectiveDate} | Lines: {lines} | Carrier: {carrier}
> Decision deadline: {deadline}

## 推荐结论

**{renew | adjust | switch}** — confidence **{high | medium | low}**

理由（≤3 条 bullets）：
- ① ...
- ② ...

## 三档完整分析

### A. 续保 Renew（同 carrier）
- 预期 PEPM 区间：{low – high}
- 优势 / 风险：...
- 适用条件：...

### B. 调整 Adjust（同 carrier + plan design 改）
- 预期 PEPM 区间：{low – high}
- 可调维度：deductible / OOP max / copay / coinsurance / Rx tier / network
- 适用条件：...

### C. 换 carrier Switch
- 候选 carriers：{基于 marketSignals 与 client.industry 给出 3-5 个不绑定的方向}
- 实施时间线：...
- 适用条件：...

## 关键风险

- 🔴 ...
- 🟡 ...
- 🟢 ...
```

### 2. 量化模拟表

```markdown
| 场景 | PEPM | Premium Annual | Loss Ratio | Δ vs Current | 风险等级 |
|---|---|---|---|---|---|
| A · Renew | ... | ... | ... | ... | ... |
| B · Adjust | ... | ... | ... | ... | ... |
| C · Switch | ... | ... | ... | ... | ... |
```

公式（在表格上方的脚注）：

```
新 PEPM  = 现 PEPM × (1 + carrier 续涨幅) × (1 - design 调整系数)
新 Premium = 新 PEPM × 12 × 投保人头数
Loss Ratio = 推算赔付 / Premium
```

### 3. 对客话术（Talking Points · 客户可见）

**语气配置**：`formal`（给 broker 统一对外）/ `casual`（客户经理私下对齐）

```json
{
  "audience": "customer_broker_face",
  "tone": "formal | casual",
  "length": "short | medium | long",
  "openEnrollmentImplication": "yes | no"
}
```

要点：
- 先**确认共识**：你说"理赔近期有一点波动，我们一起想想怎么安排更稳"—— 不直接抛数字结论
- 中段**两档选项**告诉客户：原 plan 续保 vs 调整 plan（不要一次给三档，避免客户被淹没）
- 决策时间表：「我们需要在 X 月 X 日前给 carrier 反馈，避免 late 续保延期」
- 升档 hook：`complexity > threshold → 触发 全息客户规划流程`

### 4. 对 carrier 谈判话术（Negotiation Script · 内部用）

```markdown
## 谈判目标
- ...

## 关键 lever
- ❶ Loss ratio 一栏（如 ... ）
- ❷ Volume commitment（连续续保承诺）
- ❸ Plan design 微调（deductible / OOP max 上调 10%）
- ❹ Multi-line bundle（如把 dental 绑进去谈折扣）

## 备选 carrier 提到话术
- "我们同时在做 mid-market 询价，希望贵方给到 best-and-final"
- "我们现有 plan 不调，你们 final 价高于 X 的话我们需要切到 RFP 流程"

## 不可让步项 / bottom line
- ...
```

### 5. JSON 状态（下游 `crm-full-sop` / `全息客户规划流程` 用）

```json
{
  "renewalId": "string",
  "clientName": "string",
  "expirationDate": "ISO8601",
  "decisionDeadline": "ISO8601",
  "recommended": "renew | adjust | switch",
  "confidence": "high | medium | low",
  "scenarios": [
    { "name": "renew | adjust | switch", "expectedPEPM": "number", "premiumAnnual": "number", "risks": ["string"] }
  ],
  "keyRisks": [ { "code": "string", "severity": "low | medium | high", "message": "string" } ],
  "recommendedNextSteps": ["string"],
  "complianceFlags": ["string"],
  "generatedAt": "ISO8601"
}
```

## 决策规则

| 输入信号 | 命中 → 推荐 |
|---|---|
| 续涨幅 > 12% **且** loss ratio 2yr < 0.70 **且** 无 competitor quote | `renew`（议价空间小，risk 良好） |
| 续涨幅 > 12% **且** loss ratio 2yr > 0.85 **且** 有 competitor quote 平均低 8% 以上 | `switch` |
| 续涨幅 6-12% **且** utilization OK **且** 无 catastrophic claim | `adjust`（同 carrier 微调 plan 设计） |
| Loss ratio 2yr > 0.95 **且** large claims > 2 **且** stop loss 接近 attachment | `switch`（强推荐走 E&S / self-funded 评估） |
| 到期 < 30 天 + 仍未做 RFP | **强制** 在风险段标记 RED："剩余窗口不足，需立即行动" |
| `marketSignals.competitorQuotesCount = 0` | 风险段加 AMBER："未询价，决策风险偏高" |

**规则严格单调**：上面规则按优先级匹配，命中即采用；**不堆叠**结论。

## 流程

1. **校验输入**：缺关键字段 → 给 `recommendedNextSteps` 列出补字段清单；**不**编造数字。
2. **解析现有 plan 历史**：调 `the CRM` / the policy portalP 拿 last 3 年 PEPM / loss ratio；数据缺时退回输入字段。
3. **三档量化**：用脚注公式 + 输入数据推算每档预期 PEPM；不确定的值显示为**区间**而非单点。
4. **决策推荐**：走决策规则表，输出 `renew | adjust | switch` + `confidence`。
5. **生成话术**：同时给对外 + 对内两版；对内版含"对 carrier 提到 best-and-final"等可执行 lever。
6. **合规检查**：跑 `compliance-guardrails`——任何"保证 PEPM" / "保证 carrier 接受" 字样拦截。

## 规则

- 三档预期 PEPM 用**区间**表达（如 `$420 – $460`），不用**单点**承诺；carrier 实际报价前**禁止**单点。
- 对客话术里**不**写"我们要换 carrier"（除非已最终决定 `switch`）；提前泄露会让 broker 失去谈判 lever。
- 真实 loss ratio 数据来自 the CRM/the policy portal；本 skill **不**编造任何具体数字，仅做 ± 推算与场景化表达。
- 任何"保证通过 / 100% 锁定" 语句**禁止**写入对客话术。
- `language=zh-CN` 时对客话术默认中文；谈判话术可保留英文模板。

## 依赖

- `the CRM`（读现有 plan、续保历史、loss runs）
- `the policy portal`（the policy portal 续保报价 / commission 数据）
- `benefits-rfp-composer`（如策略触发 switch / adjust，需走新 RFP）
- `compliance-guardrails`（产出前合规审查）
- `internal-comms`（谈判话术走内部群留档，**不**与本 skill 对客话术混通道）

## 何时用

- 团体福利续保前 90–120 天
- 费率上涨/经验数据恶化，需要方案调整
- 客户考虑换 carrier 或调整福利设计

## 合规与边界

- 费率与条款标注"示例/待报价"，不承诺最终价格。
- 披露佣金与补偿安排；遵守 ERISA/州法。
- 医疗/理赔数据使用需雇主授权与脱敏。

## 相关技能

- `benefits-rfp-composer`：向 carrier 询价
- `benefits-employee-comms`：员工沟通
- `client-annual-review`：年度复盘
