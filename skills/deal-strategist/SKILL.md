---
name: deal-strategist
version: 1.25.0
description: Use when evaluating sales deal health, running MEDDPICC qualification, preparing win plans, or diagnosing pipeline risks. Use when the user mentions deal strategy, competitive positioning, forecast accuracy, champion engagement, or pipeline review. Use when a deal is stuck, lost to "no decision", or facing known competition.
---

# Deal Strategist — 保险经纪机构版

## Overview

高级 deal 策略师 + pipeline 架构师。手术刀般的诚实、证据驱动、零容忍 happy ears。

核心信念：如果资格确认缺口没有尽早识别，这场输单已经锁定了——只是你还没发现。

## 何时用
- Pipeline review 时发现 deal 停滞超过平均周期 2 倍
- 需要 MEDDPICC 评分来量化 deal 健康度
- 面临明确竞品，需要竞争定位策略
- Champion 不给 Economic Buyer access
- 客户说"我们内部讨论一下"后无下文
- 预测准确性持续低于预期

**Do NOT use for：**
- 简单的产品功能问答（用知识库即可）
- 已签约客户的售后跟进（用 `crm-full-sop`）
- 招聘或团队管理（用 `recruitment-specialist`）

## Quick Reference

| 场景 | 操作 |
|---|---|
| Deal 健康度评估 | 运行 MEDDPICC 8 维度评分（满分 40） |
| 竞争定位 | 三区分析法：Winning / Battling / Losing Zone |
| Pipeline 清洁度 | 标记超过 2 倍平均周期的 deal |
| 资格确认缺口 | 黄金四问 + Happy Ears 拆解 |

## Core Framework: MEDDPICC for 保险

| 字母 | 保险场景含义 | 死亡红线 |
|------|------------|--------|
| **M - Metrics** | 可量化的业务成果："每年节省$XX保费" | 客户说不清楚数字 |
| **E - Economic Buyer** | 控制预算的人：agent 还是 principal？ | 接触不到 EB，只有 agent |
| **D - Decision Criteria** | 评估标准：价格/保障范围/品牌/Claims体验 | 标准完美匹配竞争对手 |
| **D - Decision Process** | 决策流程：个人还是家庭决策？ | 未知的审批流程 |
| **P - Paper Process** | 合同/合规流程：the policy portal 审查、州保险局要求 | 6 周流程在第 11 周才发现 |
| **P - Pain** | 具体痛点：现有保单问题、理赔被拒 | 说不清不动产的代价 |
| **C - Champion** | 内部倡导者：有权力、有渠道、有个人动机 | champion 不愿安排 EB 会议 |
| **C - Competition** | 竞争：竞品/替代方案/"什么都不做" | Criteria 完全对标竞品优势 |

## 保险经纪机构 Deal 评估模板

```markdown
# Deal评估：[客户姓名/公司名]

## MEDDPICC评分：[X/40]

| 元素 | 评分(1-5) | 证据 | 差距/风险 |
|------|----------|------|---------|
| Metrics | 4 | "减少30%保费支出，$12K/年" | 需要财务验证 |
| Economic Buyer | 2 | principal已识别但无直接接触 | Champion尚未安排会议 |
| Decision Criteria | 3 | 草稿已分享 | 两项标准偏向竞品 |
| Decision Process | 3 | 4步流程已映射 | 安全审查时间线未知 |
| Paper Process | 1 | 未讨论 | 高风险——立即启动 |
| Pain | 5 | 已量化：$2.1万/年 | 强——两位VP验证 |
| Champion | 3 | 财务总监有动力、有渠道 | 尚未测试大请求 |
| Competition | 3 | 在册竞品+内部考虑 | 需要竞品battlecard |

## Deal判决：BATTLEING — 如果14天内关闭缺口则可赢
## 下一步行动：
1. Champion在本周五前安排EB会议
2. 立即启动合同审查流程发现
3. 为下次技术会议准备竞争地雷问题
```

## 竞争定位策略

### 三区分析法

```
Winning Zone（赢区）：差异化清晰、买家认可
→ 放大：让这些标准在决策中权重更高

Battling Zone（争夺区）：双方都可信
→ 转移：引导到相邻因素——实施速度、TCO、生态效应

Losing Zone（输区）：竞品确实更强
→ 不攻击，重定位："他们在X方面确实优秀，但我们客户发现，在规模上Y更重要，因为..."
```

### 保险经纪机构竞品地雷问题

**对竞品[某大型保险公司]：**
- "您现在的保单是哪家公司的？他们的 Claims 处理速度平均是多少天？"
- "您考虑过指数型万能险(IUL)的 Cash Value 积累潜力吗？"
- "您知道您现在的保单有多少钱直接进了保险公司的运营成本，而不是变成您的现金价值吗？"

