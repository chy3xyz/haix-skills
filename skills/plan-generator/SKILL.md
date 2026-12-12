---
name: plan-generator
version: 1.28.0
description: Use when the user needs a 小红书 L1 operational plan based on a completed IP analysis. Use when ip-analyzer has produced a design-input JSON and the next step is execution planning. Use when generating account positioning, content calendars, interaction SOPs, or weekly rhythms for 小红书 agents. Use when the user says 生成方案, 运营计划, 养号期安排, 选题日历, or L1 plan.
---

# Plan Generator — 小红书 L1 运营方案生成器

## Overview

将 IP 分析档案转化为可执行的 L1 运营手册。不是建议，是执行指令——代理人按方案做就能开始，不需要再问"具体怎么做"。

核心原则：**可执行性 > 完美性，合规 > 转化，个性化 ≠ 套模板换名字。**

## 何时用
- `ip-analyzer` 已输出"设计输入档案 JSON"且数据完整性通过
- 用户明确要求"生成方案"、"做运营计划"、"L1 落地"
- 需要调整现有方案的某一部分（换选题但不换原型）

**Do NOT use for：**
- 缺少设计输入档案（回退到 `ip-analyzer`）
- 要求更换核心原型或保险叙事路径（这是 IP 分析层的决策）
- 纯创意写作无运营约束（用通用写作工具）

## Quick Reference

| 子模块 | 输出 | 关键约束 |
|---|---|---|
| L1-1 账号定位卡 | 昵称/简介/头像/视觉调性 | 基于 narrative_core + archetype |
| L1-2 W1-W4 节奏表 | 28 天每日动作 | 严格 F0（不碰产品） |
| L1-3 选题日历 | 5-8 个选题 + 文案框架 | 匹配 content_pillars 比例 |
| L1-4 互动 SOP | 评论/私信/引流话术 | 引流但不违规 |
| L1-5 数据复盘节点 | W1/W2/W4/W8 指标 + 截图量化 | 双轨输出 |
| L1-6 显性雷区清单 | 代理人个性化风险点 | 基于 risks + compliance_triggers |

## Core Principles

### 1. 可执行性优先
- ❌ "建议你每周发 3 篇" → ✅ "周一/周三/周五 X 时发，标题如下"
- ❌ "评论区要互动" → ✅ "评论区按以下话术回复"

### 2. 个性化 ≠ 微调
王姐的方案和 30 岁妈妈的方案在视觉调性、内容支柱、选题、话术**全部不同**。个性化体现在 6 个子模块的每个细节。

### 3. 养号期严格 F0
W1-W4 **不能出现任何保险/产品/金融术语**。即使代理人主动想发产品内容，方案也必须拒绝并解释。

### 4. 合规优先于商业转化
任何选题/话术过不了 `compliance-guardrails` 的，必须舍弃或重写。不能因为"这个选题转化好"就放过合规。

### 5. 风险点不能藏
L1-6 显性雷区清单**必须**列出代理人个性化雷区。不能因为"怕代理人觉得我们不信任他"就省略。

## Standard Workflow

```
Step 1: 加载模板与模式库
  → view templates/        (6 个子模块模板)
  → view patterns/         (选题设计模式 + 互动话术模式)
  → view examples/         (few-shot 样本)

Step 2: 按 6 个子模块顺序生成
  L1-1 → L1-2 → L1-3 → L1-4 → L1-5 → L1-6
  每个子模块基于设计输入档案的对应字段

Step 3: 合规护栏复审
  → 全部内容过 compliance-guardrails
  → 触发内容 → 修正或重写

Step 4: 文案语气复审
  → view docs/tone-guidelines.md
  → 规则 1: 无 emoji → 替换为加粗/【中文括号】
  → 规则 2: 年龄数字需满足"反差/稀缺/共情"三选一，否则模糊化
  → 规则 3: tone_profile = "mcn_background" 时套用"给规则不给建议"句式
  → 顺序: compliance 先(硬合规), tone 后(口吻调整)

Step 5: 输出完整方案 + 摘要 + L2 标注
  → 完整方案 (3000-5000 字 markdown)
  → 摘要版 (200-300 字，给代理人快速看)
  → 调用 ai-training-annotator 产出 L2 决策卡（内部用）
```

## Input Contract

来自 `ip-analyzer` 的"设计输入档案 JSON"，必须包含：

