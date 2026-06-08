'use client'

import React, { useState, useEffect, useCallback } from 'react'
import {
  DecisionInput,
  SimplifiedReport,
  DecisionAnalyzeInput,
  DecisionAnalyzeResult,
} from '@/lib/decisionEngine/types'
import { demoExamples } from '@/data/demoExamples'

import HeroSection from '@/components/HeroSection'
import DecisionForm from '@/components/DecisionForm'
import DecisionReportComponent from '@/components/DecisionReport'

const STORAGE_KEY = 'decision-bias-checker-mvp'

function toAnalyzeInput(input: DecisionInput): DecisionAnalyzeInput {
  return {
    decisionQuestion: input.decisionTitle,
    background: input.background,
    options: input.options
      .map((option) =>
        option.description
          ? `${option.name}：${option.description}`
          : option.name
      )
      .filter(Boolean),
    currentPreference: input.intuitivePreference,
    mainConcern: input.biggestRisk,
  }
}

function toSimplifiedReport(result: DecisionAnalyzeResult): SimplifiedReport {
  return {
    recommendedOption: result.recommendedOption,
    recommendationStrength: result.recommendationStrength,
    recommendationSummary: result.recommendationSummary,
    recommendationReasons: result.recommendationReasons,
    fastThinkingRisks: result.fastThinkingRisks,
    slowThinkingCorrection: result.slowThinkingCorrection,
    reverseCondition: result.reverseCondition,
    optionComparisons: result.optionComparisons,
    aiRiskNotice: result.aiRiskNotice,
    nextActions: result.nextActions,
  }
}

const DEFAULT_INPUT: DecisionInput = {
  decisionTitle: '',
  background: '',
  options: [
    { id: 'opt-a', name: '', description: '' },
    { id: 'opt-b', name: '', description: '' },
  ],
  intuitivePreference: '',
  keyInterests: [],
  biggestRisk: '',
  reversibility: 'hard to reverse',
}

interface PersistedState {
  input: DecisionInput
  report: SimplifiedReport | null
}

export default function HomePage() {
  const [input, setInput] = useState<DecisionInput>(DEFAULT_INPUT)
  const [report, setReport] = useState<SimplifiedReport | null>(null)
  const [hasGenerated, setHasGenerated] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [loaded, setLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: PersistedState = JSON.parse(raw)
        if (parsed.input) setInput(parsed.input)
        if (parsed.report) {
          setReport(parsed.report)
          setHasGenerated(true)
        }
      }
    } catch {
      // ignore parse errors
    }
    setLoaded(true)
  }, [])

  // Persist to localStorage
  useEffect(() => {
    if (!loaded) return
    const state: PersistedState = { input, report }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [input, report, loaded])

  const handleGenerateReport = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toAnalyzeInput(input)),
      })

      const data = (await response.json().catch(() => ({}))) as {
        report?: DecisionAnalyzeResult
        error?: string
      }

      if (!response.ok || !data.report) {
        setError(data.error || '分析暂时不可用，请稍后重试。')
        setIsLoading(false)
        return
      }

      setReport(toSimplifiedReport(data.report))
      setHasGenerated(true)

      setTimeout(() => {
        const el = document.getElementById('report-section')
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    } catch {
      setError('分析暂时不可用，请稍后重试。')
    } finally {
      setIsLoading(false)
    }
  }, [input])

  const handleReset = useCallback(() => {
    setHasGenerated(false)
    setReport(null)
    setInput(DEFAULT_INPUT)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const scrollToForm = useCallback(() => {
    setTimeout(() => {
      const el = document.getElementById('form-section')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }, 100)
  }, [])

  const handleLoadDemo = useCallback(async (index: number) => {
    const ex = demoExamples[index]
    if (!ex) return
    setInput(ex.input)
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toAnalyzeInput(ex.input)),
      })

      const data = (await response.json().catch(() => ({}))) as {
        report?: DecisionAnalyzeResult
        error?: string
      }

      if (!response.ok || !data.report) {
        setError(data.error || '分析暂时不可用，请稍后重试。')
        setIsLoading(false)
        return
      }

      setReport(toSimplifiedReport(data.report))
      setHasGenerated(true)

      setTimeout(() => {
        const el = document.getElementById('report-section')
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    } catch {
      setError('分析暂时不可用，请稍后重试。')
    } finally {
      setIsLoading(false)
    }
  }, [])

  if (!loaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50">
        <div className="text-sm text-neutral-500">加载中...</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      <HeroSection onGenerate={scrollToForm} onTryDemo={() => handleLoadDemo(0)} />

      <div className="mx-auto max-w-5xl px-4 pb-20 md:px-6 lg:px-8">
        {/* Two-column layout: input + result */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: Decision Input */}
          <div id="form-section" className="scroll-mt-8">
            <DecisionForm
              input={input}
              onChange={setInput}
              onGenerate={handleGenerateReport}
              onTryDemo={() => handleLoadDemo(0)}
              isLoading={isLoading}
            />
          </div>

          {/* Right: Report */}
          <div id="report-section" className="scroll-mt-8">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-neutral-200 bg-white p-12 shadow-sm">
                <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-neutral-300 border-t-neutral-900" />
                <p className="text-base font-medium text-neutral-500">正在分析中...</p>
                <p className="mt-1 text-sm text-neutral-400">识别快思考风险并生成倾向建议</p>
              </div>
            ) : hasGenerated && report ? (
              <div className="lg:sticky lg:top-6">
                <DecisionReportComponent report={report} onReset={handleReset} />
              </div>
            ) : error ? (
              <div className="rounded-3xl border border-red-100 bg-red-50 p-8 text-center shadow-sm">
                <p className="text-base font-medium text-red-700">{error}</p>
                <p className="mt-2 text-sm text-red-600">请检查网络或稍后重试</p>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-neutral-200 bg-white p-8 text-center shadow-sm">
                <p className="text-base font-medium text-neutral-400">
                  报告将在这里显示
                </p>
                <p className="mt-2 text-sm text-neutral-400">
                  填写左侧表单后点击「生成报告」
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
