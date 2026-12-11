---
name: prospect-research
version: 1.26.0
description: Use when preparing for a first meeting with a business owner, professional or high-net-worth prospect, or when an agent needs a one-page brief with pain hypotheses, discovery questions and a compliant outreach angle.
---

# Prospect Research — 会前调研

第一次见面之前，用**公开信息**做一页纸功课，避免「见面才问你是做什么的」。

## 何时用

- 企业主 / 合伙人 / 高净值客户首次会面
- 转介绍客户（介绍人已给背景）
- 准备行业/协会活动、商会、B2B 合作

## 公开信息源

| 来源 | 能查到什么 |
|---|---|
| 公司官网 / 产品页 | 业务模式、客户、地区 |
| LinkedIn / 招聘页 | 规模、岗位、增长/收缩信号 |
| 州商业注册（Secretary of State） | 实体、注册时间、负责人 |
| 本地新闻 / 商会 | 扩张、融资、获奖、 succession |
| Google 评价 / 行业口碑 | 服务痛点、客户体验 |
| 公开的福利招聘信息 | 是否有 group benefits、401k |

**只使用公开、合法获取的信息**；不购买/使用消费者报告（FCRA），不 pretexting。

## 一页纸简报结构

1. **快照**：公司做什么、规模、地区、成立时间、关键人。
2. **三个痛点假设**（按保险相关性排序）：
   - 关键人依赖 / buy-sell 缺口
   - 员工福利成本或留人
   - 企业主个人保障/退休/遗产
3. **三个 discovery 问题**（开放式，不诱导）：
   - 「如果核心合伙人明天不能工作，公司会怎样？」
   - 「员工最常抱怨的福利问题是什么？」
   - 「您希望几年后退休？公司股权怎么安排？」
4. **一句相关性故事**：同行业/同规模客户的真实（脱敏）案例。
5. **不要说的话**：不做税务/法律结论、不评价对方财务状况、不承诺承保。

## 开场邮件/信息

> Hi {{name}}, I work with {{industry}} owners in {{region}} on key-person and buy-sell planning. I'm not selling anything on the first call — I'd like to understand how you've planned for partner transitions and whether it's worth a deeper conversation. Would 20 minutes next week work?

## 输出

```json
{
  "prospect": {"name": "...", "company": "...", "industry": "...", "employees": 35, "region": "CA"},
  "signals": ["hiring 3 sales roles", "owner age 61", "no buy-sell found"],
  "painHypotheses": ["key-person", "buy-sell", "group benefits"],
  "questions": ["..."],
  "angle": "partner transition",
  "avoid": ["tax advice", "guaranteed approval"],
  "sources": ["company site", "LinkedIn", "state registry"]
}
```

## 合规与边界

- 不获取非公开个人信息；不违反州隐私法。
- 外呼/短信遵守 TCPA 与 DNC；邮件需可退订。
- 调研结论标注「假设」，会上先验证再展开。

## 相关技能

- `deal-strategist`：把调研转成会谈策略
- `outbound-strategist`：批量获客
- `needs-analysis` / `client-annual-review`：会中与会后深化

## 输入

| 字段 | 说明 |
|---|---|
| 目标 | 姓名/公司/行业/地区 |
| 来源 | 官网/LinkedIn/州注册/新闻 |
| 触发 | 招聘/扩张/退休信号 |
| 合规 | 仅公开信息 |
