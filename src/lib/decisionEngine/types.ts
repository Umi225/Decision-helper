export type Severity = 'low' | 'medium' | 'high'
export type Source = 'keyword' | 'semantic_signal' | 'self_check'
export type Reversibility = 'easy to reverse' | 'hard to reverse' | 'irreversible'

export interface DecisionOption {
  id: string
  name: string
  description: string
}

export type KeyInterest =
  | 'money'
  | 'growth'
  | 'safety'
  | 'time'
  | 'emotional stability'
  | 'long-term benefit'
  | 'reversibility'
  | 'relationship impact'

export interface DecisionInput {
  decisionTitle: string
  background: string
  options: DecisionOption[]
  intuitivePreference: string
  keyInterests: KeyInterest[]
  biggestRisk: string
  reversibility: Reversibility
}

export interface MatchedBias {
  bias_id: string
  bias_name: string
  why_it_may_apply: string
  severity: Severity
  check_question: string
  intervention: string
  needs_follow_up: boolean
  follow_up_question?: string
  source: Source
  confidence_note: string
}

export interface Criterion {
  id: string
  label: string
  weight: number // 0 - 10
}

export interface ScoreEntry {
  optionId: string
  criterionId: string
  score: number // 1 - 10
}

export interface ScoringMatrix {
  criteria: Criterion[]
  scores: ScoreEntry[]
}

export interface OptionScore {
  optionId: string
  optionName: string
  totalWeightedScore: number
  maxPossibleScore: number
  normalizedScore: number // 0 - 100
  breakdown: {
    criterionId: string
    criterionLabel: string
    weight: number
    rawScore: number
    weightedScore: number
  }[]
}

export interface ScoringResult {
  optionScores: OptionScore[]
  rankedOptions: OptionScore[]
  bestOptionId: string | null
}

export interface FramingCheck {
  gainFrame: string
  lossFrame: string
  neutralFrame: string
  reflectionQuestion: string
}

export interface DecisionReport {
  mode: 'one_shot' | 'interactive'
  decisionProblem: string
  availableOptions: DecisionOption[]
  intuitivePreference: string
  keyInterests: KeyInterest[]
  matchedBiases: MatchedBias[]
  framingCheck: FramingCheck
  scoringResult: ScoringResult
  comparisonFindings: string[]
  missingInformation: string[]
  suggestedFollowUpQuestions: string[]
  conditionalRecommendations: string[]
  errorCostReductionPlan: string[]
  reflectionQuestion24h: string
  generatedAt: string
}

export interface BiasCard {
  id: string
  name: string
  plain_explanation: string
  trigger_signals: string[]
  semantic_signals: string[]
  diagnostic_questions: string[]
  intervention_steps: string[]
  output_language_example: string
}

export interface DemoExample {
  id: string
  label: string
  input: DecisionInput
  scoringMatrix: ScoringMatrix
}

// API request/response types for /api/analyze
export interface DecisionAnalyzeInput {
  decisionQuestion: string
  background: string
  options: string[]
  currentPreference: string
  mainConcern: string
}

export interface DecisionAnalyzeResult {
  recommendedOption: string
  recommendationStrength: "strong" | "moderate" | "weak"
  recommendationSummary: string
  recommendationReasons: string[]

  fastThinkingRisks: Array<{
    biasName: string
    explanation: string
  }>

  slowThinkingCorrection: string
  reverseCondition: string

  optionComparisons: Array<{
    option: string
    advantage: string
    risk: string
  }>

  aiRiskNotice: string
  nextActions: string[]
}

// Simplified report for the MVP UI
export interface SimplifiedReport {
  recommendedOption: string
  recommendationStrength: "strong" | "moderate" | "weak"
  recommendationSummary: string
  recommendationReasons: string[]

  fastThinkingRisks: Array<{
    biasName: string
    explanation: string
  }>

  slowThinkingCorrection: string
  reverseCondition: string

  optionComparisons: Array<{
    option: string
    advantage: string
    risk: string
  }>

  aiRiskNotice: string
  nextActions: string[]
}
