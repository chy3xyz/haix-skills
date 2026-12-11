---
name: final-expense-planning
version: 1.22.0
description: Use when a family or client needs to size funeral and final-expense needs, compare small-face whole life, simplified issue, and preneed options, or review beneficiary and funeral-home assignment before submission.
---

# 丧葬与最终费用规划 — Final Expense Planning

Final expense 不是"小保单"，而是把不可预测的丧葬账单变成可预算的固定保费。做对三件事即可：用本地价格算总额、按核保能力选形态、处理好受益人 / 葬仪社 assignment / Medicaid 三条线。

## 何时用

- 客户 50–85 岁，无寿险或只有 group term，担心"走的时候给家里留账单"
- 家庭要为一次 funeral/burial 做预算想锁定成本，或已有 preneed 想评估是否还要 small-face WL 补缺口
- 客户问"保险能不能付葬礼"且正在做 Medicaid 规划（必须转介律师）
- 受益人写着 "estate"、未成年人或已故配偶，需要修正
- 客户被"guaranteed issue 免体检"吸引，需解释 graded benefit

## 输入

| 字段 | 说明 | 必填 |
|---|---|---|
| 年龄 / 性别 / 州 | 决定产品可用性、费率与州规则 | 是 |
| 健康史（诊断、用药、住院、吸烟、身高体重） | simplified / guaranteed issue 的资格线 | 是 |
| 丧葬偏好（土葬 / 火化 / 仪式规模） | 决定成本区间 | 是 |
| 本地 funeral home 的 General Price List（GPL） | FTC Funeral Rule 保障客户可索取 | 建议 |
| 现有资源（preneed、group life、指定储蓄、burial fund） | 逐项抵扣需求 | 是 |
| 家属人数与异地出行需求 | 交通、住宿、餐饮预算 | 否 |
| 是否处于 Medicaid spend-down | 触发合规升级，转 elder law attorney | 否 |
| 受益人结构（未成年、残疾、遗产） | 影响 designation 与 assignment | 是 |

## 核心流程

**Step 1 — 用本地 GPL 量化成本，建立需求底线**

| 项目 | 常见区间（USD） | 备注 |
|---|---|---|
| 基本服务 + 遗体接运/处理 | 2,000–4,500 | 通常必选 |
| 追悼会 / 瞻仰 | 1,000–4,000 | 规模决定 |
| 棺材 / 骨灰盒 | 1,000–8,000 / 200–1,500 | 客户可自带（FTC 权利） |
| 墓地 + 开合 + 墓碑（土葬） | 4,000–9,000 | 城市差异极大 |
| 火化 + 骨灰安置 | 1,500–4,000 | 不含仪式 |
| 临终医疗自付 + 家属交通住宿 | 3,000–13,000 | 按医保与人数估 |

```
土葬全包 ≈ 12,000–20,000    火化全包 ≈ 5,000–9,000
需求 = 成本合计 + 应急 10%–15% − 已有资源（preneed / group life / 指定储蓄）
```

**Step 2 — 取整到产品面额档位（常见 $5,000 递增），核对最低面额与 issue limit**

**Step 3 — 按核保能力选形态**

| 形态 | 面额 / 年龄 | 核保 | 适合谁 |
|---|---|---|---|
| Simplified issue WL | 2,000–25,000（部分到 50,000），50–85 | 0–3 问 + MIB/Rx，无体检 | 健康尚可的大多数客户 |
| Fully underwritten small WL | 5,000–50,000，18–80 | 体检 / APS | 体况复杂但可保，要更低费率 |
| Guaranteed issue WL | 2,000–25,000，45–85 | 不问健康问题 | 严重病史；前 2 年 graded benefit |
| Preneed（funeral home 合同） | 按 GPL 定价 | 简核 / 保证 | 想锁定丧葬价格与执行方 |
| Term 转换 | 视原保单 | 视条款 | 已有 term 的客户 |

**Step 4 — 测保费可负担性**

```
年保费上限 ≈ 家庭年收入 × 3%–5%
盈亏平衡年数 = 面额 ÷ 年保费
```

- 盈亏平衡年数 > 预期余命时，客户处在"缴进去可能多于赔出来"的区间，必须讲明并给替代方案（加大 offset、先做 preneed、或降面额）。
- 月缴通常比年缴贵 5%–10%；量级参考：65 岁女性 $15,000 面额 simplified issue 约 $70–$120/月，最终以 carrier 正式 rate 为准。

**Step 5 — 受益人 / 葬仪社 assignment**

- 写全 primary + contingent，明确 per stirpes / per capita，禁止用 "estate" 兜底。
- 未成年或残疾受益人：custodian/UTMA 或 special needs trust，先确认再提交。
- Absolute assignment（通常不可撤销）把赔付直接付给 funeral home，可限定金额，超额仍付受益人；collateral assignment 是担保工具，勿混用于丧葬。
- assignment 改变受益人权利，必须让客户书面确认，并核对 carrier 指定表格。

