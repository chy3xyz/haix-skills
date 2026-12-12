---
name: ai-training-annotator
version: 1.28.0
description: Use when creating L2 training data annotations for AI model fine-tuning. Use when documenting why a plan decision was made, including input signals, rationale, and boundary conditions.
---

# AI 训练标注器 Skill(ai-training-annotator)

## 设计哲学

L2 决策卡是**对未来的 AI 工程师**的语言:
- L1 是给代理人的"做什么"
- L2 是给 AI 的"为什么这样做"

如果只有 L1,AI 学会的是"复制 L1 的形式"。
有了 L2,AI 学会的是"在什么信号下应该做什么决策"。

---

## 双轨输出策略(v0.1.1)

### 为什么双轨

v0.1.0 设计是"每张 DP 都按 9 字段完整标注",理想但成本高:每张完整卡 ~50-200 字 rationale + 2-5 条边界条件 + 1-3 个被否决选项 + 完整 input_signals 拆解,人工成本不小。

实操过 10 位代理人之后(2026-05-22 L2 覆盖度审计,`2026-05-22 L2 coverage audit`),发现 A02 / A03 / A07 / A08 的 persona.md 里实际产出的是 4 字段简表(`id` + `category` + `decision` + `l1_section`),不是完整卡。这不是 bug,是回路里**自然涌现的成本-价值平衡点**:

- 4 字段简表 = 内部审计形态,够追溯"这个 plan 的每个决策都对应到 IP 表的哪个题号 / L1 的哪一段"
- 9 字段完整卡 = 训练数据形态,只在"这份样本要进 hsprosper.com 训练池"时升级

v0.1.1 把这个事实转成显式策略:**简表必产,完整卡按需**。

### 简表形态(4 字段)

每个代理人都必产。落在 `user/{Aid}/persona/persona.md` 末尾"决策审计表"段:

```markdown
## 决策审计表(L2 简表)

| DP-ID | category | decision | l1_section |
|---|---|---|---|
| DP-001 | archetype | 主原型 A5(长者智者)+ 次原型 A1(独立姐姐) | L1-1 账号定位卡 |
| DP-002 | story_capital | 故事资本评级 = 高 | (分析层,不直接落 L1) |
| ... | ... | ... | ... |
```

简表的 DP 数**不强制对齐 22**(A01 的样本数)。每位代理人的实际决策数不同 —— A07 15 张 / A08 12 张是正常的,A02 / A03 都恰好 22 反而疑似模板继承(参审计 §三.事实差 2),后续生成时**按案例实际决策数填,不锁定数字**。

### 完整卡形态(9 字段)

只对选定的"训练样本代理人"做。落在 `skills/ai-training-annotator/examples/{agent-id}-l2-cards.md`(参 `wang-jie-l2-cards.md`)。

### 何时升级简表到完整卡

满足以下任一条件,Bill / 内部 AI 工程师手动触发完整标注:

1. **路径首例**:这是某条保险叙事路径(F0 / F1 / F2 / F3 / F4)的第一个完整跑通样本
2. **类型差异**:这位代理人的某几张 DP 涉及**新原型 / 新合规组合 / framework_gap**(在 persona.md 标了 `framework_gap #X` 的)
3. **训练池纳入**:Bill 明确决定这份样本要进 hsprosper.com 训练数据
4. **争议决策**:某张 DP 在内部 review / 代理人反馈中被反复讨论,需要把 rationale 沉淀清楚

**不满足这些条件的代理人,只产简表,不补完整卡。**这是 v1.0 的 L2 完整度门槛(≥5 份完整卡覆盖 F0/F1/F2 多路径)的成本-价值平衡。

---

## 输出
每个 L2 决策卡 9 个字段:

