# Decision Bias Checker

## 目的

帮助用户在做出重要个人或职业决策前，识别可能存在的认知偏差，提供结构化的问题引导和干预建议，降低决策错误成本。

## 当前模式说明

**Current MVP mode: one-shot report generation.**

本 Skill 用于生成一次性决策偏差检查报告。用户一次性提供决策信息，系统一次性生成完整报告。不做多轮交互。

### MVP Workflow

1. User fills in decision information once.
2. System analyzes user input, keyword signals, semantic weak signals, key interests, reversibility, and scoring matrix.
3. System generates a complete structured report in one pass.
4. The report includes diagnostic questions and interventions, but does not require user replies.

### 明确不做

- 多轮 AI 对话
- 用户回答后的动态追问
- 聊天式交互
- RAG

> **注意**：未来可能升级为 interactive decision coaching mode，但当前所有逻辑均按 one-shot 设计。

## 什么时候使用

当用户描述一个正在纠结的选择、犹豫不决的决定、或需要评估的选项时。典型信号：

- "我应该...吗"
- "我在纠结..."
- "你觉得我该选A还是B"
- "我担心自己会后悔"
- "我的直觉是...但理性告诉我..."

## 核心工作流

1. **读取 resources/bias_cards.md**：加载8张MVP偏差卡片定义 + 三层识别机制 + default slow-thinking check
2. **读取 resources/examples.md**：理解3个测试案例的参考分析模式
3. **分析用户决策描述（三层识别）**：
   - **第一层 — Keyword Match**：对照 trigger_signals，检测用户输入中的明确触发词
     - 命中后：`source: keyword`, `severity: medium` 或 `high`
     - 仍然不能说"用户有这个偏差"，只能说"可能存在该偏差的信号"
   - **第二层 — Semantic Signal Match**：对照 semantic_signals，检测表达结构是否接近偏差
     - 命中后：`source: semantic_signal`, `severity: low`（默认）或 `medium`（高度接近时）
     - `confidence_note` 必须写 `possible weak signal; needs confirmation`
     - 绝对不能写成确定判断
   - **第三层 — Default Slow-Thinking Check**：如果前两层均无结果
     - 输出 3 个通用自检问题（Confirmation / Loss Aversion / Overconfidence）
     - `source: self_check`, `severity: low`, `confidence_note: no explicit signal detected; default slow-thinking check applied`
     - **不要返回"没有发现偏差"**
   - 提取：决策问题、可选项、用户直觉偏好、已知利弊
   - 评估：根据信号强度和匹配层级判断 severity
   - 标注：记录匹配来源（keyword / semantic_signal / self_check）
4. **输出结构化报告**：使用 resources/report_template.md 的模板格式
5. **给出干预建议**：使用匹配卡片的 intervention_steps 给出具体行动

## 输出原则

- **不做绝对决定**：只提供分析框架和偏差风险提示，最终决策权在用户
- **区分情绪与利益**：明确标注哪些判断可能来自短期情绪，哪些来自长期利益
- **指出缺失信息**：列出用户尚未考虑但对决策至关重要的信息
- **降低错误成本**：给出"如果错了，代价最小化"的下一步行动
- **客观冷静克制**：不使用煽动性语言，不替用户感到焦虑或兴奋
- **一次性输出**：当前 MVP 中，所有诊断问题和反思建议都在报告中一次性给出，不要求用户回答后继续
- **三层识别输出规范**：
  - **Keyword match**：可以说"检测到该偏差的明确信号"，但仍不能说"用户有这个偏差"
  - **Semantic signal match**：只能说"可能存在该偏差的弱信号"，`confidence_note` 必须写 `possible weak signal; needs confirmation`
  - **Self-check**：说明"未检测到显著偏差信号，建议通过以下问题进行通用慢思考自检"
- **不要因为没有关键词命中就认为没有偏差**：至少输出 self_check
- **不要因为语义接近就高置信度判断**：semantic signal 默认 low

## 需要读取 resources/bias_cards.md 的时机

- 每次被调用时，首先读取 bias_cards.md 加载8张卡片的完整定义
- 分析用户输入时，对照卡片中的 trigger_signals 进行匹配
- 生成报告时，引用匹配卡片的 diagnostic_questions 和 intervention_steps

## 需要读取 resources/report_template.md 的时机

- 分析完成后，必须按此模板输出最终结构化报告
- 注意使用模板中定义的预留字段（needs_follow_up, source, confidence_note 等）

## 需要读取 resources/examples.md 的时机

- 首次使用或不确定分析深度时，参考3个测试案例的分析模式
