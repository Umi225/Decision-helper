import {
  DecisionInput,
  MatchedBias,
  ScoringResult,
  DecisionReport,
  FramingCheck,
  ScoringMatrix,
  SimplifiedReport,
} from './types'
import { matchBiases } from './biasMatcher'
import { calculateScores } from './scoringEngine'

function buildFramingCheck(input: DecisionInput): FramingCheck {
  const optionNames = input.options.map((o) => o.name).join('、')
  return {
    gainFrame: `在 ${optionNames} 之间做选择，如果一切顺利，可能带来新的机会、成长和积极结果。`,
    lossFrame: `在 ${optionNames} 之间做选择，如果不选它，你可能会错过某些机会或资源，或在情况变差时面临负面后果。`,
    neutralFrame: `这是一个需要在 ${optionNames} 之间比较收益、成本、风险和可逆性的选择。`,
    reflectionQuestion:
      '如果同一个决定被换一种说法呈现，你的偏好会发生变化吗？',
  }
}

function buildComparisonFindings(input: DecisionInput, scoring: ScoringResult): string[] {
  const findings: string[] = []
  const { rankedOptions } = scoring

  if (rankedOptions.length < 2) {
    findings.push('只录入了一个方案的评分，比较范围有限。')
    return findings
  }

  const top = rankedOptions[0]
  const second = rankedOptions[1]

  findings.push(
    `加权分数显示当前领先方案有一定优势，但差距可能更多反映了你设定的权重，而非该方案的绝对优越性。`
  )

  const topBreakdown = top.breakdown
  const secondBreakdown = second.breakdown

  for (let i = 0; i < topBreakdown.length; i++) {
    const t = topBreakdown[i]
    const s = secondBreakdown[i]
    if (t.weight >= 7 && t.rawScore > s.rawScore + 2) {
      findings.push(
        `在高优先级维度「${t.criterionLabel}」上，领先方案得分明显更高。`
      )
    }
    if (t.weight >= 7 && t.rawScore < s.rawScore - 2) {
      findings.push(
        `在高优先级维度「${t.criterionLabel}」上，领先方案得分明显更低——这可能是一个隐藏的弱点。`
      )
    }
  }

  if (Math.abs(top.totalWeightedScore - second.totalWeightedScore) < 10) {
    findings.push('前两个方案的加权分数非常接近，权重或评分的微小变化就可能改变排序。')
  }

  return findings
}

function buildMissingInformation(input: DecisionInput): string[] {
  const missing: string[] = []

  if (!input.background.includes('timeline') && !input.background.includes('time') && !input.background.includes('时间') && !input.background.includes('期限')) {
    missing.push('时间线：这个决定最晚什么时候必须做出？如果推迟会发生什么？')
  }
  if (!input.background.includes('alternatives') && input.options.length <= 2) {
    missing.push('是否还有其他合理选项没有列出，包括"暂时什么都不做"？')
  }
  if (!input.biggestRisk.includes('data') && !input.biggestRisk.includes('evidence') && !input.biggestRisk.includes('数据') && !input.biggestRisk.includes('证据')) {
    missing.push('有哪些具体的数据或证据能够让你显著增加对某个方向的信心？')
  }
  if (input.reversibility === 'irreversible') {
    missing.push('由于这个决定基本不可逆，在行动前再多收集一条信息的成本是多少？')
  }

  return missing
}

function buildFollowUpQuestions(input: DecisionInput, biases: MatchedBias[]): string[] {
  const questions: string[] = []

  for (const b of biases.slice(0, 3)) {
    questions.push(`【${b.bias_name}】${b.check_question}`)
  }

  questions.push('在接下来的 48 小时内，你能做的最小实验或询问是什么，用来降低不确定性？')
  questions.push('你信任的人中，有谁与你的当前倾向不同？他们会怎么说？')

  return questions
}

function buildConditionalRecommendations(
  input: DecisionInput,
  scoring: ScoringResult,
  biases: MatchedBias[]
): string[] {
  const recs: string[] = []
  const { rankedOptions } = scoring

  const topOption = rankedOptions[0]
  const topName = input.options.find((o) => o.id === topOption?.optionId)?.name ?? '当前领先的方案'
  const secondName = input.options.find((o) => o.id === rankedOptions[1]?.optionId)?.name ?? '另一个方案'

  const highSeverityBiases = biases.filter((b) => b.severity === 'high')

  if (input.keyInterests.includes('long-term benefit') && topOption) {
    recs.push(`如果你最重视长期成长，${topName} 可能更合适。`)
  }
  if (input.keyInterests.includes('safety') && rankedOptions.length > 1) {
    recs.push(`如果你最重视短期安全和稳定，${secondName} 可能更稳妥。`)
  }
  if (highSeverityBiases.length > 0) {
    recs.push(`如果「${highSeverityBiases[0].bias_name}」等关键偏差信号仍未得到回应，暂时不建议立刻做最终决定。`)
  }
  if (input.reversibility === 'irreversible') {
    recs.push('由于这个决定基本不可逆，建议至少等到一个主要不确定性被澄清后再决定。')
  }

  recs.push('如果关键缺失信息还没有确认，暂时不建议立刻做最终决定。')

  return recs
}

