# 培训考试系统 — 技术架构参考 (2026-07-10)

## 系统构成

```
training-quiz/
├── index.html       # 单页HTML，3个screen：intro/quiz/result
├── style.css       # 所有样式
├── config.js       # APPS_SCRIPT_URL + COURSE_FILE
├── quiz.js         # 核心逻辑（题目渲染/提交/成绩）
└── courses/        # 题库JSON目录
    └── <course-id>.json
```

## quiz.js 关键函数

| 函数 | 作用 |
|------|------|
| `loadCourse()` | 抓取 `courses/<id>.json` |
| `renderQuestions()` | 渲染所有题目（重考模式下过滤只显示错题）|
| `collectAnswer()` | 收集用户答案到 `state.answers` |
| `gradeAnswers()` | 本地评分，返回 `{correct, total, score, detail}` |
| `showResult()` | **渲染结果页** — 这里扩展解析/错题重考按钮 |
| `retakeAll()` | 重新全部 |
| `retakeWrong()` | 只重考错题 |

## state 对象结构

```javascript
const state = {
  course: null,           // 题库JSON（loadCourse后填充）
  student: {name, team},
  answers: {},            // {questionId: answer}
  wrongIds: [],           // 本次错题ID列表
  retakeMode: false,    // 是否错题重考模式
};
```

## JSON 题库格式

```json
{
  "course_id": "xxx",
  "title": "课程名",
  "passing_score": 70,
  "questions": [
    {
      "id": 1,
      "type": "single",   // "single" | "multi"
      "stem": "题干",
      "options": ["A选项", "B选项", "C选项", "D选项"],
      "answer": 2,        // 单选：数字（0=A, 1=B, 2=C, 3=D）
      "explain": "解析内容"  // ← quiz.js showResult() 读取此字段
    },
    {
      "id": 2,
      "type": "multi",
      "options": ["A", "B", "C", "D", "E"],
      "answer": [0, 2],   // 多选：选项索引数组（排序后）
      "explain": "多选解析"
    }
  ]
}
```

## grading 核心逻辑

```javascript
// 单选
isCorrect = ua === q.answer;
// 多选（数组顺序无关，需排序比较）
ca = (q.answer || []).slice().sort();
u = Array.isArray(ua) ? ua.slice().sort() : [];
isCorrect = u.length === ca.length && u.every((v, i) => v === ca[i]);
```

## showResult() 扩展成果（2026-07-10 实测）

Kevin 要求：提交后显示每题解析 + 错题重考。

### 收集错题
```javascript
state.wrongIds = questions.filter(q => !detail[q.id]).map(q => q.id);
```

### 选项颜色标记逻辑
```javascript
// 做对了：只标正确的为绿色
if (isMulti) cls = q.answer.includes(idx) ? 'correct' : '';
else cls = idx === q.answer ? 'correct' : '';

// 做错了
if (isMulti) {
  if (wasSelected && isRightOption) cls = 'correct-user';   // 选对
  else if (wasSelected && !isRightOption) cls = 'wrong-user'; // 选错
  else if (!wasSelected && isRightOption) cls = 'correct';   // 漏选
} else {
  if (idx === ua && idx === q.answer) cls = 'correct-user';
  else if (idx === ua && idx !== q.answer) cls = 'wrong-user';
  else if (idx === q.answer) cls = 'correct';
}
```

### CSS 关键类

| 类名 | 用途 |
|------|------|
| `.explain-card` | 解析框基础样式 |
| `.explain-card.ok` | 做对的题解析（绿色左边框）|
| `.explain-card.no` | 做错的题解析（橙色左边框）|
| `.option.correct` | 正确答案选项（绿边）|
| `.option.wrong-user` | 用户选了但错了（红边）|
| `.option.correct-user` | 用户选对了（绿边）|
| `.retake-bar` | 底部两个重考按钮容器 |
| `.retake-notice` | 错题重考模式提示条 |

## GitHub Pages 部署

```bash
cd ~/training-quiz
git add -A && git commit -m "message" && git push
# 等8秒后验证
curl -sI https://kevin89887634.github.io/training-quiz/?course=<id> | head -3
```

## 常见坑

1. **quiz.js 原来没有解析展示** — `showResult()` 只渲染了 ✅/❌ 列表，没有用 JSON 里的 `explain` 字段。扩展时需要重写结果渲染逻辑。

2. **多选 answer 格式** — JSON 里多选是数组 `[0, 2]`，grading 时要 `.sort()` 后比较。

3. **错题重考模式** — `state.wrongIds` 在 `showResult()` 里计算，每次提交后更新，不能在其他地方预先计算。

4. **index.html 需要 `#result-buttons`** — 如果没有这个容器，按钮无处放。扩展结果页按钮时先检查 HTML。

5. **多选题答案索引超范围** — Q6 答案 `[0,3]` 超出选项数（实际只有2个服务性跟进选项），修正为 `[0,1]`。