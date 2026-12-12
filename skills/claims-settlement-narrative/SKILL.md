---
name: claims-settlement-narrative
version: 1.28.0
description: 理赔结案文档。同一案件产出 3 个版本（结案报告/拒赔通知/客户沟通话术），语气 + 长度可调（formal|casual × short|medium|long）。触发词：结案、拒赔通知、settlement、denial、narrative、客户信、close-out。. Also covers settlement offer, explanation, dispute, appeal, denial letter.
---

# Claims Settlement Narrative

同一案件事实，一份事实 → 三份产物。每份可独立调语气（formal / casual）和长度（short / medium / long）。

## 输入

```json
{
  "claimId": "string (必填)",
  "policyNumber": "string (必填)",
  "decision": "settle | deny | partial",
  "facts": {
    "lossType": "string",
    "lossDate": "ISO8601",
    "lossLocation": "string",
    "injuries": "string",
    "thirdParty": "object|null",
    "policeReport": "object|null",
    "documentsReviewed": ["string"],
    "investigatorFindings": "string|null"
  },
  "tonality": {
    "tone": "formal | casual",
    "length": "short | medium | long"
  },
  "viewer": "agent | customer | regulator"
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `decision` | ✅ | `settle` / `deny` / `partial` 三选一 |
| `facts` | ✅ | 来自 `claims-fnol-intake` + `claims-documentation-pack` + 调查记录 |
| `tonality` | ❌ | 默认 `{tone:"formal", length:"medium"}` |
| `viewer` | ❌ | 默认 `agent` |

## 输出：3 个版本

### 版本 A · 结案报告（Internal / 永久存档）

**用途**：理赔团队 / 监管 / 复盘
**强制语气**：formal
**长度**：medium（默认）/ long
**通道**：内部 wiki / CRM 归档 / Lark 群

结构：
1. 案件基本信息（claimId / policy / 损失类型 / 时间地点）
2. 时间线（从 FNOL 到结案，每节点 owner + 时间戳）
3. 事实认定（人证 / 物证 / 第三方 / 风控标记）
4. 理算明细（如 settle：赔付金额构成；如 deny：拒赔理由逐条引条款）
5. 决策结论 + 决策人 + 决策时间
6. 后续动作（如有上诉路径，给出 + 时限）

### 版本 B · 拒赔通知（Customer-facing letter）

**用途**：寄给客户（中文 / 英文双语）
**强制语气**：formal
**长度**：medium / long（必须**详尽**，拒赔必须把条款讲清楚，但**不啰嗦**）
**通道**：邮件 / 邮政信函 / Lark 留底

结构：
1. 信头（公司名 + 案号 + 日期）
2. 拒赔结论（一句话先告诉客户结论）
3. 拒赔理由（逐条对应保单条款 + 缺失的关键事实）
4. 事实摘要（基于已查明部分，不夸张/不缩水）
5. 上诉路径（30 天内可申诉 + 申诉途径 + 需要的补充材料清单）
6. 联系人 + 客服电话

**合并规则（用 `compliance-guardrails` 检查）**：
- **不写**"永远不会赔" / "100% 拒赔"——只说"本案依据 X 条款暂不赔付"
- **不写**"我们怀疑你"——只说"依据调查结果"
- **必须**保留客户上诉路径（合规硬约束）

### 版本 C · 客户沟通话术（Agent-facing talking points）

**用途**：坐席 / 客户经理当面或电话沟通用
**语气**：**两种都允许** — `formal`（公司话务） 或 `casual`（客户经理本人）
**长度**：可 `short` / `medium` / `long`
**通道**：CRM 工单备注 / Lark 私聊 / 当面白板

结构：
1. 三句话开场（**已读不慌**，先**表达共情**——不绕弯子讲结论）
2. 决策摘要（一段话讲完）
3. 客户可能问的 5 个问题 + 推荐回答
4. 异议处理（升级路径 / 投诉路径 / 上诉路径按 `decision` 分支给）
5. 下一步动作（今天 / 3 天内 / 7 天内 三档）

**合并规则（用 `compliance-guardrails` 检查）**：
- `formal` + 拒赔 → 必须先承认客户情绪再讲结论
- `casual` + 结案 → 可以带"咱们这事算办完了"等口语化表达
- `casual` + 拒赔 → **禁止**用任何玩笑 / 调侃 / 表情

### 长度档位（每个版本都遵守）

```
short   : ≤ 200 字（中文）/ ≤ 100 words (en) — 只列要点
medium  : 200-600 字 / 100-300 words — 标准 + 默认
long    : 600-1500 字 / 300-800 words — 完整（含引用条款全文）
```

## 语气档位

| tone | 中文示例 | 英文示例 |
|---|---|---|
| `formal` | "依据本保单条款第 X 条之规定" | "Pursuant to Section X of the policy" |
| `casual` | "我们看了下情况，这次确实没法赔" | "We took a look — this one doesn't qualify" |

**禁止**：
- `casual` 配拒赔时禁用感叹号、表情、口语化比喻
- 任何 tone 都禁用绝对性承诺（"一定能赔"/"从此没事"/"guaranteed 100%"）

## 合并管线

```
Step 1: 拿事实 → 生成 3 份草稿（不调 tone/length → 先产"中性版"）
Step 2: 按 tonality 调每份的 tone + length（缩放字数 ≤ 30% 跨档）
Step 3: 每份都过 compliance-guardrails
        - PASS  → 原样输出
        - MODIFY → 替换自动改写后的版本，并解释改了什么
        - BLOCK  → 拒绝出件 + 列出违规条款 + 给代理人走 internal-comms 走内部通报流程
