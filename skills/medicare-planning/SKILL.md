---
name: medicare-planning
version: 1.19.0
description: Use when a client is turning 65, retiring, losing employer coverage, or comparing Medicare Advantage with Medigap and Part D. Builds an enrollment timeline, cost comparison and prescription review, and flags CMS marketing rules.
---

# Medicare Planning — 65+ 客户医保规划

Medicare 不是「自动生效」：错过窗口会有终身罚金，选错计划可能每年多花几千美元。

## 何时用

- 客户 64.5–65 岁，准备首次参保
- 退休/失去雇主团体保险
- 每年 10/15–12/7 年度投保期（AEP）
- 客户抱怨处方药/网络/自付变贵

## 输入

| 字段 | 说明 |
|---|---|
| 年龄与 Part A/B 资格 | 工作年限/公民身份 |
| 当前保险 | 雇主、退休计划、VA、COBRA |
| 处方清单 | 药名、剂量、频率 |
| 医生/医院 | 是否在计划网络内 |
| 州/ZIP | 计划可用性差异大 |
| 收入（MAGI） | IRMAA 附加费（2 年回溯） |
| 健康需求 | 频繁就诊/专科/旅行 |

## 关键时间窗

| 窗口 | 时间 | 用途 |
|---|---|---|
| Initial Enrollment (IEP) | 65 岁生日前 3 个月–后 3 个月 | 首次加入 A/B/D |
| Annual Enrollment (AEP) | 10/15–12/7 | 改 MA/Part D |
| MA Open Enrollment | 1/1–3/31 | MA 计划间切换一次 |
| Special Enrollment (SEP) | 搬家/失业/失去团体险等 | 特殊情形 |

**迟缴罚金**：Part B 每晚 12 个月 +10%（终身）；Part D 按月 1%（终身），除非有 creditable coverage。

## 两条主路径

| 方案 | 组成 | 适合 | 注意 |
|---|---|---|---|
| Original Medicare + Medigap + Part D | A/B + 补充险 + 药险 | 想要网络自由、可预测自付 | Medigap 保费高；多数州需核保 |
| Medicare Advantage (Part C) | A/B 由 MA 计划提供，常含药险 | 预算敏感、接受网络/HMO | 网络限制、prior auth、每年计划变动 |

## 处方与网络检查

- 每种药是否在 formulary、tier、是否需要 prior auth / step therapy / 数量限制。
- 药房是否在网络（零售/邮购）。
- 医生/医院是否在 network；专科是否需要转诊。
- 旅行/雪鸟族：网络外急诊与 Urgent Care 规则。

## 成本估算（示例结构）

| 项目 | Original+Medigap+D | MA |
|---|---|---|
| 月保费 | Part B + Medigap + Part D | Part B + MA 保费（可 0） |
| 自付上限 | Medigap 后较低 | 年度 MOOP |
| 住院 | Part A 免赔额 | 按计划 |
| 处方 | Part D 分层 | 计划内分层 |

## 输出

```json
{
  "client": {"age": 64.8, "state": "CA", "zip": "917**", "income": 120000},
  "timeline": [{"window": "IEP", "start": "2027-01-01", "action": "enroll Part B/D"}],
  "pathComparison": [
    {"path": "Original+Medigap+D", "monthlyPremium": 320, "network": "any", "note": "medigap underwriting"},
    {"path": "MA", "monthlyPremium": 40, "network": "HMO", "note": "prior auth risk"}
  ],
  "rxReview": [{"drug": "...", "onFormulary": true, "tier": 3, "priorAuth": false}],
  "irmaa": {"applies": false, "note": "2-year lookback"},
  "questions": ["doctor in network?", "travel coverage?", "plan star rating?"]
}
```

## CMS 营销合规（重点）

- 不得 cold call/上门推销 MA/Part D；需客户主动请求或书面同意。
- 必须使用 CMS 批准的 TPMO 免责声明；不得声称「政府推荐」。
- 预约需 Scope of Appointment（SOA），通常提前 48 小时。
- 不得在营销中比较具体计划收益误导；不得赠送不合规礼品。
- 记录通话（MA/PDP 电话营销需录音）并保留同意记录。

## 合规与边界

- 不是法律/税务建议；IRMAA/Medicaid 由 CPA/律师确认。
- 计划条款每年变化，必须用当年官方计划资料（Plan Finder/SBC）。
- 不代客户做最终选择；确认客户理解网络与处方限制。
- 引导客户联系 SHIP（州健康保险援助计划）获取免费咨询。

## 相关技能

- `long-term-care-planning`：Medicare 不含长期护理
- `annuity-income-planning`：退休现金流
- `client-annual-review`：每年 AEP 前复核
- `compliance-auditor`：营销材料检查
