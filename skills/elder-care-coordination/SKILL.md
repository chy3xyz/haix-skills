---
name: elder-care-coordination
version: 1.19.1
description: Use when an aging client or family needs one coordinated care plan covering family meetings, POA/healthcare proxy readiness, care options and costs, Medicare/Medicaid basics, home safety, medication and appointment logistics, and family conflict.
---

# 老龄客户家庭协调 — Elder Care Coordination

目标：让**本人意愿、授权文件、钱、照护执行**四件事对齐。本技能只做协调与文档，不做医疗或法律判断；核保与给付以 carrier 和保单条款为准。

## 何时用

- 客户 70+ 或父母出现功能下降（ADL/IADL 需要帮助），家庭不知道从哪开始
- 子女之间对「居家还是机构」「谁出钱」「谁做主」有分歧
- 需要确认 durable POA、healthcare proxy、HIPAA authorization 是否齐全、是否仍有效
- 出院、跌倒或认知下降后，需要 30/90 天照护安排
- 正在比较 home care、assisted living、memory care、SNF（skilled nursing facility）的成本与支付方
- 客户问「Medicare 能不能报护理院」「Medicaid 怎么申请」
- 需要把保单、LTC 保险、养老金与照护支出放进同一张现金流表

## 输入（表格）

| 字段 | 说明 | 必填 |
|---|---|---|
| 年龄段与所在州 | 只记 age band（如 75–79）与州，不记生日或 SSN | 是 |
| 功能状态 | ADL（洗澡、穿衣、如厕、转移、进食、控便）与 IADL（做饭、购物、用药、理财、交通）逐项 | 是 |
| 决策能力 | 是否有临床评估；谁能在本人无法表达时合法代表 | 是 |
| 现有授权文件 | durable POA、healthcare proxy、advance directive、HIPAA release、POLST | 是 |
| 家庭与照护者 | 子女/配偶、距离、可投入时间、是否付费照护 | 是 |
| 收入与资产 | Social Security、pension、annuity、liquid assets、房产 | 是 |
| 现有保险 | Medicare A/B/D、Medigap、Medicare Advantage、LTC policy、VA benefits | 是 |
| 偏好与底线 | 居家优先/机构可接受、宗教饮食、宠物、语言 | 是 |

## 核心流程

1. **开家庭会议（60–90 分钟，≤6 人）**：本人能参加就参加；设 facilitator（不站队）、记录人、财务与医疗信息负责人。议程给时间盒：10 min 本人想怎么生活｜15 min 功能与安全事实｜15 min 钱与保险｜15 min 照护选项与试用｜10 min 分工与截止日｜5 min 下次会议与升级路径。先事实后方案，不投票压过本人意愿；无共识时列选项，约定 30 天内带专业意见再议；minutes 48 小时内发出，每项有 owner 与 due date。

2. **确认授权与决策链（第一步，不要拖）**：durable POA（财务，失能后仍有效）与 springing POA（失能后生效）要确认是否签署、银行/机构是否接受、是否有 successor agent；healthcare proxy / medical POA 决定谁能在本人无法表达时做医疗决定，advance directive / living will 写清底线，POLST 只用于特定重病情形；HIPAA authorization 缺失时医生和保险公司不会向家属披露。guardianship/conservatorship 是最后手段，需法院。文件有效性、见证/公证、跨州承认交 elder law attorney 复核。

3. **算护理成本与缺口（用当地书面报价）**

| 选项 | 典型月成本（示例区间） | 主要支付方 | 备注 |
|---|---|---|---|
| Home care（44h/周） | $5,500–$8,000 | 自费、LTC policy、VA | 按小时报价 × 小时数 |
| Assisted living | $5,000–$8,000 | 自费、部分州 waiver | 含餐与活动，不含护理 |
| Memory care | $7,500–$11,000 | 自费为主 | 需 secure unit |
| SNF（半私） | $9,000–$12,000 | Medicare 短期、Medicaid、自费 | Medicare 仅 skilled care |

```
月缺口 = 月照护成本 − 月稳定收入（SS/pension/annuity） − 可动用资产 ÷ 预计照护月数
总缺口 = 月缺口 × 预计照护月数
```

成本取当地 3 家机构书面报价 + 州照护成本调查，每年复核。LTC policy 只记录 in-force、monthly benefit、benefit period、elimination period 与 trigger，不替 carrier 判断是否达到给付条件。

4. **Medicare/Medicaid 只讲框架**

