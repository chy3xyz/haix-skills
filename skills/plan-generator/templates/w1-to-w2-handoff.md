# w1-to-w2-handoff:W1→W2 启动前同步包模板

> 用途:W2 启动前必跑 — 把"代理人 W1 末实际账号情况 + 算法画像 + W1 数据"结构化回收到运营方
> 调用方式:跟 Claude 说"用 w1-to-w2-handoff 生成 A0X 同步包"
> 输入:代理人 ID
> 输出:`user/{Aid}-{name}/plans/W1-W2-同步包.md`(空版骨架 + § A 代理人问询微信版可直接发)
> 强制约束:W2 启动前未填完,`w2-quick.md` Step 0 检查不通过 → 不允许出 W2 方案
> 关联模板:`w2-quick.md`(W2 笔记生成主模板)+ `weekly-screenshot-quantification.md`(W1 末截图量化协议,本模板的截图项与该协议对齐)
> 关联规则:`docs/project-context.md` § 5.6 W1→W2 同步检查点

---

## 为什么这一步存在

W1 是养号期 — 代理人按 plan-generator 给的"建议"实际操作,但**建议 ≠ 现实**:可能改了名字、改了简介、关注了不同博主、发的笔记跟方案有偏差。

没有 W1→W2 hand-off,W2 方案就是基于"建议而非现实"生成的,典型问题:

| 问题 | 后果 |
|---|---|
| 假设的账号名跟实际不符 | W2 选题 fit 假设崩(2026-05-18 王姐案例:笔记一"开车 25 州"基于账号名"云姐 游遍美国",但实际名未确认) |
| 不知道算法贴的垂类标签 | W2 内容跟算法已识别方向冲突 → 算法漂移 |
| 不知道 W1 数据起点 | W4 末数据门槛无法对齐 |
| 代理人 W1 跟踪的博主跑偏 | W2 推送圈层错位,粉丝来源不对 |

W1→W2 同步包把这些 gap 在 W2 启动前一次性收拢。

---

## 调用流程

### Step 1:生成代理人问询微信(用 § A)

Claude 基于模板生成代理人具体问询微信(加入称呼、口吻、账号特定话术),写到代理人 plans 目录:

```
user/{Aid}-{name}/plans/W1-W2-同步包.md
```

文件含:
- § A 代理人问询微信版(Bill 直接复制发到代理人微信群)
- § B 运营方整理 schema(空白,等数据回来填)
- § C W2 启动前检查清单

### Step 2:代理人回复,运营方整理(填 § B)

代理人微信回 4 项数据后,Bill / Claude 填入 § B schema,完成同步包。

### Step 3:W2 启动前 plan-generator 读取(§ C)

`w2-quick.md` Step 0 必读本同步包;任一检查 No → 暂停 W2 方案生成,先解决 gap。

---

## § A 代理人问询微信版(模板)

> 占位符替换:`{代理人称呼}` / `{你-您}` 按代理人画像 § 2.7 语气画像选;{代理人姓名} 用 IP 表 § 1.1

```
{代理人称呼}你好。

W1 一周下来辛苦了!

进入 W2 之前,{你-您}帮我同步 4 件事 — 这样 W2 的内容才能贴{你-您}账号真实情况,不是按假设发。

不急,{你-您}方便的时候回我就行。

【1. 账号实际版】
- {你-您}最后用的昵称是什么?(如果跟之前讨论的不一样,告诉我现在的)
- 简介{你-您}用了哪一版?(直接截图或复制发我)
- 头像是哪种类型?(实物 / 剪影 / 物品 / 风景)

【2. 首页推荐流截图(3-5 张)】
- 打开小红书 App → 首页推荐流
- 下拉刷新一次,然后截图前 3-5 屏(每屏 4-6 篇推荐位的封面)
- 一共发我 3-5 张
- 这是看小红书算法把{你-您}识别成什么垂类的关键 — 算法对每个账号的画像是黑盒,只能从推荐流反推

【3. W1 发的笔记 + 数据】
- W1 发的几篇笔记标题列出来
- 每篇的:浏览量 / 点赞 / 评论 / 收藏
- 创作者中心截图(我的笔记 / 数据 tab)直接截图发我也行

【4. 简单两句】
- 哪一篇{你-您}自己觉得发完最舒服?
- 哪一篇{你-您}觉得不对?
- 评论区有人问什么{你-您}印象深的问题?(可以一两句话)

拿到这 4 项,我再定 W2 笔记一具体怎么发。
{你-您}方便的时候回我就行,不急。
```

