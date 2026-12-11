---
name: carrier-appointment
version: 1.27.0
description: Use when onboarding with a new carrier, adding a state appointment, reconciling commission statements, or maintaining contracts and certifications. Produces a contracting checklist, appointment tracker and commission discrepancy workflow.
---

# Carrier Appointment — 签约、委任与佣金维护

能卖产品之前，先要**合同 + 执照 + 委任（appointment）**三件套齐全；佣金对不上，多半是层级码或委任状态问题。

## 何时用

- 新 agent 入职/转司
- 新增 carrier 或进入新州
- 佣金与预期不符、chargeback 不明
- 执照/委任/CE 到期预警

## 三件套

| 项 | 说明 | 谁维护 |
|---|---|---|
| 州执照（producer license） | 通过考试、背景调查、CE | agent/合规 |
| carrier 合同 | direct vs FMO/IMO/BGA；佣金表与层级码 | agent + upline |
| 州委任（appointment） | carrier 向州注册；未委任不得展业 | carrier + state |

**常见坑**：合同生效但州委任未生效 → 保单无效/佣金延迟；换 FMO 未做 transfer/release → 旧合同仍挂佣。

## 签约流程

1. 选 carrier：产品匹配、核保速度、佣金、服务（见 `underwriting-market-match`）。
2. 提交 contracting：W-9、执照、E&O、背景授权、AML 培训证明。
3. carrier 审核 + 州 appointment（部分州需额外表格）。
4. 开通 portal 与 commission 账户，确认 hierarchy/GA code。
5. 完成产品认证（如 Medicare AHIP、carrier product training）。

## 追踪表

| carrier | 合同 | 州委任 | 佣金表 | portal | 认证到期 | 备注 |
|---|---|---|---|---|---|---|
| A | ✅ | CA/NV | FY 90% / RY 4% | ✅ | 2027-03 | |
| B | ⏳ | CA | 待确认 | — | — | 等背景调查 |

## 佣金差异排查

| 症状 | 可能原因 | 动作 |
|---|---|---|
| 整单没佣金 | 委任未生效/层级码错 | 查 appointment 与 GA code |
| 比例偏低 | 合同档位/产品类别错 | 对照 commission schedule |
| 首年变续期 | 保单生效日/替换 | 查 policy date 与 replacement |
| 被 chargeback | 退保/未缴费/核保撤销 | 查 carrier statement 原因码 |
| 跨州差异 | 州规则/税 | 对照州 withholding |

流程：保存 statement → 对照保单与合同 → 开 carrier ticket（附 policy number/agent code）→ 记录回复 → 每月对账。

## 输出

```json
{
  "agent": {"name": "...", "npn": "...", "states": ["CA", "NV"]},
  "carriers": [{"name": "...", "contract": "active", "appointments": ["CA"], "commission": {"fy": 0.9, "ry": 0.04}, "certExpiry": "2027-03-31"}],
  "gaps": [{"carrier": "B", "issue": "appointment pending in CA"}],
  "discrepancies": [{"policy": "...", "expected": 5400, "paid": 0, "reason": "appointment"}],
  "actions": ["submit CA appointment", "confirm hierarchy code with upline"]
}
```

## 年度维护

- 执照/CE/AML/E&O 到期提醒（提前 90 天）。
- 委任州清单与展业州一致性检查。
- 佣金表年度复核；carrier 降佣/改规则及时通知客户经理。

## 合规与边界
- 未持牌/未委任不得展业或收佣金；跨州展业需该州执照+委任。
- 不伪造 contracting 材料；背景调查如实。
- 佣金 split/transfer 遵守合同与 upline 协议，避免双代理。

- 未持牌/未委任不得展业；佣金 split 与 transfer 遵守合同与 upline 协议；所有 contracting 材料必须真实。
- 保留披露与审核记录。
## 相关技能

- `case-submission`：提交前确认 carrier 可受理
- `commission-forecast`：佣金预测依赖正确 schedule
- `compliance-auditor`：执照/披露检查

## 输入

| 字段 | 说明 |
|---|---|
| 执照 | 州/NPN/CE/AML |
| 合同 | direct/FMO/层级码 |
| 委任 | 州与生效日 |
| 佣金 | FY/RY/chargeback |
