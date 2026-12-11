# L2 决策卡 Schema(l2-card-schema)

> 9 字段的完整类型规范 + 校验规则。
> 这一份是 ai-training-annotator 输出的"契约"。

---

## JSON Schema(规范定义)

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "L2 Decision Point Card",
  "type": "object",
  "required": [
    "id", "category", "decision", "l1_section",
    "input_signals", "signal_weights",
    "options_considered", "rationale", "boundary_conditions"
  ],
  "properties": {
    "id": {
      "type": "string",
      "pattern": "^DP-(v\\d+-)?\\d{3,}$",
      "description": "决策点 ID,格式 DP-XXX 或 DP-vN-XXX(版本化)"
    },
    "category": {
      "type": "string",
      "enum": [
        "archetype", "narrative_choice", "story_capital",
        "content_passion", "topic_originality", "format",
        "insurance_path", "compliance_trigger", "differentiation",
        "risk_assessment",
        "nickname", "bio", "avatar", "visual_tone",
        "content_pillar", "target_audience",
        "rhythm_week", "rhythm_day", "topic", "copywriting",
        "visual_cue", "interaction_comment", "interaction_dm",
        "cross_state", "data_metrics", "data_decision", "redzone"
      ]
    },
    "decision": {
      "type": "string",
      "minLength": 5,
      "maxLength": 200,
      "description": "一句话讲清楚选了什么,不需要解释为什么"
    },
    "l1_section": {
      "type": "string",
      "description": "落到 L1 方案的哪一章节,例 'L1-1 账号定位卡 / 主原型'"
    },
    "input_signals": {
      "type": "array",
      "minItems": 2,
      "items": {
        "type": "object",
        "required": ["source", "value", "type"],
        "properties": {
          "source": {
            "type": "string",
            "description": "信号来源,IP 表题号(Q0-Q15)或外部(supplementary/conversation/context)"
          },
          "value": {
            "type": "string",
            "description": "信号的具体内容"
          },
          "type": {
            "enum": ["primary", "secondary", "counter"],
            "description": "信号性质:主信号 / 次信号 / 反对信号"
          }
        }
      }
    },
    "signal_weights": {
      "type": "object",
      "required": ["primary"],
      "properties": {
        "primary": {
          "type": "array",
          "minItems": 1,
          "items": {"type": "string"},
          "description": "主信号 source 列表"
        },
        "secondary": {
          "type": "array",
          "items": {"type": "string"}
        },
        "counter": {
          "type": "array",
          "items": {"type": "string"},
          "description": "反对此决策的信号 source(承认存在但被忽略)"
        }
      }
    },
    "options_considered": {
      "type": "array",
      "minItems": 1,
      "items": {
        "type": "object",
        "required": ["option", "why_rejected"],
        "properties": {
          "option": {"type": "string"},
          "why_rejected": {"type": "string"}
        }
      },
      "description": "至少 1-3 个被否决的选项 + 否决理由。intuition_flag=true 时可空数组。"
    },
    "rationale": {
      "type": "string",
      "minLength": 30,
      "maxLength": 500,
      "description": "选择理由,50-200 字。能让不知道方法论的工程师理解逻辑。"
    },
    "boundary_conditions": {
      "type": "array",
      "minItems": 1,
      "maxItems": 8,
      "items": {"type": "string"},
      "description": "什么情况下这个决策不成立。2-5 条为佳。"
    },
    "intuition_flag": {
      "type": "boolean",
      "default": false
    },
    "intuition_summary": {
      "type": "string",
      "description": "intuition_flag=true 时填,讲清直觉来源"
    },
    "needs_human_review": {
      "type": "boolean",
      "default": false
    },
    "depends_on": {
      "type": "array",
      "items": {"type": "string", "pattern": "^DP-"},
      "description": "本决策依赖的其他 DP 卡 id 列表"
    },
    "blocks": {
      "type": "array",
      "items": {"type": "string", "pattern": "^DP-"},
      "description": "本决策推翻或阻止的其他选项的 DP id 列表"
    },
    "created_at": {"type": "string", "format": "date-time"},
    "created_by_agent": {"type": "string"},
    "updated_at": {"type": "string", "format": "date-time"},
    "version": {"type": "string"}
  }
}
```

---

## 校验规则(超越 JSON Schema 的)

### 规则 1:input_signals 数量
- 至少 2 个 input_signals
- 例外:`intuition_flag = true` 可以只有 0-1 个

### 规则 2:options_considered 完整性
- 必须至少 1 个被否决的选项
- 否决理由不能为空字符串
- 否决理由不能是"不适合"这种无信息的话,必须有具体原因

### 规则 3:rationale 质量
- 不能只复制 decision 字段
- 不能只是"基于上述信号"这种空话
- 至少包含一个"因为...所以..."的因果链

### 规则 4:boundary_conditions 有效性
- 每一条 boundary 必须是可验证的(描述清晰的代理人场景或信号)
- 不能写"如果代理人不合适"这种空泛的话

### 规则 5:类别一致性
- category 必须匹配 l1_section 的实际类别
- 例:category = "archetype" 但 l1_section = "L1-3 选题 #5" → 错误

### 规则 6:依赖关系闭环
- `depends_on` 字段如果填了,被依赖的 DP 必须存在
- 不允许 A depends_on B 同时 B depends_on A(循环依赖)

---

## 字段填写示例(分类对照)

### archetype 类 DP

```json
{
  "id": "DP-001",
  "category": "archetype",
  "decision": "主原型 A5(长者智者),次原型 A1(独立姐姐)",
  "l1_section": "L1-1 账号定位卡 / 主原型",
  "input_signals": [
    {"source": "Q1", "value": "58 岁,单身,LA,在美 13 年,无子女", "type": "primary"},
    {"source": "Q6", "value": "做 Airbnb 6 年看尽人间,把自己锻炼成女强人", "type": "primary"},
    {"source": "Q12.reason", "value": "不爱美颜,自然真实", "type": "secondary"},
    {"source": "Q14.years_experience", "value": "1-3 年", "type": "counter"}
  ],
  "signal_weights": {
    "primary": ["Q1", "Q6"],
    "secondary": ["Q12.reason"],
    "counter": ["Q14.years_experience"]
  },
  ...
}
```

### compliance 类 DP

```json
{
  "id": "DP-015",
  "category": "compliance_trigger",
  "decision": "L1-6 显性雷区清单加入政治触发词完整列表",
  "l1_section": "L1-6 个性化雷区 / 政治",
  "input_signals": [
    {"source": "Q4", "value": "政治在 Q4 出现", "type": "primary"},
    {"source": "Q15.wechat_groups", "value": "政治主题群存在", "type": "primary"},
    {"source": "supplementary", "value": "代理人曾因政治内容封号但不知原因", "type": "primary"}
  ],
  ...
}
```

### topic 类 DP

```json
{
  "id": "DP-008",
  "category": "topic",
  "decision": "选题 #2 = 「Airbnb 6 年我学会的待人之道」",
  "l1_section": "L1-3 选题日历 / 第 2 篇",
  "input_signals": [
    {"source": "Q6", "value": "做 Airbnb 6 年看尽人间", "type": "primary"},
    {"source": "Q8.item_3", "value": "把自己锻炼成女强人 + 见人间不堪却用爱包容", "type": "primary"},
    {"source": "Q1.age", "value": "58 岁(适合阅历型表达)", "type": "secondary"}
  ],
  ...
}
```

---

## 输出文件命名约定

```
l2-cards/
  ├── A01-v0.1-cards.json    # 完整 JSON
  ├── A01-v0.1-cards.md      # 给人看的 markdown
  └── A01-v0.1-summary.md    # 摘要(分类统计)
```

版本号(`v0.1`)与对应的 L1 方案版本同步。
