---
name: license-compliance-calendar
version: 1.19.0
description: Use when building or maintaining a state-by-state license and compliance calendar for producers and agency entities, covering license renewals, CE credits, E&O, appointments, AML training, carrier product certifications, entity filings, 90/60/30/7-day reminders, owners, and audit evidence.
---

# 执照与合规日历 — License & Compliance Calendar

合规日历的本质是**把「到期日」变成「带责任人、带证据、带升级路径的工单」**。周期、学时与窗口一律以州 DOI 规则和 carrier 合同为准；本技能只负责排程、核验与留痕。

## 何时用

- 新建或接管 agency，需要一次性盘点持牌人、实体执照与 carrier 合同
- 季度合规例会、年度审计前复核到期项与证据完整度
- producer 入职、转司、新增展业州、离职（含 appointment 终止）
- 收到州 DOI / carrier 的续期、CE 不足、appointment 失效通知
- E&O 续保，LTC、annuity、Medicare 等产品认证到期前
- 想把散落在邮件和表格里的日期收敛成一份可交接的日历

## 输入（表格）

| 字段 | 必填 | 说明与口径 |
|---|---|---|
| 持牌人清单 | 是 | 内部脱敏 ID、角色、resident state、展业州；执照号只存末 4 位 |
| 实体清单 | 是 | agency/公司执照、注册州、DBA、registered agent、EIN 名称一致性 |
| 州规则版本 | 是 | 每州一条：续期周期、CE 学时（含 ethics）、窗口、规则出处 URL + 抓取日期 |
| CE 记录 | 是 | provider、课程名、学时、完成日、结业证明编号、是否州批准 |
| E&O 信息 | 是 | carrier、保单期、每次/累计限额、retro date、tail、certificate |
| appointment 台账 | 是 | carrier、州、生效日、终止日、状态、确认编号 |
| AML 培训 | 是 | 最近一次培训日、课程、证明；按 24 个月滚动核对 |
| 产品认证 | 是 | LTC / annuity / Medicare 等：证书、到期日、适用产品-州组合 |
| 责任人/备份 | 是 | 每个义务一个 owner + 一个 backup，含升级联系人 |
| 提醒渠道 | 是 | 公司邮箱/日历；不使用未授权的个人手机号或私人邮箱 |
| 审计留痕库 | 是 | 只追加；确认号、截图、回执、审批记录 |

缺任一必填项，先补台账再排日历，不生成「看起来很全」的空日历。

## 核心流程

1. **建台账**：一行一个义务，字段固定为 `obligationId / type / jurisdiction / holder / requirement / cycle / dueDate / owner / backup / evidence / status`。同时记录规则出处 URL 与抓取日期；规则变更新建行并作废旧行。
2. **算到期日与风险分**：
```
daysLeft = dueDate - today
windowOpen = dueDate - 90 天（多数州提前 60–90 天开放续期）
planHours = ceil(CE缺口 / max(1, 剩余月数))
风险分 = 时间分(≤7天40 / ≤30天30 / ≤60天20 / ≤90天10 / >90天0)
       + 依赖分(需考试或背景调查20 / 需州或 carrier 审核10 / 纯在线提交0)
       + 证据分(无20 / 部分材料10 / 已有确认号0)
```
   风险分 ≥50 critical、30–49 high、15–29 medium、<15 low；任何州/carrier 处理时间预留 **15 个工作日**缓冲。
3. **CE 学分**：`CE缺口 = 要求学时 − 已批准学时（本期、含 ethics）`；未批准 provider、过期的学时不计数；缺口超过 50% 且剩余不足 90 天 → high。
4. **E&O**：保单期、限额、retro date、tail 与 carrier 合同逐项对齐；续保提前 60–90 天比价并取得新 certificate，不允许出现保障空档。
5. **Appointment**：license 有效是 appointment 前置；离职或换 carrier 须在州规则期限内报终止（常见 15–30 天，按州核对），逾期影响佣金与合规状态。
6. **AML**：通常每 24 个月培训一次，carrier 可要求更短；记录培训日、课程名、证明文件，按滚动窗口重算。
7. **Carrier 产品认证**：LTC 初次 8 小时 + 每 24 个月 4 小时进修；annuity 4 小时初次 + 每 24 个月 4 小时；Medicare 认证按年度在 AEP（10/15）前完成；产品-州组合变化需重做认证。
8. **实体/公司执照**：Secretary of State 年报、registered agent、DBA/trade name、地方 business license、surety bond、EIN 与实体法定名称一致性；名称变更同步 license 与 carrier 合同。
9. **审计留痕**：事件日志只追加；每次核验保存确认号、截图或回执，含操作人、时间、版本；逾期项记录升级记录。

### 义务类型与周期口径（示例，须以州 DOI / carrier 文件核实）

| 义务 | 常见周期 | 关键证据 | 默认责任人 |
|---|---|---|---|
| producer license | 24 个月（少数州 12/36） | DOI 续期确认 + 公开查询截图 | 持牌人 |
| CE | 随 license 周期，常见 24 学时（含 ethics 2–4） | 结业证明 + 学时明细 | 持牌人 |
| E&O | 12 个月 | certificate of insurance | 运营 |
| appointment | 随 license 或 carrier 年度复核 | 州/carrier 确认 | 合规 |
| AML | 常见 24 个月 | 培训证明 | 合规 |
| LTC 认证 | 8 小时初次 + 4 小时/24 个月 | carrier 认证记录 | 持牌人 |
| annuity 培训 | 4 小时 + 4 小时/24 个月 | 培训证明 | 持牌人 |
| Medicare 认证 | 年度 | AHIP/carrier 证书 | 持牌人 |
| 实体执照 | 24 个月 + 年度报告 | 州备案回执 | 运营 |

