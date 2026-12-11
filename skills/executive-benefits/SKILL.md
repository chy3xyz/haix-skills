---
name: executive-benefits
version: 1.19.1
description: Use when designing or reviewing an executive compensation package that layers 409A deferred comp, 162 bonus, split-dollar, COLI/BOLI, group carve-out, golden handcuffs or key person coverage, and needs a tax, accounting and ERISA/securities comparison with an implementation checklist.
---

# 高管福利方案设计 — Executive Benefits Design & Review

高管福利不是"再买一份保险"，而是把 **谁拥有、谁付税、何时扣除、能否留人** 装进同一张成本表。本技能把 NQDC、162 bonus、split-dollar、COLI/BOLI、group carve-out、golden handcuffs 与 key person 放进同一框架，做方案对比与实施排期。

## 何时用
- 企业主 / CEO / CFO 要为 3–20 名核心高管补退休收入、身故保障或控制权变更保护
- 现有 NQDC 计划要新增或修订，或怀疑存在 409A 文档、election timing、distribution 缺口
- 讨论 split-dollar regime（endorsement vs collateral assignment），或公司持有 COLI/BOLI（key person、buy-sell funding、benefit 融资）
- 做 group carve-out、golden handcuffs，或涉及 162(m)、280G、Section 16 / 10b5-1 与薪酬披露

## 输入
| 字段 | 必填 | 说明 |
|---|---|---|
| 公司类型与股权 | 是 | C/S corp、LLC、上市/私营、股东结构；决定 162(m)、280G 与证券规则 |
| 高管名册 | 是 | 代号、年龄、角色、薪酬、任期；只写代号，不写 PII |
| 现有薪酬、计划与保单 | 是 | base、bonus、equity、deferred comp 余额、vesting、split-dollar；owner/insured/beneficiary、face、CSV、loan、MEC、101(j) consent |
| 目标与留存期 | 是 | 退休替代率、身故保障、CIC 保护、留人年限与 forfeiture 触发条件 |
| 税务、会计与监管 | 是 | 联邦/州边际税率、corporate rate、FICA、AMT、当月 AFR、term rate、ASC 口径、审计/披露与 BOLI 监管 |

## 核心流程
### 1. 先定四个归属：owner / payor / taxpayer / timing
| 工具 | 资产或保单 owner | 员工当期应税 | 雇主扣除 | 主要约束 |
|---|---|---|---|---|
| 162 bonus | 员工 | premium + gross-up 计入 W-2 | 按薪酬扣除 | reasonable comp；上市公司 162(m) $1M cap |
| 409A NQDC | 雇主 / rabbi trust | 递延期间不计税 | 实际支付时 §404(a)(5) | 书面计划、6 类支付事件、specified employee 延迟 6 个月 |
| split-dollar EB | 雇主（endorsement） | 当前寿险保障的 term cost | 不可扣（§264） | §1.61-22；101(j)；终止/退保结算 |
| split-dollar loan | 员工（collateral assignment） | 按 AFR 计息则无 | 利息与 §7872 | 现金值可能低于贷款余额 |
| COLI / BOLI | 公司 | 现金值增长不立即计税（内部 buildup） | premium 不可扣 | 101(j) notice + consent 须在签发前 |
| group carve-out | 员工个人保单 | 超额 group term 按 Table I | premium 走 162 bonus | §79(d) 非歧视测试、核保 |
| golden handcuffs | 公司（现金/股权） | 归属时或 §83 时点 | 归属/支付时扣除 | §83(b) 30 天、409A、280G、clawback |

### 2. 量化成本与税后价值（统一税率假设，便于横向比较）
**162 bonus / double bonus**：员工拿到等于保费的应税奖金，净自付为 0。
```
grossUp          = premium / (1 − employeeMarginalRate)
employerCash     = premium + grossUp
employerAfterTax = employerCash × (1 − corporateRate)
```
示例：premium 50,000、边际税率 42%（37% 联邦 + 5% 州）→ gross-up 36,207，雇主现金 86,207，21% 公司税后 68,104；员工 W-2 增加 86,207。保费通常计入 FICA 工资，需另加 payroll 成本。

**409A NQDC**：递延本身不创造价值，价值来自"缴税时点税率更低"。
```
FV       = deferral × (1 + g)^n
afterTax = FV × (1 − retirementRate)
penalty  = 20% × vested amount + interest（409A 失败）
```
示例：500,000 递延 10 年、6% 增长 → 895,424；退休税率 32% → 608,888。现在按 42% 缴税再投资则 10 年后 519,346，差额 +89,542。若退休税率不低于当前税率，递延只剩信用风险与 409A 罚则。公众公司 specified employee 离职后延迟 6 个月支付。

