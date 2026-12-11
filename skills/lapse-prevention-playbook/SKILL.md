---
name: lapse-prevention-playbook
version: 1.19.1
description: Use when a policy shows lapse risk signals such as failed premium drafts, a high loan-to-cash-value ratio, unpaid premium inside the grace window, long client silence, advanced age or beneficiary anomalies, or when a carrier grace or lapse notice arrives, to score the risk, run a 30/60/90 intervention cadence and return a risk roster with an action plan.
---

# 主动防失效 Playbook — Lapse Prevention Playbook

Lapse 很少是单点事故，而是「扣款失败 → 无人跟进 → 进 grace → 错过窗口 → 保单失效」的链条。本技能把这些信号提前量化成风险名单，给出 30/60/90 天逐级加码的干预动作与可审计的行动计划；承保、宽限期、复效条件一律以 carrier 核保与保单条款为准。

## 何时用

- 缴费系统或银行回报扣款失败（NSF、卡过期、账户关闭），或保费逾期未缴
- 保单贷款余额占现金价值比例上升，客户仍在续缴或已停缴
- carrier 发来 grace / lapse / reinstatement 通知
- 客户 12 个月以上无任何联系记录，或连续多轮触达未接通
- 客户高龄、认知或健康状态变化，家属开始代为处理事务
- 受益人异常：contingent 缺失、受益人为已故或前任配偶、受益人信息过期
- 季度/年度盘点需要「谁会失效」的预测名单与责任人分工

## 输入（表格）

| 字段 | 用途 | 缺失时的处理 |
|---|---|---|
| 匿名客户编号（如 `H-0142`）、州、首选语言 | 分派与合规触达 | 停止，先建主档 |
| 保单状态、产品类型、保额、年缴保费、缴费方式、周年日 | 判断处于哪个窗口 | 停止，无对象可评 |
| 近 90 天扣款/缴费流水（成功与失败次数、失败原因码） | 扣款失败信号 | 标 `draftHistoryMissing`，该项记 0 分 |
| 现金价值与贷款余额（含 as-of 日期） | 贷款占比信号 | 标 `loanRatioUnknown`，不用保费估算 |
| 是否在 grace、grace 截止日、已欠保费金额 | 定 30 天内动作 | 向 carrier 或系统查，不猜日期 |
| 最近一次成功联系日期与渠道 | 无联系信号 | 按「未联系」计并在输出注明假设 |
| 年龄区间（不写精确生日）、是否有 POA/受托人 | 高龄与代理人识别 | 标 `ageUnknown`，不臆造 |
| 受益人字段：是否指定 contingent、最近更新日 | 受益人异常信号 | 只作「值得联系」依据，结论需客户确认 |
| 联系许可（电话/短信/邮件分渠道）、DNC、时区 | 合法触达 | 未授权渠道禁用，降级为暂缓 |
| 保单条款摘要：grace 天数、APL 条款、reinstatement 期限 | 规则边界 | 标 `contractTermsUnverified`，不得对外承诺 |

## 核心流程

1. **冻结快照**：固定 `asOf` 日期，同一客户多张保单聚合为一户，删掉 SSN、完整账户号、完整保单号，工作文件只留匿名编号。
2. **六项信号打标**（可叠加，单项取最高分，总分封顶 100）：

| 信号 | 触发条件 | 分值 |
|---|---|---|
| 未缴保费 | 已进入 grace；或逾期但尚未进 grace | 30 / 20 |
| 扣款失败 | 近 90 天失败 ≥2 次；失败 1 次 | 28 / 18 |
| 贷款占比 | loan ÷ cashValue ≥70%；50–69%；30–49% | 22 / 14 / 7 |
| 长期无联系 | 最近联系 >18 个月；12–18 个月 | 20 / 12 |
| 受益人异常 | 受益人为已故或前任配偶；contingent 缺失 | 15 / 12 |
| 高龄 | ≥85 岁；80–84 岁；70–79 岁 | 10 / 7 / 4 |

   高龄本身不是失效原因，只是「可联系性与决策支持」权重；禁止仅凭年龄判断或降级服务。

3. **分档派单**：P0 ≥70（24 小时内首次触达）；P1 45–69（3 个工作日内）；P2 25–44（10 个工作日内，邮件为主）；P3 <25（并入常规年度触达）。P0 每户指定唯一 owner，同户不得多人同时外呼。
4. **按 30/60/90 逐级加码**：

