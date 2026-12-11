---
name: client-audit-sop
version: 1.26.0
description: Use when the user asks to audit CRM data quality, check client data cleanliness, identify clients needing follow-up, run a client audit SOP, or prioritize sales outreach based on data health signals.
---

# 客户 audit SOP

参考主流 CRM 最佳实践 (Salesforce Health Cloud / HubSpot / Gong / Outreach):
- **数据质量层**: 重复 / 脏数据 / 必填缺失
- **关系层**: 同人多保 / 家族层级
- **健康层**: lapse / 沉默 / Rating
- **销售层**: 触达不均 / 旅程卡顿 / 受益人

## 15 类检查

| # | 检查项 | 严重度 | 工具 |
|---|---|---|---|
| 1 | 重复客户文件 (_v2 / _bak) | 🔴 | `client_audit.py` |
| 2 | 必填字段缺 (phone / email / 受益人) | 🟡 | client_audit |
| 3 | 同人多保单未聚合 | 🟡 | enrichment.household_clients.same_person_policies |
| 4 | 家族层级 (跨姓同地址) | 🟢 | enrichment.household_clients.same_address_household |
| 5 | 核保 Rating 客户 (健康差 — 不能推 rider) | 🔴 | policy.base 含 "RATING" |
| 6 | 高流失风险 (lapse) | 🔴 | enrichment.churn_risk ≥ 50 |
| 7 | 180+ 天沉默 | 🟡 | enrichment.last_contact_days |
| 8 | 决策期卡顿 (无销售员活动) | 🟡 | journey="decision" 但 sales_activities=[] |
| 9 | 缺真实受益人 (SEE SIGNED FORM) | 🟡 | beneficiaries 全 signed form |
| 10 | 0 Rider 客户 (重点推) | 🔴 | rider_count == 0 |
| 11 | 30 天内生日 (关怀 trigger) | 🟢 | enrichment.birthday_window.in_window |
| 12 | Convertible 1 年内 (Term→IUL 机会) | 🟡 | policy.convertible_through within 365 |
| 13 | 文档过期 (driver license / GC) | 🟡 | 待 OCR 申请书后能查 |
| 14 | 高净值无销售员触达 | 🔴 | cluster 含 "高净值" 但 sales_activities=[] |
| 15 | the policy portal 源数据 14+ 天没更新 | 🟡 | policy_full_pdfs 修改时间 |

## CLI / 自动 cron

- 手动跑: `python3 scripts/client_audit.py`
- 自动: cron `19ca390554e3` 每周一 09:45 推售后跟进部

## the assistant该怎么用 (典型问答)

**Q: "我们 CRM 数据干净吗"**
→ 调 client_audit.py 跑一次, 给 markdown 报告. 重点说 🔴 紧急项数量.

**Q: "哪些客户最该跟进 / 销售优先级"**
→ audit 出来的 🔴 项交叉:
- 高净值无触达 (55 个) — 顶级优先
- 0 rider 客户 (4 个 ZANG 家 + HOU) — 高价值机会
- 高流失风险 — 救保单

**Q: "ZANG 家 / LIU 家 / XU 家"**
→ 调 get_client_enrichment, 看 household_clients.same_address_household
e.g. FENG HU 家 4 口 / ZHEN 家 3 口 / XU 家 3 口

**Q: "同人买了几个保单"**
→ 看 enrichment.household_clients.same_person_policies (<CLIENT_NAME> 2 单, AMANDA XIA 2 单等)

**Q: "Rating 客户怎么办"**
→ 4 个核保加费客户 (健康差): 别推 Rider, 改推**保单借款** / **续保**关怀

## 数据闭环 (SOP)

```
1. the policy portal portal 抓 (cron, 24h)
2. parse_v2 写 intake/  (cron)
3. build_client_360 合并多源 (cron 06:30)
4. enrich 18 维度 (cron 06:50)
5. audit 检查质量 (cron 周一 09:45)
6. 推销售员 (Discord 售后跟进部)
7. 销售员补全 (<EMPLOYEE_NAME> xlsx 上传, 或 voice-CRM 录入)
8. 回到 1, 闭环
```

## CRM 最佳实践 — 我们还可以加

参考 Salesforce / HubSpot, 还可加:
- **客户头像** (来自 ID 扫描) — 销售员能秒认人
- **Activity Timeline** 一条完整事件流 (the policy portal + voice + <EMPLOYEE_NAME> 微信 + 邮件)
- **Renewal Calendar** 续保日历 (Term 客户 convertible / 周年 / paid_to 全显示)
- **Internal Notes Wall** 销售员私记 (区别于 pipeline_activities)
- **NPS / CSAT** 客户满意度 survey
- **Lead Source Attribution** 介绍人链
- **Compliance Status** KYC/AML/OFAC
- **Policy Replacement Risk** 同业 churn 信号
- **AI 推荐 act 率** 销售员采纳建议的比例
- **Marketing Attribution** 小红书 / 微信群 哪个 campaign 接的客户

按重要度排, 我建议下一步做:
1. Family Tree (家族层级聚合 LTV)
2. Renewal Schedule (60 天内 milestones)
3. Activity Timeline 完整化
4. Tags / Segments 自动打标
5. Internal Notes (销售员私聊 record)
6. Health Score Drilldown (子维度透明化)

## 关联

- [[project_the CRM_query]] CRM 数据库
- [[reference_discord_channels]] 售后跟进部 cron 推送
- [[the policy portal]] the policy portal 抓取运维
- skill `CRM 录入` (销售员录入)
- skill `sales-agent-coach` (老板 review)
- skill `the policy portal` (基础设施)

## 何时用

- 季度/半年 CRM 数据体检
- 准备获客或续保活动前，确认名单质量
- 新助理接手、数据迁移后

## 输入

| 字段 | 说明 |
|---|---|
| 客户表 | 姓名、电话、邮箱、地址、状态 |
| 保单表 | 保单号、产品、保费、到期日 |
| 互动记录 | 最近联系、来源、备注 |
| 团队/归属 | agent、来源渠道 |

## 输出

- 数据质量评分（缺失/重复/失效/格式）
- 优先清理清单（按影响排序）
- 可执行的批量修复建议（不直接改生产数据）

## 合规与边界

- 不在报告/示例中出现真实客户 PII；脱敏或聚合。
- 批量修改前需客户/主管授权，先备份。
- 数据保留与删除遵守隐私政策与州法。

## 相关技能

- `book-of-business-audit`：业务层分析
- `retention-nurture`：低触达客户
- `client-annual-review`：逐客检视
