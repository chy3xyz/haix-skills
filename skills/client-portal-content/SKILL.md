---
name: client-portal-content
version: 1.28.0
description: Use when building or refreshing a client portal and monthly content operation for a US life insurance agency, including content pillars, a 3-month calendar, segmented email/WeChat/SMS templates, and open/reply/appointment metrics. Also covers client-facing summary, coverage gap, one pager, proposal handoff. Also covers coverage gap results, client-friendly summary, one page proposal.
---

# 客户门户与月度内容运营 — Client Portal & Monthly Content Ops

把「每月发点什么」变成可复用的系统：固定支柱配比、按分层限频、每条一个 CTA、用打开/回复/约见三率迭代。

## 何时用

- 客户门户或月度内容从 0 到 1，需要可执行的节奏与模板
- 已在发内容，但打开率、回复率或约见数持续偏低
- 新客 90 天培育、年度检视前预热、续保/理赔季集中沟通
- 需要把内容运营交给助理执行，并留下合规与复盘记录

## 输入
| 输入 | 必填 | 说明与格式 |
|---|---|---|
| 客户名单 | ✅ | 只导出 clientId、州、年龄带、产品类别、保单生效月；不含 SSN、病历、完整保单号 |
| 分层标签 | ✅ | A/B/C/D，按近 12 个月保费、保单数、转介绍、互动活跃度打分 |
| 渠道同意 | ✅ | email opt-in、SMS prior express written consent、WeChat 好友/群同意，均带时间戳 |
| 主题库 | ✅ | 只写产品类别与常识主题，不写具体费率、核保结论 |
| 品牌与合规 | ✅ | 公司名、实体地址、可展业州、carrier 广告预审要求 |
| 产能与历史 | ⬜ | 每月可产出条数、可承接约见数、近 3 个月 delivered/open/reply/booked |

## 核心流程

1. **定五支柱与配比**。每 12 期按 4:3:2:2:1 分配，先写「不能写」，再写选题。

| 支柱 | 每 12 期 | 可写 | 不能写 |
|---|---|---|---|
| Protection 保障 | 4 | 保额缺口算法、term vs. permanent 常识、受益人检查 | 具体报价、「保证获批」 |
| Retirement 退休 | 3 | 退休收入来源盘点、annuity 领取方式概念、RMD 常识 | 不写保证收益或保证终身收入数字 |
| Tax basics 税务常识 | 2 | 身故金一般税务处理常识、1035 exchange 概念 | 客户个案的税务结论 |
| Claims 理赔 | 2 | 资料清单、时间线预期、常见退件原因 | 承诺赔付金额或到账天数 |
| Market 市场 | 1 | 利率环境对产品类别的影响、监管摘要 | 收益预测、择时建议 |

2. **分层并设触达上限**。同一客户每周 ≤2 封邮件、≤1 条短信、≤1 条微信。

| 分层 | 判定 | 频率与渠道 | 主 CTA |
|---|---|---|---|
| A 高净值/企业主 | 保费 top 20% 或 ≥3 张保单 | 2 次/月，email + 电话 | 年度检视、企业主退休测算 |
| B 有保单待加保 | 1–2 张保单、无理赔 | 1 次/月 email，每季 1 次微信 | 保障缺口复算 |
| C 新线索 | 90 天内新增、未成交 | 每 2 周 1 次内容 | 20 分钟保障检视 |
| D 沉默 | 12 个月无互动 | 每季 1 次唤醒 | 保单是否仍匹配 |

短信仅 9:00–20:00 本地时间发送；邮件 8:00–21:00；周末只发非营销类服务提醒。

3. **排 3 个月日历**。每周 2 条：周二发知识、周四发 CTA；每月首周保障、第二周退休、第三周税务/理赔交替、第四周市场 + 月度小结；12 周内标题角度不重复。

4. **写模板**。统一占位符 `{first_name}`、`{policy_type}`、`{booking_link}`、`{unsubscribe_link}`，不写入真实姓名或保单号。
- Email：subject ≤45 字符、preview ≤90 字符、正文 90–150 词、恰 1 个 CTA，页脚含实体地址与退订链接。
- SMS：≤160 字符（含 STOP），最多 1 个链接，写明发送方。
- WeChat：≤300 字、1 张图，不发保单截图、不转发客户案例原文、群内不做个案建议。

