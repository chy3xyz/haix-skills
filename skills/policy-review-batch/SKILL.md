---
name: policy-review-batch
version: 1.19.0
description: Use when an agent must run annual policy reviews across an entire book at once - screening a dashboard export for expiring policies, stale beneficiaries, high loan ratios, failed drafts, single-policy and elderly households - then scoring, sequencing outreach, sampling for human review and returning a batch list with a 30-day plan.
---

# 批量保单年检 — Batch Policy Review

把「逐户年检」换成「先批量筛查、再按优先级逐个约访」：一次性锁定本季最该联系的 N 户，并给出可直接执行、可被他人复算的 30 天节奏。

## 何时用

- 年度/半年度年检窗口开启，在保客户 > 40 户，逐户从零看时间不够
- 新接手一批 book（successor agent / 团队交接），需要 1 天内定位高风险保单
- 续期季前 60–90 天，提前处理到期、扣款失败与受益人缺口
- 要把外呼名单分给多人，需要统一口径、统一排序、统一话术边界

## 输入（表格）

| 数据 | 必需 | 来源 | 缺失时的处理 |
|---|---|---|---|
| 客户清单（匿名 ID、年龄、州、首选项语言） | 是 | 业务看板导出 | 停止，先补客户主档 |
| 保单清单（产品、保额、保费、周年日、状态） | 是 | 保单数据 | 停止，无对象可检 |
| 受益人字段（是否指定、contingent 是否缺失、最近更新日） | 是 | 保单 / 客户确认 | 标 `beneficiaryUnknown`，不计分，只进人工确认表 |
| 贷款余额与现金价值 | 建议 | 保单数据 | 标 `loanRatioUnknown`，不臆造比例 |
| 近 90 天扣款 / 缴费流水 | 建议 | 缴费记录 | 标 `draftHistoryMissing`，该维度记 0 分并注明 |
| 联系许可（电话/短信/邮件分别同意、DNC 状态、时区） | 是 | 客户授权记录 | 未授权渠道不可用，降级为「暂缓」并进 excluded |
| 过去 12 个月联系记录 | 建议 | CRM | 按「未联系」计，但在输出中写明该假设 |

导出后先做三件事：**去重**（同一客户多保单合并为「一户多单」）、**冻结快照日期**（后续一切按 `asOf`）、**删列**（SSN、完整银行账号、完整保单号一律不进入工作文件）。

## 核心流程

1. **冻结与清洗（Day 1–3）**：确定 `asOf`；同客户保单聚合；剔除已退保、已理赔结案、地址无效、无任何联系许可的记录，并写入 `excluded` 说明原因。
2. **六项批量筛查**：到期、受益人、贷款占比、扣款失败、单一保单、高龄，逐户打标签（多标签可叠加）。
3. **优先级打分（0–100，封顶 100）**：

| 维度 | 触发条件 | 分值 |
|---|---|---|
| 到期紧迫 | 周年日 ≤30 / 31–60 / 61–90 天 | 25 / 15 / 8 |
| 受益人 | 未指定 contingent 受益人 / 受益人为已故或非当前配偶 | 12 / 20 |
| 贷款占比 | loan ÷ cashValue ≥50% / 30–49% / 15–29% | 20 / 12 / 6 |
| 扣款失败 | 近 90 天 1 次 / ≥2 次 | 15 / 22 |
| 单一保单 | 该户仅 1 张在保保单（无第二支柱） | 6 |
| 高龄 | 年龄 ≥80 / 70–79 | 12 / 8 |

受益人两项只在通话中由客户确认后才能落库；字段只用来决定「值不值得约」，不能写进客户档案当结论。现金价值缺失时贷款占比记 0 分并标 `loanRatioUnknown`，不要用保费估算。

4. **分档与切批**：P0 ≥60（7 个工作日内联系）；P1 35–59（14 天内）；P2 20–34（30 天内，邮件为主）；P3 <20（并入常规年度触达）。任一档 > 60 户时按分值再切 A/B 两批，避免名单失控与话术变形。
5. **抽样人工复核**：首批 100% 复核 50 户用于校准；此后每批随机抽 10%（不少于 15 户）**加全部 P0**。复核三项：受益人字段是否可查、贷款余额是否为当期、扣款失败是否已补缴。差异率 >5% → 修正规则重跑，不得带着错名单外呼。
6. **逐户触达**：按下表节奏执行，每一户单独发起，不群发、不并发催收式轰炸。
7. **回写与复盘**：每户结局（未接通/已约/拒绝/已提交变更）写回 CRM，下一批直接复用分档与差异率基线。

## 30 天执行节奏

