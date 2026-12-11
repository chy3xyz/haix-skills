---
name: annual-business-plan
version: 1.27.0
description: Use when an agent sets yearly revenue or production goals, needs to translate a commission target into weekly activity, or wants a quarterly plan with a scoreboard and review cadence. Connects commission-forecast output to daily prospecting and service work.
---

# Annual Business Plan — 年度经营计划

把「今年想赚 X」拆成**每月要签几单、每周要谈几个人、每天做什么**。

## 何时用

- 年初/季度初定目标
- 收入目标变化（买房、招聘、减产）
- 复盘为什么「很忙但没产出」
- 与团队/合伙人对齐分工

## 输入

| 输入 | 来源 |
|---|---|
| 目标收入（税前佣金） | 用户 |
| 过去 12 个月实际佣金/件数 | 业务看板 / commission-forecast |
| 平均件均保费与佣金 | 历史数据（用户确认） |
| 续期收入预测 | `commission-forecast` |
| 转化率（线索→约见→方案→成交） | 用户历史或保守假设 |
| 可投入时间/预算 | 用户 |

**所有转化率必须由用户确认**；无历史时给保守默认并标注假设。

## 反向漏斗

```
目标首年佣金 = 目标总收入 − 续期收入
需要成交件数 = 目标首年佣金 ÷ 平均件均佣金
需要方案数 = 成交件数 ÷ 方案成交率（默认 40%）
需要约见数 = 方案数 ÷ 约见转方案率（默认 60%）
需要有效对话 = 约见数 ÷ 对话转约见率（默认 30%）
```

把年数字拆到周：`周目标 = 年目标 ÷ 46 个工作周`（留 6 周缓冲）。

## 季度里程碑

| 季度 | 重点 | 产出 |
|---|---|---|
| Q1 | 存量检视 + 转介绍体系 | 完成 30% A 类客户检视；转介绍机制上线 |
| Q2 | 新客获取 + 企业主 | 2 场活动/合作；新增 10 个企业主对话 |
| Q3 | 加保与产品组合 | 交叉销售率提升；佣金集中度下降 |
| Q4 | 续保与明年规划 | 续保率 ≥ 90%；下一年预测 |

## 周记分卡

| 指标 | 目标/周 | 实际 |
|---|---|---|
| 有效对话 | 15 | |
| 约见 | 4 | |
| 方案 | 2 | |
| 成交 | 1 | |
| 年度检视 | 2 | |
| 转介绍请求 | 3 | |

## 复盘节奏

- **每周**：记分卡 + 下周 3 件最重要的事。
- **每月**：佣金实际 vs 预测；偏差 >20% 时调活动量或产品组合。
- **每季度**：目标重估、渠道取舍、团队分工。

## 输出

```json
{
  "year": 2027,
  "targets": {"income": 120000, "renewal": 40000, "firstYear": 80000, "cases": 32},
  "funnel": {"conversations": 690, "appointments": 184, "proposals": 80, "closes": 32},
  "weekly": {"conversations": 15, "appointments": 4, "proposals": 2, "closes": 1},
  "quarterly": [{"q": "Q1", "focus": "retention", "kpi": "30% A reviews"}],
  "assumptions": ["close rate 40%", "46 working weeks"],
  "risks": ["renewal concentration", "capacity"]
}
```

## 产能校验

如果周活动量 > 可投入时间的 80%，先做取舍：
1. 把低价值服务交给助理/自动化；
2. 提高客均保费（企业主/高净值）；
3. 增员或与团队分工（见 `team-recruiting`）。

## 合规与边界
- 目标与激励不得诱导误导销售；产品推荐仍以客户需求为准。
- 招聘/团队目标遵守独立 contractor 与雇佣法规。

- 目标与激励不得诱导误导销售；产品推荐以客户需求与适当性为准；税务/法律问题交 CPA/律师，不自行下结论。
## 相关技能

- `commission-forecast`：收入预测输入
- `book-of-business-audit`：存量机会
- `retention-nurture` / `referral-program`：活动量来源
