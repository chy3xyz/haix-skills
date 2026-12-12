---
name: crm-full-sop
version: 1.28.0
description: Use when executing post-sale follow-up workflows, trigger monitoring, Lapse prevention, or pipeline health checks. Use when the user mentions 售后, 跟进, trigger, Lapse, 行为信号, or daily CRM operations.
---

# 售后跟进部 CRM全景 SOP

> 运行频次：每日早会 / 随时查询
> 数据源：114 the policy portal全息 + pipeline_activities.jsonl + the CRM
> **Kevin特别要求：所有客户显示全名，不截断**

---

## 一、5步出必看数据（每次打开先跑一遍）

```
1. get_executive_summary      → 大盘 + top5必看 + 销售员仪表盘 + 保单状态
2. get_today_summary           → 当日活动数量 / 阶段分布 / 待办
3. list_recent(days=7)         → 最近7天所有活动明细
4. get_active_triggers(rule=all) → 19条触发器（Lapse警告17 / 退休2）
5. get_behavior_signals(category=all) → 54个行为信号
```

---

## 二、紧急度分级（Trigger优先级）

### 🔴 P0 — Lapse逾期7+天（立即处理）

| 逾期天数 | 客户全名 | 保单号 | Agent | 建议动作 |
|---------|---------|--------|-------|---------|
| **56天** | **JIAOJIAO LI** | 803524500 | <CUSTOMER_NAME_UPPER> | 立即催费，grace period救险 |
| 29天 | YAOJIE PANG | 804134800 | <CUSTOMER_NAME_UPPER> | 催费 |
| 20天 | YIJIE XU | 805837600 | <CUSTOMER_NAME_UPPER> | 催费 |
| 17天 | QI MIAO | 801531600 | <CUSTOMER_NAME_UPPER> | 催费 |
| 17天 | YINUO YANG WANG | 806092800 | <CUSTOMER_NAME_UPPER> | 催费 |

**全量17个Lapse客户（按逾期天数）：**
YINUO YANG WANG (17天) / FAFENG NI (9天) / WEIYI ZHAO (9天) / HUI LIN (9天) / YIRAN MA (7天) / QING LI (7天) / WENBIN CHEN (9天) / CHUNG KEN PU (9天) / XUELING BAI (12天) / **YAOJIE PANG (29天)** / AMANDA XIA (8天) / QING MIAO (7天) / QI MIAO (17天) / **JIAOJIAO LI (56天)** / **YIJIE XU (20天)** / CHUAN XIA LIN (10天) / CHENGJIN TAO (7天)

### 🟡 P1 — 退休规划（60-65岁）

| 客户全名 | 年龄 | 保单号 | 建议话题 |
|---------|------|--------|---------|
| JIANHUA DUFFY | 61 | <POLICY_LS_NUMBER> | IUL/年金 |
| CHUAN XIA LIN | 62 | 804257900 | IUL/年金 |

---

## 三、销售管线健康度（Pipeline Confidence）

调用 `get_pipeline_confidence(deal_filter="")` 获取全部活跃deals：

| 客户全名 | 分值 | 状态 | 下一步行动 | 日期 |
|---------|------|------|-----------|------|
| YANMEI TANG | 70分 🟡 | 停滞警告 | 打电话确认是否将孩子加为受益人 | 2026-05-19 |
| HAIPING GONG | 60分 🟡 | 停滞警告 | 带太太一起聊 | 2026-05-20 14:00 |
| LIANGAI LI | 60分 🟡 | 停滞警告 | 跟进IUL续问 | TBD |
| 王志强 | 50分 🟡 | 停滞警告 | 带太太 + 跟进现金管理/税务 | 2026-05-20 14:00 |

---

## 四、行为信号扫描（Behavior Signals）

调用 `get_behavior_signals(category=all)` 返回54个信号：

### 🟢 推进信号（6条）
- "我要买" / "需要体检吗" → 客户有意向，**24小时内跟进**

### 🔵 生命事件（1条）
- "新工作" → 触发保险需求重新评估

### 🟣 健康信号（15条）
- 高血压/糖尿病/癌症/确诊/手术 → 立即健康核保评估

### 🔴 流失信号（32条）
- "不需要"/"太贵了"/"考虑一下" → 需要重新建立价值主张

