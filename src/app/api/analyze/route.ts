import { NextRequest, NextResponse } from 'next/server'
import {
  DecisionAnalyzeInput,
  DecisionAnalyzeResult,
} from '@/lib/decisionEngine/types'
import { analyzeDecisionWithDeepSeek } from '@/lib/ai/deepseek'

const isDev = process.env.NODE_ENV === 'development'

function buildMockReport(input: DecisionAnalyzeInput): DecisionAnalyzeResult {
  const firstOption = input.options[0] || ''
  return {
    recommendedOption: firstOption,
    recommendationStrength: 'weak',
    recommendationSummary: '当前信息有限，无法给出明确倾向推荐。',
    recommendationReasons: [
      '缺少足够的背景信息以进行深入分析',
      '缺少对各方案的具体数据或证据支持',
    ],
    fastThinkingRisks: [],
    slowThinkingCorrection:
      '建议补充更多关键信息，剥离情绪和直觉后再做判断。',
    reverseCondition:
      '当出现与当前假设相矛盾的新信息，或发现更优替代方案时，应重新评估选择。',
    optionComparisons: input.options.map((opt) => ({
      option: opt,
      advantage: '优势待进一步评估',
      risk: '风险待进一步评估',
    })),
    aiRiskNotice:
      '本建议只基于用户当前输入生成；AI 不掌握真实外部信息；用户需要自行核验关键事实；该建议不能替代最终决定。当前信息不足，建议补充更多背景后再做判断。',
    nextActions: [
      '补充各方案的具体数据、成本、时间线等关键信息',
      '向相关人士或专业人士咨询，核验关键假设',
      '设定一个冷静期，24 小时后再重新审视当前倾向',
    ],
  }
}

export async function POST(request: NextRequest) {
  let body: unknown

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: '请求体必须是有效 JSON' }, { status: 400 })
  }

  const input = body as Partial<DecisionAnalyzeInput>

  if (
    !input.decisionQuestion ||
    typeof input.decisionQuestion !== 'string' ||
    !input.decisionQuestion.trim()
  ) {
    return NextResponse.json(
      { error: 'decisionQuestion 不能为空' },
      { status: 400 }
    )
  }

  if (!Array.isArray(input.options) || input.options.length < 2) {
    return NextResponse.json(
      { error: 'options 必须至少包含 2 个方案' },
      { status: 400 }
    )
  }

  const analyzeInput = input as DecisionAnalyzeInput

  try {
    const apiKey = process.env.DEEPSEEK_API_KEY

    if (!apiKey) {
      // 开发环境 fallback：返回 mock 数据，避免没有 Key 时完全无法开发
      if (isDev) {
        return NextResponse.json({
          report: buildMockReport(analyzeInput),
        })
      }

      // 生产环境缺失 Key 必须返回错误，不能假装成功
      return NextResponse.json(
        { error: 'AI 分析服务未配置' },
        { status: 503 }
      )
    }

    const report = await analyzeDecisionWithDeepSeek(analyzeInput)
    return NextResponse.json({ report })
  } catch (error) {
    // 不打印 API Key，也不把原始响应抛给前端
    console.error('Analyze API error:', error instanceof Error ? error.message : 'unknown')
    return NextResponse.json(
      { error: '分析暂时不可用，请稍后重试。' },
      { status: 500 }
    )
  }
}
