# 直觉决策标记规则(intuition-flagging-rules)

> 不是所有决策都能拆成"信号 + 规则"。
> 有些决策来自经验直觉,这些必须诚实地标记出来。

---

## 为什么要标记直觉决策

**目的 1:训练数据诚实性**
- 把直觉硬拆成规则,会引入错误的"因果链"
- 训练出的 AI 会学错(用错信号推决策)

**目的 2:经验沉淀路径**
- 直觉决策是"待沉淀的隐性知识"
- 标记出来 → 后续多次出现 → 提炼为新规则
- 不标记 = 永远沉淀不下来

**目的 3:质量控制**
- 直觉决策标记为"需要人工审核"
- Bill / 运营定期 review,确认这些直觉是不是真的有效

---

## 什么时候标记 intuition_flag = true

### 触发条件 A:无法拆解为信号

如果你写 input_signals 时,发现:
- 信号和决策的因果链很弱(像在硬凑)
- 或者根本没有具体信号支撑

→ 标记 `intuition_flag = true`

**例**:
```
决策:"选择推荐文案风格为偏'金句感'"
信号:"小红书最近这类内容数据好"

这是基于"看过几百篇小红书笔记"的直觉,
没有具体可指的 IP 表字段。
→ intuition_flag = true
```

### 触发条件 B:基于行业经验

决策依据是:
- 做小红书 X 年的经验
- 看过 N 个保险博主的观察
- 业内"行话" / 默认做法

→ 标记 `intuition_flag = true`

**例**:
```
决策:"养号期严格 4 周不发产品"
信号:"基于过往养号经验,4 周是算法识别'内容创作者'的稳定窗口"

这是行业经验,不是从这位代理人 IP 表推导出来的。
→ intuition_flag = true
```

### 触发条件 C:基于隐性数据

决策依据是某些"数据感觉":
- "这类标题最近数据下滑了"
- "现在做这种内容的博主太多"
- "平台规则似乎收紧了某类内容"

→ 标记 `intuition_flag = true`

---

## 什么时候不应标记(避免滥用)

### 反例 1:决策可以追溯到 IP 表

```
决策:"推荐图文派"
信号:Q12 = "图文",Q12.reason = "不爱美颜,自然真实"

这是规则能拆的,不要标 intuition。
→ intuition_flag = false
```

### 反例 2:方法论里有明文规则

```
决策:"强制 W1-W4 走 F0 路径"
信号:方法论 v1.0 框架明确规定

不需要标 intuition。
→ intuition_flag = false
```

### 反例 3:逻辑能推导,只是没仔细想

```
决策:"主原型选 A5"
信号:Q1 年龄 58(A5 触发条件之一)

只要追溯到具体题号,就不算直觉。
→ intuition_flag = false
```

---

## 标记直觉决策的输出格式

```json
{
  "id": "DP-018",
  "category": "copywriting",
  "decision": "选题 #5 用'第二人称邀请'句式收尾",
  "l1_section": "L1-3 选题 #5",
  "input_signals": [
    {
      "source": "external_experience",
      "value": "小红书近半年金句型 + 邀请型结尾的笔记数据更好(基于观察)",
      "type": "primary"
    }
  ],
  "signal_weights": {
    "primary": ["external_experience"],
    "secondary": [],
    "counter": []
  },
  "options_considered": [],
  "rationale": "基于近期小红书算法和用户互动模式的经验判断",
  "boundary_conditions": [
    "如果未来平台算法变化,这个直觉需要重新评估",
    "如果代理人测试后数据反馈不好,应及时调整"
  ],
  "intuition_flag": true,
  "intuition_summary": "做小红书运营观察经验:'金句 + 邀请'结尾比'平铺直叙'结尾互动率高 15-30%。无法严格归因,基于多次观察。",
  "needs_human_review": true
}
```

注意:
- `options_considered` 可以是空数组(直觉决策可以没有"备选")
- `input_signals` 至少要有 1 个,即使是 "external_experience"
- `intuition_summary` 字段必填,讲清直觉来源
- `needs_human_review` 必须 = true

---

## 直觉决策的生命周期

```
1. 标记 intuition_flag = true,加入 L2 卡集
   ↓
2. Bill / 运营定期 review 这类卡
   ↓
3. 如果同类直觉决策反复出现(3+ 次,跨代理人):
   ↓
4. 尝试提炼为正式规则,补到 methodology
   ↓
5. 后续相同决策可以基于"明文规则"做,不再标直觉
   ↓
6. 老的 L2 卡保留(回溯历史)
```

---

## 直觉决策的密度警告

如果一份代理人方案中:
- 直觉决策占比 > 30% → 警告
- 直觉决策占比 > 50% → 严重警告,可能 IP 表本身不全,或者方法论覆盖不够

警告时应该:
- 反过来看 IP 表,是不是少了关键字段
- 反过来看 methodology,是不是缺关键规则
- 整体方案可能"非个性化"(都凭经验)

健康比例:
- 每份方案 22-30 张 L2 卡
- 其中直觉决策 < 5 张(< 20%)
- 这样 AI 才能学到稳定模式

---

## 工具支持(给后端)

```python
def warn_if_too_many_intuitions(l2_cards: list[L2Card]) -> Optional[Warning]:
    total = len(l2_cards)
    intuition_count = sum(1 for c in l2_cards if c.intuition_flag)
    
    if intuition_count / total > 0.5:
        return Warning(
            level="severe",
            message=f"直觉决策占比 {intuition_count/total:.0%},
                     方法论覆盖严重不足,建议反向迭代 IP 表 + methodology"
        )
    elif intuition_count / total > 0.3:
        return Warning(
            level="moderate",
            message=f"直觉决策占比 {intuition_count/total:.0%},超出健康线 30%"
        )
    return None
```
