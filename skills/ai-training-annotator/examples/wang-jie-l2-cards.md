# 王姐(代理人 A01)L2 决策卡集合(脱敏版)

> 这一份是 ai-training-annotator 的 few-shot example。
> 代理人 A01 = 王姐脱敏化:55-60 岁,美西大都市,单身无子女,在美 13 年,
> 多州持照,挂靠"美国老牌寿险公司",从业 1-3 年,最熟 IUL/VUL/Whole Life。
> 
> 共 22 张决策卡,覆盖从分析到落地的核心决策点。

---

## 摘要

| 项 | 值 |
|---|---|
| 代理人 ID | A01(脱敏) |
| 方案版本 | v0.1 |
| L2 决策卡总数 | 22 |
| 直觉决策标记 | 3(DP-014, DP-018, DP-020) |
| 需人工审核 | 3(等同上) |
| 分布(按 category) | analysis 10 / plan 5 / execution 7 |

---

## 分析类 L2 卡(DP-001 ~ DP-010)

### DP-001:主原型选择

```json
{
  "id": "DP-001",
  "category": "archetype",
  "decision": "主原型 A5(长者智者)+ 次原型 A1(独立姐姐)",
  "l1_section": "L1-1 账号定位卡 / 主原型",
  "input_signals": [
    {"source": "Q1", "value": "55-60 岁,单身,美西大都市,在美 13 年,无子女", "type": "primary"},
    {"source": "Q6", "value": "做 Airbnb 6 年看尽人间,把自己锻炼成女强人", "type": "primary"},
    {"source": "Q12.reason", "value": "不爱美颜,自然真实", "type": "secondary"},
    {"source": "Q14.years_experience", "value": "1-3 年", "type": "counter"}
  ],
  "signal_weights": {
    "primary": ["Q1", "Q6"],
    "secondary": ["Q12.reason"],
    "counter": ["Q14.years_experience"]
  },
  "options_considered": [
    {"option": "A1+A3(独立专业女性)", "why_rejected": "Q14 从业仅 1-3 年,不符合 A3 老兵特征"},
    {"option": "A1 单原型", "why_rejected": "丢失年龄阅历差异点,Q1 + Q6 的'55-60 + 13 年阅历'是核心"},
    {"option": "A5 单原型", "why_rejected": "缺女性独立修饰,无法形成精准目标粉丝定位"}
  ],
  "rationale": "A5+A1 组合精准捕捉'独立长者'差异点。华人保险博主中几乎找不到对标 —— 大多是 30-40 岁夫妻档/亲子档。这个差异是天然的内容护城河。",
  "boundary_conditions": [
    "Q1 年龄 < 45 → A5 不成立,需换基础原型",
    "Q6 无独立/自立叙事 → A1 不成立",
    "代理人强烈出镜意愿(全脸高频)→ 与 A5 的低调审美冲突"
  ],
  "intuition_flag": false
}
```

### DP-002:故事主导 vs 原型主导

```json
{
  "id": "DP-002",
  "category": "narrative_choice",
  "decision": "故事主导(story_driven),而非原型主导",
  "l1_section": "L1-1 一句话定位",
  "input_signals": [
    {"source": "Q6", "value": "做 Airbnb 6 年看尽人间 + 把自己锻炼成女强人 + 用爱和包容回馈世界", "type": "primary"},
    {"source": "Q8.item_3", "value": "见过太多人生不堪却依然爱与包容", "type": "primary"},
    {"source": "DP-003", "value": "故事资本评级 = 高", "type": "primary"}
  ],
  "signal_weights": {
    "primary": ["Q6", "Q8.item_3", "DP-003"],
    "secondary": [],
    "counter": []
  },
  "options_considered": [
    {"option": "原型主导(围绕 A5+A1 抽象原型建账号)", "why_rejected": "丢失 Q6 + Q8 提供的具体故事素材,人设会变成'另一个 50+ 大姐',无差异"}
  ],
  "rationale": "故事资本高(DP-003)直接触发分支 1 = 故事主导。把账号建立在'13 年单身姐姐 + Airbnb 看尽人间 + 自买 IUL 自养老'这个具体叙事上,比抽象'独立长者'更有锚点。",
  "boundary_conditions": [
    "如果代理人 Q11 明确'不想讲过去',故事主导路径失效,退回原型主导",
    "如果代理人对外没有故事意愿(怕暴露隐私),退回原型主导"
  ],
  "intuition_flag": false,
  "depends_on": ["DP-003"]
}
```

