---
name: case-design-optimizer
version: 1.19.0
description: Use when a client must choose between IUL, GUL and whole life under one premium budget, or when existing carrier illustrations must be compared on guaranteed values, funding level, and loan/lapse sensitivity before any recommendation.
---

# IUL / GUL / WL 同预算方案设计对比 — Case Design Optimizer

同一笔保费预算下，三种产品的差别不在「哪个更好」，而在**用多少钱换多少保证身故金、多少非保证现金价值、以及多大的 lapse 风险**。本技能把三个 design 放到同一基准上做结构化对比，按客户目标加权输出推荐框架，不做产品排名。所有数值以 carrier 正式 illustration 和保单条款为准。

## 何时用

- 新案客户在 IUL / GUL / WL 之间犹豫，且已有 2–3 份 carrier illustration
- 客户给出明确预算（例如 $25,000/年 × 10 年），问「同样的钱买哪个」
- 客户目标变化：从纯身故保障转向现金价值/退休补充，需要重做 funding
- 年度检视或替换前，对比 in-force 保单与新设计
- 企业主 key person、buy-sell 案，保证性优先于现金价值
- 客户问「哪个产品最好」「能不能保证不亏」——先把问题转成目标排序和硬约束

## 输入（表格）

| 字段 | 说明 | 必填 |
|---|---|---|
| 目标排序 | 身故保障 / 现金价值 / 保证性 / 保费预算 四项按客户优先级排序 | 是 |
| 客户画像 | 年龄、性别、州、健康等级（table rating、APS 状态）；只用脱敏标签 | 是 |
| 保费预算 | 年缴保费 × 缴费年限 = 总预算（示例：$25,000 × 10 = $250,000） | 是 |
| 保额目标 | 目标 face 或可接受区间（示例：$1M–$2.5M） | 是 |
| 时间跨度 | 持有到多少岁（保守取 90）、何时开始取钱、每年取多少 | 是 |
| 风险承受 | 能接受多少非保证成分；是否接受 0% 保证下限的 IUL | 是 |
| 三份 illustration | IUL / GUL / WL 各一份 carrier 正式 illustration，含保证列与非保证列 | 是 |
| 假设情景 | credited rate 三档（保证 / 中间 / 当前 −2%）、loan rate 两档 | 是 |
| 现有保单 | 替换场景需 in-force illustration、贷款余额、MEC/1035 状态 | 视情况 |

## 核心流程

1. **锁定目标权重**：与客户逐项确认排序，转成权重（示例：身故保障 0.4、保证性 0.3、现金价值 0.2、预算 0.1）。权重未确认前不进入对比，避免用「收益高」代替客户真实目标。
2. **统一比较基准**：优先**同保费**（same premium）比较 face；再用**同保额**（same face）比较保费作为校验列。IUL/GUL 是 flexible premium 的 UL 结构，WL 是保证保费的永久险，不能只用一个「保费/保额」比率排名。
3. **确定 funding 水平**：同一预算分别测算三档（见下表）。预算高于 non-MEC 上限时，先降 funding 或调整保额/年限，**不得为多放钱而默认 MEC**。
4. **三产品同预算对比**：每份 illustration 提取 year 5 / 10 / 20、年龄 70 / 85 / 90 的保证 DB、保证 CV、演示 CV、保证 lapse 年龄、退保费用期；单位统一到美元，缴费节奏统一。
5. **保证列优先判定**：IUL 保证列基于 0% floor 与保证 charge；GUL 通常保证到指定年龄不 lapse；WL 的保证 CV/DB 是合同保证。规则：**保证列在客户预期寿命（保守取 90 岁）前失效 → 该 design 不满足保证性目标**，直接移除或加保费重跑。
6. **贷款与 lapse 敏感性**：跑 4 个情景（base / credited −2% / loan rate +2% / 两者同时）× 20–30 年，计算 net CSV = CSV − loan、lapse 年、age 70 净身故金。预警线：贷款 > CSV 70%，或任一情景下 net CSV ≤ 0。
7. **Carrier illustration 一致性核对**：face、premium、death benefit option（A/B）、riders、assumed rate、loan rate、illustration date、州版本逐项对齐；不一致的列标 `unverified` 并排除出对比。**禁止手改数字或拼接不同 carrier 的数据**。
8. **推荐（框架而非排名）**：先用硬约束过滤（保证性、预算可持续性、MEC、lapse 红线），再在剩余方案上按权重打分，输出 1 个首选 + 1 个备选 + 明确 trade-off 与补件清单。

