---
name: compliance-marketing-review
version: 1.28.0
description: Use when reviewing insurance marketing material - social posts, email, SMS, seminar decks, or landing pages - for FTC, state DOI, carrier, CMS Medicare, TCPA and CAN-SPAM compliance before publication. Also covers marketing copy review, overpromise, claims language, disclosure.
---

# 营销材料合规审查 — Insurance Marketing Compliance Review

发布前做一次结构化审查，把「能发 / 改后发 / 不能发」变成可复核的结论和可调取的留痕。**最终以 carrier 核保与保单条款为准；本技能不构成法律或税务意见。**

## 何时用

- 新素材上线前：社媒帖、邮件、短信、讲座/网课 PPT 与逐字稿、落地页
- 老素材改版、换州投放、换 carrier 品牌或产品线
- carrier 合规部或州 DOI 质询、客户投诉后的回溯审查
- 代理人生成式 AI 文案的发布前人工复核（AI 产出不得直接发布）
- 讲座录制前审脚本、录制后审成片（含画面字幕）

## 输入

| 输入 | 必填 | 说明 |
|---|---|---|
| 素材文件/URL + 版本号 | 是 | 截图、PDF、PPT、HTML、短信文案原文 |
| 投放渠道 | 是 | social / email / sms / seminar / landing_page |
| 投放州 + 受众 | 是 | 州决定牌照与披露；受众决定 Medicare / 雇主团体适用性 |
| 产品 + carrier 法定名称 | 是 | 含 carrier 预审编号（adv 编号） |
| 全部 claim 清单 | 是 | 收益、费率、比较、排名、时限逐条摘出，保留原文 |
| testimonial 素材 | 条件 | 书面授权、是否获酬、可验证身份信息 |
| 名单与同意凭证 | 条件 | prior express written consent、opt-in 时间戳、来源页面 |
| 现行披露文本 | 条件 | TPMO、牌照、隐私、退订、postal address |
| 目标上线日 | 否 | 用于倒排整改 SLA |

缺任一必填项即退回，不进入审查。

## 核心流程

1. **立案**：生成 `reportId`，记录素材 SHA-256 前 12 位、版本、owner、渠道、州；后续所有修订必须换版本号。
2. **州与受众映射**：逐州核对代理人 license 与 product line；未持牌州只能做不含产品/费率/CTA 的通用教育内容，不做 solicitation。
3. **红线扫描**：按 R1–R10 逐条比对；图片做 OCR、视频抽帧 + 字幕、落地页首屏与折叠内容全算。证据用引号摘原文，不转述。
4. **披露完备性**：按披露矩阵逐项打勾；缺一项即记 finding，不接受「下一版补」。
5. **渠道专项**：TCPA / CAN-SPAM / CMS Medicare / 平台广告政策四张表逐项过。
6. **评分与裁定**：`raw = Σ(权重 w × 渠道系数 c × 触达系数 r)`，`score = min(100, round(raw))`；任一 Critical 至少 REVISE，≥2 条 Critical 直接 BLOCK。
7. **整改**：每条 finding 指定 owner 与 due；Critical 24 小时、High 3 个工作日、Medium 5 个工作日、Low 10 个工作日。
8. **复审与留痕**：修订版重新走第 3–6 步；审批日志只追加不修改，发布时锁定版本。
9. **发布后监测**：D+1 截图存档，D+7 查评论区与投诉，30 天复盘；素材任何变更走新 `reportId`。

### 评分口径

| 等级 | 权重 w | 典型情形 | 整改 SLA |
|---|---|---|---|
| Critical | 40 | 保证收益/本金、承诺承保、伪造 testimonial | 24 小时 |
| High | 15 | 缺 TPMO/牌照披露、未授权 logo、无 opt-in 群发 | 3 个工作日 |
| Medium | 6 | 绝对化用语无依据、退订不显著 | 5 个工作日 |
| Low | 1 | 披露被排版遮挡、链接失效 | 10 个工作日 |

渠道系数 c：landing_page 1.2、public social 1.1、email 1.0、seminar 1.0、sms 0.9。触达系数 r：≥10,000 人 1.2、1,000–9,999 人 1.0、<1,000 人 0.8。
裁定：**≥60 BLOCK / 30–59 REVISE / 10–29 FIX / <10 PASS（留档）**。

## 检查清单

### 红线 R1–R10

| # | 红线 | 判定标准 | 依据 |
|---|---|---|---|
| R1 | 保证收益/本金安全 | guaranteed、risk-free、no loss、锁定收益率、只展示非保证列 | FTC Act §5；州广告规则；carrier 审查 |
| R2 | 误导性比较 | best/cheapest/#1 无口径、无日期、无地域限定 | FTC Act §5；需可验证证据 |
| R3 | 未授权 testimonial | 无书面授权、获酬未披露、编造/拼接客户话术 | 16 CFR Part 255 |
| R4 | 缺失披露 | 无 TPMO、牌照、非政府隶属、报酬披露 | CMS 42 CFR §422.2274；州规则 |
| R5 | 承诺承保/费率 | you qualify、guaranteed approval、承诺核保结果 | carrier 核保规则 |
| R6 | Medicare 计划误导 | 暗示覆盖全部 plan、暗示与 CMS/Medicare 有关联 | 42 CFR §422.2260–2270 |
| R7 | 紧迫/恐惧话术 | 虚构截止日、恐吓性损失描述 | FTC Act §5 |
| R8 | 未授权品牌 | carrier logo、评级机构标识无授权 | carrier 品牌规范 |
| R9 | 数据与同意 | 表单无用途告知、无 opt-in、名单来源不明 | TCPA；州隐私法 |
| R10 | 版本不一致 | 中英版本、图文与音频实质不一致 | 一致性要求 |