### DP-003:故事资本评级

```json
{
  "id": "DP-003",
  "category": "story_capital",
  "decision": "故事资本评级 = 高",
  "l1_section": "(分析层,不直接落 L1)",
  "input_signals": [
    {"source": "Q6", "value": "60+ 字,含具体细节(Airbnb 6 年 / 自立 / 爱与包容)", "type": "primary"},
    {"source": "Q8.item_3", "value": "完整自我叙事,讲'女强人 + 爱包容'", "type": "primary"},
    {"source": "Q11", "value": "无明确禁止讲过去", "type": "secondary"}
  ],
  "signal_weights": {"primary": ["Q6", "Q8.item_3"], "secondary": ["Q11"]},
  "options_considered": [
    {"option": "评级 = 中", "why_rejected": "Q6 + Q8.item_3 都超过 50 字且有具体细节,达到'高'的硬指标"},
    {"option": "评级 = 低", "why_rejected": "代理人明显有完整自我叙事,不属于'没什么特别的'"}
  ],
  "rationale": "Q6 + Q8.item_3 双重达标(各 > 50 字,含具体经历/年份/职业转变/价值观)。在六维框架 v1 评级标准中,这是典型的'高'。",
  "boundary_conditions": [
    "Q6 + Q8.item_3 之和 < 50 字 → 降为'中'",
    "代理人在补充追问中表示'不想公开讲过去' → 降为'不可用'(评级保留为高,但实际用途为低)"
  ],
  "intuition_flag": false
}
```

### DP-004:形态适配

```json
{
  "id": "DP-004",
  "category": "format",
  "decision": "图文派 + 不强调脸(侧面/背影/手部/物品/风景)",
  "l1_section": "L1-1 视觉调性 + L1-3 视觉提示",
  "input_signals": [
    {"source": "Q12", "value": "图文派", "type": "primary"},
    {"source": "Q12.reason", "value": "不爱美颜,自然真实", "type": "primary"},
    {"source": "Q1.age", "value": "55-60 岁", "type": "secondary"},
    {"source": "Q13", "value": "5-10 小时/周", "type": "secondary"}
  ],
  "signal_weights": {"primary": ["Q12", "Q12.reason"], "secondary": ["Q1.age", "Q13"]},
  "options_considered": [
    {"option": "图文派 + 正脸出镜", "why_rejected": "Q12.reason 明确表达'不爱美颜',强行正脸违反代理人意愿"},
    {"option": "视频派", "why_rejected": "Q12 直接选了图文,Q13 5-10h/周不足以支撑视频产能"}
  ],
  "rationale": "Q12 + Q12.reason 双重锚定'图文 + 自然真实'。补充判断'不强调脸'来自代理人对'自然/不修图'的偏好 —— 不出镜不是回避,是审美选择。",
  "boundary_conditions": [
    "Q12.reason 含'适合镜头' → 重新考虑可以露脸",
    "Q13 ≥ 10h → 可加视频补充(但主轴仍图文)"
  ],
  "intuition_flag": false
}
```

### DP-005:保险叙事路径

```json
{
  "id": "DP-005",
  "category": "insurance_path",
  "decision": "W1-W4 强制 F0,W5+ 切换 F1(个人见证型)",
  "l1_section": "L1-2 节奏 + L1-3 选题(W5+)",
  "input_signals": [
    {"source": "Q8.item_3", "value": "代理人自购 IUL 自养老", "type": "primary"},
    {"source": "Q14.familiar_products", "value": "IUL/VUL/Whole Life", "type": "primary"},
    {"source": "Q14.years_experience", "value": "1-3 年", "type": "secondary"},
    {"source": "Q15.closed_customers", "value": "5-20 单", "type": "secondary"},
    {"source": "framework_rule", "value": "W1-W4 一律 F0(硬约束)", "type": "primary"}
  ],
  "signal_weights": {
    "primary": ["Q8.item_3", "Q14.familiar_products", "framework_rule"],
    "secondary": ["Q14.years_experience", "Q15.closed_customers"]
  },
  "options_considered": [
    {"option": "F2 专业讲解", "why_rejected": "Q14 从业仅 1-3 年,专业资历不够支撑权威感"},
    {"option": "F3 客户故事", "why_rejected": "Q15 5-20 单偏少,且华人圈小,F3 翻车风险高"},
    {"option": "F4 生活反推", "why_rejected": "降级用,F1 路径更有直接转化力"},
    {"option": "F0_extended(8 周不碰产品)", "why_rejected": "成交 5-20 单 + 个人有自购体验,不属于'必须强制 F0_extended'"}
  ],
  "rationale": "F1 最契合王姐:她自己买了 IUL 用于养老,这是天然的'见证型'素材。养号期 F0 是硬规则。",
  "boundary_conditions": [
    "如果代理人在 W4 末数据严重不达标 → 降级 F4 或回 F0_extended",
    "如果代理人在补充追问中明确'不想公开自己买保险' → F1 失效,改 F4"
  ],
  "intuition_flag": false,
  "depends_on": []
}
```