**split-dollar**：economic benefit regime 只对"当前寿险保障"征税（term cost 取 carrier alternative term rate，无则 IRS Table 2001）；loan regime 按 AFR 计息。
```
economicBenefit = faceAmount / 1000 × termRatePer1000
PV              = Σ economicBenefit / (1 + r)^t
loanBalance     = Σ advance × (1 + AFR)^t
```
示例：face 2,000,000、term rate 4.00/1,000 → 年应税 8,000，10 年按 4% 折现约 64,887。loan regime 每年借 100,000、AFR 4.5% → 第 10 年贷款余额约 1,284,118；CSV 低于余额时，退出、解约或豁免贷款都会产生税务与会计后果。

**COLI / BOLI 与 key person**：
```
免税身故金 = face   仅当 notice + consent 且命中 101(j)(2) 例外
否则       = 已缴 premium（超额部分计入公司应税收入）
MEC 检查   = 保费 / 7702A 7-pay 限额；超限则 distribution 先税后本
```
示例：key person face 5,000,000、年缴 60,000；高管离职满 12 个月后身故且不属例外 → 超过已缴保费部分缴公司所得税。consent 须在签发前取得，事后补签无效。

### 3. 方案对比矩阵（同一预算下的 7 个选项）
| 方案 | 年雇主税后成本 | 员工 10 年税后价值 | 会计影响 | 留人强度 | 主要风险 |
|---|---|---|---|---|---|
| A 162 bonus | 68,104 | 保单权益（以 illustration 为准） | 当期费用 | 中 | 162(m)、MEC、离职带走 |
| B 409A NQDC | 递延负债 | 608,888（退休税率 32%） | ASC 710 负债 | 高 | 409A 罚则、信用风险 |
| C split-dollar EB | 保费机会成本 | 身故金 + 现金值权益 | 资产/费用 | 高 | term cost 随年龄上升 |
| D split-dollar loan | 利息与机会成本 | 现金值 − 贷款余额 | 应收贷款 | 中 | CSV < loan 的 upside-down |
| E COLI | 60,000 现金流 | 不直接归属员工 | ASC 325-30 | — | 101(j)、MEC、监管审查 |
| F group carve-out | 视 group term 规模 | 个人保单权益 | 福利费用 | 低–中 | §79 非歧视、核保 |
| G golden handcuffs | 归属期费用 | 股权/现金归属价值 | ASC 718 | 高 | §83(b)、280G、clawback |

排序原则：合规摩擦低、可逆性高优先；tax deferral 只在税率差 > 10 个百分点时进前三；留人需求强时 vesting 与递延并用，但不要用 forfeiture 规避 409A。

### 4. 过五道合规闸门
| 闸门 | 必查项 | 责任方 |
|---|---|---|
| 409A | 书面计划、初始 election 时点、6 类支付事件、禁止加速、再递延 12 个月 + 5 年 | 税务律师 |
| ERISA | top-hat 资格（unfunded + select group）、120 天内 DOL 声明、SPD、是否需 Form 5500 | benefits counsel |
| 税法 | 101(j) consent、§264、§7702A MEC、§280G 3 倍 base、§162(m)、§83(b) 30 天、§7872 | CPA / 税务律师 |
| 证券 | 上市公司 Section 16、10b5-1、薪酬披露；私营公司 Rule 701 / 计划权益是否需注册 | 证券律师 |
| 会计 | ASC 710（NQDC 负债）、ASC 718（股权）、ASC 325-30（COLI 资产）、ASC 740 | 审计师 / CPA |

### 5. 排实施节奏（8 周 + 年度复核）
1. **第 1–2 周**：comp committee 确认目标、预算、eligibility 与 vesting 原则，形成书面决议。
2. **第 2–4 周**：法务/税务出意见；carrier 预核保（年龄、健康、face、foreign travel）。
3. **第 3–5 周**：固定 split-dollar 模式或 409A plan document、beneficiary 与 consent 文本。
4. **第 5–6 周**：会计 memo + 董事会/委员会批准；上市公司同步披露与 Section 16 申报。
5. **第 6–8 周**：签发保单、缴费、payroll 设置、沟通；top-hat 声明 120 天内提交，每年 Q1 复核费率、term cost、贷款/AFR 与 101(j) 名单。

## 检查清单
- [ ] 每个工具的 owner / payor / beneficiary / taxpayer 已逐项确认
- [ ] 409A：书面计划、election timing、支付事件、specified employee 6 个月延迟齐备
- [ ] 101(j) notice + consent 在签发前取得，例外类型有书面记录
- [ ] split-dollar regime 已书面固定；AFR 用当月 IRS 值
- [ ] 162 bonus 的 gross-up、FICA、162(m) 上限已核算
- [ ] group carve-out 的 §79(d) 非歧视测试与 carrier 承保确认
- [ ] ERISA top-hat 资格、120 天 DOL 声明、SPD；280G、§83(b)、证券披露已交律师
- [ ] 会计处理经审计师预沟通；CSV/贷款/退保后果已列示
- [ ] 数字标注假设年度与来源、文档无 PII；未承诺承保/收益/税率/税务结果

