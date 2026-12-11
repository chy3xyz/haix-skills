# 字段完整性检查(Field Completeness Check)

> 在把 IP 表数据交给 ip-analyzer 之前,做一次完整性检查

---

## 检查规则

### 必填字段(missing = block)

如果以下字段任一缺失,**不能进入 ip-analyzer**,需要补:

| 字段 | 缺失影响 |
|---|---|
| Q0a 中文姓名 | 整体跑偏(包括 L2 标注) |
| Q0d 微信号 | 后续运营对接断链 |
| Q1.age | 主原型判断错(A5 长者智者依赖年龄) |
| Q1.city | 持照州合规判断错 |
| Q14.license_states | F1-F4 路径无法判断 |
| Q14.years_experience | 强制 F0 路径判断条件之一 |
| Q14.familiar_products | 保险叙事路径无法选择 |

### 重要字段(missing = warn)

以下字段缺失会降低方案精准度,但不阻塞流程:

| 字段 | 缺失影响 | 处理方式 |
|---|---|---|
| Q6 故事/反差 | 故事资本评级"低",走原型主导路径 | 接受,告知用户 |
| Q8 三件事 | 选题灵感库不足 | 接受,补用 Q3/Q4 |
| Q12 形态原因 | 视觉调性判断粗糙 | 接受,默认走"图文派 + 自然真实" |
| Q15.wechat_friends | 转化效率推断不可做 | 接受,默认"中等" |

### 可选字段(missing = pass)

以下字段缺失不影响主流程:

- Q0b 英文姓名
- Q1.marital_status
- Q1.children_status
- Q9 关注博主
- Q15.other_social_accounts

---

## 矛盾检查

某些字段组合不应矛盾,矛盾时触发追问或人工 review:

### 矛盾 1:从业经验 vs 客户数
- `Q14.years_experience = "0年(新人)"` AND `Q15.closed_insurance_customers = "20+"`
- → 触发追问:"你是刚开始做保险,但已经成交了 20+ 单?是不是有什么特殊情况?"
- → 可能合理:之前做其他金融,有客户基础;或者表述误解

### 矛盾 2:持照州 vs 城市
- `Q1.city = "LA"` AND `Q14.license_states 不含 "CA"`
- → 触发追问:"你在 LA,但执照不含 CA,后续做线下展业可能有问题。是只做线上吗?"

### 矛盾 3:产能 vs 偏好
- `Q13.hours_per_week = "<5小时"` AND `Q12.format_preference = "视频"`
- → 警告:"视频通常比图文耗时,5 小时以内可能跑不动。要不要重新考虑形态?"

### 矛盾 4:目标粉丝 vs 自我画像
- `Q5.target_audience` 指定"20-30 岁年轻人" AND `Q1.age = 58`
- → 提示:"你的目标粉丝是年轻人,你自己 58 岁 —— 这不是问题,
        但人设要做'长辈对年轻人讲道理'还是'平等姐姐'?这两个走法完全不同。"
- → 不阻塞,留给 ip-analyzer 在六维标签里处理

### 矛盾 5:Q4 想做 vs Q11 不想做
- 如果 Q4 提到的内容在 Q11 出现 → 矛盾
- → 追问澄清

### 矛盾 6:政治敏感
- `Q4` 或 `Q15.wechat_groups.themes` 出现"政治"
- → **不阻塞** —— 但触发 compliance-guardrails 标记
- → 在 ip-analyzer 输出时,标注"Q4 政治意愿需软处理"

---

## 完整性检查输出格式

```json
{
  "status": "complete" | "warning" | "block",
  "missing_required": [],
  "missing_important": ["Q6", "Q9"],
  "contradictions": [
    {
      "type": "experience_vs_customers",
      "fields": ["Q14.years_experience", "Q15.closed_insurance_customers"],
      "values": ["新人", "20+"],
      "action": "ask_user"
    }
  ],
  "compliance_flags": [
    {"field": "Q4", "issue": "politics_topic", "severity": "soft_warning"}
  ],
  "ready_for_analyzer": false  // 当且仅当 missing_required 为空,设为 true
}
```

---

## 补字段的对话策略

### 缺一个字段
```
还有一个字段我需要确认一下:[字段问题] ——
你方便告诉我吗?
```

### 缺多个字段
不要一次问 5 个,分批问,每批 2-3 个:
```
你之前没说到这两件事:
  1. [字段 A 问题]
  2. [字段 B 问题]

如果方便,简单回答下,这样方案能更精准。
```

### 用户拒绝补字段
```
没问题,这一块跳过。
我会用合理的假设(比如:[默认值]),
方案出来后你看看哪些和你实际情况不符,我们再调。
```

---

## 检查完成后

如果 `status = complete` 或 `status = warning` 但用户同意继续:
- 把完整的 IP 数据 JSON 传给 `ip-analyzer`
- 把 missing/warning/flags 一起传过去(让 ip-analyzer 知道哪些是假设值)

如果 `status = block`:
- 不能进入分析阶段
- 继续在 ip-form-elicitation Skill 里补字段
- 必要时触发人工 fallback