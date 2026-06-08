# 结构化决策报告模板

## Report Meta（报告元信息）

| 字段 | 值 |
|------|-----|
| **mode** | `one_shot`（当前 MVP 固定为 one-shot） |
| **generated_at** | 生成时间 |
| **version** | 模板版本 |

---

## Decision Problem（决策问题）

用一句话清晰描述用户面临的核心决策。

---

## Available Options（可选项）

列出用户明确提到的所有选项，以及系统建议补充的隐含选项（如"都不选"、"延迟决定"）。

| 选项 | 用户描述的优势 | 用户描述的劣势 |
|------|--------------|--------------|
| 选项A | ... | ... |
| 选项B | ... | ... |
| 选项C（系统补充） | ... | ... |

---

## Current Intuitive Preference（当前直觉偏好）

总结用户当前的倾向，并标注该倾向可能受哪些短期情绪驱动。

> 用户直觉上倾向于 [选项X]，主要驱动因素可能是：
> - 短期情绪：[列出情绪因素]
> - 长期利益：[列出理性因素]
> - 注意：短期情绪和长期利益可能存在冲突

---

## Key Interests（核心利益）

列出用户在决策中最关心的3-5个维度（如收入增长、稳定性、成长性、生活质量、时间自由度等），并按重要性排序。

1. ...
2. ...
3. ...

---

## Possible Cognitive Biases（可能的认知偏差）

基于用户描述中的触发信号，匹配对应的偏差卡片。每张偏差需包含：

| 字段 | 说明 |
|------|------|
| **bias_name** | 偏差名称 |
| **why_it_may_apply** | 用户原话或行为模式，说明为什么这张卡片可能适用 |
| **severity** | low / medium / high。low = 轻微信号或信息不足（possible weak signal）；medium = 信号较明显；high = 强烈影响决策 |
| **source** | keyword / semantic_signal / self_check。标明匹配来源，便于用户理解判断依据 |
| **confidence_note** | 对匹配置信度的说明，例如"用户明确提到...因此匹配度较高"或"仅基于语义弱信号，建议自行验证" |
| **needs_follow_up** | boolean。当前 MVP 中仅用于报告中提示"此偏差建议进一步反思" |
| **follow_up_question** | 1-2 个关键诊断问题。当前 MVP 中作为反思问题展示，不要求用户回答后继续 |
| **intervention** | 对应卡片的 1-2 个核心干预步骤 |

**示例：**

| bias_name | why_it_may_apply | severity | source | confidence_note | needs_follow_up | follow_up_question | intervention |
|-----------|------------------|----------|--------|-----------------|-----------------|--------------------|--------------|
| Loss Aversion | 用户说"至少不能亏"，对损失的情绪反应明显强于收益 | high | keyword | 用户明确使用亏损相关措辞，匹配度高 | false | "如果今天没有任何持仓，从零开始评估，这个投资还值得做吗？" | 把"避免损失"重新表述为"追求收益"，观察选择是否改变 |
| Anchoring | 用户提到"对方开价15k"，但未提及独立估值 | low | keyword | 用户提供了具体数字，但未展示独立估值过程，仅为轻微信号 | true | "假设没有任何参考数字，你的独立估计范围是什么？" | 在听到任何数字前，先写下自己的估值范围 |
| Sunk Cost | 用户描述中隐含"已经投入了这么多"的情绪 | medium | semantic_signal | 基于语义情绪分析识别出沉没成本相关情绪，建议结合自检问题验证 | true | "如果这是你第一天接触这个项目，从零开始，你还会继续投入吗？" | 区分"过去投入"和"未来收益"，分别评估 |

---

## Default Slow-Thinking Check（默认慢思考检查）

> **触发条件**：当 keyword match 和 semantic signal match 均未检测到显著信号时，不返回"未发现偏差"，而是展示以下 3 个通用慢思考自查问题。

| 字段 | 内容 |
|------|------|
| **bias_name** | Self-Check: Confirmation Bias |
| **source** | self_check |
| **severity** | low |
| **confidence_note** | no explicit signal detected; default slow-thinking check applied |
| **check_question** | 有没有一个证据会推翻你现在的直觉选择？ |
| **intervention** | 主动列出3个可能证明你错了的证据；让持不同观点的人审核你的推理 |

| 字段 | 内容 |
|------|------|
| **bias_name** | Self-Check: Loss Aversion |
| **source** | self_check |
| **severity** | low |
| **confidence_note** | no explicit signal detected; default slow-thinking check applied |
| **check_question** | 你现在更害怕失去什么，还是更看重获得什么？ |
| **intervention** | 把"避免损失"重新表述为"追求收益"，观察选择是否改变；把单次决策看成长期组合中的一次 |

