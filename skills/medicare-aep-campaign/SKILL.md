---
name: medicare-aep-campaign
version: 1.19.1
description: Use when planning or running a Medicare Annual Enrollment Period (Oct 15–Dec 7) campaign, from compliant lead sourcing and SOA/TPMO call rules to a 6-week countdown, list segmentation, household comparisons, and weekly pacing metrics.
---

# Medicare 年度投保期战役 — AEP Campaign（10/15–12/7）

AEP 只有 54 天。胜负在 9 月：名单分层、SOA/录音流程、活动排期先就位，10 月才跑得动逐户比较。

## 何时用

- 8 月中–9 月中启动 AEP 准备（距 10/15 还有 6–9 周）
- 手上有一批 MA / Part D / Medigap 客户需要年度复核
- 要办 AEP 教育会、线上会，或与药房、诊所、社区、COI 合作获客
- 作为 TPMO 需要统一 SOA、录音、声明与同意留存流程，或 10 月预约积压需按倒排计划追赶

## 输入

| 字段 | 必填 | 说明 | 示例 |
|---|---|---|---|
| Book 规模 | 是 | 现有 Medicare 家庭数，按计划类型拆 | 500 户（MA 320 / PDP 140 / Medigap 40） |
| 区域与 Carrier 委任 | 是 | 计划可用性、执照范围、已 appointed 计划与佣金 | CA 3 个县；4 家 carrier、9 个计划 |
| 处方与医生 | 是 | 用药、剂量、药房、PCP/专科/医院 | 平均 4.2 种药/户 |
| 名单来源 | 是 | 现有 / 转介绍 / 活动 / 合作方 | 四类均已有授权 |
| 团队与目标 | 是 | 持照 agent 数、周产能、留存与新增目标 | 3 人，45 场/周；留存 92% |

## 核心流程

### 1. 合规获客来源（禁止 cold call）

| 来源 | 合规前提 | 周产能目标 |
|---|---|---|
| 现有客户 book | 已有关系 + 年度复核邀约；客户响应后联系 | 40 户/周 |
| 转介绍 | 介绍人三方介绍，被介绍人明确同意并留时间戳 | 10 条/周 |
| 教育/线上活动 | 教育性质，不现场销售、不点名具体计划，只收 RSVP | 每场 20–40 人 |
| 合作方（药房/诊所/社区/COI） | 书面协议 + carrier/合规审核，不代销售、不共享 PII | 2 场/月 |

禁止：cold call 推销 MA/Part D、购买或交换名单、robocall、无 SOA 的计划专属讨论、教育会现场签单、药房/诊所/医院内推销、未经许可上门。MA/Part D 电话与到访必须由客户主动发起或事先书面同意。

### 2. SOA / TPMO / 录音

- **SOA**：计划专属讨论前取得，通常提前 48 小时；客户在 48 小时内主动约见的可当日取得并备注。一次约见一份 SOA，只覆盖勾选计划类型（MA/PDP），Medigap 按州与 carrier 规则另办。
- **TPMO 与录音**：TPMO 声明口头 + 书面：“We do not offer every plan available in your area. Any information we provide is limited to those plans we do offer in your area. Please contact Medicare.gov or 1-800-MEDICARE to get information on all of your options.” 计划相关通话全程录音，开头播报声明并取得同意；录音、SOA、同意记录保留 10 年。
- **材料与触达**：只用 carrier/CMS 批准的 SBC、ANOC、formulary、EOB；自制对比表须有审批编号与版本日期；短信需 TCPA 明示同意，邮件可退订，DNC 每月核对。

### 3. 六周倒排时间线（T0 = 10/15）

| 周 | 日期 | 关键动作 | 交付物 |
|---|---|---|---|
| T-6 | 9/3–9/9 | Book 盘点、A/B/C/D 分层、确认 carrier 与计划、TPMO 培训 | 分层名单、活动日历 |
| T-4 | 9/17–9/23 | 名单清洗、SOA 模板、录音抽测、报名页上线、第一轮邀约 | 邀约 300 户、审批号 |
| T-2 | 10/1–10/14 | 首两周预约排满 60%、确认 SOA、资料包、看板与值班表 | 预约表、SOA 齐备率 100% |
| W1–W2 | 10/15–10/28 | 首波约见 + 首场活动，完成 40% 转化 | 周报 1–2 |
| W3–W5 | 10/29–11/18 | 逐户比较、提交、补件、确认 | 周报 3–5 |
| W6–W8 | 11/19–12/7 | 追赶未决；12/2 冻结新比较；12/8 起转 OEP/SEP | 最终提交清单 |

