---
name: agency-mergers-acquisitions
version: 1.19.0
description: Use when an agency screens acquisition targets, values a book of business, negotiates an LOI, or plans post-close integration for an insurance agency merger or book purchase.
---

# 保险 Agency 收购与合并 — Agency M&A and Book Acquisition

并购买的是**续期现金流**，不是设备：多数交易以 renewal commission 倍数定价，成败取决于 retention、chargeback 与 carrier 是否同意 transfer。

## 何时用

- agency 计划收购 book 扩张、进入新地区或新产品线
- 收到 aggregator / PE / 独立买方意向，需要筛选、估值与谈判
- 两个 agency 合并，或已签 LOI，需要尽调、融资与 100 天整合计划

## 输入（表格）

| 字段 | 必填 | 说明与口径 |
|---|---|---|
| Book 数据 | 是 | 按 LOB / carrier / 客户分层的续期与首年佣金、保单数、保费 |
| 近 3 年财务 | 是 | 佣金收入、producer 分成、运营费用、owner comp、一次性费用 |
| Retention 与 chargeback | 是 | 12/24/36 个月留存、退保、chargeback、contingency clawback |
| Carrier 合同与委任 | 是 | assignment、change-of-control、appointment、佣金表、profit-sharing；各州 license、E&O（claims-made / tail） |
| 交易与融资偏好 | 否 | asset/stock、现金/note/earn-out、时间窗、买方类型 |

## 核心流程

### 1. 目标筛选（加权评分）
| 维度 | 权重 | 5 分信号 |
|---|---:|---|
| Retention | 25% | 12 个月收入留存 ≥ 90%，逐年稳定 |
| Carrier 集中度 | 20% | 单 carrier < 25% 佣金，合同允许 assignment |
| 客户集中度 | 15% | 前 10 客户 < 15% 续期佣金 |
| 增长 | 15% | 续期佣金与账户数近 3 年正增长 |
| 运营可迁移 | 15% | AMS/CRM 可导出、SOP 文档化、无单点依赖 |
| 合规 | 10% | license / appointment / E&O 齐全且在有效期 |

加权分 ≥ 3.8 进入 LOI；3.0–3.7 只做有条件报价；< 3.0 放弃或改为纯客户名单交易。

### 2. 估值：两条主线交叉校验
```
续期佣金基准 = trailing 12 个月续期佣金 − chargeback − 退保/未收
续期价值 = 续期佣金基准 × 倍数（商业 P&C 1.5–2.5x；personal lines 1.0–2.0x；group benefits 0.8–1.5x）

Adjusted EBITDA = 总佣金 − producer 分成 − 运营费用 + owner comp 正常化 + 一次性费用
EV = Adjusted EBITDA × 倍数（< $1M EBITDA 4–7x；$1–3M 6–9x；> $3M 7–11x）

校验：EV ÷ 续期佣金基准应落在倍数区间，偏离 > 0.5x 必须书面解释
```

- 倍数随可比交易、留存与集中度浮动，不构成价格承诺；买方常见口径 `价格 = 基础价值 + 有形净资产 + 过渡服务费 − 10–20% holdback`。

### 3. Asset vs stock
| 维度 | Asset purchase（常见） | Stock purchase |
|---|---|---|
| 买方承接 | 只买 renewal commission 与客户关系 | 全部资产与负债，含历史 E&O、chargeback |
| Carrier 合同 | 通常需新委任或书面 assignment | 可能触发 change-of-control 审批 |
| 卖方税负 | 按资产分类，可能双重纳税 | 通常单层资本利得 |
| 适合 | 合同不可转让、想隔离历史负债 | 委任与合同可整体承继 |

