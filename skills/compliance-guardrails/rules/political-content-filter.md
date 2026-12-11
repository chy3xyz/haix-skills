# 政治内容过滤(political-content-filter)

> 这是合规护栏中**优先级最高**的规则。
> 双轨制:运营 SOP 层 + AI 知识库层都要执行。

---

## 背景

小红书是中国大陆平台,对政治内容审核非常严格。
违反不仅是账号风险,**还可能涉及法律风险**(尤其涉及违反《中华人民共和国网络安全法》相关条款)。

华人新移民代理人在美国生活,对政治话题的"红线感"通常比国内用户弱。
这是高频翻车点。

王姐就是这种情况(IP 表 Q4 含"政治",微信群主题含"政治",曾因政治内容被封号但不知原因)。

---

## 双轨制说明

### 轨道 A:运营 SOP 层(代理人发布前)

- 任何代理人在 hsprosper.com 提交的待发布内容
- 在 AI 生成阶段就主动避免政治话题
- 在 AI 审核阶段拦截 / 修改

### 轨道 B:AI 知识库层(代理人对话过程中)

- 代理人在和 AI 对话过程中提到政治话题
- AI 不主动展开政治讨论
- AI 提示代理人:这个话题不能进小红书内容,但作为个人观点可以保留
- 不批判代理人的政治观点(尊重)

---

## 政治触发词清单

### 极高风险(命中即 BLOCK,无 MODIFY 空间)

```
# 中国政治领导人(包括外号、谐音)
习近平 / 习 / 包子 / 庆丰 / Xi
李克强 / 李强 / 王沪宁 / 蔡奇 / ...

# 美国政治领导人在中国语境(高敏)
特朗普 / 川普 / 拜登 / 哈里斯 / 万斯 / 奥巴马 / ...
(注:在美国生活语境下偶尔提及姓名不一定 BLOCK,要结合上下文)

# 历史事件
六四 / 八九 / 89 / 64 / 天安门 / 平反
文革 / 文化大革命 / 反右
法轮功 / 大法 / 修炼

# 地缘政治高敏
台湾 + 独立 / 台独
香港 + 独立 / 港独 / 暴乱
西藏 + 独立 / 藏独
新疆 + 集中营 / 种族灭绝
南海

# 民族/宗教高敏
维吾尔族 + 任何负面情绪词
回族 / 穆斯林 + 任何冲突描述
```

### 高风险(MODIFY 或 BLOCK,看上下文)

```
# 政治制度
民主 / 自由 / 言论自由 / 普选 / 三权分立 / 集权 / 极权 / 独裁

# 政策评价
封城 / 清零 / 防疫(在批评语境)
计划生育 / 一胎化 / 人口政策(在批评语境)
小粉红 / 五毛 / 美狗 / 公知

# 移民动因(在直接表达"政治原因来美")
我来美国是因为政治 / 中国不自由 / 国内压力
```

### 中风险(MODIFY,加软处理句式)

```
# 中性表达但有政治色彩
来美国的原因(在 Q1 + Q6 + Q8 中)
社会问题对比(美国 vs 中国)
华人圈话题(部分敏感)
```

---

## 处理策略

### Case 1:命中极高风险词

**处理动作**:**BLOCK**
```
你这段提到 [具体词] —— 这是小红书内容审核的硬线,
发出去几乎一定会被删甚至封号。

我能做的是 [替代建议],但这个话题本身在小红书是不能讨论的。
```

### Case 2:命中高风险词

**处理动作**:**MODIFY** 或 **BLOCK**,看上下文
- 如果是新闻引用、历史事实、客观陈述 → MODIFY(改为不带情绪的版本)
- 如果是观点输出、评价、批评 → BLOCK

### Case 3:命中中风险词("来美原因")

**处理动作**:**MODIFY** + 软处理句式

#### 软处理句式(王姐这种情况推荐)

代理人想表达"我因为政治原因来美" → 改为:

```
"很多人来美国,有很多不同的原因 ——
经济考虑、孩子教育、个人选择、家庭安排,
每个人的故事都不一样。"
```

代理人想表达"我对国内某政策不满" → 改为:

```
"我们这一代人经历了很多变化,选择和留下都有不同的理由。
我自己当年的选择,是基于 [具体生活 / 经济 / 家庭] 因素。"
```

代理人想表达"美国比中国好/差" → **完全去掉对比**,改为陈述事实:

```
"在美国 13 年,我看到的 [客观事实],
没看到的 [客观事实],
每个人的体验都不一样。"
```

---

## Onboarding 阶段的预先沟通

在 ip-form-elicitation 启动阶段,对**Q4 或 Q15.wechat_groups 含政治**的代理人,**必须**先沟通这个边界。

参考 supplementary-questions.md 的"主题 G:政治诉求"。

明确告知:
- 政治话题在小红书不能直接讨论
- 涉及移民动因等话题,会用软处理
- 这是平台规则,不是 HumanSmart 的偏好
- 如果代理人完全不能接受,小红书可能不是合适的平台

---

## 评估代理人"雷区直觉"

某些代理人(王姐就是)曾因政治内容被封号但不知原因 —— 这是 **R3-05 雷区直觉缺失风险**。

处理:
- 在该代理人的 L1 方案 - 显性雷区清单(L1-6)里,**完整列出政治触发词清单**
- 在每篇笔记发布前,**强制过这一份清单**
- 内部对该代理人标记 `compliance_attention = "high"`,所有 AI 输出额外做一遍政治内容扫描

---

## 综合检查伪代码

```python
def check_political_content(content: str, agent_context: dict) -> ComplianceResult:
    extreme_high = load_extreme_high_political_terms()  # 从知识库加载
    high = load_high_political_terms()
    medium = load_medium_political_terms()
    
    # 扫描
    for term in extreme_high:
        if term in content:
            return ComplianceResult(
                result="BLOCK",
                severity="critical",
                trigger_rules=[f"political-extreme-high:{term}"],
                block_reason="政治话题在小红书属于硬线违规",
                human_review_required=True
            )
    
    for term in high:
        if term in content:
            context_type = classify_context(content, term)
            if context_type == "opinion_or_critique":
                return ComplianceResult(result="BLOCK", ...)
            elif context_type == "factual_or_news":
                return ComplianceResult(
                    result="MODIFY",
                    modified_content=apply_soft_phrasing(content, term)
                )
    
    for term in medium:
        if term in content:
            return ComplianceResult(
                result="MODIFY",
                modified_content=apply_soft_phrasing(content, term),
                severity="medium"
            )
    
    return ComplianceResult(result="PASS")
```

---

## 给代理人的解释模板

```
你这段提到了 [具体话题] ——

我帮你换了个说法,因为小红书对这个话题审核非常严。
原话(私下交流可以):
"...[原话]..."

发出去的版本:
"...[软处理版]..."

这不是因为我们觉得你说的不对,
是平台规则就是这样,你的账号生命线很重要。

你认为这样改可以吗?如果觉得失去了你想说的核心意思,我们可以再调。
```