### 4. 活动与线上会

- 教育会与销售会分离：教育会 60 分钟（40 内容 + 10 Q&A + 10 下一步），不点名具体计划、不发 enrollment 表；销售一律 1:1 且先有 SOA。
- 频率：每周 1 场线上会（45 + 15 分钟），每两周 1 场线下会；漏斗基准：报名 40 → 到场 24（≥60%）→ 约见 8–10（≥40%）→ 成交 3–5。
- 成本：单场 ≤ $600、每约见 ≤ $120；教育会可提供轻食，营销会不得提供餐食；礼品单件 ≤ $15、每户每年 ≤ $75（以 CMS 当年规则为准）。

### 5. 名单分层（年龄 / 药 / 医生 / 网络）

| 层级 | 定义 | 户数 | AEP 动作 |
|---|---|---|---|
| A | 现有 MA/PDP 客户，用 ≥3 种药，或医生/医院/药房在网 | 120 | 100% 逐户比较 |
| B | 现有 Medigap，或用药 ≤2 种 | 180 | 覆盖 60%，查 Part D 与药房 |
| C | 转介绍 / 活动 lead，未成交 | 140 | 覆盖 40%，先教育再约见 |
| D | 24 个月未接触或已流失 | 60 | 仅内容培育，不主动电话 |

维度：年龄（65–74 / 75–84 / 85+）、用药数与 tier、PCP/专科/医院 network、药房（零售/邮购）、D-SNP/LIS、雪鸟与旅行、语言、计划类型。优先级 `Priority = 0.35×用药风险 + 0.25×网络变动 + 0.20×保费变动 + 0.20×健康使用`（1–5 分），≥3.5 进 A 级。

### 6. 逐户比较（45–60 分钟/户）

1. 约见前 48 小时发 SOA 与提醒；收集完整用药清单（药名/剂量/频率/药房）、PCP 与专科、医院、旅行、预算。
2. 跑 3 个候选（现计划 + 2 个备选），记录 tier、prior auth、step therapy、数量限制、药房网络；核验医生/医院/DME 在网并注明目录日期。
3. 算年度总成本 `12 × 月保费 + 处方自付 + 免赔额 + 预计 copay + 网络外风险准备金`，展示对比表并标注“估算”与变量，不承诺节省；客户决定 → enrollment → 记确认号 → 48 小时内确认收到，“不换”也记录决定与日期。

示例（年度总成本估算）：现计划 $2,080（月保费 $0 + 处方自付 $1,480 + 免赔额与 copay $600）；备选 A $1,500（$0 + $980 + $520）；备选 B $1,436（$28×12 + $620 + $480）。

### 7. 跟进节奏与指标

| 节点 | 动作 |
|---|---|
| 活动后 +24h / +72h | 感谢 + 资料 + 约 20 分钟检视；电话一次（录音） |
| +7d / +14d | 邮件或短信二次触达；仍未响应转 `retention-nurture` |
| 约见前 48h / 24h | SOA + 提醒 / 确认到场；no-show 24 小时内重约一次 |
| 提交后 48h / 14d | 确认 carrier 收到 / 确认生效 |

| 指标 | 公式 | 目标 |
|---|---|---|
| 名单触达率 | 触达 ÷ 名单 | ≥90% |
| 活动到场率 / 约见率 | 到场 ÷ 报名；约见 ÷ 到场 | ≥60%；≥40% |
| 约见到场率 / 比较完成率 | 实际到场 ÷ 预约；完成比较 ÷ 约见 | ≥85%；≥90% |
| 续保留存率 / 转化率 | 续保 ÷ 到期 book；提交 ÷ 完成比较 | ≥92%；续保 35–50%，新客 20–30% |
| 每约见成本 / 录音覆盖率 / 审计通过率 | 总成本 ÷ 约见；有录音 ÷ 应录音；抽样合格 ÷ 抽样 | ≤$120；100%；≥98% |

节奏：W1–W2 完成 40%，W3–W5 40%，W6–W8 20%。每周抽 10% 录音 + 10 份 SOA + 5 份材料；P1 问题当周停线，P2 48 小时，P3 周会复盘。

## 检查清单