### DP-006:内容支柱及比例

```json
{
  "id": "DP-006",
  "category": "content_pillar",
  "decision": "三大支柱:生活美感 50% / 养老规划洞察 30% / 旅游美学 20%",
  "l1_section": "L1-1 内容支柱",
  "input_signals": [
    {"source": "Q2", "value": "擅长 Airbnb/房产/租房/旅游/养老规划/政治", "type": "primary"},
    {"source": "Q4", "value": "热情:旅游/社会/金融规划", "type": "primary"},
    {"source": "Q8", "value": "想分享:学英语/守法报税/规划保险", "type": "primary"},
    {"source": "DP-001", "value": "主原型 A5+A1", "type": "primary"},
    {"source": "Q11", "value": "不愿:很无聊的搞笑博眼球内容", "type": "secondary"}
  ],
  "signal_weights": {
    "primary": ["Q2", "Q4", "Q8", "DP-001"],
    "secondary": ["Q11"]
  },
  "options_considered": [
    {"option": "政治作为支柱", "why_rejected": "Q4 中政治存在,但合规护栏(political-content-filter)完全禁止"},
    {"option": "学英语/报税作为支柱", "why_rejected": "Q8 第 1-2 件提及,但与 A5+A1 独立长者人设不契合,过于功能性"},
    {"option": "金融规划作为支柱(显性)", "why_rejected": "W1-W4 F0 阶段不能出现金融词,改为'养老规划洞察'(去金融化包装)"}
  ],
  "rationale": "三支柱满足:① 与 IP 表 Q2/Q4/Q8 都有锚定;② 比例反映代理人 Q13 5-10h 产能;③ 50% 生活美感给账号定调,30% 养老洞察为 F1 铺路,20% 旅游补充内容池。",
  "boundary_conditions": [
    "如果 W2 中期数据显示养老类反馈差 → 降至 20%,生活美感升至 60%",
    "如果旅游素材产能不足(出游频次低)→ 旅游降至 10%,养老升至 40%"
  ],
  "intuition_flag": false,
  "depends_on": ["DP-001", "DP-002"]
}
```

### DP-007:目标粉丝画像

```json
{
  "id": "DP-007",
  "category": "target_audience",
  "decision": "40-60 岁在美华人 + 单身/无子女/空巢/无依靠为核心,女性 60% 男性 40%",
  "l1_section": "L1-1 目标粉丝画像",
  "input_signals": [
    {"source": "Q5", "value": "上进/有目标的人(原话宽泛)", "type": "secondary"},
    {"source": "DP-001", "value": "主原型 A5+A1 = 独立长者", "type": "primary"},
    {"source": "DP-002", "value": "故事核心 = 独立长者女性的在美生活", "type": "primary"}
  ],
  "signal_weights": {"primary": ["DP-001", "DP-002"], "secondary": ["Q5"]},
  "options_considered": [
    {"option": "原样保留 Q5 的'上进/有目标'", "why_rejected": "Q5 清晰度评级为'模糊',无法直接作为目标粉丝定位"},
    {"option": "锁定 50-60 岁单身华人女性", "why_rejected": "排除 40+ 空巢女性和 40+ 单身男性,扩大池子覆盖更多潜在客户"}
  ],
  "rationale": "Q5 原话太宽泛,以 DP-001 + DP-002 反推:既然是 '独立长者女性的在美生活',目标粉丝就是'能产生共鸣的同类'。",
  "boundary_conditions": [
    "如果 W4 末数据显示主要粉丝是 30+ 年轻女性 → 重新审视目标(可能需要调整内容支柱比例)",
    "如果男粉占比 > 60% → 警告,人设是否被误读为'感情类'"
  ],
  "intuition_flag": false,
  "depends_on": ["DP-001", "DP-002"]
}
```

