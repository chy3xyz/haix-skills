# 客户故事脱敏规则(client-story-anonymization-rules)

> 适用于 F3 客户故事型路径,以及任何提及客户案例的内容。
> F3 是合规风险最高的叙事路径,翻车率最高。

---

## 风险背景

客户故事型内容(F3)在华人圈翻车的常见模式:

1. **粉丝认出"原型"**:
   - "你说的那个 30 多岁,在 LA 做 IT 的客户,是不是 ___?"
   - 一旦认出,客户隐私被披露,信任崩塌

2. **多个客户合并/虚构**:
   - 代理人为了戏剧化效果,虚构客户案例
   - 被识破后,所有客户故事的可信度都被怀疑

3. **具体收益数字暴露**:
   - "我的客户买了 X 年,现金价值 $Y 万"
   - 违反 IUL 合规规则(详见 iul-compliance-checklist)

4. **客户身份特征过于具体**:
   - 城市 + 年龄 + 职业 + 移民身份 + 子女状况 — 任意 3 项组合就足够认出某些人
   - 华人圈本来就小,稍微有点信息就能定位

---

## 脱敏五原则

### 原则 1:身份特征模糊化

不能出现的具体信息:

```
【禁】名字(任何形式,包括化名"小王""陈先生")
     → 用"我有个客户"

【禁】具体年龄(28 岁,35 岁)
     → 用"30 多岁""快 40""年轻"

【禁】具体城市(LA, SF, NYC)
     → 用"美西""美东""大城市"

【禁】具体职业(Google 工程师,医生)
     → 用"在科技公司""医疗行业"

【禁】具体收入(年薪 $20 万)
     → 用"中等收入""高收入"

【禁】具体家庭组成(2 个孩子,女儿 3 岁,儿子 5 岁)
     → 用"几个孩子,小学和幼儿园年龄"
```

### 原则 2:合并多个客户

如果代理人想讲"客户故事",最安全的方式是:

```
【可】"我接触过几个 [人群类型],他们的情况通常是 ..."
     (描述类型,不描述个体)

【可】"我有很多客户来咨询 [问题类型],我发现 ..."
     (聚合观察,不锁定个体)

【禁】"我有个客户 [具体描述],他/她 [具体事件]"
     (单一个体故事 — 容易认出)
```

### 原则 3:不出现具体数字

任何涉及金额、年份的细节都要模糊:

```
【禁】"$50 万保额"
     → "中等保额"

【禁】"5 年现金价值积累到 $X"
     → "几年下来积累了一些现金价值"

【禁】"2019 年签的"
     → "几年前签的"
```

### 原则 4:必须有免责声明

任何客户故事类内容,必须包含:

```
"每个人情况不一样,我说的是我看到的一种情况,
不代表你适合一样的方案。"
```

### 原则 5:征求客户同意(线下)

即使脱敏到上面这种程度,如果代理人提到的故事原型相对明显
(如熟人圈、客户能猜到自己),仍需:
- 提前征求客户同意
- 客户书面确认"我同意我的脱敏故事被使用"
- HumanSmart 内部留档

---

## 输出对照示例

### 原始(违规)版本:
```
我有个客户 Lisa,32 岁,在湾区一家大厂做 PM,年薪 25 万,
单身,2021 年来找我做 IUL,买了 $100 万保额,
每年交 $1 万,现在第 5 年,现金价值已经积累到 $4.5 万,
她说 [详细评价]...
```

### 脱敏(合规)版本:
```
我接触过一些年轻的科技行业从业者,
通常是单身、收入稳定、对未来财务规划开始有意识。

她们来找我做 [人寿保险] 时,
关心的问题往往是:
- 如何在保障的同时积累一些现金价值
- 如果未来结婚生子,这份保单能不能调整
- 退保惩罚期对她们的影响

我会先帮她们梳理这些问题,
然后看具体的产品类型是不是适合她们的情况 ——

每个人不一样,这只是我看到的一种常见情况。
```

---

## 综合检查伪代码

```python
def check_client_story_compliance(content: str, agent_context: dict) -> ComplianceResult:
    triggers = []
    
    # 1. 检测身份特征过度具体
    specific_age = re.findall(r"\d{1,2}\s*岁", content)
    if specific_age and is_describing_client(content):
        triggers.append(f"specific-age:{specific_age}")
    
    cities = ["LA", "洛杉矶", "SF", "三藩", "NYC", "纽约", "波士顿", "西雅图", ...]
    for city in cities:
        if city in content and is_describing_client(content):
            triggers.append(f"specific-city:{city}")
    
    # 2. 检测具体数字
    money_pattern = r"\$[\d,]+|\d+\s*万"
    if re.search(money_pattern, content) and is_describing_client(content):
        triggers.append("specific-money-numbers")
    
    # 3. 检测单一个体描述
    if has_single_individual_descriptor(content):  # "我有个客户 X..."
        triggers.append("single-individual-story")
    
    # 4. 检测免责声明
    if is_client_story_content(content) and not has_disclaimer(content):
        triggers.append("missing-disclaimer")
    
    if not triggers:
        return ComplianceResult(result="PASS")
    
    # 严重违规(具体姓名 / 具体数字 / 具体城市+年龄+职业组合)→ BLOCK
    if has_severe_pii_combination(triggers):
        return ComplianceResult(
            result="BLOCK",
            trigger_rules=triggers,
            block_reason="客户故事身份特征过于具体,有暴露客户隐私的风险。"
        )
    
    # 否则 MODIFY
    return ComplianceResult(
        result="MODIFY",
        trigger_rules=triggers,
        modified_content=anonymize_client_story(content, triggers),
        explanation="客户故事自动脱敏:模糊年龄/城市/职业,合并案例,加免责声明。"
    )
```

---

## 给代理人的指导

```
讲客户故事是有效的内容形式,
但它是所有路径里风险最高的一条。

为什么?
- 华人圈小,粉丝可能认出原型
- 客户隐私一旦暴露,你的客户基础会塌
- 监管对"客户案例 + 收益数字"非常敏感

我们的做法是:
1. 把客户故事讲成"我看到的一类人"
2. 不出现任何具体数字
3. 不出现任何可识别的身份特征
4. 加免责声明

如果你想讲一个相对具体的故事:
1. 先线下征求该客户同意
2. HumanSmart 内部留档
3. 我再帮你打磨脱敏版本
```