---

## § B 运营方整理 schema(空版)

代理人回复后填入。建议用 YAML 块便于 plan-generator 后续读取。

```yaml
# W1-W2 同步包(2026-05-XX 填)
agent_id: A0X
sync_date: YYYY-MM-DD
status: pending  # pending / filled / verified

# ===========================
# 1. 账号实际版
# ===========================
actual_account:
  nickname: ""               # W1 末实际昵称
  bio: ""                    # 简介原文
  avatar_style: ""           # 实物/剪影/物品/风景
  diff_from_recommendation: ""  # 跟 persona/full.md L1-1 推荐版的差异;无差异写"一致"

# ===========================
# 2. 算法画像信号(从推荐流截图反推)
# ===========================
home_feed_snapshots:
  - file: ""                 # A0X_w1end_homefeed_01.jpg
    main_topics: []          # 截图中可见的 4-6 个封面主题词
  - file: ""
    main_topics: []
  # ...

algorithm_signals:
  recommended_topics: []     # 推荐流前 12-18 个封面提取的主题词去重
  recommended_visual_style: ""  # 推荐流视觉调性概括(暖色/冷色/留白多/信息密集)
  match_with_persona_pillars: ""  # 高/中/低 — 跟 L1-1 三大支柱的匹配度
  algorithm_label_guess: ""  # 算法把这个号识别成什么(独居女博主/旅游博主/育儿博主/etc)

# ===========================
# 3. W1 发的笔记 + 数据
# ===========================
# 注:每条 w1_notes 这里只填元数据快照;实际正文 / 配图 / diff 必须用 `published-note-archive.md`
# 模板沉淀到 `user/{Aid}/published/W1-N{序号}-...md`(参 `docs/project-context.md` § 5.9)。
# w2-quick.md Step 0.5 扫的是 published/ 目录,本同步包只是触发器。
w1_notes:
  - id: 1
    title: ""
    pillar: ""               # 对应内容支柱
    publish_day: ""          # D3 / D5 / D7
    views: 0
    likes: 0
    comments: 0
    saves: 0
    agent_self_rating: ""    # 准 / 不准 / 不确定
    standout_comment: ""     # 评论区有意思的问题
    published_archive: ""    # 实际版档案路径,如 user/A0X/published/W1-N1-xxx.md(未录入则填 "TODO")

# ===========================
# 4. W1→W2 决策输入
# ===========================
w2_decision_inputs:
  pivot_needed: false        # W2 笔记一选题是否需要根据同步包调整方向
  rationale: ""              # 为什么调整 / 为什么不调整
  flag_for_bill: []          # 任何需要 Bill 决策的 gap
```

---

## § C W2 启动前检查清单(对应 w2-quick.md Step 0)

`w2-quick.md` 模板 Step 0 跑下面这个 check;任一项 No → 暂停 W2 方案生成。

- [ ] `user/{Aid}/plans/W1-W2-同步包.md` 存在?
- [ ] `actual_account.nickname` 已填?
- [ ] `actual_account.nickname` 跟 `persona/full.md` L1-1 推荐昵称一致?
  - 不一致 → 重读 L1-1 + 评估 W2 选题 fit 是否需调整
- [ ] `algorithm_signals.match_with_persona_pillars` ≥ 中?
  - 低 → W2 选题方向重审 + 考虑算法纠偏(参 `weekly-screenshot-quantification.md` W1 末纠偏库)
- [ ] `w1_notes` 数据是否符合 W4 末数据门槛轨道?
  - 偏离 → 调整 W4 末门槛 + 同步 `persona/full.md` § 6 success_metric
- [ ] `w2_decision_inputs.pivot_needed` 已判断?
  - true 但 rationale 不充分 → 跟 Bill 对齐再生成 W2 方案

---

## 变更日志

### v0.1.0(2026-05-18)
- 初版:基于 2026-05-18 王姐 W2 笔记一选题暴露的"账号名假设跟实际不符"风险沉淀
- 与 `weekly-screenshot-quantification.md` W1 末截图清单对齐(共用 3-5 张推荐流截图)
- 强制约束写入 `w2-quick.md` Step 0