### DP-008:差异化机会

```json
{
  "id": "DP-008",
  "category": "differentiation",
  "decision": "差异化角度 = '58 岁单身姐姐自养老' 在华人保险博主中无对标",
  "l1_section": "L1-1 一句话定位 + L1-3 多个选题的角度",
  "input_signals": [
    {"source": "Q1", "value": "55-60 岁 + 单身 + 无子女", "type": "primary"},
    {"source": "Q8.item_3", "value": "自购 IUL 自养老", "type": "primary"},
    {"source": "外部知识", "value": "华人保险博主多为 30-40 岁夫妻档/亲子档", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q1", "Q8.item_3", "外部知识"]},
  "options_considered": [
    {"option": "差异化 = '在美 13 年' 时间感", "why_rejected": "在美 10-15 年的华人新移民多,不构成差异"},
    {"option": "差异化 = '做 Airbnb' 职业", "why_rejected": "美国华人 Airbnb 房东也不算少,差异度中等"}
  ],
  "rationale": "三个差异点结合('55-60 单身 + 无子女 + 自购 IUL')形成独特组合。每一个单看不算,但组合后在华人保险博主里几乎是 unique。这是核心 IP 钩子。",
  "boundary_conditions": [
    "如果该细分赛道竞争加剧(出现 3+ 类似账号)→ 需新差异化角度"
  ],
  "intuition_flag": false
}
```

### DP-009:合规护栏触发清单

```json
{
  "id": "DP-009",
  "category": "compliance_trigger",
  "decision": "触发 5 条合规护栏:IUL 五项 / 小红书七不 / 政治过滤 / 持照州 / 软内容边界",
  "l1_section": "L1-6 显性雷区清单(整体)",
  "input_signals": [
    {"source": "Q14.familiar_products", "value": "IUL/VUL/Whole Life", "type": "primary"},
    {"source": "Q4 + Q15.wechat_groups", "value": "含'政治'", "type": "primary"},
    {"source": "Q14.license_states", "value": "多州持照(非全美)", "type": "primary"},
    {"source": "framework_rule", "value": "F0 + F4 强制软内容边界", "type": "primary"},
    {"source": "framework_rule", "value": "小红书七不全代理人通用", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q14.familiar_products", "Q4 + Q15.wechat_groups", "Q14.license_states", "framework_rule"]},
  "options_considered": [
    {"option": "不触发政治过滤", "why_rejected": "Q4 + Q15 双重信号 + 王姐有平台违规历史,必须强化"}
  ],
  "rationale": "王姐方案触发的护栏最多,因为她同时有 IUL 路径 + 政治信号 + 跨州持照 + 平台违规史。",
  "boundary_conditions": ["代理人转向 F4 路径 → IUL 护栏可放宽"],
  "intuition_flag": false
}
```

### DP-010:R3-05 雷区直觉缺失风险

```json
{
  "id": "DP-010",
  "category": "risk_assessment",
  "decision": "标记 R3-05 雷区直觉缺失风险:代理人曾因小红书政治内容被封号但不知原因",
  "l1_section": "L1-6 个性化雷区清单",
  "input_signals": [
    {"source": "supplementary_questions", "value": "代理人在补充追问中告知:曾因政治封号但不知原因", "type": "primary"},
    {"source": "Q4 + Q15", "value": "含政治", "type": "primary"}
  ],
  "signal_weights": {"primary": ["supplementary_questions", "Q4 + Q15"]},
  "options_considered": [
    {"option": "不标 R3-05(让代理人自行判断)", "why_rejected": "代理人本人已表态'不知道为什么封号',雷区直觉缺失是事实,标了才能保护"}
  ],
  "rationale": "代理人有违规历史但无原因认知 = 雷区直觉缺失。L1-6 必须给完整政治触发词清单作为'外部规则护栏'。",
  "boundary_conditions": [
    "如果代理人后续表达'我知道是因为 X' → R3-05 可降级"
  ],
  "intuition_flag": false
}
```

---

## 方案类 L2 卡(DP-011 ~ DP-015)

### DP-011:昵称选择