| 阶段 | 目标 | 具体动作 | 升级条件 |
|---|---|---|---|
| Day 0–30 | 止损：让钱重新进来 | 确认失败原因码；更新 payment method；补缴欠款；改缴费频率；如条款允许申请 APL 或 premium mode 变更 | 30 天未缴费且已出 grace → 转 P0 加急 |
| Day 31–60 | 恢复健康：降杠杆、稳缴费 | 保单体检（现金价值/贷款/COI）；评估部分还贷、降保额、reduced paid-up 等 carrier 允许的选项；核对受益人 | 现金流无法支撑 → 进 60 天决策会 |
| Day 61–90 | 挽回或有序退出 | 计算 reinstatement 成本；比较复效、1035 交换、退保；出一页决策说明（选项/成本/风险）交客户与 CPA | 客户拒付或失联 3 次 → 结案归档留痕 |

5. **套用 carrier 规则，不自造宽限期**（下表为常见区间，必须逐单核对条款与 carrier 书面规则）：

| 规则 | 常见值 | 对干预的影响 |
|---|---|---|
| Grace period | 月缴 30/31 天；年缴/半年缴约 61 天 | grace 内缴清通常不构成 lapse，优先级最高 |
| 宽限期内保障 | 通常仍然有效（以条款为准） | 可据实告知，但不得承诺理赔结果 |
| 失效后现金价值处理 | 有 APL 条款可能自动垫缴；否则转为 reduced paid-up 或退保价值 | 先查条款再谈选项 |
| Reinstatement 期限 | 通常 lapse 后 3–5 年内可申请 | 逾期即失去复效机会，必须写进名单 |
| 复效条件 | 补缴欠缴保费 + 利息，可能需重新核保/健康声明 | 健康恶化可能被拒或加费，不得承诺必成 |
| Term 类产品 | 多数无现金价值，复效多需重新核保 | 优先在 grace 内解决 |

6. **按场景使用话术**（逐户单发，不群发、不施压、不承诺）：

| 场景 | 中文话术 | English script |
|---|---|---|
| 扣款失败首次触达 | 「我们注意到本期保费未能成功扣款，可能只是银行卡信息过期。为避免保单进入宽限期，我今天可以帮您更新付款方式，您方便用哪张卡？」 | "Your premium draft did not go through this cycle, which is often just an expired card. To keep the policy out of its grace period, I can update the payment method with you today." |
| 已进 grace | 「您的保单当前处于宽限期内，截止日是 X 月 X 日。在此之前完成缴费，保单通常不受影响，具体以保单条款为准。需要我现在帮您安排吗？」 | "The policy is in its grace period, which ends on <date>. Paying before then usually keeps coverage in force under the policy terms. Would you like me to help arrange the payment now?" |
| 贷款占比偏高 | 「您的保单贷款目前约占现金价值的 X%。我们可以一起看看部分还贷或调整缴费的选项，避免未来现金价值被利息侵蚀。」 | "Your policy loan is about X% of cash value. Let's review partial repayment or premium options so interest does not erode the cash value." |
| 复效跟进 | 「保单已失效，但条款允许在 X 个月内申请复效，通常需要补缴保费和利息，并可能需要重新核保。我可以帮您把材料清单准备好。」 | "The policy has lapsed, but the contract allows a reinstatement request within X months. It usually requires back premiums plus interest and may require underwriting. I can prepare the document list." |

7. **与保单服务联动**：付款方式变更、受益人变更、复效、退保申请一律转 `policy-service-request` 走表单与授权流程，不在对话里直接改数据。
8. **回写与复盘**：每户结局（已补缴/已约/拒付/失联/已失效）写回，按周滚动更新名单；`client-annual-review` 发现的新信号回流本名单。

## 检查清单

| # | 检查 | 不通过时 |
|---|---|---|
| 1 | `asOf`、数据来源、去重规则已记录 | 重跑快照 |
| 2 | 工作文件与邮件中无 SSN、完整账户号、完整保单号 | 立即删除重建 |
| 3 | 每户的 grace 截止日与 reinstatement 期限已核对到条款级 | 标 `contractTermsUnverified`，先查 |
| 4 | 渠道许可与 DNC 状态已逐户核对 | 该渠道禁用，改授权渠道 |
| 5 | 全部 P0 已人工复核，抽样差异率 ≤5% | 修正规则后重跑 |
| 6 | 每户有唯一 owner 与明确截止日 | 重新派单 |
| 7 | 话术中无「保证复效」「保证赔付」「收益承诺」 | 改写后再发 |
| 8 | 受益人/贷款等推断项均标注「待客户确认」 | 补标注 |
| 9 | 需客户签署的动作已转服务流程 | 不得口头承诺已办理 |
| 10 | 输出可被他人按同一规则复算 | 补权重与阈值 |

