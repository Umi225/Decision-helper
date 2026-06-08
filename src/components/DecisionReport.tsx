'use client'

import React, { useState } from 'react'
import { SimplifiedReport } from '@/lib/decisionEngine/types'
import { simplifiedReportToMarkdown } from '@/lib/decisionEngine/reportGenerator'

const STRENGTH_LABELS: Record<string, string> = {
  strong: '较强',
  moderate: '中等',
  weak: '较弱',
}

interface DecisionReportProps {
  report: SimplifiedReport | null
  onReset: () => void
}

export default function DecisionReport({ report, onReset }: DecisionReportProps) {
  const [copied, setCopied] = useState(false)

  if (!report) return null

  async function handleCopy() {
    if (!report) return
    const text = simplifiedReportToMarkdown(report)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const strengthLabel = STRENGTH_LABELS[report.recommendationStrength] || report.recommendationStrength

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
          AI 偏差校正后的倾向建议
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="inline-flex h-10 items-center justify-center rounded-full border border-neutral-200 bg-white px-5 text-sm font-medium text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
          >
            重新分析
          </button>
          <button
            onClick={handleCopy}
            className="inline-flex h-10 items-center justify-center rounded-full bg-neutral-900 px-5 text-sm font-medium text-white shadow-sm transition hover:bg-neutral-800"
          >
            {copied ? '已复制' : '复制报告'}
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {/* 1. AI 倾向推荐 */}
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            AI 倾向推荐
          </h3>
          <p className="text-lg font-medium leading-relaxed text-neutral-900">
            基于当前信息，AI 倾向推荐：{report.recommendedOption}
          </p>
        </section>

        {/* 2. 推荐强度 */}
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            推荐强度
          </h3>
          <p className="text-base font-medium leading-relaxed text-neutral-900">
            {strengthLabel}
          </p>
        </section>

        {/* 3. 为什么这样推荐 */}
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            为什么这样推荐
          </h3>
          <p className="text-base leading-relaxed text-neutral-700">
            {report.recommendationSummary}
          </p>
          {report.recommendationReasons.length > 0 && (
            <ul className="mt-3 space-y-2">
              {report.recommendationReasons.map((reason, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-neutral-100 bg-neutral-50 p-3"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm text-neutral-700">{reason}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 4. 快思考风险 */}
        <section>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            快思考风险
          </h3>
          {report.fastThinkingRisks.length > 0 ? (
            <div className="space-y-3">
              {report.fastThinkingRisks.map((risk, i) => (
                <div
                  key={`${risk.biasName}-${i}`}
                  className="rounded-xl border border-neutral-100 bg-neutral-50 p-4"
                >
                  <h4 className="text-sm font-semibold text-neutral-900">
                    {risk.biasName}
                  </h4>
                  <p className="mt-1 text-sm text-neutral-700">
                    {risk.explanation}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-neutral-500">
              当前信息不足以识别明显的快思考风险。
            </p>
          )}
        </section>

        {/* 5. 慢思考校正 */}
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            慢思考校正
          </h3>
          <p className="text-base leading-relaxed text-neutral-700">
            {report.slowThinkingCorrection}
          </p>
        </section>

        {/* 6. 什么情况下应反选 */}
        <section>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            什么情况下应反选
          </h3>
          <p className="text-base leading-relaxed text-neutral-700">
            {report.reverseCondition}
          </p>
        </section>

        {/* 7. 各方案简短比较 */}
        <section>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            各方案简短比较
          </h3>
          <div className="space-y-3">
            {report.optionComparisons.map((opt) => (
              <div
                key={opt.option}
                className="rounded-xl border border-neutral-100 bg-neutral-50 p-4"
              >
                <h4 className="mb-1.5 text-sm font-semibold text-neutral-900">
                  {opt.option}
                </h4>
                <p className="text-sm text-green-700">{opt.advantage}</p>
                <p className="mt-1 text-sm text-red-600">{opt.risk}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. AI 风险提示 */}
        <section className="rounded-xl border border-amber-100 bg-amber-50 p-4">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-amber-700">
            AI 风险提示
          </h3>
          <p className="text-sm leading-relaxed text-amber-800">
            {report.aiRiskNotice}
          </p>
        </section>

        {/* 9. 下一步核验 */}
        <section>
          <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-neutral-400">
            下一步核验
          </h3>
          <ul className="space-y-2">
            {report.nextActions.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl border border-neutral-100 bg-neutral-50 p-3"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white">
                  {i + 1}
                </span>
                <span className="text-sm text-neutral-700">{step}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