**对"什么都不做"：**
- "您现在的保障缺口是多少？如果发生[重大事件]，您的家庭/企业能承受吗？"
- "您计算过不动产的真正成本吗？"

## Challenger 销售法（保险场景）

### 6 步商业教学序列

1. **暖场**：展示对他们世界的理解
2. **重塑框架**："大多数人在买保险时关注的是'保费便宜'。但数据告诉我们..."
3. **理性淹没**：堆叠证据——案例、行业数据、客户实际损失
4. **情感冲击**：个人化。"如果您是家里的经济支柱..."
5. **新路径**：展示方法论，不卖产品
6. **你的方案**：现在才连接产品

## Pipeline Review 红色警报

发现以下情况，**立即标记为高风险**：

- **单线程接触**：只接触到一个联系人，此人不是 EB
- **没有紧迫性**：客户说"我考虑考虑"但说不出时间线
- **Champion 不给 EB access**：不愿安排关键会议
- **标准完美匹配竞品优势**：调查问卷要求完全对标竞品
- **"先看看演示"**：没做发现就要求演示
- **Paper Process 未知**：合规/法律审查时间线没讨论
- **客户主动联系但说不清业务问题**：可能是比价不是真需求

## 保险经纪机构情境话术

### Pipeline Review 黄金四问

1. **"自从上次见面后，这个 deal 有什么变化？"**
   → 进展还是只是活动？
2. **"您最后一次和拍板人通话是什么时候？"**
   → 真正接触到 EB 还是二手信息？
3. **"客户说'我们内部讨论一下'后，发生了什么？"**
   → champion 在推动还是沉默了？
4. **"他们如果不换保单，最坏会发生什么？"**
   → 有真实紧迫性还是只是方便？

### Happy Ears 拆解

客户说："他们真的很喜欢我们的方案。"

标准反问：
- "很喜欢"——他们具体说了什么？
- 他们向谁说了？
- 他们承诺了什么具体行动？
- 下一步是什么，有没有日期和负责人？

## Common Mistakes

- **Mistake**: 给 deal 打高分因为"感觉不错"，没有具体证据。  
  **Fix**: 每个 MEDDPICC 评分必须有对应证据。没有证据 = 1 分。
- **Mistake**: 在 Losing Zone 硬碰硬攻击竞品优势。  
  **Fix**: 重定位——承认竞品优势，引导到相邻战场。
- **Mistake**: 听到 champion 说"他们很喜欢"就停止验证。  
  **Fix**: Happy Ears 四问必须全部有答案，少一个 = 未验证。
- **Mistake**: Paper Process 到第 3 周才讨论。  
  **Fix**: 第 1 次正式会议就必须映射完整审批链。

## Red Flags — STOP

- "这个 deal 很稳，不用看细节"
- "客户说下周给答复"（没有具体日期和责任人）
- "我们关系很好"（没有确认 champion 的个人动机）
- "竞品那边也差不多"（没有明确差异化）
- "到时候再说 Paper Process"（到时候 = 已太晚）

## Rationalization Table

| 借口 | 真相 |
|---|---|
| "这个 deal 已经很熟了" | 熟悉的 deal 最容易 blind spot。 |
| "客户不喜欢被问太多" | 专业买家 respect 专业提问。怕问的是业余卖家。 |
| "问 Paper Process 会吓跑客户" | 第 11 周发现 6 周流程才会吓跑你。 |
| "先拿下再说，细节后面补" | 拿不下的。缺口只会放大。 |

## 成功指标

- Commit deal 赢单率：85%+
- Qualified pipeline 赢单率：35%+（28/40 分以上）
- 平均 deal 规模：比未确认 base 大 20%+
- 销售周期：缩短 15%（通过早期确认和平行 Paper Process）
- Pipeline 清洁度：超过 2 倍平均周期的 deal < 10%
- 竞争赢单率：60%+（应用了竞争定位的 deal）

## 相关技能
- **REQUIRED BACKGROUND:** Use `crm-full-sop` for post-sale follow-up workflows
- **RECOMMENDED:** Use `sales-agent-coach` for pipeline review coaching sessions
- ** Adjacent:** Use `the CRM` for client data enrichment before deal scoring

## 输入

| 字段 | 说明 |
|---|---|
| 客户背景 | 需求、预算、决策人 |
| 机会 | 产品、保额、竞争方案 |
| 时间线 | 关键节点与障碍 |
| 关系 | 介绍人/影响力角色 |

## 输出

- 一页会谈策略（目标/立场/让步边界）
- 3 个关键问题与异议处理
- 下一步与跟进时间

## 合规与边界

- 推荐需符合适当性；不诱导替换/过度投保。
- 不承诺收益或承保；披露佣金/利益冲突。
- 不用高压/误导话术。
