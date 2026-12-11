# 决策依赖图生成(dependency-graph-generation)

> L2 决策卡之间不是独立的 —— 它们形成一个 DAG(有向无环图)。
> 这一份说明如何生成依赖关系。

---

## 为什么需要依赖图

**目的 1:训练数据完整性**
- 单张 L2 卡只是"局部决策"
- 依赖关系告诉 AI:"先看 A 决策,B 决策的成立才有意义"

**目的 2:方案一致性检查**
- 如果改了 A 决策,自动检测哪些 B 决策被影响 → 需要重新审视

**目的 3:可解释性**
- 给 Bill / 运营展示:某条选题为什么这样设计?可以从决策依赖图反查

---

## 依赖关系的两种边

### 边类型 1:`depends_on`(我依赖于谁)

- "我的成立依赖于上游决策的成立"
- 例:DP-008(选题 #2 = Airbnb 阅历叙事)`depends_on` DP-001(主原型 = A5+A1)
- 因为如果主原型不是 A5+A1,选题 #2 这个角度就不成立

### 边类型 2:`blocks`(我推翻了谁)

- "我推翻了曾经被考虑过的其他选项"
- 例:DP-005(F1 个人见证型)`blocks` 假想的 DP-005-alt(F3 客户故事型)
- 这通常对应 options_considered 中被否决的选项

---

## 依赖图层级

```
Layer 0(根决策 - 不依赖其他):
  - 分析类基础决策:archetype / story_capital / format / insurance_path

Layer 1(基于 Layer 0):
  - narrative_choice、differentiation
  - L1-1 账号定位卡的核心字段(nickname / bio / visual_tone)

Layer 2(基于 Layer 1):
  - content_pillar(内容支柱及比例)
  - target_audience(目标粉丝最终定位)
  - compliance_trigger(合规规则触发清单)

Layer 3(基于 Layer 2):
  - 具体 topic(选题日历每一篇)
  - rhythm(W1-W4 节奏)

Layer 4(基于 Layer 3):
  - copywriting(每篇文案)
  - visual_cue(每篇视觉)
  - interaction(基于话题预置的话术)

横切层(贯穿所有 Layer):
  - redzone(显性雷区)依赖所有 compliance_trigger
  - data_metrics(数据复盘)依赖 content_pillar 和 rhythm
```

---

## 依赖关系生成规则

### 规则 1:类别推导依赖

不同 category 之间存在天然依赖:

| 上游 category | 下游 category(默认依赖) |
|---|---|
| archetype | narrative_choice, nickname, bio, visual_tone |
| narrative_choice | content_pillar, topic |
| story_capital | narrative_choice |
| insurance_path | compliance_trigger, content_pillar |
| compliance_trigger | redzone |
| content_pillar | topic, copywriting, rhythm |
| topic | copywriting, visual_cue, interaction_comment |
| rhythm | data_metrics |

每张 L2 卡生成时,自动检查"上游 category"是否有已存在的卡 → 加入 depends_on。

### 规则 2:显式依赖

某些决策需要显式标注依赖(自动推导不出来):

```
DP-008(选题 #2 - Airbnb 阅历)显式 depends_on:
  - DP-001(主原型 A5+A1)— 因为选题角度依赖原型组合
  - DP-002(narrative_choice = story_driven)— 因为依赖故事主导路径
  - DP-006(content_pillar 1 = 生活美感)— 选题归属于支柱 1
```

### 规则 3:反向依赖

如果一个决策"颠覆"了上游决策,记录在 blocks:

```
假设代理人补充信息后,主原型从 A5+A1 改为 A5+A3 ——
新的 DP-001-v2 应该:
  - blocks: ["DP-001-v1"]
  - 并触发对所有 depends_on DP-001-v1 的下游卡的重审
```

---

## 依赖图可视化(DOT 格式示例)

```dot
digraph WangJieDecisions {
  rankdir=TB;
  node [shape=box, style=rounded];
  
  // Layer 0
  DP001 [label="DP-001\n主原型 A5+A1"];
  DP002 [label="DP-002\nstory_driven"];
  DP003 [label="DP-003\n故事资本=高"];
  DP004 [label="DP-004\n图文派+不露脸"];
  DP005 [label="DP-005\nF0→F1"];
  
  // Layer 1
  DP006 [label="DP-006\n昵称 LA独居姐姐"];
  DP007 [label="DP-007\n视觉调性"];
  
  // Layer 2
  DP008 [label="DP-008\n支柱1=生活美感"];
  DP009 [label="DP-009\n合规护栏触发清单"];
  
  // Layer 3
  DP010 [label="DP-010\n选题#2 Airbnb阅历"];
  DP011 [label="DP-011\n选题#3 独居规划"];
  
  // 依赖关系
  DP003 -> DP002;
  DP002 -> DP001;
  DP001 -> DP006;
  DP001 -> DP007;
  DP002 -> DP008;
  DP005 -> DP009;
  DP008 -> DP010;
  DP008 -> DP011;
  DP001 -> DP010;
  DP009 -> DP011;
}
```

---

## 依赖图的使用

### 用法 1:方案修改影响分析

代理人或 Bill 想改某一决策时:
```python
def get_affected_decisions(changed_dp_id: str) -> list[L2Card]:
    """找出所有 depends_on changed_dp_id 的卡"""
    return [card for card in all_cards
            if changed_dp_id in card.depends_on]
```

例:Bill 想把 W1-W4 的 F0 路径改为更短(3 周)——
系统反查所有 depends_on "DP-005(F0)"的卡,提示"以下 12 张卡需要重审"。

### 用法 2:训练数据切片

把决策依赖图作为训练数据的"上下文":
- 学 DP-010(选题 #2)时,自动加载它的所有上游 DP 作为 context
- AI 学到的是"在 [上游决策] 的情况下,应该做 DP-010 这样的决策"

### 用法 3:质量审计

定期审计:
- 有没有"孤立"决策(既不依赖谁,也没被依赖)?
- 有没有"路径过长"决策(依赖 > 6 层)?
- 整体决策图的"宽度"和"深度"是否合理?

---

## 工程实现伪代码

```python
def build_dependency_graph(l2_cards: list[L2Card]) -> DiGraph:
    g = DiGraph()
    
    # 添加节点
    for card in l2_cards:
        g.add_node(card.id, **card.to_dict())
    
    # 添加边(显式依赖)
    for card in l2_cards:
        for dep in card.depends_on:
            g.add_edge(dep, card.id, type="depends_on")
        for blocked in card.blocks:
            g.add_edge(card.id, blocked, type="blocks")
    
    # 添加隐式依赖(基于 category)
    category_dependencies = load_category_dependency_table()
    for card in l2_cards:
        for upstream_category in category_dependencies.get(card.category, []):
            upstream_cards = [c for c in l2_cards if c.category == upstream_category]
            for upstream in upstream_cards:
                if card.id not in upstream.depends_on:
                    g.add_edge(upstream.id, card.id, type="implicit")
    
    # 检测循环依赖
    if not is_dag(g):
        raise CircularDependencyError(find_cycles(g))
    
    return g
```