```json
{
  "id": "DP-001",
  "category": "archetype" | "narrative_choice" | "content_pillar" | "topic" |
              "format" | "compliance" | "audience" | "differentiation" |
              "rhythm" | "interaction" | "redzone" | "data_checkpoint",
  "decision": "选择了 A5 + A1 双原型",
  "l1_section": "L1-1 账号定位卡",
  "input_signals": [
    {"source": "Q1", "value": "58 岁,单身,在美 13 年", "type": "primary"},
    {"source": "Q6", "value": "做 Airbnb 6 年看尽人间 + 把自己锻炼成女强人", "type": "primary"},
    {"source": "Q12.reason", "value": "不爱美颜,自然真实", "type": "secondary"}
  ],
  "signal_weights": {
    "primary": ["Q1", "Q6"],
    "secondary": ["Q12.reason"],
    "counter": []
  },
  "options_considered": [
    {
      "option": "A1 + A3(独立专业女性)",
      "why_rejected": "Q14 表明她从业仅 1-3 年,且只熟一类产品,不符合 A3 行业老兵特征"
    },
    {
      "option": "A1 单原型",
      "why_rejected": "丢失 A5 的年龄阅历感,Q1 + Q6 的'58 岁 + 13 年阅历'是核心差异点"
    },
    {
      "option": "A5 单原型",
      "why_rejected": "A5 缺少'女性独立'的细节修饰,无法形成精准目标粉丝定位"
    }
  ],
  "rationale": "A5 + A1 的组合精准捕捉到她的'独立长者'差异点 —— 这个组合在华人保险博主中几乎找不到对标,是天然的差异化角度。",
  "boundary_conditions": [
    "如果代理人 Q1 年龄 < 45,A5 不成立,需要换基础原型",
    "如果代理人 Q6 没有'独立 / 自立'相关叙事,A1 不成立",
    "如果代理人有强烈出镜意愿(全脸高频),A5 偏好的'低调审美'会冲突"
  ],
  "intuition_flag": false,
  "needs_human_review": false,
  "created_at": "2026-05-11T10:30:00Z",
  "created_by_agent": "claude-opus-4-7"
}
```

---

## 9 字段填写规则

### 字段 1:`id`
- 格式 `DP-XXX`(Decision Point)
- 同一代理人的方案内,DP-001 → DP-XX 递增
- 同代理人不同次方案版本,前缀加版本号:`DP-v2-001`

### 字段 2:`category`
- 决策属于哪一类
- 标准类别(见下方"决策分类"章节)
- 不能多选 — 必须归到一个主类别

### 字段 3:`decision`
- 一句话讲清楚选了什么
- 不需要解释"为什么"(那是 rationale 字段的事)

### 字段 4:`l1_section`
- 这个决策落到 L1 方案的哪一个章节
- 例:"L1-1 账号定位卡 / 主原型","L1-3 选题 #5","L1-6 个性化雷区第 2 条"

### 字段 5:`input_signals`
- 用了哪些 IP 表题号 + 辅助信息
- 每个 signal 包含:source(Q? 或外部)+ value(具体数据)+ type(primary/secondary/counter)
- **每个决策至少 2 个 input_signals**(避免单信号决策)

### 字段 6:`signal_weights`
- primary:主要决定这个决策的信号
- secondary:辅助 / 修饰
- counter:反对这个决策的信号(承认存在但被忽略)

### 字段 7:`options_considered`
- 至少 1-3 个被否决的选项 + 否决理由
- **不能不填**(没有"考虑过的选项" = 没有决策)
- 例外:`intuition_flag = true` 时可以为空,但要标记直觉

### 字段 8:`rationale`
- 50-200 字
- 讲清楚"为什么选这个而不是其他"
- 必须能让一个不知道方法论的工程师理解逻辑

### 字段 9:`boundary_conditions`
- 列 2-5 个"什么情况下这个决策不成立"
- 这是给 AI 学的:学会决策的边界
- 例:"如果代理人 Q12 改为视频派,这个决策需要重新评估"

### 直觉决策标记

如果某个决策是基于"经验直觉",无法机械拆解信号:

```json
{
  "intuition_flag": true,
  "intuition_summary": "基于做小红书运营 X 年的经验,这类内容当下平台数据更好",
  "needs_human_review": true,
  ...
}
```

直觉决策不要勉强拆成"信号 + 推理":
- 老老实实标 `intuition_flag = true`
- 写一段"经验背景"
- 等代理人 / 内容数据反馈后,如果证明这个直觉正确,可以反向沉淀成规则

---

## 决策分类(category 字段标准值)