**Step 6 — 与 preneed 的区别讲清楚**

| 维度 | Preneed | Final expense WL |
|---|---|---|
| 合同相对方 | funeral home | 保险公司 |
| 价格锁定 | 锁定今日 GPL | 只锁面额，不锁丧葬价格 |
| 现金价值 / 退款 | 州法规定，常不可退 | 有现金价值，可退保 |
| 可携带性 | 常限指定 funeral home | 全国有效 |
| Medicaid 处理 | 州法差异大，须个案确认 | 州法差异大，须个案确认 |

**Step 7 — 核保与理赔**

- simplified issue 常见披露项：吸烟/尼古丁、身高体重、2 年内住院或手术、氧气、ADL、癌症、心脏病、中风、COPD、糖尿病并发症、DUI。
- 2 年 contestability；guaranteed issue 常见前 24 个月只退保费加利息。
- 理赔材料：certified death certificate、claimant statement、保单副本、assignment 文件；funeral home assignment 通常 24–48 小时内可付。

**Step 8 — Medicaid spend-down 只提示、不下结论**

- 不可撤销 preneed / funeral trust 在部分州可作豁免资源；可撤销合同通常计为资源。
- 人寿保险现金价值豁免有上限，各州不同；转换或 assignment 可能被认定 transfer for less than fair value，触发 look-back 与 penalty period。
- 结论由 elder law attorney 与 CPA 出具，代理人只交齐事实、合同与文件。

## 检查清单

- [ ] 成本来自本地 GPL 或至少 2 家 funeral home 报价，不用全国均值
- [ ] 已有资源逐项列明并抵扣，面额 ≥ 需求测算且不超过 issue limit
- [ ] 健康披露与客户自述一致，未替客户"选答案"
- [ ] 年保费占家庭收入 ≤ 5%，客户能持续缴到预期余命
- [ ] 受益人姓名、关系、比例、顺序齐全，无 "estate"
- [ ] assignment 类型与金额写清，客户已书面确认
- [ ] preneed 与 WL 的差异已解释并留痕
- [ ] Medicaid 场景已转介律师，代理人未给合规结论
- [ ] 材料中无客户 PII，保单号不入聊天、邮件或工单正文

## 输出

```json
{
  "clientProfile": {"age": 68, "sex": "F", "state": "TX", "tobacco": false},
  "funeralPreference": "burial",
  "costEstimate": {"funeralHome": 7800, "cemetery": 6200, "finalMedical": 3500, "familyTravel": 2000, "contingencyPct": 12, "total": 21800},
  "existingResources": {"preneed": 0, "groupLife": 5000, "earmarkedSavings": 3000},
  "need": {"gross": 21800, "offset": 8000, "net": 13800, "recommendedFace": 15000},
  "affordability": {"annualPremium": 1080, "pctOfIncome": 2.7, "breakEvenYears": 13.9, "withinBudget": true},
  "productComparison": [
    {"type": "simplifiedIssueWL", "face": 15000, "underwriting": "0-3 questions, no exam", "estMonthly": 90, "notes": "level death benefit"},
    {"type": "guaranteedIssueWL", "face": 15000, "underwriting": "no health questions", "estMonthly": 145, "notes": "graded benefit first 24 months"},
    {"type": "preneed", "face": null, "underwriting": "funeral home contract", "estMonthly": 0, "notes": "locks today's GPL, state regulated"}
  ],
  "beneficiary": {"primary": [{"name": "spouse", "pct": 100}], "contingent": [{"name": "adult child A", "pct": 50}, {"name": "adult child B", "pct": 50}]},
  "assignment": {"type": "absolute", "payee": "funeral home", "capAmount": 14000, "irrevocable": true},
  "openQuestions": ["confirm state Medicaid treatment of irrevocable preneed", "verify carrier absolute assignment form"],
  "referrals": ["elder law attorney", "CPA"]
}
```

## 合规与边界

- 不承诺承保、费率或理赔结果；一切以 carrier 核保手册与保单条款为准。
- 不承诺收益或"稳赚"；WL 是保障产品，不是投资建议。
- Medicaid、遗产、税务问题交 elder law attorney / CPA，代理人只提供事实与文件。
- 按 life insurance license 展业，preneed 另需州 preneed license；replacement 受州法与 NAIC Model 613 约束，必须出具 replacement notice。
- 不收集、不转发客户 PII 与真实保单号；示例数据一律虚构。
- 费率数字仅为量级参考，签单前用 carrier 正式 rate 复核，并保留客户确认记录。

## 相关技能

- `needs-analysis`：家庭整体保障缺口
- `estate-planning-coordination`：受益人、信托与遗产协调
- `long-term-care-planning`：长期护理与 Medicaid 前置规划
- `underwriting-risk-questionnaire`：核保风险预判
- `case-submission`：提交与材料清单
