---
name: training-quiz-maker
version: 1.26.0
description: Use when converting training content into an online quiz, deploying training assessments, or collecting and analyzing quiz responses for sales partner training.
---

# Training Quiz Maker — 培训考试系统

把任意培训内容(PPT / MD / audio / 文本)在 5-10 分钟内变成可发给学员的在线考试,自动收集答卷 + 分析。

## 现状架构

```
学员 → <your-quiz-host>/training-quiz/?course=<id>
   ↓ POST
Apps Script Web App (AKfycb...JoH9ZkoW)
   ↓
Google Sheet "保险经纪机构培训考试_答卷收集" (1nUiF3s2iFfFWNvT8pFyyR_JJJLDvduUa35WPAsEF6WM)
   ↓ 按需手动触发 (2026-05-18: Kevin 移除每天 20:00 cron, 改为按需)
本 skill
   ↓
Discord 培训部 (1497327135168266333)
```

## 用户给你培训内容时,执行流程

### 1. 解析培训内容
学员/管理员通常给:
- 一个 PPT 文件(在 `~/Library/Mobile Documents/com~apple~CloudDocs/the agency/培训/` 或 Vault sources/培训材料/)
- 一段文字 / MD 大纲
- 一个 NotebookLM notebook ID
- 一份会议录音 (转录后)

用 `terminal` / `read_file` 工具读出文本。如果是 PPTX:
```bash
mkdir -p /tmp/pptx-extract && unzip -o "/path/to/file.pptx" -d /tmp/pptx-extract > /dev/null
for s in /tmp/pptx-extract/ppt/slides/slide*.xml; do
  python3 -c "
import re; t=open('$s').read()
print('\\n'.join(re.findall(r'<a:t[^>]*>(.*?)</a:t>', t, re.DOTALL)))
"
done
```

如果是音频: 先 `mlx_whisper transcribe <file>` 出文本。

### 2. 生成题库 JSON

设计 10-15 道题(混合 single + multi),覆盖培训核心知识点。重原则:
- **数字/对比题** 优先 (产品 A vs B / 利率排序 / 退休年收入差) — 测真懂否
- **决策树题** 加深印象 (这种客户该推哪款产品 / 为什么选 X 不选 Y)
- **核心金句题** 1-2 题 (检验有没有听进去)
- 避免纯文字背诵题 (学员能 F12 看答案, 没意义)

JSON Schema (照抄 ~/training-quiz/courses/iul-coverage.json):
```json
{
  "course_id": "kebab-case-唯一-id-必填",
  "title": "课程标题",
  "version": "1.0",
  "source": "原始文件名",
  "description": "一句话简介",
  "passing_score": 70,
  "estimated_minutes": 8,
  "questions": [
    {
      "id": 1,
      "type": "single",          // 或 "multi"
      "stem": "题干文字",
      "options": ["A", "B", "C", "D"],
      "answer": 1,               // single: 数字 (0-3); multi: [0,2,3] 数组
      "explain": "答案解析(学员看不到, 存档+分析用)"
    }
  ]
}
```

保存到 `~/training-quiz/courses/<course_id>.json`。

### 3. 部署 — git push

```bash
cd ~/training-quiz
git add courses/<course_id>.json
git commit -m "add quiz: <title>"
git push
```

GitHub Pages 1 分钟内自动重建。学员链接:
**`https://<your-quiz-host>/training-quiz/?course=<course_id>`**

### 4. 报告培训部

把链接 + 课程信息推 Discord 培训部 (1497327135168266333):
```
📘 新培训考试上线 — <title>
课程: <title>
题量: N 道 (估时 X 分钟)
通过线: Y 分
学员链接: https://<your-quiz-host>/training-quiz/?course=<id>
完成后会自动收到 Discord 通报
```

### 5. 查答卷数据 (Apps Script 端点 / 或 gdrive MCP)

**方式 A — Apps Script REST**:
```bash
BASE="https://script.google.com/macros/s/AKfycbwmlXLg2HyfZml4Prx1RJraTwtdHD37xTkY440vkrJ530KGyPFyRHxv9bPaJoH9ZkoW/exec"
curl -sL "$BASE?action=summary&since=today"
curl -sL "$BASE?action=summary&since=week"
curl -sL "$BASE?action=analytics&course_id=<id>"
curl -sL "$BASE?action=recent&limit=20"
```

**方式 B — gdrive MCP 直接读 Sheet** (适合大数据深度分析):
- Sheet ID: `1nUiF3s2iFfFWNvT8pFyyR_JJJLDvduUa35WPAsEF6WM`
- 工具: `mcp__claude_ai_Google_Drive__read_file_content` 或 sheets-specific MCP 工具
- 用 Drive MCP 直接读 → 不依赖 Apps Script 公开端点

返回结构:
```json
{
  "count": N, "passed": X, "failed": Y, "pass_rate": Z,
  "avg_score": A, "top_score": B, "low_score": C,
  "courses": [...], "submissions": [...]
}
```

`?action=analytics` 多出:
- `per_question[]` — 错最多的题在前 (要重点讲)
- `per_student[]` — 学员排名 (top_score, 答几次)
- `per_team[]` — 团队对比 (均分, 通过率)

### 6. 数据洞察输出格式