Step 4: 把版本 C（话术版）格式化为 Lark / 微信可发卡片（A/B 自动归档到 CRM）
```

## 输出
每份产物**结构化**：

```json
{
  "narrativeId": "string",
  "claimId": "string",
  "decision": "settle | deny | partial",
  "version": "A | B | C",
  "purpose": "string",
  "tone": "formal | casual",
  "length": "short | medium | long",
  "language": "zh-CN | en-US",
  "complianceCheck": {
    "result": "PASS | MODIFY | BLOCK",
    "triggerRules": ["compliance-guardrails:..."],
    "explanation": "string"
  },
  "content": "string (Markdown)"
}
```

## 规则

- **三份必须**用同一份事实来源生成；事实摘要不能三份互相矛盾。
- `decision=partial` 时：三份都按"部分赔 + 部分不赔"双线写，不能含糊成"赔了"。
- 拒赔通知必须保留客户语言（`viewer=customer` 时强制双语或按 `customerLanguage`）。
- 客户沟通话术必须**先共情再结论**：与 `internal-comms` 的 3P / newsletter 体例**完全不同**（走 `internal-comms` 走内部结案通报，本 skill 不重叠）。
- 任何"绝不再赔"/"你以后都别想"等表述**必须**拦截（compliance-guardrails 现有规则已经覆盖）。

## 依赖

- `compliance-guardrails`（合规审查 — 三个版本**每个都过**）
- `internal-comms`（可选：内部结案通报用 — 与本 skill 不冲突，分通道）
- `claims-fnol-intake`（事实底层）
- `claims-status-tracker`（时间线 + 当前节点摘要）
- `claims-documentation-pack`（已收齐的资料清单 + 缺项说明）
- `pdf` skill（生成 PDF 信函 / 报告附件）

## 何时用

- 收到 carrier settlement offer，需要向客户解释
- 客户对赔付金额有疑问/争议
- 需要书面结案说明或申诉材料

## 合规与边界

- 赔付金额与条件以保单条款和 carrier 书面结论为准。
- 不承诺/预测赔付；不替客户接受或拒绝报价。
- 税务影响（如赔付利息）交 CPA；争议走正式申诉渠道。
- 所有沟通留痕，避免口头承诺。

## 相关技能

- `claims-status-tracker`：进度
- `compliance-auditor`：披露检查
- `client-annual-review`：后续保障复盘
