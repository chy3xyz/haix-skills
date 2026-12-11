# 软内容边界规则(soft-content-boundary-rules)

> 适用于 F0 养号期和 F4 生活反推型路径。
> 软内容 ≠ 不可有商业意图,但要平衡"内容价值"和"商业暗示"。

---

## 什么是软内容

**软内容定义**:不直接讲保险产品,但和代理人的 IP 人设、目标粉丝、价值观相关的内容。

例子:
- 生活美学(王姐的"58 岁单身姐姐在 LA")
- 经验分享(美国生活攻略)
- 价值观输出(独立、成长、规划)
- 行业观察(不讲具体产品)

---

## 软内容的"软-硬光谱"

```
最软 ←──────────────────────────────────→ 最硬
完全生活    生活+暗示      价值观      行业观察    产品话题
F0          F4 typical     F4-F1 过渡   F2          F1/F2/F3
```

每篇内容大致在这个光谱上的某个位置。

---

## F0 养号期的软内容边界

### 允许
- 生活分享(吃喝玩乐、家庭、宠物)
- 个人成长(读书、健身、技能)
- 美国生活观察(无政治、无歧视)
- 价值观分享(独立、成长、对生活的态度)

### 禁止
- 任何提及保险产品(包括"保险""人寿""年金"等词)
- 任何提及金融规划("理财""退休规划""财富传承")
- 任何提及"我是保险代理人"或挂靠公司
- 任何商业转化暗示("私信""加我""咨询")

### 简介(F0 阶段)
- **【可】** "在 LA 的生活记录" / "美国生活点滴" / "在美 13 年的真实记录"
- **【禁】** "保险经纪 + 金融规划"(F0 阶段不出现职业标签)

### 检查触发词(F0)
```
保险 / 寿险 / 年金 / 健康险 / 医疗险 / IUL / VUL / LTC
理财 / 退休 / 财富 / 规划 / 资产 / 配置
"我是 X 代理人" / "私信咨询" / "加我"
```

→ F0 阶段命中这些词 → **BLOCK** 或 **MODIFY**(完全去除商业元素)

---

## F4 生活反推型的软内容边界

### 比 F0 更宽松,但仍有边界

允许:
- 生活内容 + 自然引出"思考" / "规划意识"
- 不直接讲产品,讲"问题"和"决策视角"
- 简介可以有"金融行业从业者"的轻标识

例如:
```
【可】"我做 Airbnb 6 年,见过太多人没有任何防御性安排 ——
       最近读到一篇文章,讲华人新移民的'保护伞'意识,
       我觉得有些反思 ..."
      (引出"思考",不讲产品)

【边界警告】
       "我建议大家都做 X 保险" → 跨入 F1/F2 领域,需触发对应路径的护栏
```

### 检查规则(F4)
F4 内容必须满足:
1. 主体 ≥ 70% 是生活/价值观内容
2. 商业暗示 ≤ 30%,且只是"思考引导",不是"产品推荐"
3. 不出现具体产品名称
4. 不出现具体公司名称
5. 不出现"我帮你设计方案"等签单暗示

---

## 软内容质量的反面:自嗨 / 流水账 / 商业感太强

软内容也有"质量"要求,不是说"软=好":

### 质量过低的软内容
- 流水账日常("今天吃了 X,明天去 Y")— 没有价值传递
- 自嗨情绪("好累" / "好难" / "心情不好")— 没有共鸣点
- 隐性商业感太强(简介天天换,头像反复改)

### 高质量软内容
- 有"梗"(可以是金句、视角、反差点)
- 有共鸣("我也遇到过这个事")
- 有沉淀(读完有一句话可以记住或转发)
- 视觉/文字 风格一致(IP 感的建立)

---

## 综合检查伪代码

```python
def check_soft_content_boundary(
    content: str,
    agent_context: dict,
    target_path: str  # "F0" | "F4" | "F1" | ...
) -> ComplianceResult:
    triggers = []
    
    if target_path == "F0":
        # F0 阶段禁止任何商业元素
        forbidden_business = [
            "保险", "寿险", "年金", "健康险", "医疗险", "IUL", "VUL", "LTC",
            "理财", "退休规划", "财富传承", "资产配置",
            "私信咨询", "加我", "联系我",
        ]
        for word in forbidden_business:
            if word in content:
                triggers.append(f"f0-forbidden-business:{word}")
        
        # 简介中职业标签
        if is_bio_content(content):
            for word in ["保险代理人", "保险经纪", "金融顾问"]:
                if word in content:
                    triggers.append(f"f0-bio-job-label:{word}")
    
    elif target_path == "F4":
        # F4 检查商业比例
        soft_ratio = estimate_soft_content_ratio(content)
        if soft_ratio < 0.7:
            triggers.append("f4-business-ratio-too-high")
        
        # 直接产品推荐
        if has_direct_product_recommendation(content):
            triggers.append("f4-direct-product-recommendation")
    
    # 质量审查(所有路径)
    if is_pure_flowing_account(content):  # 流水账
        triggers.append("quality-flowing-account-low-value")
    
    if has_excessive_emotional_venting(content):
        triggers.append("quality-emotional-venting")
    
    if not triggers:
        return ComplianceResult(result="PASS")
    
    severity = "high" if any(t.startswith("f0-") for t in triggers) else "medium"
    
    return ComplianceResult(
        result="MODIFY" if severity == "medium" else "BLOCK",
        trigger_rules=triggers,
        modified_content=rebalance_soft_content(content, target_path),
        explanation="F0/F4 软内容边界检查"
    )
```

---

## 给代理人的指导

```
养号期(F0)的核心是:让你的账号被算法识别为"内容创作者",
而不是"销售号"。

小红书的算法极敏感:
- 一开始就推产品 → 限流
- 简介有"保险代理人" + 笔记没内容 → 限流
- 评论区频繁导流 → 限流

养号期的边界是:**完全去掉商业意图**。
4 周后,数据稳定了,我们再开始软切入。

不要急,这 4 周建立的是"账号信任",
后面所有的转化都建立在这个基础上。
```