| 阶段 | 天数 | 动作 | 上限 / 门槛 |
|---|---|---|---|
| 冻结清洗 | 1–3 | 导出、去重、删敏感列、生成 excluded | 快照日期唯一 |
| 复核校准 | 4–5 | 50 户人工复核、修规则 | 差异率 ≤5% |
| P0 外呼 | 6–10 | 电话约年检，当场确认受益人 | 每人每天 ≤25 通 |
| P1 触达 | 11–15 | 电话；未接通留语音 + 单发邮件 | 每户 ≤2 次/周 |
| P2 邮件 | 16–20 | 单发邮件/短信，引导自助预约 | 每户 ≤1 次 |
| 二次触达 | 21–25 | 未接通换时段重拨 | 间隔 ≥72 小时，全周期 ≤3 次 |
| 复盘 | 26–30 | 接通率/约访率/变更提交数，回写名单 | 输出下批阈值建议 |

外呼只在客户**本地时区** 9:00–20:00（比 TCPA 的 8:00–21:00 更保守），同一户 48 小时内不重复拨号。

## 检查清单

- [ ] `asOf`、数据来源、导出人、去重规则都已记录
- [ ] SSN、完整银行账号、完整保单号未出现在任何工作文件或邮件中
- [ ] 每户的渠道许可与 DNC 状态已核对，未授权渠道未使用
- [ ] 全部 P0 已完成人工复核，差异率 ≤5%
- [ ] 评分权重与阈值写进输出 JSON，他人可复算
- [ ] 触达次数、时段、间隔未突破上表上限
- [ ] 受益人/贷款等推断项均标注「待客户确认」
- [ ] 输出中无收益预测、无承保结论、无替代法律或税务意见

## 输出（JSON 代码块）

```json
{
  "batchId": "PRB-2026-Q4-01",
  "asOf": "2026-12-11",
  "source": "dashboard export, PII columns removed",
  "totals": {"households": 240, "policies": 361, "P0": 18, "P1": 47, "P2": 63, "P3": 112},
  "scoring": {"cap": 100, "tiers": {"P0": 60, "P1": 35, "P2": 20}, "weights": {"expiry": 25, "beneficiary": 20, "loanRatio": 20, "draftFail": 22, "singlePolicy": 6, "age": 12}},
  "items": [
    {"clientRef": "H-0142", "tier": "P0", "score": 72, "flags": ["expiry_28d", "draft_fail_2x", "single_policy"], "loanRatio": null, "channel": "phone", "consent": {"phone": true, "email": true}, "timezone": "America/Chicago", "nextAction": "call 2026-12-12 10:00 local", "owner": "agent-A"}
  ],
  "needsHumanConfirm": [{"clientRef": "H-0142", "field": "beneficiary", "reason": "contingent missing in export"}],
  "samplingQa": {"reviewed": 50, "sampleRate": 0.1, "p0Coverage": 1.0, "discrepancyRate": 0.02, "passed": true},
  "plan": [
    {"day": "1-3", "action": "freeze export, dedupe, drop PII", "owner": "ops"},
    {"day": "4-5", "action": "review 50 households, fix rules", "owner": "agent-lead"},
    {"day": "6-10", "action": "call all P0 households", "owner": "agent-A/B"}
  ],
  "excluded": [{"clientRef": "H-0007", "reason": "no contact consent on file"}],
  "disclaimer": "ranked for outreach only; benefits and eligibility follow carrier underwriting and policy terms"
}
```

## 合规与边界

- **不群发敏感信息**：邮件逐封单发，不用抄送暴露他人地址；正文不含保额、现金价值、贷款余额、受益人姓名，只写「有 3 项需要您确认」并引导登录后查看或电话沟通。
- **逐个授权**：电话、短信、邮件三类同意分开记录，缺失即不用该渠道；DNC 名单每批重新核对；客户说「不要再联系」立刻全渠道标记。
- **不做承诺**：本流程只做排序与约访，不判断可保性、不给收益/现金价值预测；一切以 carrier 核保与保单条款为准。
- **不越界**：受益人变更、保单贷款、退保/替换需客户本人签署并由 carrier 处理；涉及替换保单时按州法出 replacement notice。
- **法律与税务**：遗产、受益人顺位、税务处理交由律师与 CPA，本流程只负责把问题列清楚并转交，不给结论。
- **数据留存**：批量清单按最小必要保存，任务结束后删除临时导出文件，只留聚合结果与差异率。

## 相关技能

- `client-annual-review` — 单户年检议程与发现清单，本技能的落地执行层
- `policy-loan-analysis` — 贷款占比高时的还款与 lapse 风险测算
- `book-of-business-audit` — 客户分层与佣金集中度，决定本批覆盖范围
- `retention-nurture` — P2/P3 的低频培育与内容触达
- `outbound-strategist` — 外呼话术、接通率优化与合规时段
- `compliance-guardrails` — 触达前的一致性检查与红线复核
- `needs-analysis` — 年检中发现保障缺口后的重算
