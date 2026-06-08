'use client'

import React from 'react'
import { ScoringMatrix as ScoringMatrixType, DecisionOption } from '@/lib/decisionEngine/types'
import { getScoreForOptionCriterion } from '@/lib/decisionEngine/scoringEngine'

const DEFAULT_CRITERIA = [
  { id: 'long_term_benefit', label: '长期收益' },
  { id: 'cost', label: '成本 / 补偿' },
  { id: 'safety', label: '安全性' },
  { id: 'emotional_cost', label: '情绪成本' },
  { id: 'reversibility', label: '可逆性' },
]

interface ScoringMatrixProps {
  matrix: ScoringMatrixType
  options: DecisionOption[]
  onChange: (matrix: ScoringMatrixType) => void
}

export default function ScoringMatrix({ matrix, options, onChange }: ScoringMatrixProps) {
  // Ensure criteria exist
  const criteria =
    matrix.criteria.length > 0
      ? matrix.criteria
      : DEFAULT_CRITERIA.map((c) => ({ ...c, weight: 5 }))

  React.useEffect(() => {
    if (matrix.criteria.length === 0) {
      const newScores = options.flatMap((opt) =>
        DEFAULT_CRITERIA.map((c) => ({
          optionId: opt.id,
          criterionId: c.id,
          score: 5,
        }))
      )
      onChange({
        criteria: DEFAULT_CRITERIA.map((c) => ({ ...c, weight: 5 })),
        scores: newScores,
      })
    }
  }, [])

  function updateWeight(criterionId: string, weight: number) {
    const nextCriteria = criteria.map((c) =>
      c.id === criterionId ? { ...c, weight: Math.max(0, Math.min(10, weight)) } : c
    )
    onChange({ ...matrix, criteria: nextCriteria })
  }

  function updateScore(optionId: string, criterionId: string, score: number) {
    const clamped = Math.max(1, Math.min(10, score))
    const exists = matrix.scores.find(
      (s) => s.optionId === optionId && s.criterionId === criterionId
    )
    let nextScores
    if (exists) {
      nextScores = matrix.scores.map((s) =>
        s.optionId === optionId && s.criterionId === criterionId ? { ...s, score: clamped } : s
      )
    } else {
      nextScores = [...matrix.scores, { optionId, criterionId, score: clamped }]
    }
    onChange({ ...matrix, scores: nextScores })
  }

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="mb-1 text-2xl font-semibold tracking-tight text-neutral-900">
        方案评分矩阵
      </h2>
      <p className="mb-6 text-sm text-neutral-500">
        分数不是最终答案，只是帮助你看清自己真正重视什么。
      </p>

      {/* Desktop Table */}
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-100">
              <th className="pb-3 pr-4 text-left font-medium text-neutral-500">维度</th>
              <th className="pb-3 pr-4 text-left font-medium text-neutral-500">权重（0-10）</th>
              {options.map((opt) => (
                <th key={opt.id} className="pb-3 pr-4 text-left font-medium text-neutral-700">
                  {opt.name || `方案`}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {criteria.map((criterion) => (
              <tr key={criterion.id} className="border-b border-neutral-50 last:border-0">
                <td className="py-3 pr-4 font-medium text-neutral-700">{criterion.label}</td>
                <td className="py-3 pr-4">
                  <input
                    type="number"
                    min={0}
                    max={10}
                    value={criterion.weight}
                    onChange={(e) => updateWeight(criterion.id, Number(e.target.value))}
                    className="w-20 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-200"
                  />
                </td>
                {options.map((opt) => (
                  <td key={opt.id} className="py-3 pr-4">
                    <input
                      type="number"
                      min={1}
                      max={10}
                      value={getScoreForOptionCriterion(matrix, opt.id, criterion.id)}
                      onChange={(e) =>
                        updateScore(opt.id, criterion.id, Number(e.target.value))
                      }
                      className="w-20 rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-900 outline-none transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-200"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="space-y-4 lg:hidden">
        {criteria.map((criterion) => (
          <div
            key={criterion.id}
            className="rounded-2xl border border-neutral-100 bg-neutral-50 p-4"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-medium text-neutral-800">{criterion.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-500">权重</span>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={criterion.weight}
                  onChange={(e) => updateWeight(criterion.id, Number(e.target.value))}
                  className="w-16 rounded-xl border border-neutral-200 bg-white px-2 py-1.5 text-center text-sm text-neutral-900 outline-none transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-200"
                />
              </div>
            </div>
            <div className="space-y-2">
              {options.map((opt) => (
                <div key={opt.id} className="flex items-center justify-between">
                  <span className="text-sm text-neutral-600">{opt.name || '方案'}</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={getScoreForOptionCriterion(matrix, opt.id, criterion.id)}
                    onChange={(e) =>
                      updateScore(opt.id, criterion.id, Number(e.target.value))
                    }
                    className="w-16 rounded-xl border border-neutral-200 bg-white px-2 py-1.5 text-center text-sm text-neutral-900 outline-none transition focus:border-neutral-400 focus:ring-2 focus:ring-neutral-200"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