```json
{
  "id": "DP-011",
  "category": "nickname",
  "decision": "主推昵称'[城市] 独居姐姐'",
  "l1_section": "L1-1 昵称建议",
  "input_signals": [
    {"source": "Q1", "value": "美西大都市 + 单身", "type": "primary"},
    {"source": "DP-001", "value": "A5+A1 = 独立长者", "type": "primary"},
    {"source": "DP-002", "value": "故事主导,核心是'独立单身'", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q1", "DP-001", "DP-002"]},
  "options_considered": [
    {"option": "'美西单身记'", "why_rejected": "略文艺,但'记'字暗示日记,对 IP 化不够清晰"},
    {"option": "'在美独行'", "why_rejected": "适合长内容,但缺少'女性 / 长者'识别度"},
    {"option": "用真名/谐音", "why_rejected": "Q12 '不爱美颜' 表达对'真人感'有保留,真名/谐音不必要"}
  ],
  "rationale": "[城市] + 独居 + 姐姐 三要素清晰:地域(粉丝代入)+ 状态(差异点)+ 称呼(亲切+长者识别)。",
  "boundary_conditions": ["如果该昵称在小红书已被占用 → 备选 '美西单身记'"],
  "intuition_flag": false,
  "depends_on": ["DP-001", "DP-002"]
}
```

### DP-012:简介设计

```json
{
  "id": "DP-012",
  "category": "bio",
  "decision": "简介:'55+,在美 13 年,[城市] 独居 / 记录一个女人独立的中年生活 / 看见生活的细节,看见人'",
  "l1_section": "L1-1 简介",
  "input_signals": [
    {"source": "Q1", "value": "年龄/在美年数/城市/单身", "type": "primary"},
    {"source": "DP-002", "value": "故事主导核心", "type": "primary"},
    {"source": "framework_rule", "value": "F0 阶段不出现职业标签", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q1", "DP-002", "framework_rule"]},
  "options_considered": [
    {"option": "加'金融行业从业者' 弱标识", "why_rejected": "F0 阶段(W1-W4)严禁任何职业标签"},
    {"option": "用单句'独居女人的生活记录'", "why_rejected": "丢失年龄/城市等具体信号,差异度降低"}
  ],
  "rationale": "三行结构:基本身份 / 内容方向 / IP slogan。完全 F0 合规,不出现保险/金融词。",
  "boundary_conditions": ["W5+ 切换 F1 后,可加'金融行业从业者 / 持照州 CA/NY/AZ'"],
  "intuition_flag": false,
  "depends_on": ["DP-009"]
}
```

### DP-013:视觉调性

```json
{
  "id": "DP-013",
  "category": "visual_tone",
  "decision": "奶油色 + 复古暖棕主色,小红书'复古/自然'滤镜,侧面/背影/手部/物品构图",
  "l1_section": "L1-1 视觉调性",
  "input_signals": [
    {"source": "Q12.reason", "value": "不爱美颜,自然真实", "type": "primary"},
    {"source": "DP-001", "value": "A5+A1 = 沉稳 + 自信", "type": "primary"},
    {"source": "DP-004", "value": "不强调脸", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q12.reason", "DP-001", "DP-004"]},
  "options_considered": [
    {"option": "鲜明饱和色(A4 生活达人调性)", "why_rejected": "与 A5 沉稳冲突"},
    {"option": "冷色调 + 简洁(A3 专业调性)", "why_rejected": "与 A1 + Q7 生活素材丰富冲突"}
  ],
  "rationale": "奶油色 + 复古暖 = A5 沉稳 + A1 温度的视觉表达。Airbnb 房间一角天然适配这套调性。",
  "boundary_conditions": ["如果代理人主页前 9 篇执行后觉得'太老气',W3 末微调饱和度"],
  "intuition_flag": false,
  "depends_on": ["DP-001", "DP-004"]
}
```

### DP-014:W1-W4 节奏(直觉决策)

