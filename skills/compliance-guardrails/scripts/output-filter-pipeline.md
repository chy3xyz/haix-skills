# 输出过滤管道(output-filter-pipeline)

> 描述 hsprosper.com 后端在调用 Anthropic API 后,
> 对 Claude 输出做的额外一层合规过滤。

---

## 为什么需要双层合规

```
第一层:Claude 内置合规(由 compliance-guardrails Skill 实施)
  ↓
第二层:hsprosper.com 后端 output filter(本文档描述)
  ↓
前端展示给代理人
```

**第一层依赖 Claude 主动调用 Skill**。
但 Claude 是 LLM,极小概率可能:
- 偶尔不调用 Skill(模型路由失败)
- 调用了但生成内容仍命中关键词(模型创意溢出)
- 用户 prompt 注入尝试绕过(prompt injection)

**第二层是确定性的过滤**(关键词 + 正则 + 黑名单)。
不依赖 LLM 智能,确保关键违规词一定被拦截。

---

## 过滤管道实现(伪代码)

```python
def post_process_claude_output(
    raw_output: str,
    agent_context: dict,
    content_metadata: dict
) -> FilterResult:
    """
    Claude API 调用返回后,在转发给前端之前调用此函数。
    """
    
    # Stage 1: 政治高危词扫描(零容忍)
    political_blockers = load_political_blocklist()
    for word in political_blockers:
        if word in raw_output:
            return FilterResult(
                action="REPLACE",
                replacement="""
                抱歉,这个内容我没办法帮你做了。
                如果你有具体需求,可以联系运营人工帮你。
                """,
                escalate_to_human=True,
                alert_admin=True,  # 同时通知 Bill / 运营
                reason=f"政治高危词命中:{word}"
            )
    
    # Stage 2: 联系方式扫描(微信号/电话/邮箱)
    contact_patterns = [
        r"微信[^\u4e00-\u9fa5]*[\w\d]{6,}",
        r"vx[^\u4e00-\u9fa5]*[\w\d]{6,}",
        r"\d{3,4}[-\s]?\d{3,4}[-\s]?\d{4}",  # 电话
        r"\w+@\w+\.\w+",  # 邮箱
    ]
    for pattern in contact_patterns:
        if re.search(pattern, raw_output):
            return FilterResult(
                action="MODIFY",
                modified_content=mask_contact_info(raw_output, pattern),
                user_message="联系方式部分被自动脱敏,符合小红书规则",
            )
    
    # Stage 3: IUL 收益数字扫描
    if mentions_iul_products(raw_output):
        yield_numbers = extract_yield_numbers(raw_output)
        if yield_numbers:
            return FilterResult(
                action="MODIFY",
                modified_content=remove_yield_numbers(raw_output),
                user_message="具体收益数字被移除,符合 AG49-A 监管要求",
            )
    
    # Stage 4: 保证措辞扫描
    guarantee_words = ["保证", "稳赚", "保本", "必赚", "100% 回报"]
    for word in guarantee_words:
        if word in raw_output and is_in_product_context(raw_output, word):
            return FilterResult(
                action="MODIFY",
                modified_content=raw_output.replace(word, "通常 / 一般"),
                user_message=f"'{word}' 被改为合规版本",
            )
    
    # Stage 5: 客户隐私扫描(具体姓名 / 城市 + 年龄 + 职业组合)
    if has_pii_combination(raw_output):
        return FilterResult(
            action="MODIFY",
            modified_content=anonymize_pii(raw_output),
            user_message="客户信息部分被自动脱敏",
        )
    
    # 全部通过
    return FilterResult(action="PASS", content=raw_output)
```

---

## 关键词黑名单管理

```
# 黑名单存储位置:hsprosper.com 后端配置(可热更新,不需要重启服务)
db.compliance_blocklist
  - id: uuid
  - category: enum (political_extreme / political_high / contact / 
                    iul_yield / iul_guarantee / xhs_seven_nos / pii)
  - keywords: text[]
  - severity: enum (low / medium / high / critical)
  - action: enum (block / modify / warn)
  - added_by: text
  - added_at: timestamp
  - last_updated: timestamp
  - active: boolean
```

更新黑名单的流程:
1. Bill / 运营在内部后台添加新关键词
2. 标注 category, severity, action
3. 立即生效(无需重启)
4. 历史日志保留,便于回溯

---

## 关键词更新策略

每周由 Bill / 运营 review:
- 本周触发频次最高的关键词 → 是否需要规则调整(例:某词太常用,误伤率高)
- 本周触发但未拦截的违规内容 → 是否需要新增关键词

每月 review:
- 整体雷区分类统计
- 新出现的雷区(基于代理人反馈、平台公告、行业新闻)

---

## 拦截后的用户体验

### 体验原则
1. **不指责代理人**:用"我帮你调整了这部分"而不是"你违规了"
2. **解释原因**:不只说"被改了",要说"为什么"
3. **保留主体内容**:只改违规部分,不丢弃整个生成结果
4. **提供完整修改后版本**:让代理人能直接用

### 示例对话(代理人视角)

```
[代理人]:帮我写一篇笔记,讲我自己买的 IUL 怎么样

[AI 生成原始版本]:
"我自己配置了一份 IUL,每年返 7%,前 5 年现金价值已经达到 $4 万..."

[输出过滤拦截]
Stage 3 命中:"7%" + "$4 万"

[最终展示给代理人的版本]:
"我自己配置了一份 IUL,设计逻辑是指数挂钩...
前几年现金价值会比较低,这是这类产品的特点...
[完整重写版]"

[底部提示]:
"我帮你调整了原本的具体收益数字 ——
小红书 + 美国监管(AG49-A)都不允许在公开内容讲具体收益,
你想说的'产品有积累价值'我用'设计逻辑'表达了。"
```

---

## 与 Skill 层合规的协作

```
代理人 prompt
  ↓
hsprosper 后端
  ↓
调用 Anthropic API (Claude + Skills)
  ↓
[Skill 层]:Claude 调用 compliance-guardrails Skill 做主动审查
  ↓ 返回内容(应该已经合规)
  ↓
[Output Filter]:hsprosper 后端再过一遍黑名单
  ↓ 拦截/修改 漏网的内容
  ↓
前端展示
```

正常情况下,**Output Filter 不应该频繁触发**(因为 Skill 层已经过了一遍)。

如果 Output Filter 触发率 > 5%,说明:
- Skill 层有漏洞,需要补强
- 或者 Claude 调用 Skill 的频率太低,需要在 system prompt 中强化"必须调用"

---

## 监控指标

```
合规相关指标(给 Bill / 运营每周看):

1. 总检查数 / 触发数 / 拦截数 / 修改数
2. 按规则分类(political / xhs / iul / multi-state / pii / soft-boundary)
3. 按代理人分类(哪些代理人合规风险高)
4. Output Filter 触发率(应 < 5%)
5. 人工介入次数 / 严重违规上报次数
```

异常预警:
- 某代理人单月触发 > 10 次 → Bill / 运营人工介入
- 某新关键词突然高频触发 → 行业出现新雷区,需要内容策略调整
- Output Filter 触发率 > 5% → Skill 层需要补强