## 输出
```json
{
  "assumptions": {"taxYear": 2026, "federalRate": 0.37, "stateRate": 0.05, "employeeRate": 0.42, "corporateRate": 0.21, "afr": 0.045, "termRatePer1000": 4.0, "growth": 0.06, "retirementRate": 0.32},
  "company": {"entityType": "C-corp", "publiclyTraded": false, "employees": 240, "coveredExecutives": 6},
  "objectives": ["retirement gap", "retention 5 years", "death benefit", "change-of-control protection"],
  "plans": [
    {"id": "A", "type": "162Bonus", "owner": "executive", "premium": 50000, "grossUp": 36207, "employerCash": 86207, "employerAfterTaxCost": 68104, "employeeTaxable": 86207, "fit": 0.8},
    {"id": "B", "type": "409A_NQDC", "owner": "employer", "deferral": 500000, "projectedValue": 895424, "afterTaxValue": 608888, "taxableNowAlternative": 519346, "netAdvantage": 89542, "failurePenalty": "20% + interest", "fit": 0.7},
    {"id": "C", "type": "SplitDollarEconomicBenefit", "owner": "employer", "faceAmount": 2000000, "annualEconomicBenefit": 8000, "tenYearPV": 64887, "fit": 0.6},
    {"id": "D", "type": "SplitDollarLoan", "owner": "executive", "annualAdvance": 100000, "afr": 0.045, "loanBalanceYear10": 1284118, "risk": "cash value may trail loan balance", "fit": 0.45},
    {"id": "E", "type": "COLI", "owner": "company", "faceAmount": 5000000, "annualPremium": 60000, "section101j": {"noticeConsent": true, "exclusionIfNoConsent": "limited to premiums paid"}, "fit": 0.65},
    {"id": "F", "type": "GroupCarveOut", "owner": "executive", "groupTermBase": 50000, "excessTaxedAtTableI": true, "fit": 0.55},
    {"id": "G", "type": "GoldenHandcuffs", "owner": "company", "vesting": [0.25, 0.5, 0.75, 1.0], "section83bDeadlineDays": 30, "fit": 0.75}
  ],
  "comparison": {"ranking": ["A", "G", "B", "E", "C", "F", "D"], "note": "deferral enters top three only if retirement rate is at least 10 points lower"},
  "implementation": [
    {"step": 1, "action": "comp committee approves objectives, budget, eligibility", "owner": "comp committee", "week": 2, "gate": "written resolution"}, {"step": 2, "action": "tax and ERISA counsel opinion; carrier pre-screen", "owner": "counsel", "week": 4, "gate": "opinion letter"},
    {"step": 3, "action": "plan document, split-dollar agreement, 101(j) consent", "owner": "counsel", "week": 5, "gate": "signed before issue"}, {"step": 4, "action": "accounting memo, board approval, securities filing", "owner": "CFO", "week": 6, "gate": "auditor concurrence"},
    {"step": 5, "action": "issue policy, payroll set-up, participant communication, top-hat DOL filing (120 days)", "owner": "HR", "week": 8, "gate": "filing receipt"}
  ],
  "risks": ["409A documentation gap on existing NQDC", "101(j) consent missing on in-force COLI", "split-dollar loan balance above cash value", "162(m) deduction limit", "illustration is not a guarantee"],
  "professionalReview": ["tax counsel", "ERISA counsel", "CPA/auditor", "securities counsel", "carrier underwriter"],
  "disclosure": "Illustrative only; not tax, legal or accounting advice; coverage subject to carrier underwriting and policy terms"
}
```

## 合规与边界
- 本技能只做方案结构、成本测算与实施排期，**不构成税务、法律、会计或精算意见**；409A 认定、101(j)、ERISA、证券注册与会计结论由律师、CPA、审计师出具。
- 不承诺承保、费率、现金值、身故金、收益或税率；一切以 carrier 核保结果与保单/计划条款为准。
- 不协助规避 409A、虚假 vesting、以 forfeiture 变相递延、隐瞒受益所有权或规避 280G。
- 文档与对话中不保存客户 PII、真实保单号、API key 或内部系统名；示例一律用代号与占位符。
- 法律/税务问题一律转交律师/CPA，不替客户下结论。

## 相关技能
- `premium-financing`：split-dollar 与 COLI 的融资、杠杆与 lapse 风险
- `estate-tax-liquidity` / `buy-sell-planning` / `business-valuation`：身故流动性、股权退出与估值
- `compliance-guardrails`：州合规与销售材料审查
- `benefits-renewal-strategy` / `benefits-employee-comms`：集团福利续保与员工沟通