```json
{
  "id": "DP-014",
  "category": "rhythm_week",
  "decision": "W1 发 3 篇,W2-W4 各 3-4 篇,共 14 篇",
  "l1_section": "L1-2 W1-W4 节奏",
  "input_signals": [
    {"source": "Q13", "value": "5-10 小时/周", "type": "primary"},
    {"source": "external_experience", "value": "小红书养号期 4 周 14 篇是经验最佳值", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q13", "external_experience"]},
  "options_considered": [
    {"option": "每周 5 篇(20 篇)", "why_rejected": "Q13 5-10h 不够支撑,质量会下降"},
    {"option": "每周 2 篇(8 篇)", "why_rejected": "篇数太少,算法识别为'低活跃账号',限流风险"}
  ],
  "rationale": "14 篇是基于'5-10h 产能 + 养号期算法窗口'的经验最佳值。无法严格拆解,基于多次小红书运营观察。",
  "boundary_conditions": ["如果 W2 中期数据显示某一周质量明显下降 → 减篇数保质量"],
  "intuition_flag": true,
  "intuition_summary": "小红书养号期 4 周 12-16 篇是经验观察的甜点区间。少了算法识别不到'内容创作者',多了质量摊薄。",
  "needs_human_review": true
}
```

### DP-015:政治内容雷区清单内化

```json
{
  "id": "DP-015",
  "category": "redzone",
  "decision": "L1-6 完整列出政治触发词清单(50+ 词,分中/美/历史/地缘/制度/政策 六类)",
  "l1_section": "L1-6 个性化雷区 / A. 政治",
  "input_signals": [
    {"source": "DP-010", "value": "R3-05 雷区直觉缺失风险", "type": "primary"},
    {"source": "compliance_rule", "value": "political-content-filter 完整清单", "type": "primary"}
  ],
  "signal_weights": {"primary": ["DP-010", "compliance_rule"]},
  "options_considered": [
    {"option": "只列前 10 个最敏感词", "why_rejected": "雷区直觉缺失需要完整保护"},
    {"option": "不列清单,让 AI 自动审查", "why_rejected": "代理人本人需要内化,不只是 AI 兜底"}
  ],
  "rationale": "R3-05 的核心是'代理人本人不知道雷区',解法是把雷区显性化。完整清单是必须的,不能图省事只列几个。",
  "boundary_conditions": ["如果代理人后续表示'我已经记住了,不需要清单' → 也保留,这是对账号的保护,不是对代理人智力的不信任"],
  "intuition_flag": false,
  "depends_on": ["DP-010"]
}
```

---

## 落地类 L2 卡(DP-016 ~ DP-022)

### DP-016:选题 #1 - 开篇定调

```json
{
  "id": "DP-016",
  "category": "topic",
  "decision": "选题 #1 = '在美 13 年的清晨,我开始用这种方式过'",
  "l1_section": "L1-3 选题 #1(W1 Day 3)",
  "input_signals": [
    {"source": "Q7", "value": "典型一天 - 早起咖啡 + 散步 + 阅读", "type": "primary"},
    {"source": "DP-006", "value": "支柱 1 = 生活美感(50%)", "type": "primary"},
    {"source": "DP-001", "value": "A5+A1 调性 - 慢生活美感", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q7", "DP-006", "DP-001"]},
  "options_considered": [
    {"option": "开篇用 Q6 Airbnb 故事", "why_rejected": "Airbnb 故事的张力强,留 W1 Day 5 第二篇用,开篇要先定'氛围'再讲'故事'"},
    {"option": "开篇讲'我是谁(自我介绍)'", "why_rejected": "小红书算法不爱'自我介绍型'开篇,不如直接展示风格"}
  ],
  "rationale": "首篇定调最重要 —— 用'清晨场景'三件套(自然光 + 茶 + 书)展示 A5+A1 调性,粉丝第一眼判断'这是个有质感的独居姐姐账号'。",
  "boundary_conditions": ["如果 W1 Day 3 前代理人状态不适合(出差/无场景)→ 可与选题 #2 调序"],
  "intuition_flag": false,
  "depends_on": ["DP-001", "DP-006"]
}
```

### DP-017:选题 #2 - Airbnb 阅历叙事

