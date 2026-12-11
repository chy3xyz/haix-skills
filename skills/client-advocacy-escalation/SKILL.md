---
name: client-advocacy-escalation
version: 1.22.0
description: Use when a claim, underwriting decision or service request is stalled, denied without a cited policy provision, or repeatedly mishandled and the client needs a documented escalation from the carrier frontline through supervisor and formal complaint to a state DOI complaint, with evidence, deadlines, written notices and expectation management.
---

# 客户维权升级 — Client Advocacy Escalation

客户维权不是"帮客户吵架"，而是把 **事实、日期、书面记录、可引用的规则** 按层级递进，让 carrier 在每一层都必须在时限内书面回应。升级的目标是**推动程序**，不是承诺结果。

## 何时用
- 理赔停在某节点，超过 carrier 书面承诺日期 5 个工作日仍无实质进展
- 核保补件后 10 个工作日无决定，或同一材料被重复索取 ≥ 2 次
- 服务请求（受益人变更、扣款、复效）超过 10 个工作日未完成
- denial letter 未引用具体保单条款，或引用与保单文本不符
- 同一问题被转接 ≥ 3 次、连续 2 次承诺回电未兑现，或 carrier 已违反该州 prompt-pay / claim practice 时限（以州保险法为准）

## 输入
| 字段 | 必填 | 说明 |
|---|---|---|
| 案件类型 | 是 | claim / underwriting / service_request，决定路径与时限 |
| 保单与州 | 是 | 产品类型、签发州、rider；只看州规则与条款，不写真实保单号 |
| 关键日期 | 是 | 报案/提交、carrier 确认、上次实质动作、承诺回复日、法定时限 |
| 书面往来 | 是 | 邮件、portal 消息、信件、denial letter、complaint 编号；通话记录含日期/对象/工号/要点 |
| 证据清单 | 是 | 理赔资料、医疗授权、死亡证明、财务证明、补件回执；逐项标 received / missing / n/a |
| 客户目标与授权 | 是 | 客户要什么（付款、复核、书面解释、复效）及书面授权范围 |
| 沟通偏好 | 否 | 语言、渠道、可联系时间；不在客户不知情时替其做法律决定 |

## 核心流程
### 1. 分层升级（每层都留书面记录）
| 层级 | 对象 | 进入条件 | 回应时限 | 产出 |
|---|---|---|---|---|
| L1 一线 | adjuster / underwriter / service rep | 常规跟进 | 3 个工作日 | 工单号 + 下一步 + 负责人 |
| L2 主管 | team lead / claims manager / underwriting manager | L1 逾期 5 个工作日或 2 次承诺未兑现 | 5 个工作日 | 书面复核结论或排期 |
| L3 carrier 正式投诉 | complaint / consumer affairs | L2 逾期 10 个工作日或程序违规 | 10–15 个工作日（以 carrier 政策为准） | complaint 编号 + 调查结论 |
| L4 州 DOI 投诉 | state DOI consumer division | L3 逾期、违反州法时限、无条款依据的拒赔 | 依州法，通常 30 天内转 carrier | 投诉受理号 + carrier 书面答复 |
| 旁路 | 律师 / DOL EBSA | 涉及法律救济、bad faith、ERISA 计划 | — | 转介，不在本技能内处理 |

### 2. 时间线与逾期计算（先算清再升级）
```
daysSinceLastAction = today − lastCarrierActionAt
daysOverdue         = today − promisedBy
escalateToL2        = daysOverdue ≥ 5  或 missedCallbacks ≥ 2
escalateToL3        = daysOverdue ≥ 10 或 proceduralViolation = true
escalateToL4        = daysOverdue ≥ 15 或 statutoryDeadline < today
```
- 时限优先取**该州保险法/regulation**，其次取 carrier 书面承诺，最后才用内部 SLA；三者冲突取最早到期日。
- 所有日期同一时区、格式 YYYY-MM-DD；跨时区以对方书面时间为准并注明；每个升级节点当天写一条 timeline，含 `who / what / channel / reference`，不补写不改写。

### 3. 材料包（按顺序编号，一次给齐）
1. 授权书（客户签字，注明可向 carrier 与 DOI 披露的范围）
2. 保单摘要页 + 相关 rider（敏感字段遮蔽）
3. 提交回执与 carrier 确认
4. denial letter 或书面决定全文，不节选
5. 逐条时间线（日期、事件、对象、渠道、编号）
6. 证据清单与缺口说明（missing 项写清"谁在等谁"），及已发送升级函、回执、complaint 编号

### 4. 书面沟通模板（英文，事实优先）
**L2 主管升级函**
```
Subject: Escalation — {category} {caseRef} — no substantive response since {date}
Facts: submitted {date}; carrier acknowledged {date}; promised response by {date};
as of {today} no written decision has been issued.
Request: (1) written status by {date}; (2) named owner; (3) specific next step; attachments indexed.
```
**L4 州 DOI 投诉信骨架**
```
Complainant: {clientRef} (authorized representative: {agentRef})
Carrier / policy type / state: {carrier} / {product} / {state}
Dates: submitted {date}; acknowledged {date}; decision due {date}; still pending {date}
Issue: {facts only — what was promised, what happened, what is missing}
Rule or standard: {state prompt-pay / claim practice provision, cited by section}
Requested remedy: {pay, re-review, written explanation, correction}
Attachments: {numbered list}
```
- 只写事实与可引用条款；不写"欺诈""恶意"等结论性指控，法律定性留给律师。
- 每封函 1 页内，附件编号与正文一致；发出后保存回执与 complaint 编号。

