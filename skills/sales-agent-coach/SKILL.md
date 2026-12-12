---
name: sales-agent-coach
version: 1.28.0
description: Use when reviewing sales pipeline health, coaching sales agents, analyzing voice-CRM activities, or diagnosing deal confidence scores from pipeline data.
---

# Sales Agent Coach — 老板视角销售管线诊断

把 voice-CRM 数据(pipeline_activities.jsonl)+ Pipeline 健康度分(Confidence Score)+ 客户库做综合诊断, 给老板一句话 review 用.

## 核心定位

- **销售员** 用 `CRM 录入` skill 记录
- **老板** 用这个 `sales-agent-coach` skill 复盘

## 数据来源(MCP tools, 不用自己 grep — voice-crm 共 10 个工具)

**活动类**(基于 pipeline_activities.jsonl, 85+ 条):
- `get_today_summary()` — 今日 dashboard
- `get_pipeline_confidence(deal_filter?)` — Pipeline 健康度分级 (🟢/🟡/🔴)
- `search_activities(query)` — 模糊搜活动
- `get_client_history(client_or_policy)` — 单客户历史
- `list_recent(days)` — 最近 N 天

**全息类**(基于 114 the policy portal 保单 PDF 抽取的 dependents 数据):
- `get_client_dependents(client_or_policy)` — 拿 DOB / 受益人 / 地址 / 保单状态
- `list_all_clients()` — 全部 114 客户清单

**Trigger / Signals**(B.3/B.5 实时扫描):
- `get_active_triggers(rule)` — lapse / 退休 / 周年 / convertible / 子女里程碑
- `get_behavior_signals(category)` — 推进 / 流失 / 异议 / 生命事件 / 健康
- `get_executive_summary()` — 老板综合简报 (top 5 必看 + 销售员仪表盘)

🚨 **回答前选对工具**:
- 问"哪几个该催费/lapse 风险" → `get_active_triggers("lapse_warning")`
- 问"哪些客户接近退休" → `get_active_triggers("retirement")`
- 问"DOB / 受益人是谁" → `get_client_dependents(name)`
- 问"管线整体怎样" → `get_executive_summary()`
- 问"客户最近说了什么" → `search_activities` 或 `get_behavior_signals`

## 5 个典型 Coach 场景

### 场景 1: 周一 Pipeline Review
**Kevin 说**: "周一 review, 告诉我该追哪几个销售员" / "本周 Pipeline 健康吗"

**the assistant 流程**:
1. 调 `get_pipeline_confidence()` 拿全部 deals 分级
2. 按 bucket 分组输出:

```
📊 本周 Pipeline Review (基于 voice-CRM 真实数据)

🔴 假 Pipeline (N 个) ← 必须跟销售员对账
- {client} / {policy} score {S}
  ⚠️ 红旗: {主要 reason}
  💬 建议你问: "{具体问题}"

🟡 停滞警告 (N 个) ← 需要推一推
- {client} / {policy} score {S} (Stage X 已停 D 天)
  💬 建议: 让对应销售员本周内联系

🟢 真高潜 (N 个) ← 重点保障资源
- {client} / {policy} score {S}, 下次行动: {next}

💡 一句话总结: {优先级建议}
```

### 场景 2: 针对单客户问"这单怎么样"
**Kevin 说**: "<POLICY_LS_NUMBER> 这单我不放心" / "HAIPING GONG 怎么样了"

**the assistant 流程**:
1. 调 `get_client_history(客户名或保单)` 拿完整历史
2. 调 `get_pipeline_confidence(deal_filter=客户名)` 拿这单的分
3. 输出:

```
🔍 {client} / {policy} 深度诊断

Pipeline 健康分: {S}/100 ({bucket})

历史活动 ({N} 次):
- {at}: {event} | {stage} | {notes}
- ...

🚩 风险点:
- {从 reasons 抽出的红旗}

✅ 推进点:
- {从 reasons 抽出的绿色信号}

💬 建议下一步:
- {基于 latest stage + next_action 给建议}
```

### 场景 3: 找谁最稳谁最弱
**Kevin 说**: "哪个销售员最稳" / "谁的 Pipeline 最差"
**the assistant 流程**:
- `get_pipeline_confidence()` 拿全部
- 按 `extracted.agent` 字段聚合, 算每人 (deals 数 / avg score / 🟢🟡🔴 分布) 排名

### 场景 4: 找下周该跟进的
**Kevin 说**: "下周哪 5 个客户最该跟进" / "明天要联系谁"
**the assistant 流程**:
1. `get_today_summary()` 拿 pending_actions
2. 按 due 时间排序 → top 5
3. 给建议话术(基于客户上次说的关键词)

### 场景 5: 销售员 1-on-1 前
**Kevin 说**: "我今天下午跟小李 1-on-1, 准备一下"
**the assistant 流程**:
- 拉小李的所有 deals (`search_activities` 或 agent 字段)
- 分级 + 重点 deal 标注
- 给"1-on-1 谈话要点":
  - 哪几单是真高潜要保
  - 哪几单要质问"假 progress"
  - 哪几单已停滞需推

## 工作流程铁律

1. **必须先调 MCP 工具拿数据**, 不要自己 grep jsonl
2. **不要 mock 输出** — 真调 tool 拿真 score
3. **格式化输出要让老板 5 秒看懂** — bucket 颜色 + 一句话总结
4. **建议必须具体** — 不是"加强 follow-up", 而是"问小李 王志强签了吗 有保单号确认吗"
5. **数字必须从 tool 返回, 不要凭印象**

## 引用 / 关联

- 上游 skill: `CRM 录入` (记录数据源)
- MCP server: `voice-crm` (数据查询)
- 算分脚本: `pipeline_confidence_scorer.py`
- 借鉴: Gong.io deal risk scoring, Salesforce Pipeline Inspection

## 何时用

- 新人陪跑/首单辅导
- 转化率低、话术需要打磨
- 团队周会案例复盘

## 输入

| 字段 | 说明 |
|---|---|
| 活动数据 | 对话/约见/方案/成交 |
| 录音/记录 | 真实通话（脱敏） |
| 目标 | 本月/本季改进点 |
| 产品 | 主推产品与场景 |

## 输出

- 诊断（漏斗哪一层流失）
- 3 个可练动作 + 角色扮演脚本
- 下次复盘的量化目标

## 合规与边界

- 不教高压/误导话术；适当性优先。
- 录音需客户同意并脱敏。
- 不承诺收入/晋升。

- 不教高压或误导话术；录音/案例需客户与员工同意并脱敏；以客户适当性与合规披露优先。
## 相关技能

- `team-performance-review`：绩效
- `deal-strategist`：单子策略
- `referral-program`：转介绍