### 披露矩阵

| 场景 | 必备披露 |
|---|---|
| 所有对外材料 | 代理人姓名、持牌州（适用时）、carrier 名称、"product issued by carrier; policy terms govern" |
| Medicare（TPMO） | "We do not offer every plan available in your area..." 全文 + 1-800-MEDICARE / Medicare.gov + 非政府隶属声明 |
| 邮件 | 真实 subject/from、实体 postal address、可用 unsubscribe |
| 短信 | 品牌名、频次说明、Msg & data rates、Reply STOP to opt out |
| testimonial | 结果因人而异、是否获酬、授权可追溯 |

### 渠道专项

| 渠道 | 必查项 |
|---|---|
| 社媒 | 平台广告政策；评论区答复按广告审；公开 UGC 24 小时内响应；发布前截图存档 |
| 邮件 | CAN-SPAM（15 U.S.C. §7701）：退订 10 个工作日内生效，header 不伪造 |
| 短信 | 事先书面同意；仅 8:00–21:00 收件人当地时间；DNC 清洗 ≤31 天；退订即时生效 |
| 讲座 | 报名页含披露；Medicare 个人营销前 SOA 一般 ≥48 小时；成片与脚本一致；录音按 TPMO 要求留存 10 年 |
| 落地页 | 首屏可见披露、隐私政策链接、表单 opt-in 文案、移动端披露不被折叠 |

## 输出

```json
{
  "reportId": "CMR-2026-0042",
  "material": {"id": "MAT-2026-0148", "type": "landing_page", "channel": "landing_page", "version": "v3", "sha256_12": "9f2c1a7b3e04", "languages": ["zh", "en"]},
  "scope": {"states": ["CA", "TX"], "products": ["term_life"], "audience": "public"},
  "reviewer": {"id": "reviewer-id", "role": "compliance", "reviewedAt": "2026-12-11T06:00:00Z"},
  "findings": [
    {"id": "F-01", "rule": "R1", "severity": "critical", "evidence": "guaranteed 8% annual return - section 2, bullet 3", "basis": "FTC Act 5; state advertising rules; carrier review", "fix": "replace with non-guaranteed illustrated rate; add guaranteed column", "owner": "content-owner", "due": "2026-12-12T06:00:00Z"},
    {"id": "F-02", "rule": "R4", "severity": "high", "evidence": "Medicare CTA missing TPMO disclaimer", "basis": "42 CFR 422.2274", "fix": "add full TPMO disclaimer above the form and in first screen", "owner": "web-owner", "due": "2026-12-15T06:00:00Z"}
  ],
  "disclosures": [
    {"key": "carrier_underwriting", "required": true, "present": true},
    {"key": "tpm_disclaimer", "required": true, "present": false},
    {"key": "email_postal_address", "required": false, "present": false},
    {"key": "sms_opt_out", "required": true, "present": true}
  ],
  "score": {"raw": 52.8, "capped": 53, "decision": "REVISE", "criticalCount": 1, "highCount": 1},
  "approvals": {"carrier": {"required": true, "ref": "ADV-2026-0912", "status": "pending"}, "stateDoi": {"required": false, "note": "advertising file retained per state rule"}, "cms": {"applicable": true, "status": "pending"}},
  "auditTrail": [
    {"at": "2026-12-11T06:00:00Z", "actor": "compliance", "action": "reviewed", "version": "v3"},
    {"at": "2026-12-11T06:05:00Z", "actor": "compliance", "action": "decision_set", "value": "REVISE"}
  ],
  "nextReview": "2026-12-15T06:00:00Z",
  "retention": {"years": 5, "location": "compliance-archive"},
  "disclaimer": "Not legal or tax advice. Carrier underwriting and policy terms govern."
}
```

## 合规与边界

- 只做审查与整改建议，**不承诺承保、费率或收益**；核保与理赔结论归 carrier，以保单条款为准。
- 不代替律师意见：州牌照、广告法、TCPA 争议、税务（MEC/1035/年金税）交**律师或 CPA**，只列问题不下结论。
- 数字与引用必须有出处（material 版本、法规条文、carrier 预审编号）；无出处即记 finding。
- 审批留痕不可篡改：报告、证据截图、carrier 回执、复审记录按州与 carrier 要求留存（一般 3–5 年，Medicare 录音类 10 年）。
- 不采集、不展示客户 PII；testimonial 用脱敏标识，保单号一律省略。
- 发现已发布素材违规：先下架/停投，再 24 小时内出报告，必要时按 carrier 与州要求通报。

## 相关技能

- `compliance-auditor`：合同与更广的监管风险审计
- `compliance-guardrails`：内容发布前的通用护栏
- `heysen-state-compliance`：州牌照、CE、广告档案要求
- `client-acquisition-campaign`：campaign 上线前的素材来源
- `agency-xhs-specialist`：社媒平台政策与选题
