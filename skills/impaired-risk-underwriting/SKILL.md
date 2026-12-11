---
name: impaired-risk-underwriting
version: 1.22.0
description: Use when a client has a health condition, hazardous occupation or prior decline/rating, and needs a realistic carrier shortlist, an informal inquiry packet or a reconsideration plan. Organizes records, flags underwriting concerns and sets expectations without promising an offer.
---

# Impaired Risk Underwriting — 健康异常客户核保

健康有问题的客户不是「不能保」，而是**要选对 carrier、准备好材料、管理预期**。

## 何时用

- 客户有糖尿病、心脏病、癌症史、抑郁/焦虑、睡眠呼吸暂停、肥胖、乙肝等
- 曾被拒保/加费/延期
- 高风险职业或爱好（飞行、潜水、攀岩）
- 客户问「我这种情况还能买吗」

## 输入

| 字段 | 说明 |
|---|---|
| 诊断与日期 | 何时确诊、是否治愈/稳定 |
| 治疗与用药 | 药名、剂量、依从性 |
| 最近检查 | 化验、影像、专科随访 |
| 身高体重/吸烟 | BMI、吸烟/电子烟/大麻 |
| 家族史 | 早发心脏病/癌症 |
| 职业/爱好 | 航空、潜水、危险作业 |
| 财务 | 保额与收入匹配 |

## 核保关注点（示例）

| 状况 | 关注 | 可能结果 |
|---|---|---|
| 2 型糖尿病 | A1c、并发症、病程 | 标准–加费；控制好可标准 |
| 心脏病发作 | 时间、射血分数、恢复 | 延期至稳定，加费 |
| 癌症史 | 类型、分期、缓解年限 | 缓解 2–5 年后可考虑 |
| 抑郁/焦虑 | 严重度、住院史、 suicidality | 稳定可标准；近期住院延期 |
| 睡眠呼吸暂停 | 治疗依从性（CPAP） | 治疗良好可标准 |
| BMI 高 | 身高体重、并发症 | 加费或拒保 |
| 乙肝 | 肝功能、病毒载量 | 视情况加费/拒保 |

## 流程

1. **收集病历**：诊断、治疗、最新检查（客户授权）。
2. **预筛**：对照 carrier 的 underwriting guide（不对外承诺）。
3. **Informal inquiry**：向 1–2 家 carrier 提交匿名/具名预核保（HIPAA 授权）。
4. **选 carrier**：按病症专长、核保宽松度、产品可用性。
5. **正式申请**：材料一致、如实告知（见 `case-submission`）。
6. **结果处理**：标准/加费/除外/拒保 → 客户沟通；可 reconsideration。

## 客户沟通

> 「您的状况不代表不能保，但可能需要加费或等病情稳定。我们先做预核保，避免正式申请被拒留下记录。预计 2–4 周出方向。」

**不要**：承诺「一定标准体」、建议隐瞒病史、同时向多家正式申请（留下多次拒保记录）。

## 输出

```json
{
  "client": {"age": 52, "condition": "type 2 diabetes", "a1c": 7.1, "bmi": 31},
  "concerns": ["A1c above preferred", "BMI 31"],
  "strategy": ["informal inquiry with 2 carriers", "CPAP/weight documentation if applicable"],
  "carrierCriteria": ["diabetes-friendly guidelines", "A1c threshold", "product availability"],
  "expectedOutcome": "standard to table 2, depends on A1c trend",
  "recordsNeeded": ["last 12 months A1c", "medication list", "physician statement"],
  "timeline": "2-4 weeks for inquiry, 4-8 weeks for formal"
}
```

## 合规与边界

- 不承诺承保结果；最终以 carrier 核保为准。
- 必须如实告知；不协助隐瞒/误导（可能导致拒赔/欺诈）。
- HIPAA 授权齐全；病历仅用于核保。
- 不因健康状况歧视客户；提供替代方案（保证issue、简化核保）。

## 相关技能

- `underwriting-risk-questionnaire`：风险问卷
- `underwriting-market-match`：carrier 匹配
- `case-submission`：正式提交
- `needs-analysis`：保额与预算