### 5. 客户沟通与预期管理
- 受理后 24 小时内确认：已知悉、已分级、下一节点日期。
- 每 2–3 个工作日主动更新；无进展也要说明"在等谁、等到哪天"。
- 固定说法："材料已提交到 {level}，书面回复截止 {date}；逾期将升级到 {next}。最终是否赔付/承保由 carrier 与保单条款决定，我们不能承诺结果。"
- 不替客户判断法律胜负，不建议隐瞒信息；诉讼时效、bad faith、税务交律师/CPA；情绪激动时先复述事实与时间线，再给选项（继续升级 / 补证据 / 转介律师）让客户选。

### 6. 记录与复盘
- 结案后 7 天内复盘：根因归入 `documentation` / `carrier_sla` / `communication_gap` / `underwriting_evidence` / `client_expectation`。
- 统计四项指标：首次响应时长、升级层级分布、平均解决天数、重复升级率。
- 可复用模板与时限写回团队 SOP；同一 carrier 同类问题月内 ≥ 3 次，升级为 carrier 关系问题反馈。

## 检查清单
- [ ] 案件类型与州规则已确认，法定时限已核对并写入 timeline
- [ ] 客户授权书面化，披露范围与渠道一致
- [ ] 证据清单无缺口；missing 项写明责任方与预计到齐日期
- [ ] 每次升级都有书面函 + 回执 + reference 编号
- [ ] 逾期计算取最早到期日，公式与日期可复核
- [ ] 客户在每个节点前收到更新，且被告知"不承诺结果"
- [ ] 未出现 PII、真实保单号、内部系统名；示例均为占位符
- [ ] 涉及法律/税务的问题已转介，未给结论
- [ ] 结案后 7 天复盘完成，根因与改进项入档

## 输出
只输出一个 JSON 对象，字段缺失时用 null 或空数组，不编造日期与编号。
```json
{
  "caseId": "ESC-0001",
  "category": "claim",
  "jurisdiction": "WA",
  "clientRef": "C-0000",
  "carrier": "Carrier-A",
  "level": "L2_supervisor",
  "sla": {"promisedBy": "2026-03-10", "statutoryDeadline": "2026-03-20", "daysOverdue": 6, "basis": "state prompt-pay rule; verify section"},
  "timeline": [
    {"date": "2026-02-01", "event": "claim submitted", "channel": "portal", "reference": "ACK-0000"},
    {"date": "2026-02-05", "event": "carrier acknowledged", "channel": "email", "reference": "MSG-0000"},
    {"date": "2026-03-10", "event": "promised decision missed", "channel": "email", "reference": "MSG-0000"}
  ],
  "evidence": [
    {"item": "signed authorization", "status": "received"},
    {"item": "policy declarations and riders", "status": "received"},
    {"item": "denial or decision letter", "status": "missing"},
    {"item": "medical records authorization", "status": "not_applicable"}
  ],
  "communications": [
    {"date": "2026-03-16", "to": "carrier_supervisor", "template": "escalation_l2", "reference": "OUT-0000", "receipt": "saved"}
  ],
  "requestedRemedy": "written status, named owner, re-review within 10 business days",
  "regulatoryComplaint": {"applicable": true, "basis": ["missed statutory deadline", "no written decision"], "forum": "state DOI consumer division", "status": "not_filed", "filingPrerequisites": ["L3 response or 10-business-day lapse", "signed authorization", "complaint form"]},
  "expectationManagement": {"nextUpdateDue": "2026-03-18", "clientInformedOfNoGuarantee": true, "script": "outcome decided by carrier and policy terms"},
  "risks": ["statute of limitations if legal claim contemplated", "evidence gaps weaken complaint", "client may expect a guaranteed payment"],
  "nextAction": {"owner": "agent", "action": "send L2 letter with timeline and evidence index", "dueAt": "2026-03-17"},
  "status": "in_progress",
  "review": {"scheduledAt": "2026-03-30", "rootCause": null, "metrics": {"firstResponseHours": 24, "escalationLevel": "L2", "daysToResolve": null}},
  "disclosure": "No outcome guaranteed; carrier underwriting and policy terms control"
}
```

## 合规与边界
- 不承诺理赔结果、核保结论、赔付金额或时限；一切以 carrier 核保/理赔决定与保单条款为准。
- 不伪造、不夸大、不选择性提交材料；不指导客户隐瞒既往病史或损失事实。
- 法律问题（合同解释、bad faith、诉讼时效）交律师；税务问题交 CPA，不自行下结论。
- DOI 投诉须基于真实事实与可引用规则；不滥诉、不以投诉施压获取超出保单的赔付。
- 全程不保存客户敏感信息、真实保单号、访问凭证或内部系统标识；对外文件遮蔽敏感字段。

## 相关技能
- `claims-status-tracker`：定位理赔节点与 SLA 预警
- `claims-documentation-pack`：补齐理赔材料，减少"等材料"型停滞
- `underwriting-decision-letter`：核保决定与补件沟通
- `advanced-underwriting-negotiation`：核保复议与条件协商
- `policy-service-request`：服务请求的表单与授权
- `compliance-guardrails`：对外沟通与投诉材料的合规审查
