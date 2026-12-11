---
name: ip-form-elicitation
version: 1.25.0
description: Use when a 华人保险代理人 expresses interest in 小红书, client acquisition, personal IP building, or social media presence. Use when starting the HumanSmart onboarding flow to collect structured Q1-Q15 IP data.
---

# IP 信息收集 Skill(ip-form-elicitation)

## 核心职责

从代理人那里获取**结构化的 Q1-Q15 IP 信息**,作为后续 ip-analyzer 的输入。

## 触发后的标准动作流

```
Step 1: 启动提议(opt-in)
  → view templates/onboarding-script.md
  → 向用户说明流程、时间投入、产出
  → 等用户确认启动

Step 2: 路径选择
  → 询问用户:在线填 / 手写拍照 / 对话式回答
  → 默认推荐"在线填"(质量最高)

Step 3: 数据收集
  → 路径 A(在线填):view templates/ip-form-v1.md,引导用户在网页表单填
  → 路径 B(手写拍照):用户上传图片后,view templates/handwriting-ocr-handler.md
  → 路径 C(对话式):view templates/conversational-extractor.md

Step 4: 识别精度处理(仅路径 B)
  → 列出所有 [识别存疑] 点,按 P0/P1/P2 分级
  → P0 必须用户主动确认才能进入下一阶段
  → 详见 templates/handwriting-ocr-handler.md

Step 5: 字段完整性检查
  → 确认 Q1-Q15 全部填到位
  → 缺失字段做针对性追问
  → 详见 templates/field-completeness-check.md

Step 6: 回放确认
  → 把所有字段整理成清单回放给用户
  → 用户确认无误后,把结构化数据交给 ip-analyzer
```

## 默认行为约定

### 关于在线填表(路径 A)
- 如果 hsprosper.com 前端已有 IP 表 UI,直接引导用户去那里填
- 如果没有 UI(开发期),用对话方式逐题问,但保持表单的题号顺序(Q1→Q15)

### 关于手写拍照(路径 B)
- 用户上传后,先做整体识别,**不要逐字纠结**
- 识别完成后**主动告知**:"识别完成,有 N 处存疑,需要你确认"
- P0 字段(姓名/微信号/持照州/挂靠公司/从业年限)必须用户主动确认
- P1/P2 字段批量列出,允许用户一次性确认或单点修正
- 详见 `templates/handwriting-ocr-handler.md`

### 关于对话式(路径 C)
- 不要一次问 5 个问题,每轮 1-2 个问题
- 用日常对话语气,避免"问卷调查感"
- 抽取完成后,**先把整理结果回放给用户审核**,而不是直接进分析
- 详见 `templates/conversational-extractor.md`

### 关于用户回避问题
- 用户连续 2 次回避同一个字段 → 标记 [字段缺失 - 代理人不愿透露]
- 不强推。把缺失字段交给 ip-analyzer,让它在分析时标注"信息缺口"
- 部分字段缺失不阻塞流程,但会影响方案精准度,这一点要透明告知用户

### 关于 PII(个人身份信息)
- 姓名、微信号、手机号、身份证号等 PII 字段
- 在交给下游 Skill 时,可选脱敏(替换成 `代理人A0X`)
- 内部完整版保留 PII 用于运营对接,Skill 流转的版本脱敏

## 输出
收集完成后,产出一份结构化 JSON,交给 ip-analyzer:

```json
{
  "agent_id": "A0X",
  "form_version": "深度版 v1",
  "filled_at": "2026-05-10",
  "fields": {
    "Q0_name_cn": "...",
    "Q0_name_en": "...",
    "Q0_wechat": "...",
    "Q1_one_line_self": "...",
    "Q2_strongest_areas": [...],
    "Q3_friends_ask_about": "...",
    "Q4_passionate_topics": [...],
    "Q5_target_audience": "...",
    "Q6_story_or_contrast": "...",
    "Q7_typical_day": "...",
    "Q8_three_things_to_share": ["...", "...", "..."],
    "Q9_followed_creators": [...],
    "Q10_three_post_ideas": ["...", "...", "..."],
    "Q11_things_wont_post": "...",
    "Q12_format_preference": {"type": "图文", "reason": "..."},
    "Q13_hours_per_week": "5-10",
    "Q14_insurance_business": {
      "license_states": [...],
      "license_types": [...],
      "affiliated_company": "...",
      "years_experience": "1-3",
      "familiar_products": [...]
    },
    "Q15_customer_base": {
      "wechat_friends": "<200",
      "closed_customers": "5-20",
      "wechat_groups": [...],
      "other_social_accounts": [...]
    }
  },
  "recognition_issues": [
    {"field": "Q0_name_cn", "issue": "手写存疑", "candidates": [...], "user_confirmed": "..."}
  ],
  "fields_missing": [],
  "fields_declined": []
}
```

## 相关技能
- **上游**:无(本 Skill 是入口)
- **下游**:把结构化 JSON 交给 `ip-analyzer`
- **横切**:任何用户输入中如出现政治敏感/IUL 误导话术等内容,
  调用 `compliance-guardrails` 做提醒(但不阻塞 IP 收集)

## 子模块索引

```
templates/
├── onboarding-script.md             启动提议话术
├── ip-form-v1.md                    IP 表 Q1-Q15 完整字段定义
├── handwriting-ocr-handler.md       手写识别 + 存疑处理 SOP
├── conversational-extractor.md      对话式抽取 SOP
├── field-completeness-check.md      字段完整性检查规则
└── supplementary-questions.md       超出 IP 表的补充追问清单
                                    (基于王姐封号史/出镜意愿等案例沉淀)

examples/ — 留空,v0.2 补齐(不影响 v0.1.1 运行)
```

## 边界与人工 Fallback

触发以下情况,标记 `[需人工审核]`,并提示用户"我请同事跟你联系":

- 用户上传的图片完全无法 OCR(图片质量过差且用户无法重传)
- 用户在 Q14(保险业务背景)字段填写明显矛盾(如"持照 0 年但已成交 50 单")
- 用户表达了"我之前在小红书被封号"等特殊状况,触发 supplementary-questions 中的封号史路径
- 用户在对话中多次表达情绪化抗拒(超出 2 次)

## 何时用

- 新账号启动/个人品牌定位
- 内容团队需要统一人设输入
- 账号转型前重新梳理

## 输入

| 字段 | 说明 |
|---|---|
| 背景 | 从业年限、执照、专长 |
| 受众 | 目标客户/社区 |
| 优势 | 案例、资源、差异化 |
| 边界 | 不愿公开的信息 |

## 合规与边界

- 只收集必要信息；敏感信息不强制填写。
- 资质/经历必须真实，不代填/夸大。
- 输出用于公开内容前需本人确认。

- 资质与经历必须真实，不夸大；公开内容前需本人确认；敏感信息不强制填写，遵守隐私政策。
- 保留授权与披露记录。