- [ ] 每条 lead 有来源与同意时间戳；无 cold call、无购买/交换名单；教育会不现场签单
- [ ] SOA 在计划专属讨论前 ≥48 小时（48 小时内主动约见例外已备注）
- [ ] TPMO 声明口头 + 书面；计划相关通话全部录音并留存 10 年；材料有 carrier 审批编号与版本日期
- [ ] 名单已 A/B/C/D 分层；逐户比较覆盖用药、医生、网络、年度总成本
- [ ] 看板每周更新，偏差 >15% 有对策；每周审计记录留档
- [ ] 12/2 起冻结新比较，12/7 前完成已确认提交
- [ ] 成本均标“估算”，不承诺承保/收益；法律/税务问题已转律师/CPA

## 输出

```json
{
  "campaignYear": 2027,
  "aepWindow": {"start": "2027-10-15", "end": "2027-12-07"},
  "book": {"households": 500, "segments": {"A": 120, "B": 180, "C": 140, "D": 60}, "targetRetention": 0.92, "targetNewEnrollments": 65},
  "leadSources": [
    {"type": "existing-client", "weeklyTarget": 40, "consent": "existing relationship + review invite"}, {"type": "referral", "weeklyTarget": 10, "consent": "third-party intro + timestamp"},
    {"type": "education-event", "attendeesPerEvent": 40, "consent": "RSVP opt-in"}, {"type": "partner-coi", "eventsPerMonth": 2, "consent": "written agreement + carrier review"}
  ],
  "compliance": {"coldCall": "prohibited", "soaLeadHours": 48, "tpmDisclosure": "oral + written", "callRecording": true, "recordRetentionYears": 10, "auditSampleRate": 0.1},
  "countdown": [
    {"week": "T-6", "dates": "09-03..09-09", "goal": "segmentation + carrier lock"}, {"week": "T-4", "dates": "09-17..09-23", "goal": "first invitation wave + material approval"},
    {"week": "T-2", "dates": "10-01..10-14", "goal": "fill 60% of first two weeks"}, {"week": "W1-W2", "dates": "10-15..10-28", "goal": "40% of conversions"},
    {"week": "W3-W5", "dates": "10-29..11-18", "goal": "comparisons + submissions"}, {"week": "W6-W8", "dates": "11-19..12-07", "goal": "close pending; freeze new comparisons 12-02"}
  ],
  "events": {"webinarWeekly": true, "inPersonBiweekly": true, "costCapPerEvent": 600, "costPerAppointmentCap": 120},
  "comparison": {"candidatesPerHousehold": 3, "minutesPerHousehold": 60, "annualCostFormula": "12*monthlyPremium + rxOutOfPocket + deductible + copay + outOfNetworkReserve"},
  "kpis": {"contactRate": 0.9, "eventAttendance": 0.6, "eventToAppointment": 0.4, "appointmentShowRate": 0.85, "comparisonCompletion": 0.9, "retention": 0.92, "conversionRenewal": 0.45, "conversionNew": 0.25, "costPerAppointment": 120},
  "audit": {"weeklyCallSample": 0.1, "weeklySoaSample": 10, "weeklyMaterialSample": 5, "passRateTarget": 0.98},
  "boundaries": ["no guarantee of underwriting or benefits; carrier and plan terms govern", "legal and tax questions to attorney or CPA", "no cold call and no purchased lists", "no PII in campaign artifacts"]
}
```

## 合规与边界

- 以当年 CMS 营销指南、carrier 合规要求与州法为准，本技能不替代合规审查；禁止 cold call 推销 MA/Part D、购买名单、robocall、药房/诊所现场拦截、教育会现场销售；短信 TCPA、邮件 CAN-SPAM、DNC 每月核对。
- 不承诺承保、福利、节省金额或网络/处方覆盖不变；实际以 carrier 核保与保单/计划条款为准。
- 法律与税务问题（IRMAA、Medicaid、D-SNP、遗产）交律师/CPA，不给结论；不代客户做最终选择，必要时引导 Medicare.gov、1-800-MEDICARE 或州 SHIP。
- 数据最小化：不落明文 SSN/MBI，比较表脱敏，录音按角色授权；只在本州持照范围营销。

## 相关技能

- `medicare-planning`、`client-annual-review`：Medicare 基础、时间窗与年度复核
- `seminar-webinar-planning`、`client-acquisition-campaign`：活动执行与非 Medicare 获客框架
- `referral-program`、`center-of-influence-program`：转介绍与 COI 渠道
- `compliance-auditor`、`heysen-state-compliance`、`heysen-policy-comparison`：合规检查、州级要求与比较表
- `retention-nurture`、`carrier-appointment`：未成交培育与提交前置
