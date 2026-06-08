'use client'

import React from 'react'

interface HeroSectionProps {
  onGenerate: () => void
  onTryDemo: () => void
}

export default function HeroSection({ onGenerate, onTryDemo }: HeroSectionProps) {
  return (
    <section className="relative w-full overflow-hidden bg-neutral-50 px-6 pt-20 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 md:text-6xl">
          Decision Bias Checker
        </h1>
        <p className="mt-4 text-xl font-medium text-neutral-500 md:text-2xl">
          决策偏差检查器
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
          在重要决定前，先慢下来想一想。一次性生成决策分析报告，帮助你识别可能的认知偏差、比较不同方案，并降低可避免的判断失误。
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={onGenerate}
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-neutral-900 px-8 text-base font-medium text-white shadow-sm transition hover:bg-neutral-800 hover:shadow-md sm:w-auto"
          >
            生成报告
          </button>
          <button
            onClick={onTryDemo}
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-neutral-300 bg-white px-8 text-base font-medium text-neutral-700 shadow-sm transition hover:border-neutral-400 hover:bg-neutral-50 sm:w-auto"
          >
            试用示例
          </button>
        </div>
      </div>
    </section>
  )
}