---

## 五、全量客户数据库（114客户）

### 保单状态分布
- **Inforce（有效）：100个**
- Awaiting Initial Payment（待付款）：10个
- Issued Not Paid（已签发未付款）：4个

### Agent分布
- **<CUSTOMER_NAME_UPPER>：110单**
- YAN DAIJIA：2单
- PHAKHAM SOMMAI SAM：2单
- <EMPLOYEE_NAME>：0单

### 月付/年付分布
- 月付：84个 / 年付：30个

---

## 六、查询单个客户全息档案

```python
get_client_dependents(client_or_policy="客户全名或保单号")
```

**返回字段（完整不缺）**：
- `policy_number` / `insured_name` / `dob` / `age_estimated` / `address`
- `owner_name` / `owner_address`
- `product` / `type` / `effective_date` / `status`
- `paid_to_date` / `next_premium_due` / `premium_frequency`
- `agent` / `agency` / `beneficiaries`

---

## 七、搜索活动历史

```python
search_activities(query="关键词", limit=10)
# 可搜：客户名片段 / 保单号 / 笔记内容 / 转录关键词
```

---

## 八、Scheduled Report Cron（自动化）

每日早8点自动推送：
```
get_executive_summary          → Discord #售后跟进部
get_active_triggers(rule=all)  → 高亮lapse名单
get_today_summary              → 当日待办
get_pipeline_confidence        → 管线健康度
```

---

## 九、扩展信息字段（未来可加）

当前已入库 ✅：
- 客户姓名 / 保单号 / 年龄
- 产品类型 / 状态 / 有效期
- Agent / 受益人
- paid_to_date / next_premium_due

待入库 ⬜：
- [ ] 月/年保费金额
- [ ] Face Amount（保额）
- [ ] 客户电话/邮箱
- [ ] 最后一通电话记录（已部分入库）
- [ ] 下次续费日期（精确）
- [ ] 客户画像标签（职业/家庭/风险偏好）

---

## 十、紧急联系人SOP

| 场景 | 动作 | 优先级 |
|------|------|--------|
| Lapse **56天** JIAOJIAO LI | 立即发短信+电话 | 🔴 P0 |
| Lapse **17-29天** | 48小时内电话 | 🟠 P1 |
| Lapse **7-16天** | 本周内跟进 | 🟡 P2 |
| 退休客户接近65岁 | 发年金资料 | 🟡 P2 |
| 健康信号阳性 | 启动核保绿色通道 | 🟠 P1 |

---

## 快速命令卡

| 命令 | 调用 |
|------|------|
| `/crm 概览` | `get_executive_summary` |
| `/crm 今日` | `get_today_summary` |
| `/crm 触发器` | `get_active_triggers(rule=all)` |
| `/crm 信号` | `get_behavior_signals(category=all)` |
| `/crm 管线` | `get_pipeline_confidence` |
| `/crm 客户 XXX` | `get_client_dependents("XXX")` |
| `/crm 最近7天` | `list_recent(days=7)` |
| `/crm 搜索 XXX` | `search_activities(query="XXX")` |

---

## 数据引用说明

- 全量客户库：114个 the policy portal 保单
- 活动历史：pipeline_activities.jsonl（85+条）
- MCP server：voice-crm
- 分值算法：pipeline_confidence_scorer.py
- 上游数据源：the CRM HTTP API

## 何时用

- 新客户建档/交接
- 每周 pipeline 清理
- 团队统一 CRM 使用规范

## 输入

| 字段 | 说明 |
|---|---|
| 客户/保单 | 基础信息与状态 |
| 互动 | 电话/邮件/会议记录 |
| 任务 | 下一步与截止日 |
| 来源 | 转介绍/活动/广告 |

## 输出

- 规范化客户记录（必填字段完整）
- 下一步任务清单与负责人
- 周度 pipeline 摘要（阶段/金额/卡点）

## 合规与边界

- 只记录业务必要信息；敏感备注谨慎。
- 客户沟通遵守 TCPA/DNC；opt-out 要记录。
- 数据保留/删除遵守公司政策与州法。

## 相关技能

- `client-audit-sop`：数据质量
- `retention-nurture`：触达节奏
- `client-onboarding`：新客流程
