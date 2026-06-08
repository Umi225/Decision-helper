import { DecisionInput, ScoringMatrix, KeyInterest } from '@/lib/decisionEngine/types'

export const demoExamples: { id: string; label: string; input: DecisionInput; scoringMatrix: ScoringMatrix }[] = [
  {
    id: 'ai-internship',
    label: 'AI 初创公司实习',
    input: {
      decisionTitle: '我要不要接受一家 AI 初创公司的实习？',
      background:
        '这家公司方向我很感兴趣，成长可能很快，但公司不稳定、通勤较远、薪资一般。我直觉上想去，但担心踩坑。',
      options: [
        {
          id: 'opt-1',
          name: '接受这份实习',
          description: '加入这家 AI 初创公司，薪资一般但可能成长很快。',
        },
        {
          id: 'opt-2',
          name: '继续寻找更稳定的机会',
          description: '保持现状，继续投递更成熟公司的岗位。',
        },
        {
          id: 'opt-3',
          name: '先和公司进一步沟通后再决定',
          description: '要求与团队更深入交流，了解更多细节后再评估。',
        },
      ],
      intuitivePreference: '我直觉上更想去这家公司，因为方向很吸引我，但又担心公司不稳定。',
      keyInterests: ['growth', 'money', 'safety', 'long-term benefit'],
      biggestRisk: '公司可能在实习期结束前倒闭，导致既没有收入也浪费了时间。',
      reversibility: 'hard to reverse',
    },
    scoringMatrix: {
      criteria: [
        { id: 'c1', label: '长期收益', weight: 9 },
        { id: 'c2', label: '成本 / 补偿', weight: 6 },
        { id: 'c3', label: '安全性', weight: 7 },
        { id: 'c4', label: '情绪成本', weight: 4 },
        { id: 'c5', label: '可逆性', weight: 3 },
      ],
      scores: [
        { optionId: 'opt-1', criterionId: 'c1', score: 9 },
        { optionId: 'opt-1', criterionId: 'c2', score: 3 },
        { optionId: 'opt-1', criterionId: 'c3', score: 3 },
        { optionId: 'opt-1', criterionId: 'c4', score: 5 },
        { optionId: 'opt-1', criterionId: 'c5', score: 2 },
        { optionId: 'opt-2', criterionId: 'c1', score: 5 },
        { optionId: 'opt-2', criterionId: 'c2', score: 6 },
        { optionId: 'opt-2', criterionId: 'c3', score: 8 },
        { optionId: 'opt-2', criterionId: 'c4', score: 6 },
        { optionId: 'opt-2', criterionId: 'c5', score: 6 },
        { optionId: 'opt-3', criterionId: 'c1', score: 7 },
        { optionId: 'opt-3', criterionId: 'c2', score: 5 },
        { optionId: 'opt-3', criterionId: 'c3', score: 6 },
        { optionId: 'opt-3', criterionId: 'c4', score: 5 },
        { optionId: 'opt-3', criterionId: 'c5', score: 5 },
      ],
    },
  },
  {
    id: 'cheap-apartment',
    label: '便宜但有安全顾虑的租房',
    input: {
      decisionTitle: '我要不要租一个更便宜但让我有点不安的房子？',
      background:
        '这个房子便宜、离学校近，但卫生间共用，12 月后可能会独居。我想省钱，但情绪上有点不安。',
      options: [
        {
          id: 'opt-1',
          name: '租这个便宜房子',
          description: '租金低、通勤短，但需要共用卫生间。',
        },
        {
          id: 'opt-2',
          name: '选择更贵但更安全的房子',
          description: '租金高，但独立卫生间、环境更安心。',
        },
        {
          id: 'opt-3',
          name: '继续找其他中间方案',
          description: '不急于签约，继续看房寻找折中选项。',
        },
      ],
      intuitivePreference: '我想省钱，所以倾向便宜的，但情绪上有点不安。',
      keyInterests: ['money', 'safety', 'emotional stability', 'relationship impact'],
      biggestRisk: '如果因为安全问题或情绪压力中途退租，损失可能比一开始就租贵的更大。',
      reversibility: 'easy to reverse',
    },
    scoringMatrix: {
      criteria: [
        { id: 'c1', label: '长期收益', weight: 5 },
        { id: 'c2', label: '成本 / 补偿', weight: 8 },
        { id: 'c3', label: '安全性', weight: 9 },
        { id: 'c4', label: '情绪成本', weight: 6 },
        { id: 'c5', label: '可逆性', weight: 4 },
      ],
      scores: [
        { optionId: 'opt-1', criterionId: 'c1', score: 4 },
        { optionId: 'opt-1', criterionId: 'c2', score: 9 },
        { optionId: 'opt-1', criterionId: 'c3', score: 3 },
        { optionId: 'opt-1', criterionId: 'c4', score: 3 },
        { optionId: 'opt-1', criterionId: 'c5', score: 8 },
        { optionId: 'opt-2', criterionId: 'c1', score: 5 },
        { optionId: 'opt-2', criterionId: 'c2', score: 4 },
        { optionId: 'opt-2', criterionId: 'c3', score: 9 },
        { optionId: 'opt-2', criterionId: 'c4', score: 7 },
        { optionId: 'opt-2', criterionId: 'c5', score: 5 },
        { optionId: 'opt-3', criterionId: 'c1', score: 5 },
        { optionId: 'opt-3', criterionId: 'c2', score: 6 },
        { optionId: 'opt-3', criterionId: 'c3', score: 6 },
        { optionId: 'opt-3', criterionId: 'c4', score: 5 },
        { optionId: 'opt-3', criterionId: 'c5', score: 6 },
      ],
    },
  },
  {
    id: 'online-course',
    label: '高价在线课程',
    input: {
      decisionTitle: '我要不要购买一个高价在线课程？',
      background:
        '课程包装很好，承诺能提升能力，但价格较高。我之前买过一些类似课程但没有学完。现在直觉上想买，但担心冲动消费。',
      options: [
        {
          id: 'opt-1',
          name: '现在购买课程',
          description: '花钱购买，希望这次能坚持下来。',
        },
        {
          id: 'opt-2',
          name: '暂时不买，先用免费资源学习',
          description: '利用现有免费资源，验证自己是否真的需要。',
        },
        {
          id: 'opt-3',
          name: '等 7 天后再决定',
          description: '给自己冷静期，7 天后如果仍然想买再下单。',
        },
      ],
      intuitivePreference:
        '我现在很想买，觉得这门课能解决我的问题，但也担心是一时冲动。',
      keyInterests: ['growth', 'money', 'time', 'emotional stability'],
      biggestRisk: '买了之后和之前一样没学完，钱花了但没有任何改变。',
      reversibility: 'hard to reverse',
    },
    scoringMatrix: {
      criteria: [
        { id: 'c1', label: '长期收益', weight: 8 },
        { id: 'c2', label: '成本 / 补偿', weight: 7 },
        { id: 'c3', label: '安全性', weight: 4 },
        { id: 'c4', label: '情绪成本', weight: 5 },
        { id: 'c5', label: '可逆性', weight: 3 },
      ],
      scores: [
        { optionId: 'opt-1', criterionId: 'c1', score: 7 },
        { optionId: 'opt-1', criterionId: 'c2', score: 2 },
        { optionId: 'opt-1', criterionId: 'c3', score: 5 },
        { optionId: 'opt-1', criterionId: 'c4', score: 3 },
        { optionId: 'opt-1', criterionId: 'c5', score: 2 },
        { optionId: 'opt-2', criterionId: 'c1', score: 5 },
        { optionId: 'opt-2', criterionId: 'c2', score: 8 },
        { optionId: 'opt-2', criterionId: 'c3', score: 6 },
        { optionId: 'opt-2', criterionId: 'c4', score: 7 },
        { optionId: 'opt-2', criterionId: 'c5', score: 7 },
        { optionId: 'opt-3', criterionId: 'c1', score: 6 },
        { optionId: 'opt-3', criterionId: 'c2', score: 6 },
        { optionId: 'opt-3', criterionId: 'c3', score: 6 },
        { optionId: 'opt-3', criterionId: 'c4', score: 6 },
        { optionId: 'opt-3', criterionId: 'c5', score: 5 },
      ],
    },
  },
]
