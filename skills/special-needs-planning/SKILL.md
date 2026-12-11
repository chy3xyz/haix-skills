---
name: special-needs-planning
version: 1.27.0
description: Use when a client has a child or dependent with a disability and needs a special needs trust, compliant life insurance ownership and beneficiary designations, SSI/Medicaid eligibility review, trustee selection, a letter of intent, and estate planning coordination.
---

# 特殊需求家庭规划 — Special Needs Planning

有特殊需求子女的家庭，最大的风险不是「钱不够」，而是**钱给错方式**：一笔直接留给孩子的人寿保险身故金或遗产，可能让 SSI 和 Medicaid 资格归零。本技能的目标：用 trust + 保单结构 + LOI 把支持做成可持续、合规的安排；核保与赔付以 carrier 和保单条款为准。

## 何时用

- 客户有身体/智力/发育障碍子女或受抚养人，正在买寿险或做 estate planning
- 传承金额可能让受益人超过 SSI 资源上限（$2,000 individual / $3,000 couple，法条固定、不随通胀调整）
- 客户问「保单受益人能不能直接写孩子」
- 已有 first-party SNT，想再追加 third-party 资金或保单
- 父母年迈，需要 successor trustee 与 letter of intent
- 离婚/再婚、多个子女（含特殊需求子女）的分配公平性讨论
- 继承、人身伤害赔偿、retroactive benefits 即将进入受益人名下

## 输入

| 字段 | 说明 | 必填 |
|---|---|---|
| 受益人年龄/诊断/功能水平 | 决定 ABLE、guardianship vs supported decision-making | 是 |
| 现有 benefits | SSI、SSDI、Medicaid、HCBS waiver、SNAP 状态 | 是 |
| 资产与收入 | 受益人当前 countable resources 与月收入 | 是 |
| 家庭结构与照护安排 | 父母、兄弟姐妹、主要照护者、居住安排 | 是 |
| 现有法律文件 | will、trust、guardianship、POA、beneficiary designations | 是 |
| 现有保单 | owner、insured、beneficiary、face amount、cash value、rider | 是 |
| 拟投入资金 | 一次性/年缴预算、是否动用现有保单 | 是 |
| 州 | Medicaid 与 trust 规则按州差异 | 是 |
| 预期缺口 | 终身照护成本粗估 | 否 |

## 核心流程

1. **先定 trust 类型**（不要先选产品）

| 对比 | First-party SNT | Third-party SNT | Pooled trust |
|---|---|---|---|
| 资金来源 | 受益人的钱（继承、赔偿、补发福利） | 父母/祖父母/他人的钱 | 多人合并，非营利机构管理 |
| 年龄限制 | Medicaid 例外要求 65 岁前设立 | 无 | 65 岁后可加入 |
| 身故剩余 | 通常须 payback 给州 Medicaid | 可留给家人，无 payback | 子账户剩余 payback |
| 法条 | 42 U.S.C. §1396p(d)(4)(A) | 州 trust 法 + 判例 | §1396p(d)(4)(C) |
| 常见错误 | 用父母的钱却设成 first-party（多出 payback） | 条款写成强制分配 | 忽视子账户管理费 |

2. **定寿险的 owner 与 beneficiary（红线）**
   - 绝不把受益人本人写成 owner：cash value 与身故金会成为 countable resource。
   - beneficiary 写 **third-party SNT**（信托为受益人），绝不写孩子个人；也避免只写「配偶」，否则配偶身故后资金回流遗产再给孩子。
   - owner 用父母一方或不可撤销信托；把现有保单转入信托注意 3-year lookback 与 incidents of ownership。
   - 保额对齐「父母不在后受益人终身所需」，不是对齐保费预算。

3. **算 SSI/Medicaid 的收入与资产影响**
   - Resource 上限：$2,000 individual / $3,000 couple；trust 若可被受益人支配（revocable 或 trustee 必须分配）则计入 resource。
   - 收入公式：unearned 先扣 $20；earned 先扣 $65 再按 1/2 计；in-kind support（食宿）按 PMV 扣减（以 SSA POMS 当年数值为准）。
   - 分配方式决定是否算收入：**直接付给第三方**（房租、护理、交通、设备）通常不计收入；现金打到账户通常算 unearned income，可能冲减 SSI。
   - 信托须「for the sole benefit」且 trustee 有完全裁量权（sole and absolute discretion），不写固定月付。
   - ABLE account 可作补充：2026 起 onset 年龄上限提高到 46 岁，年供款上限按 IRS 年度公布。

4. **选 trustee（受托人）**
   - 组合模式最稳：家庭成员（懂孩子）+ 专业 trustee/信托公司（懂合规与投资）共同受托。
   - 评估项：年龄与存续期、投资能力、trust 报税（Form 1041）、收费（常见 0.5%–1.5%/年）、是否与受益人同住、能否拒绝不合理请求。
   - 必须写 successor trustee 与 trustee 更换机制；不要只写一个人。

5. **写 letter of intent（LOI）**
   - 非法定文件，但实操价值最高：日常作息、医疗与用药、行为触发与安抚方式、照护者名单、教育/就业、居住偏好、宗教、葬礼安排、对 trustee 的分配指引。
   - 同时列 benefits 清单（SSI/Medicaid/waiver 编号由家庭自行保管，不写入对外分享文件）。
   - 每年或照护安排变化时更新，副本交 trustee 与 successor。

