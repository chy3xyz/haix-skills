---
name: claims-documentation-pack
version: 1.23.0
description: 理赔资料包准备。根据 FNOL + 保单号生成资料清单（POI、医疗单据、警方报告、照片），缺项用红色标记，并附模板链接。触发词：资料包、清单、缺项、POI、proof of identity、所需材料。
---

# Claims Documentation Pack

把一个 FNOL 工单转成可执行的「客户需要提交的资料清单」，并把缺项**红色高亮**便于跟进。

## 输入

- FNOL JSON（来自 `claims-fnol-intake`，必填）
  - 关键字段：`lossType`、`lossDate`、`lossLocation`、`injuries`、`thirdParty.involved`、`policeReport.filed`
- 保单号（必填）
- 客户语言偏好（zh-CN / en-US，可选）

## 输出

输出**两份**：

### 1. Markdown 资料清单（主产物）

示例（车辆剐蹭 + 第三方 + 轻微人伤）：

```markdown
# 理赔资料清单 · Claim {claimId}

> 保单号: {policyNumber} · 出险类型: auto · 出险日期: {lossDate}
> 生成时间: {generatedAt}

## 通用资料

- [x] 报案人身份证（POI） — 客户提供
- [ ] 🔴 **POI 反面（身份证 / 护照）** — **缺**
- [x] 保单首页复印件
- [x] 驾驶本（正副本）

## 事故类资料

- [x] 现场照片（≥4 张，含车牌 / 碰撞点 / 全景）
- [ ] 🔴 **警方报告** — **缺**（已报警但未拿到报告号）
- [x] 第三方信息（姓名 + 电话 + 车牌 + 保险公司）
- [ ] 🔴 **第三方车险信息页** — **缺**

## 人伤类资料

- [x] 医院诊断证明
- [ ] 🔴 **医疗费发票原件** — **缺**
- [ ] 🔴 **病历 / 影像报告** — **缺**
- [ ] 🔴 **误工证明**（如申请误工费） — **缺**

## 其它

- [ ] 🔴 **理赔申请书（签字版）** — **缺**，模板见《模板清单》
- [ ] 🔴 **银行账户信息（赔款收款用）** — **缺**

---

## 《模板清单》

| 文档 | 模板来源 |
|---|---|
| 理赔申请书 | `resources/templates/claims-fnol/claim-form-zh-CN.pdf` |
| 医疗费发票清单 | `resources/templates/claims-fnol/medical-bill-summary-zh-CN.xlsx` |
| 误工证明 | `resources/templates/claims-fnol/loss-of-income-zh-CN.pdf` |
```

### 2. JSON 状态（机器可读）

```json
{
  "claimId": "string",
  "policyNumber": "string",
  "generatedAt": "ISO8601",
  "totalRequired": "number",
  "missing": [
    { "name": "string", "reason": "string|null", "severity": "blocker | optional" }
  ],
  "templatesAvailable": ["string"],
  "nextSteps": ["string"]
}
```

## 清单生成流程

1. **解析 FNOL**：从 `lossType / injuries / thirdParty / policeReport` 推断需要哪些资料大类（通用 / 事故类 / 人伤类 / 财产类 / 责任类）。
2. **按险种分支**：
   - `auto`：+ 事故类资料；`thirdParty.involved=true` → + 第三方 + 警方报告
   - `home`：+ 财产清单 + 现场照片 + 维修报价（如火灾 / 入盗）
   - `life`：+ 死亡证明 + 受保人 ID + 受益人 ID + 关系证明
   - `health`：+ 医疗类全套餐（诊断 + 发票 + 病历 + 用药清单）
3. **按客户已有内容勾选**：调 `the CRM` 拿 `policy.attachments[]`（如 CRM 已收过客户上传），命中就 `[x]`，否则 `[ ]`。
4. **缺项红色标记**：未勾选的项一律加 🔴 + **粗体** + "**缺**" 后缀，并在 JSON 的 `missing[]` 里登记。
5. **模板链接**（来自 `pdf` skill 或 `resources/templates/claims-fnol/`）：
   - 若模板存在 → 附链接；
   - 若模板缺失 → 在 JSON `templatesAvailable[]` 里留空 + 在 `nextSteps` 给 "需先创建模板 X"。

## 规则

- 输出**始终给 Markdown**，JSON 必须**同时**输出，便于下游 `claims-status-tracker` 吃这份数据。
- 缺项标记**始终**用 🔴 + **加粗** + "**缺**"，便于在 the assistant / Lark / Discord 任一通道渲染。
- 客户语言偏好 (`en-US`) → 清单文案切英文，标题用 "Required Documents"，缺项标记改 `❗ MISSING`。
- **不要**为催客户而催促：本 skill 只生成清单，催办话术交给 `internal-comms`。

## 依赖

- `the CRM`（读 CRM 已有附件 + 客户语言偏好）
- `pdf` skill（生成 / 套用资料模板，必要时把 Markdown 清单 → PDF）
- `claims-fnol-intake`（上游输入）

## 何时用

- FNOL 之后收集理赔材料
- carrier 发来补件要求
- 客户材料缺失/版本过期，需要清单化跟进

## 合规与边界

- 医疗记录属 HIPAA 敏感信息，仅提交核赔所需范围。
- 取得客户书面授权后再向第三方索取记录。
- 不伪造/修改医疗或财务文件；发现矛盾如实说明。
- 材料清单以 carrier 最新要求为准。

## 相关技能

- `claims-fnol-intake`：报案记录
- `claims-status-tracker`：补件与进度
- `case-submission`：材料打包规范