| 项目 | 覆盖 | 不覆盖 |
|---|---|---|
| Part A | 住院、符合条件住院后的短期 SNF（通常 1–20 天全报、21–100 天共付、100 天后自费） | custodial care（长期吃饭、洗澡、穿衣） |
| Part B | 门诊、医生、部分 home health | 长期居家照护 |
| Part D / Medigap / MA | 处方药按 formulary/tier；补充自付或替代 A/B 网络 | 长期照护 |
| Medicaid | 州管理的长期照护最后支付方，有收入/资产门槛 | 不是自动资格，有 look-back 与 estate recovery |

Medicaid 资格、spend-down、look-back（通常 60 个月）、estate recovery、trust 结构**一律转 elder law attorney**；本技能只收集事实与文件。Medicare 参保窗口、MA vs Medigap、IRMAA 转 `medicare-planning`，并建议客户联系 SHIP 免费咨询。

5. **居家安全（先改会致命/致残的）**：65+ 约 1/4 每年跌倒；浴室加扶手、淋浴椅、防滑垫，走廊夜灯，固定地毯，清走电线。通道净宽 ≥36 in，台阶双侧扶手，常用物品放在肩到膝之间。热水器设 ≤120°F（49°C），烟雾/CO 报警器每层一个、每 10 年换整机。7 天分药盒 + 药物清单，阿片/镇静/降压药重点复核。配 medical alert button，邻居与照护者电话贴冰箱。驾驶、wandering、诈骗是认知下降三大风险，单独评估。

6. **药物与就医协调**：建 current medication list（药名、剂量、频次、开方医生、药房），每次就诊与出院后更新；出院 72 小时内做 medication reconciliation，30 天内复诊。预约统一到一个 calendar，指定陪诊人与交通方式，每次就诊问题 ≤5 个。药房同步 refill 日期，90 天邮购，prior authorization 提前 2 周启动。与医生沟通用「症状—时间—影响」三段式；不自行调药，不替医生下诊断。

7. **家庭沟通与冲突**

| 冲突 | 处理 |
|---|---|
| 谁做主 | 回到本人意愿与授权文件，会议记录留痕 |
| 费用分摊 | 写成书面分摊表，记录谁付什么、付多久 |
| 居家 vs 机构 | 按安全 × 成本 × 偏好打分，先试用/试住 30 天 |
| 信息不对称 | 共享文档 + 每月 30 分钟电话 + 48 小时 minutes |
| 远距离子女 | 领可交付任务：账单、预约、保险沟通 |
| 老人抗拒 | 尊重自主，小步试点，引入 geriatric care manager |

家庭分工用 RACI：本人 = accountable（意愿），primary caregiver = responsible，其他子女 = consulted，专业方 = informed。疑似 elder abuse/neglect/exploitation 立即联系 Adult Protective Services（APS），紧急情况 911，不自行对峙或调查。

8. **文档清单**：一次建全并标 `have / missing / expired / needs attorney review`——will、durable POA、healthcare proxy、advance directive、HIPAA release、POLST（如适用）、保险卡与 LTC policy、medication list、医生与药房清单、beneficiary designations、deed/trust、紧急联系人、照护偏好声明。

## 检查清单

- [ ] 本人意愿已记录（原话 + 日期），区分「现在想要」与「失能后想要」
- [ ] durable POA、healthcare proxy、advance directive、HIPAA release 齐全有效；POA 机构接受且有 successor，跨州有效性问律师
- [ ] 现金流表含收入/资产/月成本/缺口/可支撑月数；至少 3 个照护选项含成本、支付方、试用期与退出条件
- [ ] LTC policy 的 trigger、elimination period、benefit period 已向 carrier 核实
- [ ] 居家安全高风险项（跌倒、烫伤、用药、走失）已改或已排期；medication list 与预约表各一份并指定维护人
- [ ] 家庭会议 minutes 已发；每项有 owner 与 due date
- [ ] 文档清单无 missing 项，或已列补办责任人与截止日
- [ ] 转介已列：elder law attorney、CPA、geriatric care manager、SHIP，必要时 APS
- [ ] 未向客户承诺承保、理赔、收益或「一定保住资产」

## 输出