function buildErrorCostReduction(input: DecisionInput): string[] {
  const plan: string[] = []

  if (input.reversibility === 'easy to reverse') {
    plan.push('设定一个 2 周后的复盘日期。由于这个决定容易反悔，主要成本是时间，而非永久性损失。')
  } else if (input.reversibility === 'hard to reverse') {
    plan.push('在完全承诺之前，尝试协商一个试用期或有条件的承诺。')
    plan.push('找出这个决定的"最小可行版本"，即使只执行一部分也能获得有用信息。')
  } else {
    plan.push('将最终决定推迟至少 24 小时，让情绪平复。')
    plan.push('现在就写下你的推理过程，明天重新读一遍再行动。')
  }

  plan.push('请一位你信任的人对你偏好的方案扮演"魔鬼代言人"，提出反对意见。')

  return plan
}

export function generateReport(
  input: DecisionInput,
  matchedBiases: MatchedBias[],
  scoringResult: ScoringResult
): DecisionReport {
  const framingCheck = buildFramingCheck(input)
  const comparisonFindings = buildComparisonFindings(input, scoringResult)
  const missingInformation = buildMissingInformation(input)
  const suggestedFollowUpQuestions = buildFollowUpQuestions(input, matchedBiases)
  const conditionalRecommendations = buildConditionalRecommendations(input, scoringResult, matchedBiases)
  const errorCostReductionPlan = buildErrorCostReduction(input)

  // Enrich option scores with names
  const enrichedOptionScores = scoringResult.optionScores.map((os) => ({
    ...os,
    optionName: input.options.find((o) => o.id === os.optionId)?.name ?? os.optionId,
  }))
  const enrichedRanked = scoringResult.rankedOptions.map((os) => ({
    ...os,
    optionName: input.options.find((o) => o.id === os.optionId)?.name ?? os.optionId,
  }))

  return {
    mode: 'one_shot',
    decisionProblem: input.decisionTitle,
    availableOptions: input.options,
    intuitivePreference: input.intuitivePreference,
    keyInterests: input.keyInterests,
    matchedBiases,
    framingCheck,
    scoringResult: {
      ...scoringResult,
      optionScores: enrichedOptionScores,
      rankedOptions: enrichedRanked,
    },
    comparisonFindings,
    missingInformation,
    suggestedFollowUpQuestions,
    conditionalRecommendations,
    errorCostReductionPlan,
    reflectionQuestion24h: '如果 24 小时后你以 fresh eyes 重新审视这个决定，第一件事想验证或重新考虑的是什么？',
    generatedAt: new Date().toISOString(),
  }
}

const INTEREST_LABELS: Record<string, string> = {
  money: '金钱成本',
  growth: '成长机会',
  safety: '安全性',
  time: '时间成本',
  'emotional stability': '情绪稳定',
  'long-term benefit': '长期收益',
  reversibility: '可逆性',
  'relationship impact': '关系影响',
}

