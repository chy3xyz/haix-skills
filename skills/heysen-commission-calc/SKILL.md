---
name: heysen-commission-calc
version: 1.28.0
description: Calculate, compare, and project insurance commissions across carriers, lines, and scenarios. Also covers commission calculation, first year, renewal, premium split, chargeback. Also covers calculate first-year and renewal commission from annual premium.
---

# heysen-commission-calc — Insurance Commission Calculator

Calculate, compare, and project insurance commissions across carriers, lines, and scenarios.

## Commission Structures Supported

### Standard P&C Commission Models
- **Flat %**: 10%, 12.5%, 15% of premium
- **Tiered %**: 15% first $50k, 12.5% next $50k, 10% remainder
- **Fixed fee**: Flat $X per policy
- **Hybrid**: % of premium + flat fee per policy

### Life & Health Commission Models  
- **Heaped**: High first-year (70-90%), low renewal (2-5%)
- **Level**: Equal % across years
- **Graded**: Decreasing % over 5-10 years then level
- **Asset-based**: BPS on AUM for annuity/retirement products

### Contingent/Bonus Commission
- Profit-sharing from carrier based on loss ratio
- Volume bonus tiers
- Growth bonus (YOY premium increase)

## Core Calculations

### 1. Single Policy Commission
```
New Business Commission = Premium × NB Rate
Renewal Commission = Premium × Renewal Rate
Total Year 1 = NB + any bonus/override
```

### 2. Book of Business Revenue Projection
- Project 1/3/5 year revenue by line
- Model retention rates and premium changes
- Show commission growth/decline curves
- Factor in carrier commission changes

### 3. Agency Split Calculations
- Producer split (e.g. 50/50 new, 25/75 renewal to house)
- Override/MGA override calculations
- Sub-producer commission tracking
- Net-to-agency after all splits

### 4. Carrier Comparison by Revenue
Given same premium across 3 carriers with different rates:
```
| Carrier | NB Rate | Renewal Rate | Year 1 Rev | 3-Year Rev |
|---------|---------|-------------|-----------|-----------|
| A | 15% | 10% | $15,000 | $43,000 |
| B | 12% | 12% | $12,000 | $41,000 |
```

## 输出
```markdown
# Commission Analysis

## Policy Summary
- Insured: [Name]
- Premium: $[Amount]
- Line of Business: [Type]

## Commission Breakdown
| Component | Rate | Amount |
|-----------|------|--------|
| New Business | 15% | $15,000 |
| Policy Fee | Flat | $250 |
| Broker Fee | Per agreement | $500 |
| **Total** | | **$15,750** |

## Revenue Projection
| Year | Premium | Commission Rate | Revenue |
|------|---------|----------------|---------|
| 1 | $100,000 | 15% | $15,000 |
| 2 | $95,000 | 10% | $9,500 |
...

## Agency Split
| Payee | Share | Amount |
|-------|-------|--------|
| Producer | 50% NB / 25% Renewal | $X |
| House/Agency | Remaining | $Y |
```

## Important Compliance Notes

- Always disclose broker fees separately and in writing
- Some states cap broker fees (e.g. CA limits on personal lines)
- Surplus lines: commission + fee must be disclosed on filing
- Contingent commissions must be disclosed to the client in many states
- NY Regulation 194: mandatory compensation disclosure for all producers

## 何时用

- 估算单笔/多笔保单佣金
- 对比不同产品/缴费方式的收入
- 核对 carrier statement 与预期差异

## 输入

| 字段 | 说明 |
|---|---|
| 年化保费 | 月缴×12 或年缴 |
| 产品/渠道 | 影响 FY/RY 比例 |
| 佣金规则 | 首年 %、续期 %、年限、bonus/chargeback |
| 缴费方式 | 月缴/年缴/单缴 |

## 合规与边界

- 佣金比例以 carrier 合同为准，不虚构。
- 不向客户承诺收益；税务交 CPA。
- chargeback/退保追佣需在预测中体现。

## 相关技能

- `commission-forecast`：12 个月预测
- `carrier-appointment`：合同与层级码
- `comp-plan-design`：团队薪酬
