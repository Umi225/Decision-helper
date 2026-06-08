'use client'

import React from 'react'
import { demoExamples } from '@/data/demoExamples'

interface DemoExampleButtonsProps {
  onLoadDemo: (index: number) => void
}

export default function DemoExampleButtons({ onLoadDemo }: DemoExampleButtonsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {demoExamples.map((ex, idx) => (
        <button
          key={ex.id}
          onClick={() => onLoadDemo(idx)}
          className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
        >
          {ex.label}
        </button>
      ))}
    </div>
  )
}