```json
{
  "id": "DP-017",
  "category": "topic",
  "decision": "选题 #2 = 'Airbnb 6 年,我学会的待人之道'",
  "l1_section": "L1-3 选题 #2(W1 Day 5)",
  "input_signals": [
    {"source": "Q6", "value": "做 Airbnb 6 年看尽人间", "type": "primary"},
    {"source": "Q8.item_3", "value": "见过太多人不堪用爱包容", "type": "primary"},
    {"source": "DP-002", "value": "故事主导核心叙事", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q6", "Q8.item_3", "DP-002"]},
  "options_considered": [
    {"option": "Airbnb 故事完整版(单篇 800 字)", "why_rejected": "首周第二篇不宜过长,粉丝还在'认识她'阶段;留长版本到 W3"}
  ],
  "rationale": "W1 第二篇接力首篇,把'独居美感'升级到'阅历感'。'1300 多个客人 / 1 周哭着说妈妈像你'是天然爆点。",
  "boundary_conditions": ["如果代理人 Q11 含'不愿透露 Airbnb 客户信息' → 改用 Q7 其他生活场景"],
  "intuition_flag": false,
  "depends_on": ["DP-002", "DP-017"]
}
```

### DP-018:选题 #3 - 养老规划软切入(直觉决策)

```json
{
  "id": "DP-018",
  "category": "topic",
  "decision": "选题 #3 = '一个人住在 LA,我是怎么不焦虑的'",
  "l1_section": "L1-3 选题 #3(W1 Day 7)",
  "input_signals": [
    {"source": "Q4", "value": "热情 - 金融规划", "type": "secondary"},
    {"source": "Q8.item_3", "value": "想分享 - 规划保险(但 F0 阶段不能直接讲)", "type": "secondary"},
    {"source": "external_experience", "value": "养老类内容在 W1 末第三篇能筛出真正目标粉丝", "type": "primary"}
  ],
  "signal_weights": {"primary": ["external_experience"], "secondary": ["Q4", "Q8.item_3"]},
  "options_considered": [
    {"option": "W1 第三篇继续 100% 生活美感", "why_rejected": "三篇都纯生活美感,粉丝不知道这个账号有'思考深度',会归类为'氛围账号'流失精准粉"},
    {"option": "W2 才开始养老类", "why_rejected": "W1 末第三篇是'调性试探'的好窗口,W2 才上风险更高"}
  ],
  "rationale": "W1 第三篇引入'养老 / 规划'调性,但完全不出现保险词 —— 这是经验直觉的'软切入时机'。早一点会显得目的性强,晚一点会错过精准粉过滤窗口。",
  "boundary_conditions": ["如果 W1 前两篇数据反馈极好 → 第三篇可继续生活类,W2 再上养老"],
  "intuition_flag": true,
  "intuition_summary": "小红书账号在 W1 Day 7 引入第二类内容,是经验观察的精准粉过滤窗口。无法严格拆解。",
  "needs_human_review": true
}
```

### DP-019:评论区话术 - 跨州咨询

```json
{
  "id": "DP-019",
  "category": "interaction_comment",
  "decision": "评论区跨州咨询使用 C5 模板:'很想帮你,但保险销售是州级执照,我目前在 [持照州] 持照...'",
  "l1_section": "L1-4 评论区话术 / C5",
  "input_signals": [
    {"source": "Q14.license_states", "value": "多州持照(非全美)", "type": "primary"},
    {"source": "compliance_rule", "value": "multi-state-license-rules", "type": "primary"}
  ],
  "signal_weights": {"primary": ["Q14.license_states", "compliance_rule"]},
  "options_considered": [
    {"option": "不主动应对(让代理人临场发挥)", "why_rejected": "新代理人临场发挥容易翻车,标准话术降低合规风险"}
  ],
  "rationale": "标准化 C5 话术 + 王姐持照州填空 = 既合规又有专业感。",
  "boundary_conditions": ["如果代理人挂靠公司无跨州转介绍机制 → C5 后半段调整为'建议你联系当地代理人'"],
  "intuition_flag": false,
  "depends_on": ["DP-009"]
}
```

### DP-020:数据复盘 W4 末决策(直觉决策)

