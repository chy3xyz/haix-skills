---
name: heysen-acord-forms
version: 1.27.0
description: Parse, validate, and generate standard ACORD forms used in US insurance broking.
---

# heysen-acord-forms — ACORD Insurance Forms Handler

Parse, validate, and generate standard ACORD forms used in US insurance broking.

## Supported ACORD Forms

| Form # | Name | Use Case |
|--------|------|----------|
| ACORD 25 | Certificate of Liability Insurance | Evidence of GL/WC/Auto coverage |
| ACORD 27 | Evidence of Property Insurance | Proof of property coverage |
| ACORD 28 | Evidence of Commercial Property Insurance | Commercial property evidence |
| ACORD 75 | Insurance Binder | Temporary coverage evidence |
| ACORD 80 | Homeowners Application | Personal lines HO app |
| ACORD 125 | Commercial Insurance Application | General commercial app |
| ACORD 126 | Commercial General Liability Section | GL-specific section |
| ACORD 130 | Workers Comp Section | Workers comp application |
| ACORD 140 | Property Section | Commercial property section |
| ACORD 810 | Business Auto Application | Commercial auto app |
| ACORD 855 | Umbrella/Excess Application | Umbrella liability app |

## Core Capabilities

### 1. Parse Existing ACORD Forms
- Extract all field values from PDF/image ACORD forms
- Handle both typed and handwritten fields (via OCR)
- Output structured JSON per ACORD XML schema

### 2. Validate Form Completeness
- Check all required fields per form type
- Flag missing carrier info, limits, effective dates
- Validate NAICS codes against industry standards
- Check additional insured entries for completeness

### 3. Generate New Forms
- Populate from client profile data
- Auto-fill common fields (agency info, producer name)
- Generate PDF or fillable form output
- Batch generate for multi-location risks

### 4. COI Tracking Spreadsheet
- Maintain COI issuance log
- Track holder names and requirements
- Flag upcoming expirations
- Generate renewal reminder COIs

## Usage Examples

**"Generate a COI for client ABC Corp showing GL coverage"**
→ Pull client data → populate ACORD 25 → output PDF

**"Review this ACORD 125 for completeness before submission"**  
→ Parse form → validate fields → report missing items

**"I need ACORD 25 COIs for 15 additional insureds"**
→ Batch generate from holder list → output all COIs

## Data Extraction Format

```json
{
  "formType": "ACORD 25",
  "producer": {
    "agency": "ABC Insurance",
    "license": "CA-1234567",
    "contact": "john@abcinsurance.com"
  },
  "insured": {
    "name": "XYZ Construction Inc",
    "address": "123 Main St, Los Angeles, CA 90001"
  },
  "coverages": [{
    "type": "General Liability",
    "carrier": "Hartford",
    "policyNumber": "GL-2026-001234",
    "effectiveDate": "2026-01-01",
    "expirationDate": "2027-01-01",
    "limits": {
      "eachOccurrence": 1000000,
      "generalAggregate": 2000000,
      "productsCompletedOps": 2000000
    }
  }],
  "holders": [{
    "name": "ABC Property Management",
    "interest": "Additional Insured per written contract"
  }]
}
```

## Important Notes

- ACORD forms are copyrighted. Always obtain proper licensing.
- Each state may have specific filing requirements beyond ACORD standards.
- COI fraud is real — never modify coverage info without carrier confirmation.
- For surplus lines placements, additional state-specific forms may be required.

## 何时用

- 客户需要 ACORD 25/27/28/75 等标准表单
- 商业险/团体险提交或证书申请
- 需要核对表单字段与签名

## 输入

| 字段 | 说明 |
|---|---|
| 表单类型 | ACORD 25/27/28/75 等 |
| 投保人/被保险人 | 名称、地址、实体类型 |
| 保障信息 | carrier、保单号、保额、期限 |
| 签署人 | 授权代表/客户 |

## 输出

- 填写完成的表单（PDF/字段清单）
- 缺失字段与待确认项
- 签署与提交检查表

## 合规与边界

- 表单以 ACORD 最新版本与 carrier 要求为准。
- 不代签；授权与 E&O 要求遵守。
- 证书（COI）不修改保障范围，仅证明现有保单。

## 相关技能

- `case-submission`：提交包
- `commercial-risk-audit`：商业风险
- `heysen-state-compliance`：州要求
