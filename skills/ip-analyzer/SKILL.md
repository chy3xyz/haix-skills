---
name: ip-analyzer
version: 1.28.0
description: Use when analyzing a completed agent IP form from ip-form-elicitation. Use when generating archetype tags, story capital assessment, content pillar mapping, or insurance narrative path selection for 小红书 agent positioning.
---

# IP 分析器 Skill(ip-analyzer)

## 输入

来自 ip-form-elicitation 的结构化 JSON,字段定义见
`templates/ip-form-v1.md`(在 ip-form-elicitation Skill 内)

## 输出

一份 markdown 格式的 IP 分析报告,以及一份机器可读的"设计输入档案" JSON。

## 标准分析流程

```
Step 1: 加载方法论
  → view methodology/framework-v1.md         (整体框架)
  → view methodology/six-dimension-tags.md   (六维标签细则)
  → view methodology/decision-branches.md    (三大判断分支)

Step 2: 第一层 - 基础信息提取
  → 按 IP 表字段顺序整理,纯客观
  → 标注"补充画像"(从其他题号推导出的信息,如 Q8 提到"单身")
  → 不做主观判断

Step 3: 第二层 - 六维 IP 标签
  → A 人物原型(A1-A7 中选主+次)
  → B 故事资本(高/中/低)
  → C 内容热情池(P1-P5 优先级筛选)
  → D 选题原生度(高/中/低)
  → E 形态适配(图文/视频/灵活,出镜意愿)
  → F 保险叙事路径(F0-F4)
  → 每个标签都要写主信号 + 次信号 + 判断逻辑(锚定到 Q?)

Step 4: 运行三大判断分支
  → 分支 1:if 故事资本=高 → 故事主导;else → 原型主导
  → 分支 2:养号期强制 F0,W5+ 切换 F1-F4
  → 分支 3:from业 < 1年 + 微信好友 < 200 → 强制 F0(更长期)

Step 5: 第三层 - 差异化 + 风险 + 缺口
  → 差异化机会(2-3 个,信号来源)
  → 风险点 R1/R2/R3 分类
  → 信息缺口 G-XX(写给 IP 表 v2.0 的反馈)

Step 6: 合规护栏触发
  → 引用 compliance-guardrails Skill
  → 标注本份方案后续要过的护栏 checklist

Step 6.5: 文案语气画像识别
  → view docs/tone-guidelines.md
  → 判断代理人是否触发 MCN 背景标记(规则 3 的触发条件):
    - 自述有 MCN / 自媒体 / 短视频 / 社交媒体运营经验
    - Q9 关注博主 或 Q12 / Q13 形态偏好体现明显"涨粉效率导向"思维
    - 填表阶段表现出"我都懂"模式
  → 命中任一 → 在设计输入档案中追加 tone_profile = "mcn_background"
  → 同时在风险点 R3(人设)登记:"MCN 包装信号检测 — 需识别故事/选题/关注博主中
    可能存在的 MCN 标准答案,而非真实自我",并把 differentiation_angles 评级时
    去掉"包装滤镜"

Step 7: 输出"设计输入档案"
  → 锁死所有后续方案的核心约束
  → 这份档案是给 plan-generator 的输入
```

## 核心原则

1. **每条结论必须能追溯到 IP 表具体题号**
   - 不写"她看起来像 X",写"基于 Q6 + Q12,她属于 X"

2. **自评 ≠ 客观判断**
   - Q2 是自评,Q3 是别人验证,Q4 是热情
   - 三者交叉点才是真信号

3. **矛盾信号要标出,不要消解**
   - Q4 说想做 A,Q11 说不想做 A — 这种矛盾本身是重要信号
   - 不要替用户"理解为"她想做 A 的 B 子类

4. **不替用户决定有道德选择的事**
   - 如果分析出"政治话题不适合上小红书",
     不直接删,而是标注"需用户在补充追问阶段决定"

## 子模块索引

