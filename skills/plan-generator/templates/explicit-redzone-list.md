# L1-6 显性雷区清单模板(独立)

> 内容已在 data-debrief-checkpoints.md 中提供完整版本(在文末)。
> 此文件作为单独引用入口,确保 plan-generator 在生成 L1-6 时能直接 view。

---

## 引用方式

`plan-generator` 在生成 L1-6 时,应当:

1. **先看代理人的设计输入档案**:
   - `compliance_triggers` 列表 → 哪些合规规则要触发
   - `risks.persona` 中的 R3-05 等风险标签 → 哪些个性化雷区要加入
   - `agent_context.history_violations` → 历史封号或违规记录(如有)

2. **加载具体合规规则**:
   - 通用规则:`xhs-platform-seven-nos.md`(所有代理人)
   - IUL 触发:`iul-compliance-checklist.md`
   - 政治触发:`political-content-filter.md`
   - 跨州触发:`multi-state-license-rules.md`
   - 客户故事:`client-story-anonymization-rules.md`
   - F0/F4 触发:`soft-content-boundary-rules.md`

3. **整合为代理人个性化清单**:
   - 不是把所有规则文档复制
   - 是基于该代理人**实际触发的规则**,提炼出 5-10 条具体可执行的雷区
   - 包含每条雷区的"应对话术"

---

## 输出结构

```markdown
## L1-6 显性雷区清单 — 代理人 [代理人编号]

### A. 平台合规雷区(所有代理人通用)
1. [雷区 1]
2. [雷区 2]
...

### B. 个性化雷区(基于此代理人)
1. [雷区 1 - 触发原因 - 应对话术]
2. [雷区 2 - 触发原因 - 应对话术]
...

### C. 快速应对话术库
[5-10 个高频场景的标准应对]

### D. 自查 checklist
[每次发布前,代理人可以 5 秒过一遍的清单]
```

---

完整的示例(王姐版)见 `data-debrief-checkpoints.md` 文末。