```
总保费 = 年缴保费 × 缴费年限
保费/保额比 = 年缴保费 / 初始 face（同保费基准下越低越好，仅作参考）
净现金价值 NetCSV(t) = CSV(t) − Loan(t)
保证杠杆 = 保证 DB / 总保费
```

### funding 三档对比

| 档位 | 定义 | 现金价值 | 主要风险 | 建议 |
|---|---|---|---|---|
| Minimum | 维持保证列不 lapse 的最低年缴（示例 $8,200/年） | 低 | IUL 保证列可能仍提前 lapse；缴费弹性掩盖不足 | 仅预算极紧时用，并写明保证 lapse 年龄 |
| Non-MEC | 缴到 guideline premium limitation 以下并留 5–10% buffer（示例 $25,000/年） | 中等 | 超缴即触发 MEC；须每年 7-pay 复核 | **默认档位** |
| Maximum / MEC | 超过 7-pay 测试的缴法（示例 $41,000/年） | 高 | MEC：取款/LIFO 计税、贷款税务复杂 | 除客户明确接受 MEC 税务且 CPA 出书面意见外不做 |

### 三产品同预算速览（示例，$25,000 × 10 年）

| 指标 | IUL | GUL | WL (10-pay) |
|---|---|---|---|
| 初始 face（同保费） | $1,150,000 | $2,000,000 | $700,000 |
| 保证 lapse 年龄 | 71 | 90+（保证至 90） | 不 lapse（按期缴费） |
| 保证 CV @70 | $98,000 | 极低（< $20,000） | $230,000 |
| 演示 CV @70 | $310,000 | 低 | $250,000 + 非保证红利 |
| 主要不确定性 | cap/par、COI | 无现金价值增长 | dividend 非保证 |
| 适配目标 | 现金价值潜力 | 保证身故保障 | 保证 + 稳定 CV |

## 检查清单

| # | 检查 | 红线 / 动作 |
|---|---|---|
| 1 | 目标排序与权重是否经客户确认 | 未确认 → 不做对比 |
| 2 | 比较基准是否统一（同保费 vs 同保额） | 混用 → 重算并标明基准 |
| 3 | 三份 illustration 的日期、假设、州版本是否一致 | 不一致 → 标 `unverified`，不出结论 |
| 4 | 保证列在 90 岁前是否 lapse | 是 → 淘汰或加保费重跑 |
| 5 | funding 是否做过 7-pay / guideline premium 测试 | 未做 → 降 funding，MEC 问题交 CPA |
| 6 | IUL 是否用当前 cap 当长期假设 | 是 → 改用中间/保证列 |
| 7 | 是否跑了 4 情景贷款与 lapse 压力测试 | 未跑 → 补测并标出 lapse 年 |
| 8 | 预算是否可持续（保费/收入、缴费年限） | 超过可承受现金流 → 降保费或缩年限 |
| 9 | 替换、MEC、1035、披露是否处理 | 未处理 → 合规复核后再提交 |
| 10 | 输出是否出现「保证收益/保证不亏」措辞 | 出现 → 删除并改为非保证表述 |

## 输出（JSON 代码块）