### 4. Due diligence 检查表
| 领域 | 必查 | 红旗 |
|---|---|---|
| Book 结构 | LOB/carrier/客户分层佣金、保单数、平均账户 | 单 carrier > 30%、单客户 > 10% |
| Retention | 12/24/36 个月留存、退保、premium leakage | 12 个月 < 85% 或逐年下滑 |
| Chargeback | 近 24 个月记录、首年佣金占比、contingency clawback | 首年佣金 > 40% 且 chargeback 上升 |
| Carrier 合同/委任 | assignment、change-of-control、appointment、各州 license、佣金表、profit-sharing | 无书面可转让条款、E&O 无 tail |
| 财务/法务 | 佣金应收、AR/AP、producer 协议、租约、诉讼 | 关联方交易、未披露负债 |

### 5. LOI 关键条款
| 条款 | 常见区间 | 作用 |
|---|---|---|
| 价格与结构 | 现金 + seller note + earn-out | 锁定对价与风险分担 |
| Holdback/escrow | 价格 10–20%，12–24 个月 | 保留与赔偿担保 |
| Earn-out | 价格 10–30%，12–36 个月，绑留存或续期佣金 | 平滑留存风险 |
| Seller note | 价格 10–30%，3–5 年，5–8% 利息，次级 | 卖方继续共担 |
| 过渡/留任 | 12–24 个月咨询或雇佣 | 保住客户与 carrier 关系 |
| 竞业/不招揽 | 3–5 年（受州法限制） | 保护 goodwill |
| 排他期 | 30–60 天 | 尽调窗口 |

### 6. 融资
- 现金首付 10–30%；银行/SBA 7(a) 小额 ≤ $5M，DSCR ≥ 1.25，personal guarantee。
- Seller note 10–30%、3–5 年、5–8%，次级，可从 holdback offset。
- Earn-out 10–30%、12–36 个月，指标须可审计，否则争议不断。

### 7. Carrier 审批与沟通
- closing 前 60–90 天提交 change-of-control / assignment 申请，确认 appointment 是**转移**还是**新委任**。
- 取得佣金表与 profit-sharing 重签确认；未批准前不承诺客户“条款不变”。
- 客户：seller 与 buyer 联署信函，说明服务团队与保单不变（以 carrier 与保单条款为准），提供 opt-out，不得误导。
- 员工：license/appointment 转移、留任激励、非招揽边界写清。

### 8. 100 天整合计划（目标：12 个月收入留存 ≥ 90–95%，员工留存 ≥ 85%，Top 50 客户 100% 覆盖）
| 阶段 | 天数 | 关键动作 | 负责 |
|---|---|---|---|
| Stabilize | 0–30 | 工资福利、E&O、银行/系统权限、carrier 通知、客户首信、员工 1:1 | 整合负责人 |
| Migrate | 31–60 | AMS/CRM 迁移、佣金对账（差异 ≤ 1%）、Top 50 账户 retention call | 运营 |
| Optimize | 61–100 | 交叉销售、SOP 统一、retention scorecard、holdback 追踪 | 销售 + 财务 |

## 检查清单

- [ ] 筛选评分有证据，carrier/客户集中度红旗已折价或列为前提条件
- [ ] 估值双线校验，owner comp、一次性费用、集中度折扣书面化
- [ ] 交易结构（asset/stock）已由 attorney/CPA 确认
- [ ] 尽调六表完成，retention 与 chargeback 用原始佣金数据复核
- [ ] LOI 含价格、holdback、earn-out、note、过渡、竞业、排他、前提条件
- [ ] 融资 DSCR ≥ 1.25，seller note 与 holdback 的 offset 权写明
- [ ] carrier 书面同意与委任转移在 closing 前取得或列为前提条件
- [ ] 客户/员工沟通稿经合规审阅；holdback 释放条件与对账口径写进协议

## 输出（JSON）