| 字段 | 内容 |
|------|------|
| **bias_name** | Self-Check: Overconfidence |
| **source** | self_check |
| **severity** | low |
| **confidence_note** | no explicit signal detected; default slow-thinking check applied |
| **check_question** | 你是否把理想情况当成了正常情况？ |
| **intervention** | 为预测设置"最乐观"、"最可能"、"最悲观"三种情景；参考同类案例的统计结果 |

---

## Possible Cognitive Biases — 输出原则

- **不要说"用户有某个偏差"** → 要说"可能存在某个偏差的信号"
- **Keyword match 可以给更高置信度** → `source: keyword`, `severity: medium` 或 `high`
- **Semantic signal match 默认低置信度** → `source: semantic_signal`, `severity: low`, `confidence_note: possible weak signal; needs confirmation`
- **Self-check 是无明显信号时的通用慢思考检查** → `source: self_check`, `severity: low`, 不针对特定偏差
- **不要因为没有关键词命中就认为没有偏差** → 至少输出 self_check
- **不要因为语义接近就高置信度判断** → semantic signal 默认 low
- **只列出有明确触发依据的偏差**，不要无中生有
- 对每个偏差标注 severity（low/medium/high）
- 对每个偏差标注 source（keyword / semantic_signal / self_check）
- 提供 confidence_note 帮助用户理解判断依据
- **低置信度原则**：对于 Anchoring 和 Halo，如果用户输入中没有明确数字或维度拆分，只能标记为 **possible weak signal (low)**，禁止直接说"你受到该偏差影响"

---

## Option Comparison（选项对比）

用简洁的 bullet points 总结各选项的核心优劣势，避免生成复杂大表格。

- **Option A**
  - 最强理由：...
  - 最大风险：...
- **Option B**
  - 最强理由：...
  - 最大风险：...
- **Option C（如有）**
  - 最强理由：...
  - 最大风险：...

**加权评分摘要（如用户已提供各维度评分）**

| 维度 | 权重 | 选项A | 选项B | 选项C |
|------|------|-------|-------|-------|
| 维度1 | 高 | ... | ... | ... |
| 维度2 | 中 | ... | ... | ... |

> 注意：评分矩阵保留给前端展示使用，报告正文以 bullet points 为主。

**关键发现：**
- 哪个选项在最重要的维度上表现最好？
- 哪个选项存在"致命缺陷"（在某一核心维度上完全不可接受）？
- 用户的直觉偏好是否与维度分析一致？如果不一致，偏差可能在哪里？

---

## Missing Information（缺失信息）

列出用户尚未获取但对决策至关重要的信息。每条需说明：为什么重要、如何获取、获取成本。

1. **[信息名称]**：为什么重要？如何获取？需要多长时间/成本？
2. **[信息名称]**：...

---

## Suggested Follow-up Questions（建议的追问 / 反思问题）

> **当前 MVP 说明**：此模块仅作为报告内容展示，不要求用户回答后继续。未来 interactive mode 中，这些问题可能成为动态追问的起点。

基于已匹配的偏差和缺失信息，生成 2-3 个最关键的问题。这些问题应该：
- 能帮助用户补充最关键的信息缺口
- 能验证某个 medium/high severity 的偏差是否真实存在
- 简洁（每个问题不超过两句话）

1. **[问题1]** — 关联偏差：[偏差名称] / 目的：验证或补充信息
2. **[问题2]** — 关联偏差：[偏差名称] / 目的：...
3. **[问题3]**（如有） — ...

---

## Conditional Recommendation（条件性建议）

**不替用户做决定**，而是给出"在X条件下选A，在Y条件下选B"的条件性建议。

> **如果** [条件1，如"你能接受6个月内收入下降30%"]，**那么** [选项X] 可能是更好的选择，因为 ...
>
> **如果** [条件2，如"稳定性是你的绝对优先项"]，**那么** [选项Y] 可能是更好的选择，因为 ...
>
> **如果** [条件3，如"你尚未获取上述缺失信息"]，**那么** 建议 **延迟决定**，直到 ...

---

## Error-Cost Reduction Plan（降低错误成本的行动）

无论用户最终选哪个选项，给出降低"如果选错了"的代价的具体行动。

1. **[行动1]**：为什么能降低错误成本？具体怎么做？
2. **[行动2]**：...
3. **[行动3]**：...

典型行动包括：
- 设置可逆性检查点（"先试3个月，保留回原状态的退路"）
- 设定止损线（"如果X发生，立即退出"）
- 信息收集计划（"在决定前必须确认的3件事"）
- 外部验证（"让2个信任的人审核你的推理"）

---

## 24-Hour Reflection Question（24小时反思问题）

留给用户在至少24小时后重新思考的一个问题。这个问题应该：
- 简短（一句话）
- 能戳中偏差的核心
- 如果用户在24小时后仍给出相同答案，说明决定更可靠

> **24小时后问自己：** [问题]
