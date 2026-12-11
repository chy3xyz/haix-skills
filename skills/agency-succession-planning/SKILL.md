---
name: agency-succession-planning
version: 1.22.0
description: Use when an agency owner plans to retire or sell, needs a continuity plan for death or disability, or is preparing a book transfer. Produces a readiness score, buyer options, carrier/client transition steps and a 12-24 month timeline.
---

# Agency Succession Planning — 经纪公司传承与退出

经纪人的 book 是资产，但**没有 continuity plan 的 book 会在一次意外后迅速贬值**：客户流失、carrier 不认、佣金断档。

## 何时用

- 老板 55+，开始考虑 3–10 年内退出
- 无书面 continuity plan 或未 funding
- 有 junior partner 但无明确买断路径
- 收到外部收购意向

## 输入

| 字段 | 说明 |
|---|---|
| Book 结构 | 续期 vs 首年、产品、carrier、客户集中度 |
| 估值 | `business-valuation` 的规划区间 |
| 现有协议 | continuity、buy-sell、carrier 合同 |
| 团队 | 谁能接手、执照/委任状态 |
| 时间线 | 立即/3 年/10 年 |
| 目标 | 退休收入、留 legacy、员工安置 |

## 四种路径

| 路径 | 适合 | 注意 |
|---|---|---|
| 内部出售（junior partner） | 有可接班的团队 | 需要多年培养与买断资金 |
| 外部出售（独立/PE/聚合商） | 想快速退出 | 估值倍数、佣金 recapture、文化 |
| 合并（merger） | 互补 book/地区 | 股权与控制权设计 |
| Continuity-only | 只防意外，不主动卖 | 触发条件、补偿公式、carrier 认可 |

## 准备度评分（0–5）

| 项 | 问题 |
|---|---|
| 估值 | 是否有近 2 年规划的估值？ |
| 文件 | continuity/buy-sell 是否签署且 funded？ |
| 接班 | 是否有持牌、被 carrier 认可的接班人？ |
| 客户 | 前 20 客户是否知道 backup？ |
| 运营 | SOP/CRM 是否可移交？ |
| 合规 | 委任/合同 transfer 是否可行？ |

## 12–24 个月时间线

| 阶段 | 动作 |
|---|---|
| M1–3 | 估值、明确目标、选路径 |
| M4–6 | 起草 LOI/continuity 协议，律师/CPA 介入 |
| M7–9 | 接班人培训、联合见客户、系统移交 |
| M10–12 | carrier 审批、委任转移、佣金 assignment |
| M13–24 | 分批交接客户、保留期、尾款/earn-out |

## 关键风险

- **Carrier 审批**：多数合同要求事先批准 transfer；未批准可能导致佣金终止。
- **Recapture/chargeback**：出售后保单退保可能追回佣金，协议要写清。
- **客户流失**：交接期联合拜访、提前沟通。
- **E&O tail**：历史业务的 tail coverage。
- **员工**：留任激励与竞业限制。

## 输出

```json
{
  "owner": {"age": 61, "targetExit": "2029"},
  "book": {"renewalShare": 0.55, "top5ClientShare": 0.38, "carriers": 6},
  "valuation": {"low": 1800000, "mid": 2200000, "high": 2600000},
  "readiness": {"score": 3, "gaps": ["no funded continuity", "no licensed successor"]},
  "path": "internal sale",
  "timeline": [{"month": 1, "action": "valuation + goal setting"}],
  "risks": ["carrier approval", "client attrition"],
  "professionalNeeds": ["M&A attorney", "CPA tax structuring", "carrier transition rep"]
}
```

## 客户沟通原则

- 提前告知关键客户「backup agent 是谁、为什么可靠」。
- 交接期由原 agent 引荐，不突然换人。
- 不贬低买家/接班人；强调服务连续性。

## 合规与边界

- 不是法律/税务/估值建议；交易文件由律师、税务由 CPA、正式估值由资质评估师。
- Carrier 合同 transfer/assignment 必须获批；州委任规则遵守。
- 客户信息转移需符合隐私政策与合同。

## 相关技能

- `business-valuation`：估值区间
- `buy-sell-planning`：合伙人/股权退出
- `team-recruiting`：培养接班人
- `client-onboarding`：交接期客户体验
