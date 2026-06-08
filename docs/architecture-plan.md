# Architecture Plan（架构规划）

## 1. 概述

本文档定义 Decision Bias Checker 的架构原则、当前 MVP 的技术决策，以及向未来 interactive mode 扩展的路径。

核心原则：**MVP 逻辑可扩展，不写死在 UI 组件中。**

---

## 2. 当前 MVP 模式

**Current MVP mode: one-shot report generation.**

用户一次性输入决策信息，系统一次性生成完整报告。不做多轮交互、不做动态追问、不要求用户回答后继续。

Workflow:

1. User fills in decision information once.
2. User clicks Generate Report.
3. System analyzes user input, keyword signals, semantic weak signals, key interests, reversibility, and scoring matrix.
4. System generates a complete structured report in one pass.
5. The report includes diagnostic questions and interventions, but does not require user replies.

---

## 3. 未来 Interactive Mode（不在当前 MVP）

**Future mode: interactive decision coaching.**

> **重要说明：interactive mode is not part of the current MVP。** 以下为未来可能的扩展方向，当前所有开发工作均围绕 one-shot MVP 展开。

### Potential future workflow

1. User enters an initial decision problem.
2. System runs initial bias detection.
3. System identifies missing information.
4. System generates 2-3 follow-up questions.
5. User answers.
6. System updates matched biases, severity, and recommendations.
7. System generates a refined decision report.

### 为什么先不做 interactive mode

- MVP 的核心目标是验证"一次性输入能否产生有价值的偏差检查"
- 交互逻辑会显著增加前端状态管理和 AI prompt 工程的复杂度
- 如果 one-shot 报告无法让用户觉得有用，interactive mode 再多轮也无意义

---

## 4. 模块化 Decision Engine（前端开发原则）

**不要把偏差识别、评分计算、报告生成逻辑直接写死在 React 组件里。**

页面组件只负责：

- 收集用户输入
- 调用 decisionEngine
- 展示报告结果
- 保存 localStorage
- 复制报告

### 建议的模块结构

后续开发时应在 `src/lib/decisionEngine/` 下创建：

```
src/lib/decisionEngine/
├── types.ts
├── biasMatcher.ts
├── scoringEngine.ts
└── reportGenerator.ts
```

#### types.ts

定义核心数据结构：

- `DecisionInput`：用户输入的完整决策信息
- `DecisionOption`：单个选项的定义
- `Criterion`：评判维度
- `MatchedBias`：匹配到的认知偏差（含预留交互字段）
- `ScoringMatrix`：评分矩阵
- `ScoringResult`：评分计算结果
- `DecisionReport`：最终报告（含预留交互字段）

#### biasMatcher.ts

负责基于用户输入生成 matched biases：

- 关键词规则匹配（keyword signals）
- 语义弱信号检测（semantic weak signals）
- 默认自检项生成（default self-check）
- 输出 `MatchedBias[]`

**注意**：当前 MVP 中，biasMatcher 只跑一次。未来 interactive mode 中可能被重复调用以更新匹配结果。

#### scoringEngine.ts

负责评分计算：

- 根据用户权重和方案得分计算加权总分
- 输出 `ScoringResult`
- 支持识别"在最重要维度上表现最好的选项"、"存在致命缺陷的选项"等

#### reportGenerator.ts

负责报告生成：

- 接收 `DecisionInput`、`MatchedBias[]`、`ScoringResult`
- 生成 one-shot structured report
- 输出 `DecisionReport`
- 当前通过调用 AI API 生成；未来可扩展为支持模板渲染

### 组件与引擎的边界

| 职责 | 页面组件 | decisionEngine |
|------|---------|----------------|
| 收集用户输入 | ✅ | ❌ |
| 表单验证 | ✅ | ❌ |
| 偏差识别逻辑 | ❌ | ✅ |
| 评分计算 | ❌ | ✅ |
| 报告生成 | ❌ | ✅ |
| 展示报告 | ✅ | ❌ |
| localStorage 读写 | ✅ | ❌ |
| 复制/导出报告 | ✅ | ❌ |

