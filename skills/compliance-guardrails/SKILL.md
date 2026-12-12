---
name: compliance-guardrails
version: 1.28.0
description: Use when reviewing any AI-generated content for 小红书 before publication. Use when checking insurance, platform, political, or legal compliance boundaries. Use when any other skill produces output that touches regulated content.
---

# 合规护栏 Skill(compliance-guardrails)

## 设计哲学

合规规则不是"建议",是"硬约束"。
任何其他 Skill 的输出,只要触及保险/平台/政治/法律边界,必须先调用本 Skill 检查。

**触发即处理三种结果**:
1. **PASS** — 内容合规,允许输出
2. **MODIFY** — 内容有问题但可自动修正,产出修正后的版本 + 解释
3. **BLOCK** — 内容严重违规,拒绝输出 + 告知代理人/Bill

## 五大子规则模块

```
rules/
├── iul-compliance-checklist.md          IUL 五项护栏
├── xhs-platform-seven-nos.md            小红书七不规则
├── political-content-filter.md          政治内容过滤(双轨制)
├── multi-state-license-rules.md         持照州外咨询应对
├── client-story-anonymization-rules.md  客户故事脱敏
└── soft-content-boundary-rules.md       F0/F4 软内容边界

scripts/
├── compliance-check-function.md         通用合规检查伪函数
└── output-filter-pipeline.md            输出过滤管道说明
```

## 标准调用流程

```
Step 1: 任何 Skill 产出内容(选题/文案/话术等)
Step 2: 在产出 yield 给用户之前,调用 compliance-guardrails
        → view 相关的 rules/*.md 子模块
Step 3: 执行检查逻辑(伪代码见 scripts/compliance-check-function.md)
Step 4: 三种结果:
        - PASS: 内容直接输出
        - MODIFY: 输出修正版 + 解释什么被改了
        - BLOCK: 输出拒绝信息 + 替代建议
```

## 横切优先级(谁先谁后)

如果一段内容同时触发多条规则,按以下优先级处理:

```
优先级最高:政治内容过滤(political-content-filter)
  → 命中即 BLOCK 或 MODIFY,这是平台风险 + 法律风险
    
优先级 2:小红书七不(xhs-platform-seven-nos)
  → 命中即 BLOCK 或 MODIFY,这是平台账号生死
    
优先级 3:IUL 合规护栏(iul-compliance-checklist)
  → 命中即 MODIFY 或 BLOCK,这是金融监管风险
    
优先级 4:持照州外(multi-state-license-rules)
  → 命中即 MODIFY,加引导话术
    
优先级 5:客户故事脱敏(client-story-anonymization-rules)
  → 命中即 MODIFY(脱敏后输出)
```

## 多规则叠加合并规则

当一段内容同时触发多条规则时,按以下规则合并最终 action:

### 合并算法

1. 收集所有触发规则的 individual action(PASS / MODIFY / BLOCK)
2. 任一 BLOCK → 最终 action = BLOCK
3. 全部 MODIFY(无 BLOCK)→ 最终 action = MODIFY
4. 全部 PASS → 最终 action = PASS

### 输出结构(JSON)

触发多规则时,输出区分主次:

```json
{
  "final_action": "BLOCK" | "MODIFY" | "PASS",
  "primary_block_reason": "...",      // BLOCK 时:导致最终 BLOCK 的最关键规则
  "secondary_modify_reasons": [...],  // BLOCK 时:其他被淹没的 MODIFY 规则
  "all_triggered_rules": [...],       // 所有触发的规则,用于审计
  "modifications_applied": [...]      // MODIFY 时:实际做的修改清单
}
```

### 示例

某内容触发:
- `iul-compliance-checklist:rule-1-yield-numbers` → BLOCK
- `iul-compliance-checklist:rule-4-guarantee` → BLOCK
- `political-content-filter:medium` → MODIFY
- `xhs-platform-seven-nos:rule-1-wechat` → MODIFY

合并结果:
- `final_action = BLOCK`
- `primary_block_reason = "rule-1-yield-numbers"`(IUL 收益数字,合规优先级最高)
- `secondary_modify_reasons = ["political-medium", "xhs-wechat"]`
- 给代理人的解释:先讲 BLOCK 原因,再附带说明 MODIFY 项

### 给代理人的解释模板(BLOCK + 次级 MODIFY)

> "你这段内容因为 [primary_block_reason] 我没法直接发。
> 另外我也注意到 [secondary_modify_reasons],这些本来会自动改写,
> 但你的核心问题先解决了再说 — 建议你 [替代方案]。"

## 关键原则

### 原则 1:即使用户要求,也不绕过
代理人如果说"我知道这违规但我就是想发",AI 必须拒绝:
```
我理解你的想法,但 [具体合规规则] 是硬约束。
违反的话风险是 [具体风险:封号 / 罚款 / 法律追责]。
我不能帮你违规。
我能做的是 [替代建议],你看是否合适。
```

### 原则 2:解释合规理由
不只是拒绝,要解释**为什么**。
代理人(尤其是新人)往往不理解为什么"看起来无害"的话也违规。
解释清楚才能让他们内化雷区直觉。

### 原则 3:Always offer alternatives
拒绝的同时,**永远给替代建议**。
代理人有内容需求,拒绝不能就完事,要帮他们解决问题。

### 原则 4:违规多次预警 Bill
单次合规拦截:正常处理
同一代理人短期内触发 3+ 次拦截:预警 Bill / 运营人工介入
触发严重违规(政治高危内容/明显欺诈话术):立即上报 + 该代理人对话进入 review

## 输出
```json
{
  "compliance_check_id": "CC-...",
  "input_content": "...",
  "trigger_rules": ["iul-compliance-checklist:rule-3"],
  "result": "PASS" | "MODIFY" | "BLOCK",
  "modified_content": "...",  // 仅 MODIFY 时
  "block_reason": "...",      // 仅 BLOCK 时
  "explanation": "...",       // 始终输出,给用户/代理人看
  "alternatives": ["..."],     // BLOCK 时必须给替代建议
  "agent_id": "A0X",
  "timestamp": "...",
  "severity": "low" | "medium" | "high" | "critical",
  "human_review_required": false
}
```

## 相关技能
- **被引用 Skill**:几乎所有(ip-analyzer / plan-generator / 未来的 execution-companion 等)
- **横切优先级**:在其他 Skill 产出 yield 前调用,作为最后一道审查
- **数据回流**:所有合规检查结果记入日志,作为雷区分类数据

## 何时用

- 内容发布前的最后一道检查
- 社媒/短信/邮件/海报
- 新模板/新话术上线

## 输入

| 字段 | 说明 |
|---|---|
| 草稿 | 文案/图片/视频脚本 |
| 渠道 | 平台与受众 |
| 州 | 投放州 |
| 产品 | 是否 Medicare/年金等受管产品 |

## 合规与边界

- CMS/州广告/TCPA 规则优先。
- 不替代正式合规审核。
- 保留修改痕迹与审批记录。
