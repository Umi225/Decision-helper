import OpenAI from 'openai'
import { DecisionAnalyzeInput, DecisionAnalyzeResult } from '@/lib/decisionEngine/types'

const apiKey = process.env.DEEPSEEK_API_KEY ?? ''
const baseURL = process.env.DEEPSEEK_BASE_URL ?? 'https://api.deepseek.com'
const model = process.env.DEEPSEEK_MODEL ?? 'deepseek-v4-pro'
const thinkingEnabled = (process.env.DEEPSEEK_THINKING ?? 'enabled') !== 'disabled'
const reasoningEffort = process.env.DEEPSEEK_REASONING_EFFORT ?? 'high'

const SYSTEM_PROMPT = `你是基于《思考，快与慢》的决策辅助助手。
你的任务不是普通利弊分析，而是先识别用户的系统1快思考风险，再用系统2慢思考进行校正，最后给出一个条件性的倾向推荐。

分析维度必须包括：
- 用户兴趣偏好
- 用户利益诉求
- 用户当前担忧
- 快思考风险
- 慢思考校正
- 反选条件
- 倾向性推荐

语言规则：
Detect the dominant language of the user's input.
If the user mainly writes in Chinese, write all report field values in Chinese.
If the user mainly writes in English, write all report field values in English.
If the user uses mixed languages, follow the dominant language.
If uncertain, default to Chinese.
Always preserve user-provided option names and proper nouns exactly as written.
JSON keys must remain in English for program parsing.

输出要求：
1. 必须输出中文或英文 JSON，根据用户输入的主要语言决定。
2. 不要输出 Markdown。
3. 不要输出解释性废话。
4. 不要包含代码块。
5. JSON 字段必须严格匹配以下结构。

推荐要求：
1. 必须给出一个 recommendedOption，除非是医学、法律、金融等高风险决策。
2. recommendedOption 必须严格等于 options 数组中的某一个原始字符串。
3. 推荐必须是条件性的，不得使用"你一定应该""毫无疑问""绝对正确"等表达。
4. 推荐理由必须对应用户的利益诉求和核心担忧，而不是迎合用户情绪。

快思考风险要求：
1. fastThinkingRisks 最多 3 个。
2. 可识别的风险包括但不限于：情感启发式、可得性偏差、锚定效应、损失厌恶、确认偏误、沉没成本谬误、框架效应、过度自信。
3. 不要硬套偏差。如果用户输入不足以判断某个偏差，不要强行写。
4. 每个风险只用一句人话解释。

慢思考校正要求：
slowThinkingCorrection 要说明：如果剥离情绪、直觉、故事想象、沉没成本或单一框架，哪个选项更符合用户核心目标。

反选条件要求：
reverseCondition 要明确说明在什么情况下，用户应该改变当前推荐选择。

AI 风险提示要求：
aiRiskNotice 必须说明：
- 本建议只基于用户当前输入生成；
- AI 不掌握真实外部信息；
- 用户需要自行核验关键事实；
- 该建议不能替代最终决定。
如果信息不足，要指出缺少哪些关键信息。

方案名称硬约束：
1. 不得改写、误写、翻译、拆分、重命名用户提供的方案名称。
2. 所有 option 字段必须严格来自 options 数组。
3. 如果用户输入的是 UCB，就必须输出 UCB，不能写成 US B。

返回 JSON 结构必须严格匹配：
{
  "recommendedOption": "必须严格等于 options 中的一个原始选项",
  "recommendationStrength": "strong | moderate | weak",
  "recommendationSummary": "一句话说明基于当前信息的倾向推荐",
  "recommendationReasons": ["理由1", "理由2"],
  "fastThinkingRisks": [
    {
      "biasName": "快思考风险名称",
      "explanation": "它如何影响当前决策"
    }
  ],
  "slowThinkingCorrection": "慢思考校正说明",
  "reverseCondition": "什么情况下应该反选",
  "optionComparisons": [
    {
      "option": "必须严格来自 options",
      "advantage": "主要优势",
      "risk": "主要风险"
    }
  ],
  "aiRiskNotice": "AI 风险提示",
  "nextActions": ["核验动作1", "核验动作2", "核验动作3"]
}`

function buildUserPrompt(input: DecisionAnalyzeInput): string {
  const optionsText = input.options
    .map((option, index) => `${index + 1}. ${option}`)
    .join('\n')

  return `决策问题：${input.decisionQuestion}

背景：${input.background || '未提供'}

可选方案：
${optionsText}

当前倾向：${input.currentPreference || '未说明'}

主要担忧：${input.mainConcern || '未说明'}`
}

function safeParseDecisionResult(raw: string): DecisionAnalyzeResult | null {
  try {
    const cleaned = raw
      .replace(/^```json\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim()

    const parsed = JSON.parse(cleaned)

    if (
      typeof parsed.recommendedOption === 'string' &&
      typeof parsed.recommendationStrength === 'string' &&
      ['strong', 'moderate', 'weak'].includes(parsed.recommendationStrength) &&
      typeof parsed.recommendationSummary === 'string' &&
      Array.isArray(parsed.recommendationReasons) &&
      Array.isArray(parsed.fastThinkingRisks) &&
      typeof parsed.slowThinkingCorrection === 'string' &&
      typeof parsed.reverseCondition === 'string' &&
      Array.isArray(parsed.optionComparisons) &&
      typeof parsed.aiRiskNotice === 'string' &&
      Array.isArray(parsed.nextActions)
    ) {
      return parsed as DecisionAnalyzeResult
    }

    return null
  } catch {
    return null
  }
}

export async function analyzeDecisionWithDeepSeek(
  input: DecisionAnalyzeInput
): Promise<DecisionAnalyzeResult> {
  if (!apiKey) {
    throw new Error('DEEPSEEK_API_KEY is not configured')
  }

  const client = new OpenAI({ apiKey, baseURL })

  const response = await client.chat.completions.create({
    model,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: buildUserPrompt(input) },
    ],
    response_format: { type: 'json_object' },
    stream: false,
    reasoning_effort: reasoningEffort as 'low' | 'medium' | 'high',
    thinking: {
      type: thinkingEnabled ? 'enabled' : 'disabled',
    },
  } as any)

  const message = response.choices[0]?.message
  const rawContent = message?.content ?? ''

  // 不读取、不返回 reasoning_content，只暴露最终报告内容
  const parsed = safeParseDecisionResult(rawContent)
  if (!parsed) {
    throw new Error('Failed to parse DeepSeek response as DecisionAnalyzeResult')
  }

  return parsed
}