```json
{
  "agent_id": "A0X",
  "primary_archetype": "...",
  "secondary_archetype": "...",
  "story_capital_level": "...",
  "narrative_choice": "story_driven" | "archetype_driven",
  "narrative_core": "...",
  "insurance_path_w1_w4": "F0",
  "insurance_path_w5_plus": "...",
  "content_pillars": [...],
  "format_preference": "...",
  "exposure_preference": "...",
  "target_audience_locked": "...",
  "compliance_triggers": [...],
  "differentiation_angles": [...],
  "risks": {...}
}
```

字段缺失 → **回退到 `ip-analyzer` 补全**，不要猜测填充。

## Common Mistakes

- **Mistake**: 用"模板套个名字"生成方案，6 个子模块只有称呼不同。  
  **Fix**: 每个子模块的视觉调性、选题方向、话术风格必须基于 archetype + narrative_core 重新设计。
- **Mistake**: W1-W4 方案中出现保险术语"以防万一"。  
  **Fix**: F0 是硬性红线。任何产品相关内容必须拒绝并解释。检查清单：Ctrl+F "保险/产品/金融/IUL/理财/投资"。
- **Mistake**: L1-3 选题只追求高互动，忽略 compliance_triggers。  
  **Fix**: 每个选题生成后必须通过 compliance-guardrails。不通过的选题直接删除，不要修改后"试试能不能过"。
- **Mistake**: 截图量化节点只有数据指标，没有"截图量化"层。  
  **Fix**: W1/W2/W4/W8 每个节点必须先跑截图量化（28 维度双轨），再叠加数据指标。
- **Mistake**: 合规护栏触发 >3 次还继续强行生成。  
  **Fix**: 标记 `[需人工审核]`，停止自动生成，转人工判断。

## Red Flags — STOP

- "这个代理人之前做过自媒体，给她更多自由度"（自由度 = 合规风险）
- "这个选题转化好，稍微改改应该能过合规"（不能"稍微改改"）
- "F0 太保守了，W3 可以稍微提一下"（F0 不是建议，是规则）
- "雷区清单太长了，代理人看了会不高兴"（不高兴 < 封号）
- "没有设计输入档案，我先按经验写一个"（STOP，回退到 ip-analyzer）

## Rationalization Table

| 借口 | 真相 |
|---|---|
| "这个代理人和之前的很像，套模板就行" | 每个代理人的故事资本、原型、风险点都不同。套模板 = 无效方案。 |
| "稍微提一下产品没关系" | W1-W4 任何产品相关内容 = 违规。没有"稍微"。 |
| "合规太严了，按规则根本没法运营" | 合规是底线，不是障碍。能在合规内做出好方案才是真能力。 |
| "先出方案，IP 分析后面补" | 没有设计输入档案的方案是建筑没有地基。 |

## 子模块索引

```
templates/
├── account-positioning-card.md           L1-1 账号定位卡
├── w1-w4-rhythm-table.md                 L1-2 养号期节奏表
├── topic-calendar.md                     L1-3 选题日历
├── interaction-sop.md                    L1-4 互动 SOP
├── data-debrief-checkpoints.md           L1-5 数据复盘节点（W1/W2/W4/W8）
├── weekly-screenshot-quantification.md   L1-5 截图量化协议
├── explicit-redzone-list.md              L1-6 显性雷区清单
└── w2-quick.md                           W2 笔记快速生成（精简版）

patterns/
├── topic-design-patterns.md              选题设计模式库
└── interaction-scripts.md                互动话术模式库

examples/
└── case-01-single-senior-female.md       few-shot 样本（王姐脱敏版）
```

## 相关技能
- **REQUIRED INPUT:** `ip-analyzer` 提供设计输入档案 JSON
- **REQUIRED SUB-SKILL:** `compliance-guardrails` — Step 3 硬合规审查
- **REQUIRED SUB-SKILL:** `ai-training-annotator` — Step 5 产出 L2 决策卡
- **RECOMMENDED:** `docs/tone-guidelines.md` — Step 4 文案语气复审

## 输入

| 字段 | 说明 |
|---|---|
| IP 分析结果 | 人设/受众/标签 |
| 目标 | 涨粉/获客/转化 |
| 资源 | 时间、预算、素材 |
| 平台 | 小红书/视频号等 |

## 输出

- 30 天内容/运营计划（选题、频率、形式）
- 关键指标与复盘节点
- 素材清单与分工

## 合规与边界

- 遵守平台规则与广告法；不夸大收益/资质。
- 保险内容需符合州广告与 carrier 审核。
- 不搬运他人内容；引用需授权。
