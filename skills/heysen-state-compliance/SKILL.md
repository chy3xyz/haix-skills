---
name: heysen-state-compliance
version: 1.28.0
description: Track state-specific insurance regulations, licensing requirements, and compliance deadlines. Also covers state compliance, license, disclosure, multi-state solicitation.
---

# heysen-state-compliance — US State Insurance Compliance Tracker

Track state-specific insurance regulations, licensing requirements, and compliance deadlines.

## Capabilities

### 1. Licensing & CE Tracking
- Agent license renewal dates by state
- CE credit requirements per state
- License line tracking (P&C, L&H, Surplus Lines, etc.)
- Pre-licensing education requirements for new states

### 2. State-Specific Regulations
- Surplus lines eligibility and diligent effort requirements
- State-specific cancellation/nonrenewal notice periods
- Premium tax rates by state and line
- State-mandated policy provisions
- Data breach notification requirements by state

### 3. Filing & Form Requirements
- State DOI filing checklists
- Form approval status tracking
- Rate filing requirements
- Surplus lines stamping office procedures

### 4. Key Compliance Deadlines
- Policy delivery deadlines
- Premium trust account rules
- Fiduciary duty requirements by state
- Record retention requirements

## State Quick Reference

For any state, provide:
```
State: [Name]
DOI Website: [URL]
License Renewal: [Cycle/Requirements]
CE Hours: [Amount/Frequency]
Surplus Lines: [Rules]
Premium Tax: [Rate by Line]
Cancel Notice: [Days for each line]
Non-Renewal Notice: [Days]
Key Regulations: [Citations]
```

## Usage Examples

**"I just got licensed in Texas, what are the CE requirements?"**
→ Query state DB → output TX-specific CE rules and deadlines

**"My client is expanding to 5 new states, what filings do I need?"**
→ Per-state filing checklist → timeline for each

**"Check if my licenses are up for renewal this quarter"**
→ Scan license DB → flag upcoming expirations

**"Is this policy language compliant for California?"**
→ Check against CA DOI requirements → flag issues

## Important Warnings

- Always verify with official state DOI sources — regulations change
- Surplus lines rules vary significantly by state and are strictly enforced
- Late license renewal can trigger reinstatement fees and CE penalties
- Never provide legal advice — compliance guidance is informational only
- E&O policies may exclude coverage for regulatory violations

## 何时用

- 进入新州展业
- 客户问某州产品/披露/替换规则
- 年度合规复核

## 输入

| 字段 | 说明 |
|---|---|
| 州 | 展业州 |
| 产品线 | 寿险/健康/年金/商业 |
| 场景 | 新单/替换/营销/理赔 |
| 执照/委任 | 是否已生效 |

## 输出

- 州特定要求清单（执照、CE、披露、替换、冷静期）
- 缺口与截止日期
- 需律师/合规复核的问题

## 合规与边界

- 不是法律意见；州法更新频繁，以州 DOI 官方文本为准。
- 不协助规避州监管；跨州展业需执照+委任。
- 营销材料需州/ carrier 审核。

## 相关技能

- `license-compliance-calendar`：执照日历
- `carrier-appointment`：委任
- `compliance-marketing-review`：营销合规
