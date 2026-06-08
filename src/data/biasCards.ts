import { BiasCard } from '@/lib/decisionEngine/types'

export const biasCards: BiasCard[] = [
  {
    id: 'anchoring',
    name: '锚定效应（Anchoring Bias）',
    plain_explanation:
      '在估计价格、时间或数量时，你会被第一个看到的数字"粘住"，即使它明显不合理。你的调整通常很小，所以最终判断会不自然地贴近那个锚点。',
    trigger_signals: [
      'price', 'quote', 'offer', 'last time', 'industry average', 'reference', 'compare',
      '开价', '报价', '上次', '行业平均', '参考', '对比', '锚定',
    ],
    semantic_signals: [
      'first impression felt right',
      'from the start this option seemed solid',
      'after seeing that reference, nothing else looked right',
      'the first number gave me a sense of what to expect',
      '第一眼觉得不错',
      '一开始就觉得这个方案靠谱',
      '最先看到的报价让我心里有数了',
    ],
    diagnostic_questions: [
      '你最先看到的数字是什么？如果它翻倍或减半，你的估计会变化多少？',
      '如果没有任何参考数字，你独立的估计会是多少？',
      '你是在从某个数字做微调，还是从零开始评估？',
    ],
    intervention_steps: [
      '在听到任何数字之前，先写下你自己的估计范围。',
      '同时查看最高和最低的可比数字，避免被单一锚定。',
      '把决定拆分成多个维度，分别打分。',
    ],
    output_language_example:
      `"对方报价15k"可能已经成为你心里的锚点。请独立写下：如果不参考这个数字，你认为合理的范围是多少？然后再看看，范围是否在看到锚点后发生了偏移。`,
  },
  {
    id: 'availability',
    name: '可得性偏差（Availability Bias）',
    plain_explanation:
      '你判断某件事有多常见或危险，不是依据客观数据，而是依据你能多快想到例子。最近发生的事件、被大量报道的新闻和生动的故事会被高估；普通但常见的事反而被忽略。',
    trigger_signals: [
      'recent news', 'I know someone who', 'feels common', 'feels rare',
      'recently', 'news', 'heard', 'I know', 'feels', 'common', 'rare',
      '最近', '新闻', '听说', '我认识', '感觉', '常见', '罕见',
    ],
    semantic_signals: [
      "everyone's saying this",
      'recently saw many similar cases',
      'online everyone is like this',
      'recently everyone in my feed is discussing this',
      '别人都这么说',
      '最近看到很多类似案例',
      '网上很多人都这样',
      '最近朋友圈都在讨论这个',
    ],
    diagnostic_questions: [
      '你能想起多少个例子？你能确定自己没有遗漏反例吗？',
      '你想起的例子是否集中在最近的、戏剧性的或被大量报道的事件上？',
      '如果去查客观统计数据，它们会和你的直觉相差多少？',
    ],
    intervention_steps: [
      '查阅过去5年的实际统计数据，而不是依赖记忆。',
      '主动回忆10个你担心的情况没有发生的反例。',
      '提醒自己：媒体报道不等于事件发生的频率。',
    ],
    output_language_example:
      `"最近很多公司都在裁员"——但真实频率是多少？查一下你目标行业的实际裁员率，再和你的直觉做比较。你想到的例子主要来自高曝光的社交媒体帖子吗？`,
  },
  {
    id: 'loss_aversion',
    name: '损失厌恶（Loss Aversion）',
    plain_explanation:
      '失去100元的痛苦大约是得到100元快乐的两倍。所以即使数学上应该冒险，你也会过度恐惧损失。这种不对称让你过于保守，可能错过有利的机会。',
    trigger_signals: [
      "can't lose", 'protect principal', "can't afford to lose", 'at least break even', 'safe and sound', 'stable',
      '怕亏', '保本', '不能输', '至少不亏', '稳妥', '安全', '保守',
    ],
    semantic_signals: [
      'I worry about losing what I currently have',
      "I'm afraid if I choose wrong I'll lose out",
      "the opportunity is good, but losing current stability would be terrible",
      'better play it safe',
      '我担心失去现在拥有的东西',
      '我怕一旦选错就亏了',
      '虽然机会不错，但万一失去现在的稳定就麻烦了',
      '还是稳妥一点好',
    ],
    diagnostic_questions: [
      '如果这个决定只关乎收益、没有损失需要避免，你的选择会改变吗？',
      '你的损失阈值是基于客观分析，还是情绪上的不舒服？',
      '假设损失已经发生了（沉没）。现在你最优的选择是什么？',
    ],
    intervention_steps: [
      '把它当作长期投资中的一步，而不是一次孤注一掷的赌注。',
      '在冷静状态下设定一个客观的止损点，并遵守它。',
      '把"避免损失"重新表述为"追求收益"，看看选择是否改变。',
    ],
    output_language_example:
      `"至少我不能亏"很可能是损失厌恶。试一下：如果你今天一无所有、从零评估，这个投资还值得做吗？如果答案是否定的，你持有的理由很可能是情绪，而非逻辑。`,
  },
  {
    id: 'sunk_cost',
    name: '沉没成本谬误（Sunk Cost Fallacy）',
    plain_explanation:
      '已经投入的时间、金钱或情感是沉没的，无法收回。理性决策应该只看未来回报，但人们常常因为"已经投入了这么多，现在放弃太可惜"而坚持错误的选择。',
    trigger_signals: [
      "we've come this far", 'already invested', 'giving up now would be a pity', 'not willing to accept',
      'hold on a bit more', 'maybe break even',
      '都走了', '投入了', '放弃可惜', '不甘心', '再坚持', '回本',
    ],
    semantic_signals: [
      'giving up would be a big loss',
      "we've come this far",
      'stopping now would be such a waste',
      'hold on a bit longer and see',
      '放弃会很亏',
      '都走到这一步了',
      '现在停下来太可惜了',
      '再坚持一下看看',
      '都已经付出这么多了',
    ],
    diagnostic_questions: [
      '如果今天从零开始、没有任何先前投入，你还会选择继续吗？',
      '在你坚持的理由中，"已经投入的"占多少，"未来回报"占多少？',
      '如果停止，你能释放出哪些资源（时间、金钱、注意力），它们又能创造什么更好的机会？',
    ],
    intervention_steps: [
      '假设所有先前的投入都为零，重新写一遍这个决定。',
      '计算停止后能释放的资源，以及它们可以资助的更好机会。',
      '把止损重新定义为"释放资源去追求更好机会"，而不是"承认失败"。',
    ],
    output_language_example:
      `"我已经学了两年了"——这是沉没成本。回答这个问题：如果你是今天的大一新生，在这专业和另一个你更感兴趣的专业之间选，你会怎么选？如果答案不同，你继续的理由主要是已经花掉的两年，而非未来回报。`,
  },
  {
    id: 'confirmation',
    name: '确认偏误（Confirmation Bias）',
    plain_explanation:
      '你的大脑喜欢寻找证明你是对的的证据，同时自动忽略或淡化反面证据。当你已经倾向某个选择时，你只注意到支持它的信息，并对反对意见不耐烦。',
    trigger_signals: [
      "I knew this choice was right", "opposing views don't matter", 'just want evidence supporting this choice',
      'someone online also said so', "don't want to see negative reviews", 'already decided, just want confirmation',
      'exception', 'explain away',
      '我就知道', '反对意见不重要', '只想找支持', '网上也有人这么说', '不想看负面',
    ],
    semantic_signals: [
      'I already lean toward one choice and just want confirmation',
      "I don't really want to see negative reviews",
      'I feel this direction is right',
      "others' opposing opinions feel like exceptions",
      '我其实已经倾向某个选择，只想确认',
      '我不太想看负面评价',
      '我感觉这个方向是对的',
      '别人说的反面意见我觉得都是特例',
    ],
    diagnostic_questions: [
      '你能诚实地列出至少3条可能证明你错了的证据吗？',
      '如果你当前的立场是错的，世界会是什么样子？你是否看到了那些信号？',
      '你的信息来源是否都来自同意你的人或媒体？',
      '你是在用"例外"来解释反面证据，而不是认真考虑它们？',
    ],
    intervention_steps: [
      '扮演魔鬼代言人：为相反立场写一个有力的论据。',
      '让一个持不同观点的人审阅你的推理过程。',
      '做预演尸检：假设这个决定已经失败了，倒推最可能的原因。',
    ],
    output_language_example:
      `你目前强烈倾向"接受这个offer"。做一个练习：假设6个月后你发现这是个错误决定——最可能的原因是什么？列出3条。如果其中任何一条让你觉得"这确实有可能"，请重新评估。`,
  },
  {
    id: 'overconfidence',
    name: '过度自信（Overconfidence Bias）',
    plain_explanation:
      '你往往对自己的判断和预测比实际情况更有信心。这种信心来自"这个想法感觉很顺畅、故事很连贯"，而不是证据真的足够。你越觉得确定，就越应该警惕——尤其是关于未来。',
    trigger_signals: [
      'definitely', 'absolutely', 'no doubt', '100%', 'this time is different', 'at a glance',
      '肯定', '绝对', '毫无疑问', '100%', '这次不一样', '一眼',
    ],
    semantic_signals: [
      "I feel it shouldn't be too hard",
      'I should be able to handle it',
      'no big problem',
      'I have experience in this',
      'with my ability it should be fine',
      '我感觉应该不会太难',
      '我应该能搞定',
      '问题不大',
      '这个我有经验',
      '以我的能力应该没问题',
    ],
    diagnostic_questions: [
      '如果给这个判断标一个"我有X%的信心"，你会给多少？你在类似决定中的实际准确率接近这个数字吗？',
      '你的信心来自充分的证据，还是来自"故事很连贯、容易理解"？',
      '你上一次在这个领域判断错误是什么时候？当时你有多自信？',
    ],
    intervention_steps: [
      '为你的预测设定三个情景：乐观、最可能、悲观。',
      '保持预测日记，长期校准你的自信水平。',
      '参考类似案例的统计结果，而不是依赖个人判断。',
    ],
    output_language_example:
      `你用了"肯定会成功"这样的表述，信心接近100%。试着把预测拆成三个版本：乐观、最可能、悲观。如果悲观和乐观的情景差异很大，你的"肯定"可能是过度自信。`,
  },
  {
    id: 'framing',
    name: '框架效应（Framing Effect）',
    plain_explanation:
      '同一个问题，换种说法，你的选择就可能改变。"90%存活率"和"10%死亡率"是同一个事实，却导致不同的决定。你被问题的"框架"牵着走，而不是分析事实本身。',
    trigger_signals: [
      'miss out', 'last chance', 'limited', 'guarantee', 'lock in', 'avoid', 'never again',
      '错过', '最后机会', '限量', '保证', '锁定', '避免', '不再',
    ],
    semantic_signals: [
      'this is an opportunity',
      'missing out would be a loss',
      'not choosing is failure',
      'this is the last chance',
      'if I do not decide now it will be too late',
      '这是个机会',
      '错过就亏了',
      '不选就是失败',
      '这是最后的机会了',
      '再不下决定就来不及了',
    ],
    diagnostic_questions: [
      '如果你用完全相反的方式表述（收益变损失，损失变收益），你的选择会改变吗？',
      '你是在孤立地评估这个决定，还是把它当作一系列类似决定中的一部分？',
      '措辞中是否带有明显的情绪色彩（恐惧、希望、公平、剥夺感）？',
    ],
    intervention_steps: [
      '用三种框架重写同一个决定：收益、损失、中性。观察你的判断是否改变。',
      '把单个决定放在长期的一系列类似决定中评估。',
      '去掉所有形容词和情绪化词汇，只看赤裸的事实。',
    ],
    output_language_example:
      `这个offer被包装成"错过就永远没了"——这是典型的情绪框架。试着用完全中性的语言重写这个决定，去掉"错过""机会""最后"等词。你的判断改变了吗？`,
  },
  {
    id: 'halo',
    name: '光环效应（Halo Effect）',
    plain_explanation:
      '你对一个人或事物的整体好感会自动"溢出"到它的具体特质上。一个自信、有魅力的人会被认为更有能力；你喜欢的品牌会被认为质量更好。你用整体感觉替代了逐项分析。',
    trigger_signals: [
      'feels good', 'great', 'reliable', 'premium', 'impression', 'overall', 'temperament', 'manner',
      '感觉好', '很棒', '靠谱', '高级', '印象', '整体', '气质', '谈吐',
    ],
    semantic_signals: [
      'famous so it must be good',
      'big company so it should be reliable',
      'this brand looks premium',
      'the first impression was very good',
      'overall it feels good, cannot say exactly where',
      '名气大所以应该好',
      '大公司应该靠谱',
      '这个品牌看起来高级',
      '给人的第一印象就很好',
      '整体感觉不错，具体哪里好说不上来',
    ],
    diagnostic_questions: [
      '是哪一个具体特质让你产生了正面/负面印象？',
      '如果你独立为每个维度打分（能力、诚信、效率、成本），分数都一样吗？',
      '如果是一个未知品牌或陌生人做了同样的事，你的判断会不同吗？',
    ],
    intervention_steps: [
      '把评估对象拆分成独立的维度，分别打分。',
      '做盲评：隐藏品牌或身份，只看具体事实和数据。',
      '先收集各维度的信息，最后再给整体评价。',
    ],
    output_language_example:
      `你说"面试官给我的感觉非常好"。把"面试官"拆成5个独立维度分别打分：专业深度、沟通清晰度、问题质量、时间管理、对你的尊重程度。如果有某个维度明显低于整体印象，你可能受到了光环效应的影响。`,
  },
]