6. **与 estate planning 联动**
   - will 中给特殊需求子女的部分应 pour-over 到 third-party SNT；不要「平均分给子女」。
   - 检查 non-probate 资产：401(k)/IRA、POD、beneficiary designation 常绕过 will，必须逐一改到 trust。
   - 退休账户留给 SNT 涉及 see-through trust 与 10-year rule，交律师/CPA 定结构。
   - guardianship 与 supported decision-making 二选一需律师评估；同步准备 standby guardian。
   - 每年复核；家庭变化（离婚、再婚、搬迁换州）立即触发复核。

7. **选 funding 方式**

| 方式 | 适用 | 注意 |
|---|---|---|
| 年度赠与到 trust | 长期分批 | 2026 年度免税额 $19,000/受赠人（逐年核对），超限用终身免税额，CPA 确认 |
| trust 作为保单 owner/beneficiary | 身故金一次性到位 | 3-year lookback；信托须不可撤销 |
| 1035 exchange 现有保单 | 旧保单效率低 | 新保单核保与费用变化 |
| will/revocable trust pour-over | 身后资金 | 需 probate；条款须与 SNT 一致 |
| 退休账户 beneficiary | 有余额 | see-through trust、10-year rule，律师/CPA 定 |
| ABLE account | 日常小额 | 年供款上限；不影响 SSI 资格但有上限 |

## 检查清单

- [ ] trust 类型与资金来源匹配（first-party vs third-party），年龄与 payback 已确认
- [ ] 保单 owner 不是受益人本人；beneficiary 是 trust 而非个人
- [ ] will、trust、保单 beneficiary、退休账户 beneficiary 四处口径一致
- [ ] trustee 有 successor；收费与权限书面确认
- [ ] 条款为完全裁量，无强制固定分配
- [ ] 分配走「直接付第三方」，不默认现金转账
- [ ] SSI/Medicaid 影响已按州规则核对（含 waiver）
- [ ] LOI 已写并交给 trustee
- [ ] 缺口测算含住房、护理、就业支持、信托管理费
- [ ] 律师/CPA 复核点已列成问题清单
- [ ] 不向客户承诺核保结果、收益或「一定保住福利」

## 输出

```json
{
  "caseId": "SNP-EXAMPLE-001",
  "beneficiaryProfile": {"age": 14, "state": "WA", "benefits": ["SSI", "Medicaid"], "guardianship": "not yet"},
  "trustDesign": {"type": "third-party", "fundedBy": ["parents", "grandparent"], "payback": false, "distributionStandard": "sole and absolute discretion", "remainderBeneficiaries": ["siblings"]},
  "lifeInsurance": {"insured": "parent", "owner": "irrevocable trust", "beneficiary": "third-party SNT", "faceAmount": 1000000, "reviewNote": "subject to carrier underwriting"},
  "eligibility": {"resourceLimit": {"individual": 2000, "couple": 3000}, "distributionRule": "pay vendors directly; cash counts as unearned income", "ableAccount": {"eligible": true, "annualLimitNote": "per IRS yearly limit"}},
  "trusteePlan": {"primary": {"role": "family member", "fee": "none"}, "co": {"role": "professional trustee", "fee": "0.5%-1.5% of assets per year"}, "successor": ["sibling", "corporate trustee"]},
  "letterOfIntent": {"status": "draft", "sections": ["daily routine", "medical", "behavioral supports", "housing", "trustee guidance"], "nextReview": "annual"},
  "estateIntegration": ["will pour-over to SNT", "update 401(k) beneficiary", "standby guardian", "attorney review of see-through trust"],
  "fundingPlan": [{"method": "annual exclusion gift", "amount": 19000, "note": "2026 amount, confirm with CPA"}, {"method": "policy death benefit to SNT"}],
  "professionalQuestions": ["Is first-party SNT needed for the expected inheritance?", "Does the trust qualify as see-through for the retirement account?", "State Medicaid payback rules?"],
  "disclaimer": "Not legal or tax advice; carrier underwriting and policy terms govern."
}
```

## 合规与边界

- 本技能不提供法律或税务结论；trust 起草、guardianship、税务申报交律师与 CPA。
- 不承诺承保结果、保额可获批、收益或「保证不影响福利」；以 carrier 核保与保单条款为准。
- 联邦/州数字（SSI、Medicaid、赠与税免税额、ABLE）逐年变化，输出必须标注年度并注明「以 IRS/SSA/州 Medicaid 当年公布为准」。
- 不协助隐藏资产、虚构照护支出或规避 payback。
- 客户与受益人信息最小化：文档中不写保单号、SSN、诊断细节；示例与模板一律用占位符。

## 相关技能

- `estate-planning-coordination`：遗产税、ILIT、受益人整体一致性
- `annuity-income-planning`：长期现金流与照护资金
- `disability-income-planning`：SSDI/收入保障边界
- `buy-sell-planning`：企业主家庭的股权与流动性
- `client-annual-review`：年度复核与 LOI 更新
- `compliance-guardrails`：披露与建议边界
