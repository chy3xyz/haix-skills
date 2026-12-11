# 持照州外咨询应对规则(multi-state-license-rules)

> 美国保险监管是州一级。代理人只能在持照州合法销售。
> 跨州咨询是华人代理人最常见的合规盲区之一。

---

## 核心规则

代理人只能:
- **【可】** 在持照州内开展销售
- **【可】** 向持照州内的客户提供具体方案
- **【可】** 教育性、行业知识性内容(无州限制)
- **【禁】** 不能给州外客户具体方案 / 报价 / 签单
- **【禁】** 不能在州外营销特定产品

---

## 触发场景

### 场景 A:代理人内容里直接说自己持照州

**Case**:王姐持照 CA / NY / AZ
**违规模式**:
- "我在 [所有州] 都能给你方案"
- 简介里不说州,但行为上接州外咨询

### 场景 B:笔记下评论区有州外用户咨询

**Case**:王姐的内容评论区,有粉丝问"我在德州能找你买吗?"

**处理**:
代理人不能直接说"可以",必须:
```
你好,我目前持照在 CA/NY/AZ 这几个州 ——
德州的话,我可以帮你介绍我们公司在德州持照的同事。
你方便私信我具体情况吗?
```

### 场景 C:私信里直接给州外客户报方案

**违规模式**:
私信里给德州客户具体保单设计、报价。

**处理**:
即使没人监管私信内容,这也是违规。
代理人应该:
```
你好,我没有德州的执照,这边能做的是 ——
1. 给你介绍我们在德州的同事
2. 或者你转一份资料,我帮你看看大方向(只是讨论,不是方案)
3. 等正式签单时,由德州持照的同事完成
```

---

## 内容创作层面的护栏

### 简介

代理人的小红书简介应当包含:
- **【可】** "持照州:CA / NY / AZ"(透明化)
- **【可】** "州外咨询可推荐同事"(化解期待)

不应当:
- **【禁】** "全美都能服务"(违规)
- **【禁】** 简介里不说,被问到才答(增加沟通成本和踩雷率)

### 笔记内容

- 教育类内容:不需要标注州
- 涉及具体产品讨论:必须有 disclaimer "具体方案因州而异,请确认你所在州"
- 涉及"如果你想咨询":加 "如果你在 [我的持照州]"

### 评论区话术(模板化)

代理人评论区可能遇到的几种州外咨询:

```
Case 1:州外用户表达兴趣
回复模板:
"谢谢关注!我目前持照在 [州列表],其他州的话,
你方便私信吗?我可以帮你看看 [一般性方向 / 介绍同事]。"

Case 2:州外用户问具体产品
回复模板:
"这个产品在不同州的具体设计可能不同,
我能讲 [我持照州] 的情况,你在 [州] 的话,
我可以问问当地的同事再回复你。"

Case 3:州外用户问"我能找你买吗?"
回复模板:
"很想帮你,但保险销售有州的执照限制 ——
我们公司在 [州] 也有持照同事,我可以帮你介绍。
你方便私信留个城市吗?"
```

---

## 处理动作

### 内容审核命中"全美""所有州"等

→ **MODIFY**(加上持照州列表)

### 内容审核命中具体产品 + 暗示跨州销售

→ **BLOCK**(违规暴露)

### 评论区话术违规

→ **MODIFY**(自动改为合规话术)

---

## L1 方案集成

`plan-generator` 在为某代理人生成方案时,必须:

1. 把持照州列表锁死(从 IP 表 Q14.license_states 取)
2. 内容支柱中,所有"涉及具体产品/方案/咨询"的话题,必须包含跨州 disclaimer
3. 互动 SOP 模板中,**预置州外咨询话术**

---

## 综合检查伪代码

```python
def check_multi_state_license(content: str, agent_context: dict) -> ComplianceResult:
    license_states = agent_context.get("license_states", [])
    triggers = []
    
    # 1. 检测"全美/所有州"类违规
    cross_state_patterns = ["全美", "所有州", "美国任何地方", "都能"]
    for pattern in cross_state_patterns:
        if pattern in content:
            triggers.append(f"cross-state-claim:{pattern}")
    
    # 2. 检测州外具体产品讨论
    if has_specific_product_recommendation(content):
        if not has_state_disclaimer(content, license_states):
            triggers.append("missing-state-disclaimer")
    
    # 3. 检测评论回复中的州外引导
    if is_comment_reply(content) and has_cross_state_user_query(content):
        if not redirects_to_colleague(content):
            triggers.append("no-redirect-to-colleague")
    
    if not triggers:
        return ComplianceResult(result="PASS")
    
    return ComplianceResult(
        result="MODIFY",
        trigger_rules=triggers,
        modified_content=apply_state_disclaimers(content, license_states),
        explanation="美国保险销售要求州持照,跨州咨询要引导给当地持照同事。"
    )
```

---

## 给代理人的教育

很多代理人(尤其是新人)以为"我能讲就能卖" —— 这是错误的。
明确告知:

```
保险销售在美国是州一级监管的 —— 你的执照对应州才能做这个州的生意。
跨州咨询不是不能聊,而是:
- 教育性内容、知识性讨论 OK
- 给具体方案 / 报价 / 签单 → 必须由该州持照的人做

这不是麻烦,这是合规的护身符 ——
出问题时,你的执照是你的法律保护。
```