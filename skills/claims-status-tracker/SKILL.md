---
name: claims-status-tracker
version: 1.28.0
description: 理赔进度跟踪。以 claim ID 拉取时间线 + 当前节点 + 下一步 + 异常预警（超时 / 缺料 / 风控命中）。触发词：进度、claim、状态、时间线、跟进、case status。. Also covers claim status, delay, escalation, customer update, carrier follow up. Also covers claim submitted, two weeks without update, follow up, escalate to carrier.
---

# Claims Status Tracker

把 claim ID 转成人能一眼看懂、时间线 + 当前位置 + 下一步 + 异常预警四件套。

## 输入

- `claimId`（必填，例 `claim-2026-07-17-0001` 或 CRM 内 ID）
- `policyNumber`（可选，提供则反查更精确）
- `viewer`（可选：`agent` | `customer`，决定语气 + 是否隐藏内部备注）

## 输出

### 1. 状态卡片（主产物）

```markdown
# 理赔进度 · {claimId}

> 保单号: {policyNumber} · 出险类型: {lossType} · 报案时间: {reportedAt}
> 客户: {customerName} · 当前节点: **{currentStage}** · SLA 剩余: **{slaRemaining}**

## 时间线

- ✅ {YYYY-MM-DD HH:mm} · 报案受理（FNOL） — owner: {fnolOwner}
- ✅ {YYYY-MM-DD HH:mm} · 资料清单已发 ({documentsSent}/{documentsRequired})
- 🔄 {YYYY-MM-DD HH:mm} · 等待客户补充：{missingItems} — owner: {customer}
- ⏳ {YYYY-MM-DD HH:mm} · 资料审核（pending） — owner: {reviewer}
- ⬜ {YYYY-MM-DD HH:mm} · 现场勘查（如需） — owner: 待分配
- ⬜ {YYYY-MM-DD HH:mm} · 定损 — owner: 待分配
- ⬜ {YYYY-MM-DD HH:mm} · 核赔 — owner: 待分配
- ⬜ {YYYY-MM-DD HH:mm} · 付款 — owner: 待分配
- ⬜ {YYYY-MM-DD HH:mm} · 结案 — owner: 待分配

## 当前节点

**{currentStage}** — 状态 `{status}` (since {sinceTimestamp}, {elapsedHumanReadable})

详细说明：{currentStageDescription}

## 下一步

- 现在该由 **{nextOwner}** 行动
- 具体动作：**{nextAction}**
- 截止：**{nextDueAt}**（逾期 {overdueBy}）

## 异常预警

{alerts[]}
- ⚠️ 已超 {n} 天未收到客户补充资料 — 触发「客户催办」
- ⚠️ 同一节点停留超 {sla} 小时 — 触发「内部升档」
- 🟢 无预警
```

### 2. JSON 状态（下游用）

```json
{
  "claimId": "string",
  "policyNumber": "string",
  "currentStage": "string",
  "status": "active | waiting_customer | waiting_internal | pended | closed",
  "slaRemainingHours": "number",
  "timeline": [
    {
      "stage": "string",
      "owner": "string",
      "status": "done | in_progress | pending | blocked",
      "occurredAt": "ISO8601|null",
      "dueAt": "ISO8601|null"
    }
  ],
  "nextStep": { "owner": "string", "action": "string", "dueAt": "ISO8601" },
  "alerts": [
    { "code": "string", "severity": "low | medium | high", "message": "string" }
  ],
  "fetchedAt": "ISO8601"
}
```

## 数据来源

1. **主数据**：调 `the CRM`：
   - `/v1/claim/{claimId}` — 单 claim 全量（若存在该 endpoint；否则降级到 `/v1/policy/{policy}` 的 `claims[]`）
   - `/v1/policy/{policyNumber}` — 反向查 claim 列表
   - `/v1/owner?q={customerName}` — 通过客户聚合 endpoint 反查
2. **时间线增补**：从 FNOL 工单的 `activities[]` 字段（每条 `actor + timestamp + summary`）线性铺成 timeline。
3. **SLA 推断**：按险种 + 出险类型用内置 SLA 矩阵（见下文）。

## 节点 + SLA 矩阵

```
auto       : fnol→docs(2d)→review(3d)→inspect(7d)→assess(5d)→settle(3d)→paid(2d)→closed
home       : fnol→docs(5d)→inspect(10d)→assess(7d)→settle(5d)→paid(3d)→closed
life       : fnol→docs(7d)→investig(15d)→settle(7d)→paid(3d)→closed
health     : fnol→docs(3d)→review(5d)→settle(5d)→paid(2d)→closed
other      : 12 周兜底
```

## 异常预警规则

- `ALERT_SLA_BREACH`：当前节点停留超过节点 SLA 的 1.5 倍。
- `ALERT_CUSTOMER_WAIT`：节点 = `waiting_customer` 且距上次客户动作 > 7 天。
- `ALERT_DOCS_INCOMPLETE`：上游 `claims-documentation-pack` 缺项 ≥ 2 且无催办记录。
- `ALERT_FRAUD_HIT`：风控标记命中（如高赔付率客户 + 短期内多次出险）。**严禁直接写进客户沟通版本**，只给 `viewer=agent`。
- `ALERT_REOPEN`：30 天内同一个 claim 重新打开。
- `ALERT_MISSING_HISTORY`：CRM 时间线数据陈旧（`documentsSent` 时间异常 + 当前节点没动）。

每条预警产出 `{ code, severity, message }`，**绝不**写「绝不能赔付」这种结论性话术，只描述事实。

## 规则

- `viewer=customer` → **隐藏**：内部 owner 姓名、内部催办标记、风控命中；保留 SLA 倒计时。
- `viewer=agent` → 全量。
- 无任何 claim 数据（API 404 / claimId 不存在）→ 输出一张「找不到工单」卡，给出 `nextSteps = ["请和客户确认 claimId", "如确无记录，开新 case"]`，不要胡编时间线。
- 时间线**严格单调向前**：从 FNOL 起的每一步必须真实出现过，不能「预测未来」步骤（未来步骤状态用 ⬜ 占位，已发生步骤用 ✅，进行中用 🔄）。

## 依赖

- `the CRM`（the policy portal 保单 / claim 状态接口）
- `claims-fnol-intake`（初始节点 + 时间线起点）
- `claims-documentation-pack`（缺项数统计，触发 ALERT_DOCS_INCOMPLETE）

## 何时用

- 理赔已提交，需要跟踪进度
- 客户询问"到哪一步了"
- carrier 超过 SLA 未更新，需要升级跟进

## 合规与边界

- 只陈述 carrier 已确认的状态，不猜测赔付金额或时间。
- 客户信息仅在授权范围内沟通。
- 升级前先核对保单条款与 carrier 流程；保留沟通记录。

## 相关技能

- `claims-fnol-intake`：报案
- `claims-documentation-pack`：补件
- `claims-settlement-narrative`：结案沟通
- `client-advocacy-escalation`：升级与投诉