5. **过三道合规闸门**：名单同意状态 → 禁词与免责声明 → 州 DOI 与 carrier 预审；任一未过不发。

6. **按三率迭代**。每月 5 日复盘上月数据，只改一个变量。

```
打开率 = 独立打开 / 送达      回复率 = 回复人数 / 送达
约见率 = 成功约见 / 送达      到场率 = 实际到场 / 已约
退订率 = 退订人数 / 送达      投诉率 = 投诉人数 / 送达
```

阈值：打开率连续 2 次 <25% 换主题行；回复率 <1.5% 换 offer/CTA；约见率 <0.8% 加预约链接与电话；退订率 >0.5% 或投诉率 >0.1% 立即降频并复核名单。

## 检查清单

- [ ] 名单仅含 clientId 与分层字段，无 SSN、病历、完整保单号
- [ ] 每个分层当月触达次数未超上限，短信均在 9:00–20:00
- [ ] 12 周五支柱配比为 4:3:2:2:1，标题角度无重复
- [ ] 每条内容恰有 1 个 CTA、1 个负责人、1 个发布日期
- [ ] 邮件含实体地址与一键退订；短信含 STOP；微信为已同意好友
- [ ] 无 guaranteed/approved/risk-free/best 等承诺词，示例数字标注 hypothetical
- [ ] 税务/法律表述已改为「请咨询 CPA 或律师」
- [ ] 州与 carrier 预审记录、退订/投诉处理记录已留档

