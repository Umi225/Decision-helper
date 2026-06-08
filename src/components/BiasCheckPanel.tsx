'use client'

import React from 'react'
import { MatchedBias, Source } from '@/lib/decisionEngine/types'

function sourceLabel(source: Source): string {
  switch (source) {
    case 'keyword':
      return '关键词命中'
    case 'semantic_signal':
      return '语义弱信号'
    case 'self_check':
      return '通用自查'
  }
}

function severityLabel(severity: string): string {
  switch (severity) {
    case 'high':
      return '高'
    case 'medium':
      return '中'
    case 'low':
      return '低'
    default:
      return severity
  }
}

function severityClasses(severity: string): string {
  switch (severity) {
    case 'high':
      return 'bg-red-50 text-red-700 border-red-200'
    case 'medium':
      return 'bg-amber-50 text-amber-700 border-amber-200'
    case 'low':
      return 'bg-neutral-100 text-neutral-600 border-neutral-200'
    default:
      return 'bg-neutral-100 text-neutral-600 border-neutral-200'
  }
}

interface BiasCheckPanelProps {
  biases: MatchedBias[]
}

export default function BiasCheckPanel({ biases }: BiasCheckPanelProps) {
  if (biases.length === 0) return null

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="mb-1 text-2xl font-semibold tracking-tight text-neutral-900">
        可能的认知偏差信号
      </h2>
      <p className="mb-6 text-sm text-neutral-500">
        以下结果不是在判断你&quot;有偏差&quot;，而是提示你当前决策中可能存在的思维风险。
      </p>

      <div className="space-y-4">
        {biases.map((bias) => (
          <div
            key={bias.bias_id + bias.source}
            className="rounded-2xl border border-neutral-100 bg-neutral-50 p-4 transition hover:border-neutral-200 md:p-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-base font-semibold text-neutral-900">
                {bias.bias_name}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${severityClasses(
                    bias.severity
                  )}`}
                >
                  {severityLabel(bias.severity)}
                </span>
                <span className="inline-flex rounded-full border border-neutral-200 bg-white px-2.5 py-0.5 text-xs font-medium text-neutral-500">
                  {sourceLabel(bias.source)}
                </span>
              </div>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              {bias.why_it_may_apply}
            </p>

            <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/50 p-3">
              <p className="text-sm font-medium text-blue-800">
                自查问题：{bias.check_question}
              </p>
            </div>

            <div className="mt-2 text-sm text-neutral-600">
              <span className="font-medium">建议干预： </span>
              {bias.intervention}
            </div>

            <p className="mt-2 text-xs text-neutral-400">
              {bias.confidence_note === 'possible weak signal; needs confirmation'
                ? '可能只是弱信号，需要更多信息确认'
                : bias.confidence_note === 'default slow-thinking check'
                ? '通用慢思考自查'
                : bias.confidence_note}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