```
analysis 类:
  - archetype          原型选择(主+次)
  - narrative_choice   故事主导 vs 原型主导
  - story_capital      故事资本评级
  - content_passion    内容热情池筛选
  - topic_originality  选题原生度
  - format             形态选择(图文/视频/灵活)
  - insurance_path     保险叙事路径(F0-F4)
  - compliance_trigger 触发哪些合规护栏
  - differentiation    差异化角度
  - risk_assessment    风险点(R1/R2/R3)

plan 类:
  - nickname           昵称选择
  - bio                简介设计
  - avatar             头像建议
  - visual_tone        视觉调性
  - content_pillar     内容支柱及比例
  - target_audience    目标粉丝定位

execution 类:
  - rhythm_week        每周节奏
  - rhythm_day         每日任务
  - topic              选题
  - copywriting        文案
  - visual_cue         视觉提示
  - interaction_comment 评论区话术
  - interaction_dm     私信话术
  - cross_state        跨州咨询应对
  - data_metrics       数据复盘指标
  - data_decision      数据复盘决策
  - redzone            雷区清单条目
```

---

## 输出文件结构

每个代理人的 L2 卡片集合,输出为一份 markdown(给人看)+ 一份 JSON(给机器用):

### markdown 格式(给运营 / Bill 看)

```markdown
# L2 决策卡集合 — 代理人 A01

> 决策点总数:22
> 直觉决策标记:3 个
> 需人工审核:0 个

## DP-001: 主原型选择
**类别**:archetype
**决策**:A5(长者智者)+ A1(独立姐姐)
**对应 L1**:L1-1 账号定位卡
**输入信号**:
- 主信号:Q1(58 岁单身)+ Q6(Airbnb 6 年自立故事)
- 次信号:Q12.reason(自然真实审美)
**考虑过的选项**:
- A1 + A3(独立专业女性):否决 — 从业仅 1-3 年,不符合 A3 老兵特征
- A1 单原型:否决 — 丢失年龄阅历差异点
- A5 单原型:否决 — 缺少女性独立修饰,粉丝定位模糊
**选择理由**:
A5 + A1 的组合精准捕捉"独立长者"差异点,在华人保险博主中几乎无对标 ——
是天然差异化角度。
**反例边界**:
- Q1 年龄 < 45 → A5 不成立
- Q6 无独立叙事 → A1 不成立
- 强出镜意愿 → A5 偏好的低调审美会冲突

---

## DP-002: 故事主导 vs 原型主导
...

(后续 DP-003 至 DP-022)
```

### JSON 格式(给训练数据用)

```json
{
  "agent_id": "A01",
  "version": "v0.1",
  "decision_points": [
    {DP-001 完整 JSON},
    {DP-002 完整 JSON},
    ...
  ],
  "summary": {
    "total_decisions": 22,
    "intuition_flagged": 3,
    "human_review_required": 0,
    "by_category": {
      "archetype": 2,
      "topic": 8,
      "compliance": 5,
      ...
    }
  }
}
```

---

## 子模块索引

```
schemas/
├── l2-card-schema.md            9 字段完整定义 + 类型规范
├── intuition-flagging-rules.md  什么情况下标记直觉决策
└── dependency-graph-generation.md  决策之间的依赖关系图

examples/
└── wang-jie-l2-cards.md         王姐完整 L2 卡集合(22+ 张)
```

## 相关技能
- **简表触发**:`plan-generator` 在生成 W1 / W2 方案时,把当前涉及的决策点平铺到 `persona.md` 末尾简表段(默认必产)
- **完整卡触发**:Bill / 内部 AI 工程师按"何时升级简表到完整卡"判定手动触发(按需产)
- **不直接面向代理人**:L2 是内部用,代理人看到的只有 L1
- **数据回流**:完整卡是未来 hsprosper.com AI 微调的训练数据;简表是内部审计与可追溯性产物

## 边界与人工 Fallback

- 决策无法拆解为信号 → `intuition_flag = true` + `needs_human_review = true`
- 同一决策反复被否决(代理人 / 运营反复改) → 标记 [决策不稳定 - 需 framework 迭代]
- 决策与已有 L2 卡矛盾(规则不一致) → 标记 [framework 内部矛盾 - 需 Bill 审视]

## 何时用

- 把优秀通话转成训练样本
- 构建 L2 决策卡/评估集
- 新人培训材料沉淀

## 输入

| 字段 | 说明 |
|---|---|
| 对话/案例 | 脱敏后的通话或记录 |
| 决策点 | 客户信号与 agent 动作 |
| 结果 | 成交/流失/待跟进 |
| 标签 | 场景/异议/产品 |

## 合规与边界

- 严格脱敏（姓名/电话/保单号/健康信息）。
- 使用录音需客户/员工同意。
- 标注忠于原始事实，不美化/编造。