## 输出
```json
{
  "period": "2027-01-01/2027-03-31",
  "cadence": {"piecesPerWeek": 2, "sendDays": ["Tue", "Thu"], "totalPieces": 24},
  "pillars": [{"id": "protection", "per12": 4}, {"id": "retirement", "per12": 3}, {"id": "tax-basics", "per12": 2}, {"id": "claims", "per12": 2}, {"id": "market", "per12": 1}],
  "segments": [{"id": "A", "touchesPerMonth": 2, "channels": ["email", "call"], "cta": "annual-review"}, {"id": "B", "touchesPerMonth": 1, "channels": ["email", "wechat"], "cta": "gap-review"}, {"id": "C", "touchesPerMonth": 2, "channels": ["email"], "cta": "20-min-review"}, {"id": "D", "touchesPerQuarter": 1, "channels": ["email"], "cta": "fit-check"}],
  "calendar": [
    {"w": 1, "month": 1, "pillar": "protection", "tue": "Beneficiary checklist: 3 fixes", "thu": "Term vs. permanent: 4 questions", "segment": ["A", "B"], "cta": "book-review"},
    {"w": 2, "month": 1, "pillar": "protection", "tue": "How much coverage? The DIME method", "thu": "Riders most families never use", "segment": ["B", "C"], "cta": "gap-review"},
    {"w": 3, "month": 1, "pillar": "retirement", "tue": "Three retirement income sources", "thu": "Annuity payout options, plainly", "segment": ["A", "C"], "cta": "book-review"},
    {"w": 4, "month": 1, "pillar": "tax-basics", "tue": "Life insurance and taxes: the basics", "thu": "1035 exchange in one minute", "segment": ["A", "B"], "cta": "cpa-referral"},
    {"w": 5, "month": 2, "pillar": "protection", "tue": "Coverage after a job change", "thu": "Stay-at-home parent: the income gap", "segment": ["B", "C"], "cta": "gap-review"},
    {"w": 6, "month": 2, "pillar": "retirement", "tue": "RMD timeline: what to ask your CPA", "thu": "Roth vs. traditional: a checklist", "segment": ["A", "B"], "cta": "cpa-referral"},
    {"w": 7, "month": 2, "pillar": "claims", "tue": "What to have ready before a claim", "thu": "Top 3 claim delays and fixes", "segment": ["B", "D"], "cta": "claims-checklist"},
    {"w": 8, "month": 2, "pillar": "market", "tue": "Rate environment: 3 things to watch", "thu": "Quarterly recap: what changed", "segment": ["A", "D"], "cta": "fit-check"},
    {"w": 9, "month": 3, "pillar": "protection", "tue": "Review after a new mortgage", "thu": "Beneficiaries after a life event", "segment": ["A", "B"], "cta": "book-review"},
    {"w": 10, "month": 3, "pillar": "retirement", "tue": "Social Security timing: ask your CPA", "thu": "Sequencing income in retirement", "segment": ["A", "C"], "cta": "book-review"},
    {"w": 11, "month": 3, "pillar": "tax-basics", "tue": "Why we ask for your CPA name", "thu": "Tax forms you may see at claim time", "segment": ["B", "D"], "cta": "cpa-referral"},
    {"w": 12, "month": 3, "pillar": "claims", "tue": "How to read a claim timeline", "thu": "Year-end policy housekeeping", "segment": ["B", "D"], "cta": "fit-check"}
  ],
  "templates": [
    {"id": "email-protection", "channel": "email", "subject": "A 3-minute beneficiary check, {first_name}", "body": "Hi {first_name}, a policy is only as strong as its beneficiary designation. Three checks: primary vs. contingent, current name and relationship, and no minor without a guardian or trust. Want a 20-minute review? {booking_link}", "footer": "{agency_name} · {physical_address} · Unsubscribe: {unsubscribe_link} · Educational only; policy terms and underwriting control."},
    {"id": "email-retirement", "channel": "email", "subject": "Where will retirement income come from?", "body": "Hi {first_name}, most households rely on three sources: Social Security, savings, and insurance-based income. A 15-minute inventory shows which source is missing. No product pitch on the first call. {booking_link}", "footer": "{agency_name} · {physical_address} · Unsubscribe: {unsubscribe_link} · Hypothetical examples only; not tax advice."},
    {"id": "sms-reminder", "channel": "sms", "body": "{first_name}, reminder: policy review {date} {time}. Reply C to confirm, R to reschedule. Reply STOP to opt out. {agency_name}"},
    {"id": "wechat-claims", "channel": "wechat", "body": "{称呼}，理赔资料已收 3/5 项，还差 {missing_item}。补齐后通常 2–5 个工作日进入审核，具体时效以 carrier 通知为准。需要我发一份缺件清单吗？"},
    {"id": "wechat-market", "channel": "wechat", "body": "本月 3 条市场与监管摘要（不含收益预测）：{summary_1}；{summary_2}；{summary_3}。如需核对对您存量保单的含义，回复「检视」。不构成投资建议。"}
  ],
  "metrics": {
    "openRate": {"formula": "unique_opens / delivered", "target": 0.35, "tripwire": "under 0.25 twice"},
    "replyRate": {"formula": "repliers / delivered", "target": 0.03, "tripwire": "under 0.015"},
    "bookingRate": {"formula": "booked / delivered", "target": 0.008, "tripwire": "under 0.008"},
    "showRate": {"formula": "attended / booked", "target": 0.70},
    "unsubscribeRate": {"formula": "unsub / delivered", "max": 0.005},
    "complaintRate": {"formula": "complaints / delivered", "max": 0.001}
  },
  "compliance": {
    "gate": ["consent check", "prohibited-word scan", "state DOI and carrier review"],
    "prohibited": ["guaranteed approval", "guaranteed returns", "risk-free", "best or cheapest"],
    "channels": {"email": "CAN-SPAM address + unsubscribe within 10 business days", "sms": "TCPA written consent, 9:00-20:00 local, STOP honored", "wechat": "opt-in only, no policy screenshots, no individual advice in groups"},
    "escalate": ["tax or legal question to CPA or attorney", "underwriting, settlement and policy terms to carrier"]
  }
}
```

## 合规与边界

- 只写「可能/通常/以保单条款为准」，不承诺承保、赔付或收益；核保与理赔决定权在 carrier。
- 广告按州 DOI 与 carrier 要求预审并存档；不在未持照州发布招揽内容，不跨州给个案建议。
- 邮件遵守 CAN-SPAM（真实实体地址、可用的退订、10 个工作日内处理）；短信遵守 TCPA（事先书面同意、9:00–20:00 本地、STOP 即停）；微信仅触达已同意好友。
- 税务与法律问题一律转 CPA 或律师，本技能不给结论；所有数字示例标注 hypothetical。
- 不将 SSN、病历、完整保单号、银行信息写入内容工具或素材；客户要求停止联系时 24 小时内全渠道标记 DNC 并留痕。

## 相关技能

- `client-annual-review` — 约见后的年度检视流程
- `client-annual-review` — 内容触发的深度规划
- `compliance-guardrails` — 发布前合规拦截
- `claims-status-tracker` — 理赔期内容与跟进