---

## 5. 为未来交互模式预留的字段

以下字段在当前 MVP 中即可定义，但只作为报告内容展示，不触发交互逻辑。

### MatchedBias 预留字段

```typescript
interface MatchedBias {
  bias_name: string;
  why_it_may_apply: string;
  severity: 'low' | 'medium' | 'high';
  check_question: string;
  intervention: string;

  // 以下为预留字段，用于未来 interactive mode
  needs_follow_up: boolean;        // 当前 MVP：仅用于报告中提示"需要补充信息"
  follow_up_question?: string;     // 当前 MVP：仅显示为反思问题，不启动交互流程
  source: 'keyword' | 'semantic_signal' | 'self_check';  // 匹配来源，便于调试和迭代
  confidence_note: string;         // 对匹配置信度的说明
}
```

### DecisionReport 预留字段

```typescript
interface DecisionReport {
  // ... 现有报告内容 ...

  // 以下为预留字段，用于未来 interactive mode
  mode: 'one_shot' | 'interactive';  // 当前 MVP 固定为 'one_shot'
  missing_information: string[];     // 当前 MVP：作为报告模块展示
  suggested_follow_up_questions: string[];  // 当前 MVP：作为报告模块展示，不要求用户回答后继续
}
```

### 当前 MVP 中的使用方式

- `mode`：固定为 `'one_shot'`，未来交互模式切换为 `'interactive'`
- `needs_follow_up`：仅用于报告中以视觉方式标注"此偏差建议进一步反思"
- `follow_up_question`：作为报告中的"24小时反思问题"或"补充思考"展示
- `suggested_follow_up_questions`：作为报告的一个独立模块展示，用户可阅读但无需回答
- `source`：用于 AI 生成时的内部标注，帮助开发者迭代规则质量
- `confidence_note`：帮助用户理解"为什么系统认为我可能存在这个偏差"

---

## 6. One-shot MVP 与 Interactive Mode 的关系

**One-shot MVP is the foundation of future interactive mode.**

### One-shot version validates

1. **产品价值验证**：一次用户输入能否产生有用的偏差检查？
2. **报告结构验证**：报告格式是否易于理解和使用？
3. **框架价值验证**：用户是否觉得这个决策框架对自己有帮助？

### Interactive version may later improve

1. **偏差检测准确度**：通过追问补充信息，减少误判和漏判
2. **严重程度判断质量**：更多上下文帮助更准确地评估 severity
3. **干预措施个性化**：根据用户回答调整干预建议的针对性
4. **缺失信息完整性**：通过交互引导用户补充原本遗漏的关键信息

### 演进路径

```
Phase 1 (MVP): One-shot report generation
    ↓ 验证报告有用、结构合理
Phase 2 (v1.x): 保留 one-shot，增加 optional follow-up
    ↓ 用户可选择回答反思问题后生成 refined report
Phase 3 (v2.x): Full interactive coaching mode
    ↓ 完整的对话式决策辅导
```

---

## 7. 技术栈与约束

- 前端框架：React（建议）
- 状态管理：Zustand 或 React Context（轻量即可）
- AI 调用：前端直接调用 Claude API 或封装为云函数
- 存储：localStorage 即可，无需后端数据库
- 部署：任意静态托管（Vercel / Cloudflare Pages / GitHub Pages）

---

## 8. 扩展性检查清单

新增功能前请检查：

- [ ] 偏差识别逻辑是否放在 `biasMatcher.ts` 中，而非组件内？
- [ ] 评分计算是否放在 `scoringEngine.ts` 中，而非组件内？
- [ ] 报告生成是否放在 `reportGenerator.ts` 中，而非组件内？
- [ ] 新增字段是否已同步到 `types.ts`？
- [ ] 新增字段是否已同步到 `report_template.md`？
- [ ] 当前实现是否假设了 interactive mode 的存在？（MVP 阶段应避免）
