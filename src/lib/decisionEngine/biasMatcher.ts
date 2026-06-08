import { DecisionInput, MatchedBias, Source, Severity } from './types'
import { biasCards } from '@/data/biasCards'

const SELF_CHECKS: MatchedBias[] = [
  {
    bias_id: 'self_check_confirmation',
    bias_name: '确认偏误 — 通用自查',
    why_it_may_apply:
      '未检测到明显信号，但值得自查：你是否只在寻找支持当前偏好的证据？',
    severity: 'low',
    check_question:
      '有没有任何证据能够推翻你当前的直觉选择？',
    intervention:
      '花 5 分钟写下 3 个你直觉选择可能是错的理由。',
    needs_follow_up: false,
    source: 'self_check',
    confidence_note: 'default slow-thinking check',
  },
  {
    bias_id: 'self_check_loss_aversion',
    bias_name: '损失厌恶 — 通用自查',
    why_it_may_apply:
      '未检测到明显信号，但值得自查：你对失去的恐惧是否压过了潜在收益？',
    severity: 'low',
    check_question:
      '你现在更害怕失去什么，还是更关注可能获得什么？',
    intervention:
      '试着只从收益角度重新描述这个决定：如果没有 downside，你会怎么选？',
    needs_follow_up: false,
    source: 'self_check',
    confidence_note: 'default slow-thinking check',
  },
  {
    bias_id: 'self_check_overconfidence',
    bias_name: '过度自信 — 通用自查',
    why_it_may_apply:
      '未检测到明显信号，但值得自查：你是否把最好情况当成了最可能发生的情况？',
    severity: 'low',
    check_question:
      '你是否把理想情景当成了正常情景？',
    intervention:
      '写下这个决定的一个悲观版本结果，然后和原来的预期做对比。',
    needs_follow_up: false,
    source: 'self_check',
    confidence_note: 'default slow-thinking check',
  },
]

function normalizeText(text: string): string {
  return text.toLowerCase().trim()
}

function keywordMatch(input: DecisionInput): MatchedBias[] {
  const matched: MatchedBias[] = []
  const fullText = normalizeText(
    `${input.decisionTitle} ${input.background} ${input.intuitivePreference} ${input.biggestRisk} ${input.options.map((o) => o.name + ' ' + o.description).join(' ')}`
  )

  for (const card of biasCards) {
    let hitCount = 0
    let matchedPhrases: string[] = []

    for (const signal of card.trigger_signals) {
      const ns = normalizeText(signal)
      if (fullText.includes(ns)) {
        hitCount++
        matchedPhrases.push(signal)
      }
    }

    if (hitCount === 0) continue

    const severity: Severity = hitCount >= 3 ? 'high' : hitCount >= 2 ? 'medium' : 'medium'
    const why = `你的输入中包含与「${card.name}」相关的关键词："${matchedPhrases.slice(0, 3).join('", "')}"。`
    const checkQ = card.diagnostic_questions[0] ?? 'What evidence would change your mind?'
    const intervention = card.intervention_steps[0] ?? 'Take a 10-minute break and revisit this decision with fresh eyes.'

    matched.push({
      bias_id: card.id,
      bias_name: card.name,
      why_it_may_apply: why,
      severity,
      check_question: checkQ,
      intervention,
      needs_follow_up: severity === 'high',
      source: 'keyword',
      confidence_note: `关键词命中：检测到 ${hitCount} 个触发词`,
    })
  }

  return matched
}

function semanticMatch(input: DecisionInput): MatchedBias[] {
  const matched: MatchedBias[] = []
  const fullText = normalizeText(
    `${input.decisionTitle} ${input.background} ${input.intuitivePreference} ${input.biggestRisk} ${input.options.map((o) => o.name + ' ' + o.description).join(' ')}`
  )

  for (const card of biasCards) {
    let hitCount = 0
    let matchedPhrases: string[] = []

    for (const signal of card.semantic_signals) {
      const ns = normalizeText(signal)
      if (fullText.includes(ns)) {
        hitCount++
        matchedPhrases.push(signal)
      }
    }

    if (hitCount === 0) continue

    const severity: Severity = hitCount >= 2 ? 'medium' : 'low'
    const why = `你的措辞暗示可能存在「${card.name}」的弱信号："${matchedPhrases[0]}"`
    const checkQ = card.diagnostic_questions[0] ?? 'What evidence would change your mind?'
    const intervention = card.intervention_steps[0] ?? 'Take a 10-minute break and revisit this decision with fresh eyes.'

    matched.push({
      bias_id: card.id,
      bias_name: card.name,
      why_it_may_apply: why,
      severity,
      check_question: checkQ,
      intervention,
      needs_follow_up: false,
      source: 'semantic_signal',
      confidence_note: 'possible weak signal; needs confirmation',
    })
  }

  return matched
}

function deduplicateAndSort(matched: MatchedBias[]): MatchedBias[] {
  const seen = new Set<string>()
  const unique: MatchedBias[] = []

  for (const m of matched) {
    if (seen.has(m.bias_id)) continue
    seen.add(m.bias_id)
    unique.push(m)
  }

  const priority: Record<string, number> = {
    loss_aversion: 0,
    sunk_cost: 0,
    overconfidence: 0,
    anchoring: 1,
    framing: 1,
    availability: 1,
    confirmation: 2,
    halo: 2,
  }

  const severityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 }
  const sourceOrder: Record<string, number> = { keyword: 0, semantic_signal: 1, self_check: 2 }

  unique.sort((a, b) => {
    const sevDiff = severityOrder[a.severity] - severityOrder[b.severity]
    if (sevDiff !== 0) return sevDiff

    const priDiff = (priority[a.bias_id] ?? 3) - (priority[b.bias_id] ?? 3)
    if (priDiff !== 0) return priDiff

    return sourceOrder[a.source] - sourceOrder[b.source]
  })

  return unique
}

export function matchBiases(input: DecisionInput): MatchedBias[] {
  const keywordResults = keywordMatch(input)
  const semanticResults = semanticMatch(input)

  const hasFramingKeyword = keywordResults.some((m) => m.bias_id === 'framing')
  const hasFramingSemantic = semanticResults.some((m) => m.bias_id === 'framing')

  let combined = [...keywordResults, ...semanticResults]

  if (combined.length === 0) {
    combined = [...SELF_CHECKS]
  }

  const result = deduplicateAndSort(combined)

  // Ensure framing check is available if framing was matched
  if (hasFramingKeyword || hasFramingSemantic) {
    const framingCard = biasCards.find((c) => c.id === 'framing')
    if (framingCard && !result.some((r) => r.bias_id === 'framing')) {
      result.unshift({
        bias_id: framingCard.id,
        bias_name: framingCard.name,
        why_it_may_apply: '在你的输入中检测到了较强的框架效应语言。',
        severity: 'medium',
        check_question: framingCard.diagnostic_questions[0],
        intervention: framingCard.intervention_steps[0],
        needs_follow_up: true,
        source: hasFramingKeyword ? 'keyword' : 'semantic_signal',
        confidence_note: hasFramingKeyword ? '关键词命中：检测到框架效应触发词' : 'possible weak signal; needs confirmation',
      })
    }
  }

  return result.slice(0, 6)
}
