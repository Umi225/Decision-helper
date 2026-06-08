import { ScoringMatrix, ScoringResult, OptionScore } from './types'

export function calculateScores(matrix: ScoringMatrix): ScoringResult {
  const { criteria, scores } = matrix

  const optionIds = Array.from(new Set(scores.map((s) => s.optionId)))

  const optionScores: OptionScore[] = optionIds.map((optionId) => {
    const optionScoresForId = scores.filter((s) => s.optionId === optionId)
    let totalWeightedScore = 0
    let maxPossibleScore = 0

    const breakdown = criteria.map((criterion) => {
      const entry = optionScoresForId.find((s) => s.criterionId === criterion.id)
      const rawScore = entry?.score ?? 5
      const weight = Math.max(0, Math.min(10, criterion.weight))
      const weightedScore = rawScore * weight

      totalWeightedScore += weightedScore
      maxPossibleScore += 10 * weight

      return {
        criterionId: criterion.id,
        criterionLabel: criterion.label,
        weight,
        rawScore,
        weightedScore,
      }
    })

    const normalizedScore = maxPossibleScore > 0 ? (totalWeightedScore / maxPossibleScore) * 100 : 0

    return {
      optionId,
      optionName: '', // filled below
      totalWeightedScore: Math.round(totalWeightedScore * 100) / 100,
      maxPossibleScore: Math.round(maxPossibleScore * 100) / 100,
      normalizedScore: Math.round(normalizedScore * 100) / 100,
      breakdown,
    }
  })

  // Sort descending
  const rankedOptions = [...optionScores].sort((a, b) => b.totalWeightedScore - a.totalWeightedScore)
  const bestOptionId = rankedOptions.length > 0 ? rankedOptions[0].optionId : null

  return {
    optionScores,
    rankedOptions,
    bestOptionId,
  }
}

export function getScoreForOptionCriterion(
  matrix: ScoringMatrix,
  optionId: string,
  criterionId: string
): number {
  const entry = matrix.scores.find((s) => s.optionId === optionId && s.criterionId === criterionId)
  return entry?.score ?? 5
}