```json
{
  "asOf": "2026-12-11",
  "deals": [{
    "id": "DEAL-2026-014", "stage": "loi-negotiation", "type": "asset purchase",
    "target": {"region": "Southwest", "lines": ["commercial P&C", "group benefits"], "annualCommission": 1450000, "renewalCommission": 1180000, "policies": 2100, "clients": 640, "producers": 3, "staff": 6},
    "screening": {"weightedScore": 3.8, "flags": ["top carrier 34% of renewal commission", "AMS export untested"]},
    "valuation": {"renewalMultiple": {"low": 1.5, "mid": 2.0, "high": 2.4}, "renewalValue": {"low": 1770000, "mid": 2360000, "high": 2832000}, "adjustedEbitda": 420000, "ebitdaMultiple": {"low": 5.0, "mid": 6.0, "high": 7.0}, "ebitdaValue": {"low": 2100000, "mid": 2520000, "high": 2940000}, "range": {"low": 2100000, "mid": 2450000, "high": 2850000}, "adjustments": ["concentration discount 10%", "owner comp normalized to 180000"]},
    "structure": {"form": "asset purchase", "buyerAssumes": ["renewal commissions", "client relationships"], "carrierConsentRequired": true},
    "dueDiligence": {"retention12m": 0.91, "retention24m": 0.84, "chargebackRate": 0.018, "topCarrierShare": 0.34, "top10ClientShare": 0.19, "openItems": ["carrier assignment letter", "E&O tail confirmation", "producer non-solicit review"]},
    "loi": {"price": 2450000, "holdbackRate": 0.15, "holdbackMonths": 18, "sellerNote": {"rate": 0.06, "years": 4, "share": 0.2}, "earnOut": {"share": 0.1, "months": 24, "metric": "retained renewal commission"}, "exclusivityDays": 45, "conditions": ["carrier written consent", "appointment transfer", "key producer retention"]},
    "financing": {"downPayment": 600000, "bankDebt": 1350000, "sellerNote": 490000, "dscr": 1.32},
    "carrierApproval": [{"carrier": "carrier-A", "status": "submitted", "windowDays": 75}, {"carrier": "carrier-B", "status": "not-started"}],
    "integration": {"day0to30": ["payroll and benefits", "E&O and licenses", "carrier notices", "client letter", "staff 1:1s"], "day31to60": ["AMS migration", "commission reconciliation", "top 50 retention calls"], "day61to100": ["cross-sell", "SOP consolidation", "retention scorecard"]},
    "targets": {"revenueRetention12m": 0.9, "reconciliationVariance": 0.01, "staffRetention": 0.85, "top50Coverage": 1.0},
    "risks": ["carrier rejects assignment", "retention below holdback threshold", "earn-out dispute on metric definition"],
    "openQuestions": ["does the top carrier allow assignment or require a new appointment?", "is the E&O policy claims-made with a tail?", "will producers sign retention agreements?"]
  }],
  "disclaimer": "Screening illustration only; not legal, tax, valuation or underwriting advice. Final terms depend on carrier approval, policy contracts and review by licensed professionals."
}
```

## 合规与边界

- 本技能不构成法律、税务、估值或投资建议；APA/SPA 由 M&A attorney 起草，税务结构由 CPA 复核，正式估值由资质评估师出具。
- 不承诺承保结果、佣金水平或投资收益；carrier 核保、佣金表与保单条款为准，contingency/profit-sharing 依赖 loss ratio，不保证发放。
- 不保证 retention、earn-out 或 holdback 必然兑现；客户数据迁移须符合隐私政策、carrier 合同与州保险法规。
- 竞业/不招揽条款可执行性各州差异大；涉证券、反垄断、跨境税务或诉讼时停止给结论并转交律师/CPA。

## 相关技能

- `business-valuation`：估值方法与调整项
- `book-of-business-audit`：book 结构、留存与集中度体检
- `agency-succession-planning`：卖方退出路径与 continuity
- `business-owner-exit`：卖方净到手与 12–24 个月退出方案
- `carrier-appointment`：委任转移与执照合规
- `commission-forecast`：收购后续期佣金与现金流预测
