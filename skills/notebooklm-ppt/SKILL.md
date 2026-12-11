---
name: notebooklm-ppt
version: 1.24.0
description: Use when the user wants to generate a presentation using Google NotebookLM, create investor decks or client-facing slides with high-quality design, or automate NotebookLM through browser tools.
---

# NotebookLM Automation Skill

## Overview

This skill automates Google NotebookLM through Chrome MCP browser tools to
produce high-quality, design-rich presentations and other AI-generated content.

NotebookLM's presentation output uses an internal rendering engine that produces
image-based slides with professional typography, data visualization (V-curves,
concentric circles, inverted triangles), and sophisticated layouts that far
exceed what code-based generators (PptxGenJS, python-pptx) can achieve. The
tradeoff: exported slides are images, not editable text in PowerPoint.

**When to use NotebookLM vs code generators:**
- NotebookLM: investor decks, client-facing presentations, anything where design
  quality matters more than editability
- PptxGenJS/python-pptx: internal dashboards, data reports where numbers update
  frequently and must be editable

## Prerequisites

- Chrome MCP tools available (`mcp__Claude_in_Chrome__*`)
- User logged into Google account with NotebookLM access
- Notebook already created with source materials uploaded

## Quick Reference

| Task | Section |
|------|---------|
| Generate new presentation | [Generate](#generate-new-presentation) |
| Modify existing slides | [Modify](#modify-existing-presentation) |
| Download PPTX/PDF | [Download](#download-outputs) |
| Extract text content | [Extract Text](#extract-text-content) |
| Visual QA after download | [QA](#visual-qa) |

---

## Core Workflow

### Step 0: Connect to NotebookLM

```
1. tabs_context_mcp (createIfEmpty: true) → get tab list
2. If NotebookLM tab exists → use it
3. If not → tabs_create_mcp → navigate to notebook URL
4. screenshot → verify page loaded and user is logged in
```

**The notebook URL format:**
```
https://notebooklm.google.com/notebook/{notebook-id}?authuser={N}
```

The `authuser` parameter matters — it selects which Google account. Kevin's
primary PRO account is `authuser=1` (<USER_EMAIL>).

### Step 1: Verify Page State

Always screenshot first. The NotebookLM UI has three panels:
- **Left**: Sources (uploaded documents, web links, pasted text)
- **Center**: Chat/conversation
- **Right**: Studio panel (generated outputs)

The Studio panel contains buttons at the top (音频概览, 演示文稿, 视频概览,
思维导图, 报告, 闪卡, 测验, 信息图, 数据表格) and a list of previously
generated items below.

---

## Generate New Presentation

### The Custom Presentation Dialog

Click "演示文稿" (Presentation) in the Studio panel top row. This opens a
dialog with these controls:

| Control | Options | Recommendation |
|---------|---------|----------------|
| Mode | 详细演示文稿 / 演示用幻灯片 | **Always use 演示用幻灯片** — produces concise, visual slides instead of text-heavy ones |
| Language | Auto-detect / 中文 / English / etc. | Match your content language |
| Length | 短 / 默认 | 默认 for full decks, 短 for quick summaries |
| Prompt | Free text (10K char limit) | **This is where quality lives** — see prompt guide below |

### How to Navigate the Dialog

```
1. Click "演示文稿" button in Studio top row
2. Wait 1-2 seconds for dialog to appear
3. screenshot → identify radio buttons and text field
4. Select "演示用幻灯片" radio button (critical!)
5. Click the prompt text field
6. Type your detailed prompt (see below)
7. Find and click "生成" (Generate) button
8. Wait 5-7 minutes, polling every 60s with screenshots
```

**Finding the Generate button:** The dialog has multiple buttons. Use JavaScript
to identify them:
```javascript
[...document.querySelectorAll('button')].map(b => b.textContent.trim())
```
Look for "生成" in the results and click it specifically.

### Prompt Writing Guide

The prompt is the single biggest lever on output quality. A vague prompt
produces generic slides. A detailed prompt produces presentation-ready output.

**Structure your prompt like this:**

```
主题：[具体主题]
页数：[N]页
风格：[设计风格指令]
语言：中文

页面结构：
第1页（封面）：[具体内容]
第2页（使命）：[具体内容]
第3页（痛点）：[具体数据和要点]
...

设计要求：
- [配色、字体、布局偏好]
- [数据可视化类型偏好]
```

**What works well in prompts:**
- Specific numbers and data points (NotebookLM renders them as big callouts)
- Explicit page-by-page structure
- Design metaphors ("倒三角壁垒图", "V型复苏曲线", "同心圆架构")
- Color scheme preferences ("深色背景金色文字")

**What doesn't work:**
- Vague instructions like "做一个关于AI的PPT"
- Leaving structure up to the AI entirely
- Requesting more than ~15 slides (quality drops)

### Detecting Generation Completion

Poll the page every 60 seconds:
```
1. screenshot
2. Check Studio panel for new item or "正在生成" spinner
3. When new item appears with recent timestamp → done
```

The new presentation appears in the Studio list with format:
`[title] · [N] 个来源 · [time]`

---

## Modify Existing Presentation

This is NotebookLM's most powerful feature for iterative refinement. It allows
natural-language edits to individual slides while preserving the rest.

### Modification Workflow

```
1. Click the presentation name in Studio panel → expands slide thumbnails
2. Click the pencil icon (✏️ 修改) at top of expanded view
3. The view changes to editing mode:
   - Main area: selected slide preview
   - Right sidebar: numbered slide thumbnails
   - Bottom: "更改幻灯片 N" text input field
   - Footer: "待处理的更改 (N 项)" counter + "生成修订后的演示文稿" button
4. Click a slide thumbnail to select it
5. Type modification instruction in the text field
6. The change queues up (counter increments)
7. Repeat steps 4-6 for other slides if needed
8. Click "生成修订后的演示文稿" to regenerate
9. Wait 1-2 minutes → new version appears as "[name] (2)"
```

### Modification Instruction Examples

The text field accepts natural language. Examples that work well:

| Intent | Instruction |
|--------|-------------|
| Update data | "将保单数量从109更新为125，佣金从$91K更新为$105K" |
| Change layout | "将三列布局改为四列，增加一列显示9F Override金额" |
| Adjust design | "将图片置于页面中央" or "缩短标题" |
| Add content | "在底部添加一行注释：数据截止2026年3月" |
| Restyle | "使用更大的字号显示关键数字" |

**Batch modifications:** You can queue changes to multiple slides before
clicking generate. Each slide's change is independent — NotebookLM only
re-renders the slides you modified.

### Version Management

Each generation creates a new version: `name`, `name (2)`, `name (3)`, etc.
Original versions are preserved. You can go back to any previous version by
clicking its entry in the Studio list.

---

## Download Outputs

### PPTX and PDF Download

```
1. Click presentation name in Studio panel → expand
2. Click "..." (more) menu at top right of expanded view
3. Menu shows: "显示提示" / "下载 PDF 文档 (.pdf)" / "下载 PowerPoint (.pptx)"
4. Click desired format
5. File downloads to user's Mac Downloads folder
```

**Critical limitation:** The download triggers a browser-native download via an
authenticated URL in a new tab. The file lands on the user's Mac, NOT in the
Cowork VM. There is no automated way to intercept this download.

**Workaround:** Ask the user to drag the downloaded file from their Mac's
Downloads folder into the Cowork workspace folder (or upload it).

**What we tried and failed:**
- Intercepting `URL.createObjectURL` → download doesn't use blob URLs
- Intercepting `window.open` → URL captured but blocked by security (contains auth tokens)
- Reading network requests → download happens in a transient new tab, not captured
- Direct API fetch → no accessible auth token from page context

### Extracting Text Content

For text (not images), you CAN extract directly without downloading:

```
1. Click presentation in Studio panel → expand to show slide descriptions
2. Click pencil icon (✏️ 修改) → shows text descriptions of each slide
3. Use read_page or get_page_text to capture all descriptions
4. Or use JavaScript:
   document.querySelectorAll('[data-slide-description]')
```

This gives you the text content NotebookLM used to generate each slide, which
you can repurpose for other formats.

### Other Studio Outputs

The same download pattern works for all Studio-generated content:
- **Audio overviews** (播客): Click entry → play or download
- **Mind maps** (思维导图): View or download as image
- **Reports** (报告): View or download as text
- **Flashcards** (闪卡): View in browser
- **Info graphics** (信息图): View or download as image

---

## Visual QA

After getting the PPTX file into the workspace, verify visual quality:

```bash
# Convert to PDF
python mnt/.claude/skills/pptx/scripts/office/soffice.py \
  --headless --convert-to pdf presentation.pptx

# Convert to images
pdftoppm -jpeg -r 150 presentation.pdf slide

# Inspect each slide
ls slide-*.jpg
```

Then use the Read tool to visually inspect each slide image. Check for:
- Text cutoff at edges
- Overlapping elements
- Low contrast text
- Missing content
- Layout inconsistencies

If issues found → go back to NotebookLM's modify mode and fix them.

---

## Common Pitfalls

### UI Navigation

1. **Don't click too fast.** NotebookLM's UI is React-based with animations.
   Always wait 1-2 seconds after clicking and screenshot before the next action.

2. **Button identification.** Many buttons have no visible text labels. Use
   `read_page(filter: "interactive")` or JavaScript to enumerate buttons and
   find the right one by text content or aria-label.

3. **Scroll the Studio panel separately.** The right sidebar scrolls
   independently from the main chat area. Target coordinates within the Studio
   panel for scrolling.

4. **Dialog buttons are unlabeled.** The custom presentation dialog's submit
   button may appear empty in accessibility tree. Use JavaScript to find
   buttons by `textContent` matching "生成".

### Content Quality

5. **Always use "演示用幻灯片" mode**, not "详细演示文稿". The latter produces
   text-heavy slides that look like documents, not presentations.

6. **Exported slides are images.** Every slide in the downloaded PPTX is a
   single full-page image — there is no editable text in PowerPoint. Plan
   accordingly: do all text editing in NotebookLM's modify mode BEFORE
   downloading.

7. **10K character prompt limit.** For complex decks, prioritize the most
   important slides in your prompt. You can always add/modify slides later.

### Download and File Handling

8. **File downloads go to Mac, not VM.** Always ask the user to transfer the
   file after download. This is the one manual step in the workflow.

9. **Multiple downloads create numbered files.** If the user downloads multiple
   times, files appear as `name.pptx`, `name (1).pptx`, etc. in Downloads.

10. **File size is large.** NotebookLM's image-based PPTX files are typically
    10-25MB for 12 slides (each slide is a high-res rendered image).

### ⚠️ NOTEBOOKLM CLI — Critical Limitation

The NotebookLM CLI (`notebooklm-py`) does **NOT** have an `upload` command. 
Attempting `notebooklm upload <notebook-id> <file>` returns:
```
Error: No such command 'upload'.
```

The CLI only supports: `login`, `use`, `status`, `clear`, `doctor`, `list`, `create`, `ask`.

**If you need to analyze a file through NotebookLM:**
- You MUST upload the source file via the browser UI (Chrome MCP automation)
- There is no CLI equivalent for `upload`

**Alternative for file analysis (faster, recommended):**
- Use Gemini API directly (Gemini 2.5 Flash) with a structured 6-dimension prompt
- See `obsidian-knowledge-forge` skill for the Gemini API pipeline
- This approach is faster (100s for 5 files), more reliable, and supports batching

---

## Automation Checklist

| Step | Automatable? | Tool |
|------|-------------|------|
| Navigate to NotebookLM | Yes | Chrome MCP navigate |
| Open custom presentation dialog | Yes | Chrome MCP click |
| Fill prompt and generate | Yes | Chrome MCP type + click |
| Wait for generation | Yes | Chrome MCP screenshot polling |
| Modify slides | Yes | Chrome MCP click + type |
| Download PPTX/PDF | Partial | Chrome MCP triggers download, user transfers file |
| Extract text descriptions | Yes | Chrome MCP read_page / JS |
| Visual QA | Yes | LibreOffice + pdftoppm + Read tool |

## 何时用

- 需要基于资料快速生成演示
- 客户/团队培训、提案、路演
- 已有 PDF/文档需要转成幻灯片

## 输入

| 字段 | 说明 |
|---|---|
| 主题/目标 | 演示目的与受众 |
| 资料 | 文档/链接/数据 |
| 篇幅 | 页数/时长 |
| 品牌 | 模板/配色/logo |

## 输出

- 演示大纲 + 每页要点
- 引用来源清单
- 需人工补充的图表/案例

## 合规与边界

- 引用来源，避免版权材料；客户数据脱敏。
- 不编造数据/案例；AI 生成内容需人工复核。
- 保险/金融内容遵守广告与披露规则。

## 相关技能

- `internal-comms`：文字材料
- `seminar-webinar-planning`：讲座课件
- `agency-xhs-specialist`：社媒内容