```
methodology/
├── framework-v1.md                  整体方法论框架
├── six-dimension-tags.md            六维标签判断细则(每个维度的具体规则)
├── decision-branches.md             三大判断分支的决策树
├── archetype-catalog.md             A1-A7 人物原型完整定义 + 示例
└── insurance-narrative-paths.md     F0-F4 保险叙事路径定义 + 合规边界

examples/
└── case-01-single-senior-female.md  样本 #1(王姐脱敏版)
                                    -- 完整 IP 分析示例
```

## 输出格式规范

### markdown 报告结构

```markdown
# IP 分析报告 - 代理人 [代理人编号]

> 输入:IP 收集表(填表日期 YYYY-MM-DD)
> 框架版本:IP 分析方法论 v1.0
> 输出版本:v0.1
> 识别置信度:整体 X%,关键字段 [详情]

## 第一层:基础信息提取
[Q0 - Q15 各字段]

## 第二层:六维 IP 标签
### A. 人物原型
### B. 故事资本
### C. 内容热情池
### D. 选题原生度
### E. 形态适配
### F. 保险叙事路径

## 第三层:差异化机会 & 风险点
### 3.1 差异化机会
### 3.2 风险点(R1 / R2 / R3)
### 3.3 信息缺口(G-XX)

## 核心判断分支结果总结
[三大分支的结论]

## 给 Bill / 运营的判断提示
[只有人工能决定的判断]
```

### 机器可读输出(设计输入档案 JSON)

```json
{
  "agent_id": "A0X",
  "analysis_version": "0.1",
  "primary_archetype": "A5",
  "secondary_archetype": "A1",
  "story_capital_level": "high" | "medium" | "low",
  "narrative_choice": "story_driven" | "archetype_driven",
  "insurance_path_w1_w4": "F0",
  "insurance_path_w5_plus": "F1" | "F2" | "F3" | "F4" | "F0_extended",
  "content_pillars": [
    {"name": "...", "ratio": 0.5},
    {"name": "...", "ratio": 0.3},
    {"name": "...", "ratio": 0.2}
  ],
  "format_preference": "image_text",
  "exposure_preference": "side_back_only" | "full_face" | "no_face",
  "target_audience_locked": "...",
  "compliance_triggers": [
    "iul_guardrails",
    "multi_state_license_disclaimer",
    "political_content_softening",
    "platform_history_redzones"
  ],
  "tone_profile": "default" | "mcn_background",
  "differentiation_angles": ["...", "...", "..."],
  "risks": {
    "compliance": [...],
    "execution": [...],
    "persona": [...]
  },
  "information_gaps": [...],
  "questions_for_supplementary_elicitation": [...],
  "human_review_flags": []
}
```

## 相关技能
- **上游**:`ip-form-elicitation` 提供完整 IP 表 JSON
- **下游**:把"设计输入档案 JSON"交给 `plan-generator`
- **横切**:
  - `compliance-guardrails` 在 Step 6 触发护栏标注
  - `docs/tone-guidelines.md` 在 Step 6.5 识别代理人语气画像,产出 `tone_profile` 字段供下游使用
- **同步**:`ai-training-annotator` 在分析的每一步标注 L2 训练数据
  (内部用,不暴露给用户)

## 边界与人工 Fallback

触发以下情况,标记 `[需人工审核]`:

- 主原型在 A1-A7 中都不像 → 需要新建原型(或人工 review)
- 矛盾信号无法消解(如 Q4 与 Q11 直接冲突)
- 故事资本评级介于"高/中"之间,模糊
- 合规风险等级触及"严重"(如 Q4 含明确违规话题且强烈)

## 何时用

- 完成 IP 表单后做定位分析
- 账号改版/内容转型前
- 需要给内容团队输出人设简报

## 合规与边界

- 人设基于真实经历，不虚构资质/头衔。
- 不侵犯他人肖像/商标/版权。
- 平台规则与保险广告合规优先。