给培训部:
```
📊 <课程标题> 培训考试分析

参考时段: <today/this week>
答卷: N / 学员 M
平均分: X | 通过率 Y%

🚨 错题热点 (这些点要重讲):
- q<id>: 正答率 X% — <题干>
- q<id>: 正答率 X% — <题干>

🏆 表现 TOP:
- <姓名> · <团队> · X 分

📉 需跟进:
- <姓名> · <团队> · X 分

考试链接: https://<your-quiz-host>/training-quiz/?course=<id>
```

## 出题关键约束（2026-05-17更新，2026-07-10强化）

1. **必须用 MiniMax-M2.7 出题，不用 JANG** — JANG有思考过程，会污染JSON输出，导致题库解析失败
2. **课程ID必须kebab-case** — 不用中文，中文ID导致GitHub Pages路径问题
3. **多选题答案数组必须排序** — `answer: [0, 2]` 前端 grading 期望 sorted array，数组内索引不能超出options范围(0-3)
4. **explain 字段写充分** — 后续做"为什么错"反馈给学员时直接引用
5. **Discord推送目标**：当前对话频道（`<DISCORD_CHANNEL_ID>`），不是培训部频道
6. **生成后必须验证JSON** — 多选题答案索引不能超出options范围，多选答案必须sorted，防止前端grading失败
7. **题量标准**：20题/15分钟（含2-3题多选，其余单选）

## 多选题JSON校验（必须执行）

```python
# 每次生成后立即校验，防止grading失败
import json

with open(fpath) as f:
    data = json.load(f)

for q in data["questions"]:
    if q["type"] == "multi":
        opts = q["options"]  # len=4
        ans = q["answer"]     # list[int]
        assert isinstance(ans, list), f"q{q['id']}: answer不是数组"
        assert all(0 <= i < len(opts) for i in ans), f"q{q['id']}: 答案索引超出范围"
        assert ans == sorted(ans), f"q{q['id']}: 答案未排序 → {ans}"
print(f"✅ 校验通过: {len(data['questions'])}题")
```

## 考试系统增强功能 (2026-07-10)

Kevin 要求：提交后显示每题解析 + 错题重考。

### 新增功能

1. **逐题解析展示** — 提交后每题显示：你的答案 vs 正确答案 + 完整 `explain` 字段
2. **错题重考** — 两个按钮：
   - 重新全部题目
   - 只重考错题（只显示错题，答对即移除该题）
3. **选项颜色标记** — 做对=绿边，做错=红边，用户选错=深红+叉号

### 技术实现

修改文件（位于 `~/training-quiz/`）：
- `quiz.js` — 重写 `showResult()`，新增 `retakeWrong()` + `retakeAll()`
- `style.css` — 新增 `.explain-card`/`.correct`/`.wrong`/`.retake-bar` 等CSS类
- `index.html` — 结果区加 `<div id="result-buttons"></div>` 容器

关键 state 字段：
```javascript
state.wrongIds     // 本次错题ID列表
state.retakeMode   // 是否错题重考模式
```

### 扩展 showResult() 的模式

```javascript
// 1. 收集错题
state.wrongIds = questions.filter(q => !detail[q.id]).map(q => q.id);

// 2. 逐题渲染（选项标色 + 解析展示）
// option.correct → 绿边；option.wrong-user → 用户选了但错了；option.correct → 正确答案

// 3. 底部按钮（HTML 需要 <div id="result-buttons"></div>）
$('#result-buttons').innerHTML = `
  <div class="retake-bar">
    <button onclick="retakeAll()">重新全部题目</button>
    <button onclick="retakeWrong()">只重考错题（${state.wrongIds.length}道）</button>
  </div>`;
```

### 错题重考核心逻辑

```javascript
function retakeWrong() {
  state.answers = {};
  state.retakeMode = true;
  showScreen('quiz');
  renderQuestions(); // renderQuestions() 内自动过滤只显示 wrongIds
}

function renderQuestions() {
  // 重考模式下只显示错题
  if (state.retakeMode && state.wrongIds.length > 0) {
    displayQuestions = state.course.questions.filter(q => state.wrongIds.includes(q.id));
  }
}
```

详细技术架构和扩展模式见：`references/quiz-system-architecture.md`

| course_id | 标题 | 题量 | 状态 |
|---|---|---:|
| `iul-coverage` | Coverage 保险产品培训 — IUL 完全指南 | 10 | live |
| `sales-followup-method-2026` | 销售跟进方法论 | 20 | live |
| `sales-objection-handling-2026` | 销售异议处理 | 12 | live |

## 何时用

- 培训后考核/认证
- 新人 30/60/90 评估
- 合规/产品知识测验

## 输入

| 字段 | 说明 |
|---|---|
| 学习目标 | 知识点与掌握标准 |
| 素材 | 课程/手册/法规 |
| 难度 | 新人/进阶/合规 |
| 题量 | 题数与题型 |

## 输出

- 题库（题干/选项/答案/解析）
- 评分标准与通过线
- 易错点复盘

## 合规与边界

- 题目基于准确、最新的官方材料。
- 不使用客户 PII 出题。
- 合规题需注明来源与生效日期。

## 相关技能

- `ai-training-annotator`：训练数据标注
- `producer-mentoring`：新人培养
- `plan-generator`：培训计划