## 输出（JSON 代码块）

```json
{
  "runId": "LP-2026-Q4-01",
  "asOf": "2026-12-11",
  "totals": {"households": 240, "atRisk": 58, "P0": 9, "P1": 16, "P2": 21, "P3": 12},
  "scoring": {"cap": 100, "tiers": {"P0": 70, "P1": 45, "P2": 25}, "weights": {"unpaidPremium": 30, "draftFail": 28, "loanRatio": 22, "noContact": 20, "beneficiary": 15, "age": 10}},
  "riskRoster": [
    {"clientRef": "H-0142", "tier": "P0", "score": 82, "flags": ["draft_fail_2x", "grace_active"], "graceEndsOn": "2026-12-24", "loanRatio": null, "owner": "agent-A", "firstTouchBy": "2026-12-12T12:00:00-06:00", "script": "grace_active", "nextAction": "call, then update payment method", "escalateIf": "no payment by 2026-12-22"}
  ],
  "carrierRules": [{"product": "UL", "graceDays": 31, "apl": true, "reinstatementMonths": 60, "evidence": "policy contract", "verified": false}],
  "cadence": [
    {"window": "day0-30", "goal": "restore payment", "owner": "agent", "kpi": "graceCureRate"},
    {"window": "day31-60", "goal": "delever and stabilize", "owner": "agent", "kpi": "loanRatioAfter"},
    {"window": "day61-90", "goal": "reinstate or exit orderly", "owner": "agent+CPA", "kpi": "reinstatementRate"}
  ],
  "metrics": {"lapseRate13m": 0.041, "lapseRate25m": 0.068, "rescueRate": 0.63, "graceCureRate": 0.78, "reinstatementRate": 0.41, "contactRate": 0.86},
  "excluded": [{"clientRef": "H-0007", "reason": "no channel consent on file"}],
  "openQuestions": ["is APL elected on this policy?", "who holds POA if the client is incapacitated?"],
  "disclaimer": "coverage and reinstatement follow carrier underwriting and policy terms; tax items go to CPA"
}
```

**指标口径**（写进周报，不换公式）：

```
13 个月失效率 = 观察期内第 13 个月失效保单数 ÷ 期初有效保单数
25 个月失效率 = 观察期内第 25 个月失效保单数 ÷ 期初有效保单数
挽回率 = 本批已恢复缴费或已提交复效的户数 ÷ 本批 P0+P1 户数
grace 治愈率 = grace 内完成缴费的保单数 ÷ 进入 grace 的保单数
```

## 合规与边界

- 不承诺承保、复效、理赔或收益；grace 天数、复效条件、APL 是否生效一律以 carrier 书面规则与保单条款为准，条款未核实的标 `contractTermsUnverified`。
- 退保、lapse 导致的应税增益、贷款抵减、1035 交换只列问题并转 CPA；受益人顺位、POA、遗产事项转律师，本技能不给结论。
- 触达遵守分渠道同意、DNC 与本地时区（9:00–20:00）；客户要求停止联系立即全渠道标记。不群发，不向第三方披露保单细节。
- 只处理脱敏数据；不记录 SSN、完整账户号、完整保单号或任何访问凭据。
- 不以「保单要失效了」制造恐慌促成加保或替换；替换必须走州 replacement 规则与披露。
- 高龄客户的决策支持需确认授权（POA/受托人），不得绕过本人授权操作保单。

## 相关技能

- `policy-service-request` — 付款方式、受益人、复效、退保的实际提交与工单跟踪
- `client-annual-review` — 年度检视发现贷款、受益人、缴费风险并回流本名单
- `policy-review-batch` — 全 book 批量筛查与分档，本技能的执行层
- `policy-loan-analysis` — 贷款占比高时的净现金价值与 lapse 年份测算
- `retention-nurture` — P2/P3 的低频培育，避免过度打扰
- `outbound-strategist` — 外呼时段、接通率与合规话术打磨
- `compliance-guardrails` — 触达内容发布前的红线复核
- `premium-financing` — 融资保单的抵押追缴与 lapse 联动