```json
{
  "id": "DP-020",
  "category": "data_decision",
  "decision": "W4 末关键指标:平均浏览 ≥ 300 / 关注 ≥ 100 / 私信咨询 ≥ 5",
  "l1_section": "L1-5 W4 末复盘",
  "input_signals": [
    {"source": "external_experience", "value": "小红书养号期 4 周末的健康账号阈值", "type": "primary"},
    {"source": "DP-014", "value": "14 篇产能基础", "type": "secondary"}
  ],
  "signal_weights": {"primary": ["external_experience"], "secondary": ["DP-014"]},
  "options_considered": [
    {"option": "用更高阈值(浏览 ≥ 500 / 关注 ≥ 200)", "why_rejected": "新人养号期达到这个值不现实,容易打击信心"},
    {"option": "用更低阈值(浏览 ≥ 100 / 关注 ≥ 50)", "why_rejected": "太低,无法过滤'失败账号',W5+ 切换路径会带病推进"}
  ],
  "rationale": "300/100/5 是基于经验观察的'健康养号期'阈值。低了误判成功,高了误判失败。",
  "boundary_conditions": ["如果整体平台流量在该 4 周显著下滑(行业问题)→ 阈值需调整"],
  "intuition_flag": true,
  "intuition_summary": "养号期 4 周末的健康账号经验阈值。基于多次小红书账号观察,不基于本代理人具体信号。",
  "needs_human_review": true,
  "depends_on": ["DP-014"]
}
```

### DP-021:私信话术 - 拒绝加微

```json
{
  "id": "DP-021",
  "category": "interaction_dm",
  "decision": "私信中拒绝加微请求使用 D4-A 模板(F0 阶段版本)",
  "l1_section": "L1-4 私信话术 / D4",
  "input_signals": [
    {"source": "framework_rule", "value": "F0 阶段不交换微信号", "type": "primary"},
    {"source": "compliance_rule", "value": "xhs-platform-seven-nos / 不放联系方式", "type": "primary"}
  ],
  "signal_weights": {"primary": ["framework_rule", "compliance_rule"]},
  "options_considered": [
    {"option": "私信里发微信(谐音/拼音)", "why_rejected": "小红书可扫描私信内容,违规"},
    {"option": "完全拒绝并切断对话", "why_rejected": "失去潜在客户,且生硬,影响代理人 IP"}
  ],
  "rationale": "D4-A 模板兼顾合规 + 不切断 + 留余地('聊到具体场景了再说下一步')。",
  "boundary_conditions": ["W5+ 切换 F1 后,可用 D4-B 版本('我们先在小红书聊几次确认能帮到你')"],
  "intuition_flag": false,
  "depends_on": ["DP-005", "DP-009"]
}
```

### DP-022:IUL 见证型文案的合规改写约束

```json
{
  "id": "DP-022",
  "category": "copywriting",
  "decision": "W5+ IUL 见证型文案严格遵守:不出现具体收益数字 / 不出现'保证'/'稳赚' / 不称'理财' / 必含风险揭示段",
  "l1_section": "L1-3 选题 W5+ 文案 + L1-6 雷区清单 B 项",
  "input_signals": [
    {"source": "DP-005", "value": "W5+ 路径 = F1 个人见证", "type": "primary"},
    {"source": "compliance_rule", "value": "iul-compliance-checklist 五项护栏", "type": "primary"},
    {"source": "Q14.familiar_products", "value": "IUL/VUL/Whole Life", "type": "primary"}
  ],
  "signal_weights": {"primary": ["DP-005", "compliance_rule", "Q14.familiar_products"]},
  "options_considered": [
    {"option": "只标注 IUL 五项护栏,不嵌入具体文案", "why_rejected": "代理人写文案时容易忘,必须嵌入到每篇 L1-3 文案的'文案框架'里"}
  ],
  "rationale": "IUL 合规风险高,代理人 1-3 年从业经验不足以建立全部直觉。把护栏嵌入每一篇 W5+ 文案模板,是最可靠的保护。",
  "boundary_conditions": ["如果 AG49-A 等行业法规更新 → 同步更新文案约束"],
  "intuition_flag": false,
  "depends_on": ["DP-005", "DP-009"]
}
```

---

## 决策依赖图(摘要)

```
DP-003(故事资本高) → DP-002(故事主导)
DP-001(A5+A1) → DP-006/007/011/012/013(L1-1 系列)
DP-002 → DP-007/011/012/016/017
DP-006(内容支柱)→ DP-016/017/018(选题)
DP-009(合规触发)→ DP-010/012/015/019/021/022
DP-014(节奏)→ DP-020(数据复盘)
DP-005(F1 路径)→ DP-021/022(W5+ 相关)
```

---

## 健康度审计

- 总卡数:22(目标范围 20-30)✓
- 直觉决策:3 张(14%,健康阈值 < 20%)✓
- 类别分布:analysis 10 / plan 5 / execution 7 → 均衡 ✓
- 孤立卡:无 ✓
- 依赖最深:DP-022 → DP-005 → 4 层(健康)✓