export function reportToMarkdown(report: DecisionReport): string {
  const lines: string[] = []

  lines.push(`# 决策分析报告`)
  lines.push(``)
  lines.push(`**生成时间：** ${new Date(report.generatedAt).toLocaleString('zh-CN')}`)
  lines.push(``)
  lines.push(`## 决策问题`)
  lines.push(report.decisionProblem)
  lines.push(``)
  lines.push(`## 可选方案`)
  report.availableOptions.forEach((o) => {
    lines.push(`- **${o.name}**：${o.description}`)
  })
  lines.push(``)
  lines.push(`## 当前直觉倾向`)
  lines.push(report.intuitivePreference)
  lines.push(``)
  lines.push(`## 关键利益标准`)
  lines.push(report.keyInterests.map((k) => INTEREST_LABELS[k] ?? k).join('、') || '未指定')
  lines.push(``)
  lines.push(`## 可能的认知偏差信号`)
  report.matchedBiases.forEach((b) => {
    const sev = b.severity === 'high' ? '高' : b.severity === 'medium' ? '中' : '低'
    lines.push(`### ${b.bias_name}（严重度：${sev}）`)
    lines.push(`- **来源：** ${b.source}`)
    lines.push(`- **为什么可能相关：** ${b.why_it_may_apply}`)
    lines.push(`- **自查问题：** ${b.check_question}`)
    lines.push(`- **建议干预：** ${b.intervention}`)
    lines.push(``)
  })
  lines.push(`## 三重框架检查`)
  lines.push(`- **收益框架：** ${report.framingCheck.gainFrame}`)
  lines.push(`- **损失框架：** ${report.framingCheck.lossFrame}`)
  lines.push(`- **中性框架：** ${report.framingCheck.neutralFrame}`)
  lines.push(`- **反思问题：** ${report.framingCheck.reflectionQuestion}`)
  lines.push(``)
  lines.push(`## 评分结果摘要`)
  report.scoringResult.rankedOptions.forEach((o, idx) => {
    lines.push(`${idx + 1}. **${o.optionName}** — 综合分：${o.totalWeightedScore.toFixed(1)} / ${o.maxPossibleScore.toFixed(1)}（${o.normalizedScore.toFixed(0)}%）`)
  })
  lines.push(``)
  lines.push(`## 关键比较发现`)
  report.comparisonFindings.forEach((f) => lines.push(`- ${f}`))
  lines.push(``)
  lines.push(`## 仍然缺失的信息`)
  report.missingInformation.forEach((m) => lines.push(`- ${m}`))
  lines.push(``)
  lines.push(`## 建议补充的问题`)
  report.suggestedFollowUpQuestions.forEach((q, i) => lines.push(`${i + 1}. ${q}`))
  lines.push(``)
  lines.push(`## 条件性建议`)
  report.conditionalRecommendations.forEach((r) => lines.push(`- ${r}`))
  lines.push(``)
  lines.push(`## 降低错误成本的下一步行动`)
  report.errorCostReductionPlan.forEach((p) => lines.push(`- ${p}`))
  lines.push(``)
  lines.push(`## 24 小时冷静问题`)
  lines.push(report.reflectionQuestion24h)
  lines.push(``)

  return lines.join('\n')
}

// Build a default scoring matrix automatically from options
// so users don't have to manually score each option
function buildDefaultMatrix(input: DecisionInput): ScoringMatrix {
  const criteria = [
    { id: 'long_term_benefit', label: '长期收益', weight: 5 },
    { id: 'cost', label: '成本 / 补偿', weight: 5 },
    { id: 'safety', label: '安全性', weight: 5 },
    { id: 'emotional_cost', label: '情绪成本', weight: 5 },
    { id: 'reversibility', label: '可逆性', weight: 5 },
  ]

  const scores = input.options.flatMap((opt) =>
    criteria.map((c) => ({
      optionId: opt.id,
      criterionId: c.id,
      score: 5,
    }))
  )

  return { criteria, scores }
}

// Unified entry point for decision analysis.
// Simplified fallback that returns the new report structure.
export function analyzeDecision(input: DecisionInput): SimplifiedReport {
  const matrix = buildDefaultMatrix(input)
  const biases = matchBiases(input)
  const scoringResult = calculateScores(matrix)
  const fullReport = generateReport(input, biases, scoringResult)
  return toSimplifiedReport(fullReport, input)
}