```json
{
  "caseId": "ELD-EXAMPLE-001",
  "clientProfile": {"ageBand": "75-79", "state": "WA", "livingSituation": "lives alone"},
  "function": {"adlNeeds": ["bathing", "transfer"], "iadlNeeds": ["medication management", "transportation", "finances"], "cognitiveConcern": "reported, no clinical assessment on file"},
  "authority": {"decisionMaker": "client, presumed capable", "financialPoa": {"status": "signed", "type": "durable", "successorAgent": "named", "institutionAcceptance": "pending"}, "healthcareProxy": {"status": "missing", "action": "attorney to draft"}, "advanceDirective": {"status": "missing"}, "hipaaAuthorization": {"status": "signed", "scope": "two family members"}, "guardianship": "not pursued"},
  "familyMeeting": {"scheduledFor": "2026-12-18", "durationMinutes": 90, "attendees": ["client", "adult daughter", "adult son", "facilitator"], "agenda": ["client wishes", "function and safety", "money and insurance", "care options", "roles and deadlines", "next meeting"], "decisions": ["start home care 30 hours per week for a 30-day trial"], "openItems": ["who pays for home care", "healthcare proxy draft"], "minutesSentWithinHours": 48},
  "careOptions": [
    {"type": "home care", "hoursPerWeek": 30, "monthlyCost": 6200, "payer": ["private pay", "LTC policy pending verification"], "trialDays": 30},
    {"type": "assisted living", "monthlyCost": 7200, "payer": ["private pay"], "note": "waitlist 3-6 months"},
    {"type": "SNF", "monthlyCost": 10500, "payer": ["Medicare short-term only if skilled criteria met", "Medicaid if eligible"], "note": "custodial care not covered by Medicare"}
  ],
  "funding": {"monthlyIncome": 2600, "liquidAssets": 150000, "expectedCareMonths": 48, "formula": "gap = care cost - income - liquid assets / months", "gapMonthly": 1475, "gapTotal": 70800, "ltcPolicy": {"inForce": true, "monthlyBenefit": 4500, "benefitPeriodMonths": 36, "eliminationPeriodDays": 90, "trigger": "2 of 6 ADLs or cognitive impairment, subject to carrier review"}},
  "medicareMedicaid": {"medicare": ["Part A", "Part B", "Part D"], "medigap": "Plan G, verify current premium", "medicaid": "eligibility unverified", "referral": "elder law attorney for look-back, spend-down and estate recovery"},
  "homeSafety": [
    {"item": "grab bars in bathroom", "priority": "high", "owner": "son", "due": "2026-12-20"},
    {"item": "night lights in hallway", "priority": "high", "owner": "daughter", "due": "2026-12-20"},
    {"item": "medical alert device", "priority": "high", "owner": "daughter", "due": "2027-01-05"}
  ],
  "medicationAndAppointments": {"medicationListUpdated": "2026-12-10", "maintainer": "daughter", "reconciliationCadence": "quarterly and within 72 hours of discharge", "upcoming": [{"date": "2026-12-22", "type": "primary care", "transport": "son"}], "questionListMax": 5},
  "communicationPlan": {"primaryContact": "adult daughter", "backupContact": "adult son", "cadence": "monthly 30-minute call plus minutes within 48 hours", "conflictProtocol": "return to client wishes and authority documents; use a geriatric care manager if no consensus within 30 days"},
  "documentChecklist": [
    {"document": "will", "status": "have, last reviewed 2023"},
    {"document": "durable financial POA", "status": "signed"},
    {"document": "healthcare proxy", "status": "missing"},
    {"document": "advance directive", "status": "missing"},
    {"document": "HIPAA authorization", "status": "signed"}
  ],
  "referrals": ["elder law attorney", "CPA", "geriatric care manager", "SHIP counselor"],
  "disclaimer": "Coordination only. Not medical, legal, tax or insurance advice; carrier underwriting and policy terms govern."
}
```

## 合规与边界

- **不提供医疗建议**：诊断、用药、剂量、治疗与照护等级由 clinician 决定；本技能只做记录、提醒与协调。
- **不提供法律/税务建议**：POA、healthcare proxy、advance directive、guardianship、trust、Medicaid 资格与 estate recovery 交 elder law attorney；税务交 CPA。不代签、不伪造授权、不绕过本人；失能判定需医生或法院。
- **不承诺承保、理赔或收益**：LTC/寿险给付以保单定义与 carrier 核保、理赔审核为准。
- **隐私最小化**：共享文档不写 SSN、保单号、账户号、完整诊断；HIPAA 授权范围外不披露。
- **不提供资产转移、spend-down 或规避 estate recovery 的方案**；可能构成欺诈。州规则差异大，只转介不给结论。
- **危机优先**：疑似虐待/忽视/财务剥削 → APS；急症 → 911；自杀/自伤风险 → 988。

## 相关技能

- `long-term-care-planning` / `medicare-planning`：护理缺口、LTC/hybrid 产品、A/B/D 与 MA vs Medigap
- `estate-planning-coordination`：POA 与遗产、受益人一致性
- `special-needs-planning`：特殊需求家庭成员与 SNT
- `final-expense-planning`：临终费用与家庭现金压力
- `client-annual-review`：每年复核照护计划与成本
- `compliance-guardrails`：建议边界与披露