```json
{
  "case": {"age": 45, "sex": "male", "state": "TX", "healthClass": "preferred plus (assumed)", "annualBudget": 25000, "payYears": 10, "totalBudget": 250000, "horizonAge": 90},
  "objectives": {"order": ["deathBenefit", "guarantees", "cashValue", "budget"], "weights": {"deathBenefit": 0.4, "guarantees": 0.3, "cashValue": 0.2, "budget": 0.1}},
  "assumptions": {"deathBenefitOption": "A", "creditedRate": {"guaranteed": 0.0, "mid": 0.035, "currentMinus2": 0.045}, "loanRate": [0.05, 0.07], "illustrationMonth": "same for all three", "coi": "carrier guaranteed"},
  "fundingLevels": [
    {"level": "minimum", "annualPremium": 8200, "mecStatus": "non-MEC", "note": "lowest premium keeping guaranteed column to age 90"},
    {"level": "nonMEC", "annualPremium": 25000, "mecStatus": "non-MEC", "note": "guideline premium limitation minus 8% buffer"},
    {"level": "maximum", "annualPremium": 41000, "mecStatus": "MEC", "note": "exceeds 7-pay test; requires CPA written review"}
  ],
  "comparison": [
    {"product": "IUL", "carrierLabel": "carrier A", "face": 1150000, "annualPremium": 25000, "guaranteedLapseAge": 71, "guaranteedCVAge70": 98000, "illustratedCVAge70": 310000, "surrenderChargeYears": 15, "netDBage70": 1150000, "fitScore": 0.41, "eliminated": true, "reason": "guaranteed lapse before age 90 under guarantee priority"},
    {"product": "GUL", "carrierLabel": "carrier B", "face": 2000000, "annualPremium": 25000, "guaranteedLapseAge": 90, "guaranteedCVAge70": 18000, "illustratedCVAge70": 62000, "surrenderChargeYears": 10, "netDBage70": 2000000, "fitScore": 0.86, "eliminated": false, "reason": "highest guaranteed death benefit per premium dollar"},
    {"product": "WL", "carrierLabel": "carrier C", "face": 700000, "annualPremium": 25000, "guaranteedLapseAge": null, "guaranteedCVAge70": 230000, "illustratedCVAge70": 250000, "surrenderChargeYears": 10, "netDBage70": 700000, "fitScore": 0.72, "eliminated": false, "reason": "guaranteed cash value and level premium, lower face"}
  ],
  "stress": [
    {"product": "IUL", "scenario": "base", "lapseAge": 78, "netCSVage70": 190000, "loanPctOfCSV": 0.0},
    {"product": "IUL", "scenario": "creditedMinus2LoanPlus2", "lapseAge": 69, "netCSVage70": 0, "loanPctOfCSV": 0.78},
    {"product": "GUL", "scenario": "base", "lapseAge": null, "netCSVage70": 12000, "loanPctOfCSV": 0.0},
    {"product": "GUL", "scenario": "creditedMinus2LoanPlus2", "lapseAge": null, "netCSVage70": 9000, "loanPctOfCSV": 0.0},
    {"product": "WL", "scenario": "base", "lapseAge": null, "netCSVage70": 185000, "loanPctOfCSV": 0.2},
    {"product": "WL", "scenario": "creditedMinus2LoanPlus2", "lapseAge": null, "netCSVage70": 121000, "loanPctOfCSV": 0.35}
  ],
  "carrierConsistency": {"status": "verified", "checks": {"face": true, "premium": true, "deathBenefitOption": true, "riders": true, "assumedRate": true, "loanRate": true, "illustrationMonth": true, "stateVersion": true}, "unverifiedFields": []},
  "recommendation": {"framework": "hard constraints first, then weighted score; no product ranking", "primary": "GUL", "backup": "WL", "eliminated": ["IUL"], "tradeoff": "GUL maximizes guaranteed death benefit with almost no cash value; WL adds guaranteed cash value at roughly half the face; IUL fits only if cash value outranks guarantees and 10+ years of premium discipline is certain", "nextSteps": ["confirm objective weights with client", "re-run GUL and WL at 8200 and 41000 funding", "get 7-pay test from carrier", "replacement disclosure if an in-force policy is replaced"]},
  "disclaimers": ["no promise of return, premium, or underwriting outcome", "guarantees follow the carrier illustration and policy contract", "tax and legal items go to CPA and attorney"]
}
```

## 合规与边界

- 不承诺承保、费率、收益或「身故金一定免税」；cap/par、dividend、credited rate 均非保证，**以 carrier illustration 和保单条款为准**。
- 不做产品排名、不贬低其他 carrier 或 agent；只陈述同一基准下的差异与 trade-off。
- 替换（1035 / replacement）需按州 replacement 规则披露并取得客户确认，不得隐瞒原有保单成本。
- MEC（7-pay 测试）、取款 LIFO 计税、贷款利息、lapse/退保税务：本技能只列问题与影响，**结论交 CPA 书面出具**；遗产、受益、信托与所有权安排交律师。
- 不收集或写入 SSN、真实保单号、账户号、API key；只用 `carrier A/B/C`、`client 1` 等脱敏标签。
- illustration 不得修改、裁剪或跨 carrier 拼接；引用时标注 illustration date、assumed rate 与州版本。
- 遵守 Best Interest / suitability、佣金披露与州保险法；发现预算不可持续或客户不理解非保证成分时应明确建议降保额或改纯保障方案。
- 本技能所有数字为测算示例，不构成报价、招揽或收益预测。

## 相关技能

- `needs-analysis`：先量化保障缺口与预算，再进入产品对比
- `iul-illustration-review`：单份 IUL illustration 的 charges 与假设审阅
- `policy-loan-analysis`：贷款、净现金价值与 lapse 压力测试细节
- `heysen-policy-comparison`：多保单结构化差异对比（非寿险设计场景）
- `premium-financing`：大额保费融资结构（本技能不覆盖融资杠杆）
- `compliance-auditor`：替换、披露与州合规检查
- `case-submission`：定稿后材料提交与 carrier 跟进
