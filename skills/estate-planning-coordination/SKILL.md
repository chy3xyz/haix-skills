---
name: estate-planning-coordination
version: 1.27.0
description: Use when a client has estate tax exposure, needs an ILIT or trust-owned policy, is reviewing beneficiaries across will/trust/insurance, or when life insurance must coordinate with attorneys and CPAs. Produces an estate gap view, ownership options and a professional coordination plan.
---

# Estate Planning Coordination — 遗产规划协同

保险只是遗产规划的一块拼图。目标：**让保单的持有人、受益人、信托和遗嘱一致**，避免身故金进错口袋或被遗产税吃掉。

## 何时用

- 客户净资产接近或超过联邦/州遗产税免税额
- 已有 ILIT / 家族信托，但保单仍在个人名下
- 受益人写的是「配偶」，但已离婚/再婚
- 企业主：股权 + 寿险 + buy-sell 需要联动
- 跨州/跨境资产

## 输入

| 字段 | 说明 |
|---|---|
| 净资产与资产结构 | 房产、股权、投资、退休账户 |
| 联邦/州免税额 | 2026 联邦与所在州（标注年度，逐年核对） |
| 现有遗嘱/信托 | 谁起草、最后更新、受托人 |
| 现有保单 | 持有人、被保人、受益人、保额 |
| 家庭结构 | 配偶、子女、前配偶、特殊需求子女 |
| 企业股权 | 与 `buy-sell-planning` 联动 |

## 核心检查

| 检查 | 危险信号 | 动作 |
|---|---|---|
| 保单持有人 | 个人持有且遗产超免税额 | 评估 ILIT（注意 3 年回溯） |
| 受益人 | 前配偶、已故、无 contingent | 更新 beneficiary |
| 遗嘱 vs 保单 | 遗嘱写「全部给配偶」但保单写别人 | 统一口径 |
| 信托条款 | 信托不可撤销、受益人限制 | 律师复核 |
| 州遗产税 | 客户在 WA/OR/MA 等有州税 | 单独测算 |
| 特殊需求 | 受益人有 SSI/Medicaid | 用 special needs trust |
| 企业股权 | 无 buy-sell 或未 funded | 转 `buy-sell-planning` |

## 持有人结构选项

| 结构 | 优点 | 代价/注意 |
|---|---|---|
| 个人持有 | 简单、可控 | 计入遗产，可能被遗产税 |
| ILIT（不可撤销寿险信托） | 身故金通常不计入遗产 | 放弃控制权；3 年回溯；受托人成本 |
| 配偶互持 | 简单 | 配偶先逝则回到遗产 |
| 企业持有 | 用于 buy-sell | 101(j)、替代最低税、无 basis step-up |

## 与专业人士的分工

| 角色 | 负责 | 你需要提供 |
|---|---|---|
| 律师 | 遗嘱/信托/ILIT 文件、持有人变更 | 客户目标、家庭结构、保单信息 |
| CPA | 遗产税测算、赠与税申报、lapse 税务 | 保单现金流、贷款、退保价值 |
| 保险 agent | 保障设计、核保、交付、年度复核 | 不越界给法律/税务结论 |

## 输出

```json
{
  "client": {"netWorth": 4200000, "state": "WA", "federalExemption": 15000000, "exemptionNote": "2026, verify annually", "stateExemption": 2190000},
  "estateGap": {"taxableEstate": 4400000, "estimatedTax": 0, "note": "state tax may apply"},
  "policies": [{"policyNumber": "...", "owner": "client", "beneficiary": "ex-spouse", "issue": "outdated"}],
  "ownershipOptions": ["retain", "ILIT review"],
  "actions": ["update beneficiary", "attorney review ILIT", "CPA state estate tax estimate"],
  "professionalQuestions": ["is 3-year lookback relevant?", "special needs trust needed?"]
}
```

## 合规与边界

- **不是法律/税务建议**；文件由律师起草，税务由 CPA 确认。
- 联邦/州免税额每年变化，必须标注年度与来源。
- ILIT 的 3 年回溯、赠与税申报、受托人责任由律师/CPA 处理。
- 不承诺身故金一定免税；不协助隐藏资产或规避债务。

## 相关技能

- `buy-sell-planning`：企业股权与 key person
- `needs-analysis`：身故保障缺口
- `policy-loan-analysis`：现有保单效率
- `compliance-auditor`：替换与披露
