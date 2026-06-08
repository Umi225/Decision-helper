'use client'

import React, { useState } from 'react'
import { DecisionInput, DecisionOption } from '@/lib/decisionEngine/types'

interface DecisionFormProps {
  input: DecisionInput
  onChange: (input: DecisionInput) => void
  onGenerate: () => void
  onTryDemo: () => void
  isLoading?: boolean
}

export default function DecisionForm({
  input,
  onChange,
  onGenerate,
  onTryDemo,
  isLoading = false,
}: DecisionFormProps) {
  const [errors, setErrors] = useState<{ decisionTitle?: string; options?: string }>({})

  function updateField<K extends keyof DecisionInput>(field: K, value: DecisionInput[K]) {
    onChange({ ...input, [field]: value })
    // Clear errors on change
    if (field === 'decisionTitle' || field === 'options') {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function addOption() {
    if (input.options.length >= 5) return
    const newOption: DecisionOption = {
      id: `opt-${Date.now()}`,
      name: '',
      description: '',
    }
    updateField('options', [...input.options, newOption])
  }

  function removeOption(id: string) {
    if (input.options.length <= 2) return
    updateField(
      'options',
      input.options.filter((o) => o.id !== id)
    )
  }

  function updateOption(id: string, field: keyof DecisionOption, value: string) {
    updateField(
      'options',
      input.options.map((o) => (o.id === id ? { ...o, [field]: value } : o))
    )
  }

  function validate(): boolean {
    const newErrors: { decisionTitle?: string; options?: string } = {}
    if (!input.decisionTitle.trim()) {
      newErrors.decisionTitle = '请描述你正在做的决定'
    }
    const validOptions = input.options.filter((o) => o.name.trim())
    if (validOptions.length < 2) {
      newErrors.options = '请至少填写 2 个方案'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  function handleGenerate() {
    if (validate()) {
      onGenerate()
    }
  }

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight text-neutral-900">
        描述你的纠结
      </h2>

      <div className="space-y-6">
        {/* 1. Decision Question */}
        <div>
          <label className="mb-2 block text-sm font-medium text-neutral-700">
            你正在做什么决定？
            <span className="ml-1 text-red-500">*</span>
          </label>
          <input
            type="text"
            value={input.decisionTitle}
            onChange={(e) => updateField('decisionTitle', e.target.value)}
            placeholder="例如：我要不要接受这份实习？"
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:ring-2 focus:ring-neutral-200"
          />
          {errors.decisionTitle && (
            <p className="mt-1.5 text-sm text-red-500">{errors.decisionTitle}</p>
          )}
        </div>

        {/* 2. Background */}
        <div>
          <label className="mb-2 block text-sm font-medium text-neutral-700">
            背景是什么？
          </label>
          <textarea
            value={input.background}
            onChange={(e) => updateField('background', e.target.value)}
            placeholder="简单说明你的处境、纠结点和已知信息。"
            rows={4}
            className="w-full resize-none rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:ring-2 focus:ring-neutral-200"
          />
        </div>

        {/* 3. Options */}
        <div>
          <label className="mb-3 block text-sm font-medium text-neutral-700">
            有哪些可选方案？
            <span className="ml-1 text-red-500">*</span>
          </label>
          <div className="space-y-3">
            {input.options.map((option, idx) => (
              <div
                key={option.id}
                className="group relative rounded-2xl border border-neutral-100 bg-neutral-50 p-4 transition hover:border-neutral-200"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-xs font-semibold text-neutral-600">
                    {['A', 'B', 'C', 'D', 'E'][idx]}
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <input
                      type="text"
                      value={option.name}
                      onChange={(e) => updateOption(option.id, 'name', e.target.value)}
                      placeholder={`方案 ${['A', 'B', 'C', 'D', 'E'][idx]} 名称`}
                      className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm font-medium text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-2 focus:ring-neutral-200"
                    />
                    <input
                      type="text"
                      value={option.description}
                      onChange={(e) => updateOption(option.id, 'description', e.target.value)}
                      placeholder="简短描述（可选）"
                      className="w-full rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-600 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-2 focus:ring-neutral-200"
                    />
                  </div>
                  {input.options.length > 2 && (
                    <button
                      onClick={() => removeOption(option.id)}
                      className="mt-2 shrink-0 rounded-lg p-1.5 text-neutral-300 opacity-0 transition hover:bg-red-50 hover:text-red-500 group-hover:opacity-100"
                      aria-label="删除方案"
                      title="删除方案"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          {errors.options && (
            <p className="mt-1.5 text-sm text-red-500">{errors.options}</p>
          )}
          {input.options.length < 5 && (
            <button
              onClick={addOption}
              className="mt-3 inline-flex items-center rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-600 transition hover:border-neutral-300 hover:bg-neutral-50"
            >
              + 添加方案
            </button>
          )}
        </div>

        {/* 4. Current Preference */}
        <div>
          <label className="mb-2 block text-sm font-medium text-neutral-700">
            你目前更倾向哪个？
          </label>
          <input
            type="text"
            value={input.intuitivePreference}
            onChange={(e) => updateField('intuitivePreference', e.target.value)}
            placeholder="例如：我直觉上更想选方案 A，但有些担心。"
            className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:ring-2 focus:ring-neutral-200"
          />
        </div>

        {/* 5. Main Concern */}
        <div>
          <label className="mb-2 block text-sm font-medium text-neutral-700">
            你最担心什么？
          </label>
          <textarea
            value={input.biggestRisk}
            onChange={(e) => updateField('biggestRisk', e.target.value)}
            placeholder="例如：担心选择后后悔，或者机会不如预期。"
            rows={3}
            className="w-full resize-none rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-base text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white focus:ring-2 focus:ring-neutral-200"
          />
        </div>
      </div>

      {/* Action buttons */}
      <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row">
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-neutral-900 px-8 text-base font-medium text-white shadow-sm transition hover:bg-neutral-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? '生成中...' : '生成报告'}
        </button>
        {/* TODO: 正式上线前删除试用示例按钮 */}
        <button
          onClick={onTryDemo}
          className="inline-flex h-10 items-center justify-center self-center rounded-lg border border-neutral-200 bg-white px-4 text-xs font-medium text-neutral-400 transition hover:border-neutral-300 hover:text-neutral-500 sm:self-auto"
        >
          试用示例
        </button>
      </div>
    </div>
  )
}