### 提醒节奏（T = 到期日）

| 节点 | 动作 | 责任人 | 升级条件 |
|---|---|---|---|
| T-90 | 核对州规则与到期日，开续期工单 | 合规专员 | 工单 3 天未开 → 合规经理 |
| T-60 | CE 缺口盘点，预约课程/考试；E&O 询价 | 持牌人 | 缺口 >50% → 合规经理 |
| T-30 | 提交续期/缴费/委任文件，留回执 | 合规专员 | 未提交 → critical，通知负责人 |
| T-7 | 核验 DOI/carrier 状态为 active 并归档 | 合规经理 | 状态异常 → 停展业评估 |
| T-0 | 到期日；状态复核 + 归档确认号 | 合规专员 | 未完成 → 立即升级负责人 |
| T+1 | 逾期：停展业、通知 carrier、启动补救 | 负责人 | 按合同与州规则处理 |

## 检查清单

- [ ] 每个义务有唯一 ID、dueDate、owner、backup 与证据位置
- [ ] 规则出处（州 DOI / carrier 文件 URL + 抓取日期）已记录
- [ ] CE 缺口与每月应修学时已算，未批准/过期学时不计入
- [ ] E&O 无保障空档，retro date、tail 与 carrier 合同一致
- [ ] appointment 州清单与展业州一致，离职与终止已按期限上报
- [ ] LTC / annuity / Medicare 认证在产品-州组合上仍有效
- [ ] 实体年报、registered agent、bond、DBA 均在期内且名称一致
- [ ] T-90/60/30/7 提醒已发出且有回执，逾期升级路径明确
- [ ] 留痕只追加，含确认号/截图/回执，留存年限符合州与 carrier 要求
- [ ] 输出 JSON 通过校验：日期为 ISO、必填字段齐全、无 PII

## 输出（JSON）

```json
{
  "asOf": "2026-12-11",
  "scope": {"licensees": 12, "entities": 2, "states": ["CA", "NV", "TX"], "carriers": 6},
  "calendar": [
    {"id": "CAL-001", "type": "producer_license", "holder": "LIC-014", "jurisdiction": "CA", "dueDate": "2027-03-31", "reminders": ["2027-01-01", "2027-01-30", "2027-03-01", "2027-03-24"], "owner": "compliance-01", "backup": "compliance-02", "status": "in_progress", "evidence": "DOI confirmation pending"},
    {"id": "CAL-002", "type": "ce", "holder": "LIC-014", "jurisdiction": "CA", "dueDate": "2027-03-31", "requiredHours": 24, "completedHours": 14, "gapHours": 10, "owner": "LIC-014", "status": "at_risk", "evidence": "2 of 5 certificates on file"}
  ],
  "cePlan": [
    {"holder": "LIC-014", "termEnd": "2027-03-31", "requiredHours": 24, "ethicsRequired": 4, "completedHours": 14, "gapHours": 10, "monthsLeft": 4, "hoursPerMonth": 3, "plan": "2 courses by 2027-01-15, ethics course by 2027-02-15"}
  ],
  "risks": [
    {"id": "RISK-001", "item": "CE gap 10 hours", "severity": "high", "score": 40, "daysToDue": 80, "impact": "license cannot renew; new business blocked", "owner": "LIC-014", "mitigation": "book approved courses now", "escalation": "ops-lead", "escalateAt": "2027-02-15"},
    {"id": "RISK-002", "item": "E&O renewal quote missing", "severity": "high", "score": 40, "daysToDue": 68, "impact": "coverage gap risk", "owner": "ops-lead", "mitigation": "request 3 quotes by 2027-01-10", "escalation": "principal", "escalateAt": "2027-01-20"},
    {"id": "RISK-003", "item": "entity annual report evidence incomplete", "severity": "medium", "score": 20, "daysToDue": 150, "impact": "entity license may lapse", "owner": "ops-lead", "mitigation": "confirm filing receipt and registered agent", "escalation": "principal", "escalateAt": "2027-03-01"}
  ],
  "auditTrail": [
    {"at": "2026-12-11T06:00:00Z", "actor": "compliance-01", "action": "calendar_built", "ref": "Q4-2026"}
  ],
  "disclaimer": "Scheduling aid only. State DOI rules and carrier contracts govern; not legal or tax advice."
}
```

## 合规与边界

- 不承诺承保、费率或收益；最终以 carrier 核保与保单条款为准。
- 州规则、实体结构、跨州税务与监管处罚应对交**律师/CPA**，只列问题不下结论。
- 不采集客户 PII；持牌人信息最小化，执照号仅存末 4 位，全文放受控档案。
- 不提供规避监管的操作建议；license 过期或 appointment 未生效期间不得展业或提交新业务。
- 周期数字仅为排程假设，每年至少核对一次州 DOI 公告与 carrier 要求。
- 不虚构完成记录；证据缺失一律按「未完成」处理并留痕。

## 相关技能

- `compliance-auditor`：合同、披露与更广的监管风险审计
- `heysen-state-compliance`：州牌照、CE、广告档案的州别要求
- `carrier-appointment`：签约、委任与佣金维护
- `compliance-guardrails`：对外内容与流程的通用护栏
- `annual-business-plan`：把合规投入排进年度经营计划
