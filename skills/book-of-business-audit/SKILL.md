---
name: book-of-business-audit
version: 1.28.0
description: Use when an agent wants to grow or de-risk a book of business, prioritize outreach for the next quarter, or understand retention, cross-sell and commission concentration. Works from the business dashboard data: clients, policies, commissions and team. Also covers book of business audit, retention risk, high value clients, lapsed policies.
---

# Book of Business Audit — 存量业务体检

把「我有很多客户但不知道先找谁」变成一张**优先级清单**：谁会流失、谁值得加保、佣金是否过度集中。

## 何时用

- 季度/年度业务复盘
- 收入停滞或下滑，需要找增长点
- 新接手一批保单（successor agent / 并购）
- 团队扩张前评估存量客户分配

## 输入（业务看板）

| 数据 | 用途 |
|---|---|
| 客户列表（保单数、总保费、最近联系） | 客户分层与沉默客户识别 |
| 保单列表（产品、保费、状态、生效日） | 续保/失效风险、产品集中度 |
| 佣金列表（月份、净佣金、状态） | 收入趋势与集中度 |
| 团队列表（成员、级别、团队规模） | 分配与产能 |

如果看板数据不完整，先标注「数据缺口」，不要补造数字。

## 第一步：客户分层（A/B/C）

| 层级 | 定义（可按团队调整） | 动作 |
|---|---|---|
| A | 保费/佣金前 20%，或多保单家庭 | 年度检视 + 转介绍 + 加保 |
| B | 中间 60%，单保单 | 交叉销售 + 年度触点 |
| C | 后 20%，长期无联系 | 低成本触达 / 服务外包 / 放弃 |

输出：每层的客户数、保费占比、佣金占比。

## 第二步：流失风险打分（0–5）

| 信号 | 分值 |
|---|---|
| 12 个月无联系 | +2 |
| 保单 60 天内到期/续保 | +1 |
| 曾失效/断缴/贷款未还 | +2 |
| 单一保单、无受益人更新 | +1 |
| 近期投诉/理赔未结 | +2 |

分数 ≥4 进入「本周必联系」名单。

## 第三步：交叉销售缺口矩阵

| 客户特征 | 缺口 | 建议技能 |
|---|---|---|
| 有房贷、无 mortgage protection | 保障缺口 | `needs-analysis` |
| 有子女、无教育金 | 教育金/少儿险 | `needs-analysis` + `plan-generator` |
| 只有 group life | 个人补充 | `client-annual-review` |
| 企业主 | buy-sell / key person | `client-annual-review` |
| 保单将满 2 年、现金价值起量 | 加保/转换 | `client-annual-review` |

## 第四步：收入结构

- 佣金 Top 5 客户占比 >40% → 集中度风险，优先拓展新客。
- 首年佣金 vs 续期佣金比例：续期过低说明留存或产品结构有问题。
- 月度佣金波动 >30% → 检查大单/退保/chargeback。

## 输出：90 天行动计划

```json
{
  "asOf": "2026-12-11",
  "totals": {"clients": 95, "policies": 140, "premium": 420000, "commissionYtd": 68000},
  "segments": {"A": 19, "B": 57, "C": 19},
  "atRisk": [{"client": "...", "score": 5, "reason": ["no contact 14m", "policy renews in 30d"]}],
  "crossSell": [{"segment": "mortgage", "clients": 12, "skill": "needs-analysis"}],
  "concentration": {"top5Share": 0.46, "flag": true},
  "plan": [
    {"week": 1, "action": "call 12 at-risk clients", "owner": "agent"},
    {"week": 2, "action": "run needs-analysis for 8 mortgage clients", "owner": "agent"},
    {"week": 3, "action": "annual reviews for top 10 A clients", "owner": "agent"},
    {"week": 4, "action": "referral asks + CPA outreach", "owner": "agent"}
  ]
}
```

## 衡量（季度）

- 流失率、A 类客户年度检视覆盖率
- 交叉销售成交数、户均保单数
- 佣金集中度、续期佣金占比

## 边界

- 只基于看板已有数据做推断；不把推测当事实。
- 客户分层与联系优先级要符合公司合规与隐私政策。

## 相关技能

- `client-annual-review`：逐个客户落地
- `needs-analysis`：缺口测算
- `referral-program`：新客来源

## 合规与边界

- 只基于看板已有数据推断，不把推测当事实。
- 客户分层与触达优先序需符合公司隐私政策。
- 不因风险评分歧视客户；提供退出/低接触选项。

- 客户数据仅在有授权范围内使用，遵守隐私政策；分层与优先序不得用于歧视，重要触达名单需主管复核。