function toSimplifiedReport(
  report: DecisionReport,
  input: DecisionInput
): SimplifiedReport {
  const topOption = report.scoringResult.rankedOptions[0]
  const highSeverityBiases = report.matchedBiases.filter((b) => b.severity === 'high')

  // Determine recommendation strength based on gap and bias severity
  let recommendationStrength: 'strong' | 'moderate' | 'weak' = 'weak'
  let recommendationSummary = ''
  const recommendationReasons: string[] = []

  if (highSeverityBiases.length > 0 && topOption) {
    recommendationStrength = 'weak'
    recommendationSummary = `建议暂缓决定，先处理「${highSeverityBiases[0].bias_name}」等关键偏差信号后再做判断。`
    recommendationReasons.push(`检测到高风险快思考信号：${highSeverityBiases[0].bias_name}`)
    recommendationReasons.push('在偏差未得到充分审视前，贸然决定的风险较高')
  } else if (topOption && report.scoringResult.rankedOptions.length >= 2) {
    const second = report.scoringResult.rankedOptions[1]
    const gap = topOption.totalWeightedScore - (second?.totalWeightedScore ?? 0)
    const topName = topOption.optionName

    if (gap < 10) {
      recommendationStrength = 'weak'
      recommendationSummary = '各方案差距不大，建议优先澄清缺失信息后再做决定。'
      recommendationReasons.push('各方案加权分数接近，没有明显领先者')
      recommendationReasons.push('权重或评分的微小变化可能改变排序')
    } else {
      recommendationStrength = 'moderate'
      recommendationSummary = `当前分析倾向于「${topName}」，但请再检查是否有遗漏的关键信息。`
      recommendationReasons.push(`「${topName}」在加权评分中领先`)
      recommendationReasons.push('推荐仍具条件性，建议结合慢思考校正后再确认')
    }
  } else {
    recommendationStrength = 'weak'
    recommendationSummary = '信息尚不充分，建议先补充更多背景后再做判断。'
    recommendationReasons.push('当前输入缺少足够的比较维度')
    recommendationReasons.push('补充更多信息后可获得更可靠的倾向建议')
  }

  // fastThinkingRisks from matched biases
  const fastThinkingRisks = report.matchedBiases.slice(0, 3).map((b) => ({
    biasName: b.bias_name,
    explanation: b.why_it_may_apply,
  }))

  // slowThinkingCorrection
  const slowThinkingCorrection =
    report.comparisonFindings[0] ??
    `如果剥离情绪和直觉，当前评分领先的方案「${topOption?.optionName ?? '未知'}」更符合核心目标，但仍需验证关键假设。`

  // reverseCondition
  const reverseCondition =
    report.conditionalRecommendations[0] ??
    '如果关键假设被证伪，或出现与当前分析矛盾的新信息，应重新评估推荐方案。'

  // optionComparisons
  const optionComparisons = report.availableOptions.map((opt) => {
    const score = report.scoringResult.optionScores.find(
      (os) => os.optionId === opt.id
    )
    const pros =
      score?.breakdown
        .filter((b) => b.rawScore >= 7)
        .map((b) => b.criterionLabel)
        .join('、') || '无明显突出优势'
    const risks =
      score?.breakdown
        .filter((b) => b.rawScore <= 3)
        .map((b) => b.criterionLabel)
        .join('、') || '未发现明显短板'
    return {
      option: opt.name,
      advantage: `主要优势：${pros}`,
      risk: `主要风险：${risks}`,
    }
  })

  // aiRiskNotice
  const aiRiskNotice =
    '本建议只基于用户当前输入生成；AI 不掌握真实外部信息；用户需要自行核验关键事实；该建议不能替代最终决定。' +
    (report.missingInformation.length > 0
      ? ` 缺少的关键信息：${report.missingInformation.join('；')}。`
      : '')

  // nextActions (verification steps)
  const nextActions =
    report.errorCostReductionPlan.slice(0, 2).concat(
      report.missingInformation.slice(0, 1)
    ) || ['给自己 24 小时冷静期后再重新审视这个决定。']

  return {
    recommendedOption: topOption?.optionName ?? input.options[0]?.name ?? '',
    recommendationStrength,
    recommendationSummary,
    recommendationReasons,
    fastThinkingRisks,
    slowThinkingCorrection,
    reverseCondition,
    optionComparisons,
    aiRiskNotice,
    nextActions,
  }
}

// Markdown export for simplified report
export function simplifiedReportToMarkdown(report: SimplifiedReport): string {
  const lines: string[] = []

  const strengthMap: Record<string, string> = {
    strong: '较强',
    moderate: '中等',
    weak: '较弱',
  }

  lines.push(`# AI 偏差校正后的倾向建议`)
  lines.push(``)
  lines.push(`## AI 倾向推荐`)
  lines.push(`基于当前信息，AI 倾向推荐：${report.recommendedOption}`)
  lines.push(``)
  lines.push(`## 推荐强度`)
  lines.push(strengthMap[report.recommendationStrength] || report.recommendationStrength)
  lines.push(``)
  lines.push(`## 为什么这样推荐`)
  lines.push(report.recommendationSummary)
  lines.push(``)
  if (report.recommendationReasons.length > 0) {
    report.recommendationReasons.forEach((r, i) => {
      lines.push(`${i + 1}. ${r}`)
    })
    lines.push(``)
  }
  lines.push(`## 快思考风险`)
  if (report.fastThinkingRisks.length > 0) {
    report.fastThinkingRisks.forEach((risk) => {
      lines.push(`### ${risk.biasName}`)
      lines.push(risk.explanation)
      lines.push(``)
    })
  } else {
    lines.push('当前信息不足以识别明显的快思考风险。')
    lines.push(``)
  }
  lines.push(`## 慢思考校正`)
  lines.push(report.slowThinkingCorrection)
  lines.push(``)
  lines.push(`## 什么情况下应反选`)
  lines.push(report.reverseCondition)
  lines.push(``)
  lines.push(`## 各方案简短比较`)
  report.optionComparisons.forEach((o) => {
    lines.push(`### ${o.option}`)
    lines.push(`- 优势：${o.advantage}`)
    lines.push(`- 风险：${o.risk}`)
    lines.push(``)
  })
  lines.push(`## AI 风险提示`)
  lines.push(report.aiRiskNotice)
  lines.push(``)
  lines.push(`## 下一步核验`)
  report.nextActions.forEach((s, i) => {
    lines.push(`${i + 1}. ${s}`)
  })

  return lines.join('\n')
}
