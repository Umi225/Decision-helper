# Source Text Map — Thinking, Fast and Slow

## 一、txt 文件结构说明

| 项目 | 详情 |
|------|------|
| 原始文件 | `source-private/Thinking-Fast-and-Slow-_Daniel-Kahneman_..._.txt` |
| 总行数 | 19,189 行 |
| 总字节数 | 1,213,023（约 1.2 MB） |
| 字符编码 | UTF-8（部分字符存在乱码，如 `鈥`） |
| 格式特征 | 纯文本，含分页符 `\f`，目录结构清晰 |

### 内容区域划分

| 区域 | 大致行号范围 | 说明 |
|------|-------------|------|
| 目录 | 1–99 | 含 Part I–V 目录、章节列表、附录列表 |
| 正文 | 100–14,280 | Introduction + 38 章 + Conclusions |
| 附录 | 14,280–16,300 | Appendix A + Appendix B |
| Notes | 16,300–18,800 | 各章注释 |
| Index | 18,800–19,189 | 索引 + 版权页 |

### 章节分布（正文关键节点）

| 章节 | 标题 | 大约行号 |
|------|------|---------|
| Intro | Introduction | 100 |
| Ch1 | The Characters of the Story | 572 |
| Ch2 | Attention and Effort | 980 |
| Ch3 | The Lazy Controller | 1,263 |
| Ch4 | The Associative Machine | 1,672 |
| Ch5 | Cognitive Ease | 2,006 |
| Ch6 | Norms, Surprises, and Causes | 2,437 |
| Ch7 | A Machine for Jumping to Conclusions | 2,714 |
| Ch8 | How Judgments Happen | 3,087 |
| Ch9 | Answering an Easier Question | 3,363 |
| Ch10 | The Law of Small Numbers | 3,666 |
| Ch11 | Anchors | 4,046 |
| Ch12 | The Science of Availability | 4,426 |
| Ch13 | Availability, Emotion, and Risk | 4,709 |
| Ch14 | Tom W’s Specialty | ~5,100 |
| Ch15 | Linda: Less Is More | 5,365 |
| Ch16 | Causes Trump Statistics | 5,728 |
| Ch17 | Regression to the Mean | 6,061 |
| Ch18 | Taming Intuitive Predictions | 6,437 |
| Ch19 | The Illusion of Understanding | 6,829 |
| Ch20 | The Illusion of Validity | 7,168 |
| Ch21 | Intuitions vs. Formulas | 7,648 |
| Ch22 | Expert Intuition: When Can We Trust It? | ~8,200 |
| Ch23 | The Outside View | 8,501 |
| Ch24 | The Engine of Capitalism | 8,862 |
| Ch25 | Bernoulli’s Errors | ~9,300 |
| Ch26 | Prospect Theory | 9,602 |
| Ch27 | The Endowment Effect | 9,998 |
| Ch28 | Bad Events | 10,386 |
| Ch29 | The Fourfold Pattern | 10,750 |
| Ch30 | Rare Events | 11,188 |
| Ch31 | Risk Policies | 11,657 |
| Ch32 | Keeping Score | 11,933 |
| Ch33 | Reversals | 12,340 |
| Ch34 | Frames and Reality | 12,695 |
| Ch35 | Two Selves | 13,134 |
| Ch36 | Life as a Story | 13,450 |
| Ch37 | Experienced Well-Being | 13,630 |
| Ch38 | Thinking About Life | 13,891 |
| 结语 | Conclusions | ~13,996 |

---

## 二、文本质量判断

| 质量项 | 评估 |
|--------|------|
| 可读性 | ✅ 整体可读，段落结构完整 |
| 乱码 | ⚠️ 存在部分乱码字符，主要是 `鈥`（替代了引号、撇号等特殊符号），不影响关键词检索 |
| 页眉页脚噪音 | ⚠️ 存在分页符 `\f` 和少量页码残留（如 `<5>`），可接受 |
| 空白页 | ❌ 未发现大量空白页 |
| 目录结构 | ✅ 目录清晰，可识别 Part / Chapter 层级 |
| 章节标题 | ✅ 正文中有明确章节标题行（部分章节前带 `\f` 分页符） |

---

## 三、Chunk 切分情况

| 项目 | 详情 |
|------|------|
| 是否已切分 | ✅ 是 |
| 切分目录 | `source-private/extracted-text/` |
| Chunk 数量 | 21 个 |
| 单块大小 | 约 60,000 字符（最后一块约 3,667 字符） |
| 命名格式 | `chunk-001.txt` ~ `chunk-021.txt` |
| 切分策略 | 按字符数切分，边界对齐换行符，避免切断单词 |

### Chunk 内容速查

| Chunk | 包含的主要章节 |
|-------|---------------|
| chunk-001 | 目录 + Introduction + Ch1 + Ch2 开头 |
| chunk-002 | Ch2 (主要) + Ch3 + Ch4 (部分) |
| chunk-003 | Ch4 (剩余) + Ch5 |
| chunk-004 | Ch5 (剩余) + Ch6 + Ch7 + Ch8 (部分) |
| chunk-005 | Ch8 (剩余) + Ch9 + Ch10 + Ch11 (部分) |
| chunk-006 | Ch11 (剩余) + Ch12 + Ch13 + Ch14 + Ch15 (部分) |
| chunk-007 | Ch15 (剩余) + Ch16 + Ch17 + Ch18 (部分) |
| chunk-008 | Ch18 (剩余) + Ch19 + Ch20 + Ch21 (部分) |
| chunk-009 | Ch21 (剩余) + Ch22 + Ch23 + Ch24 (部分) |
| chunk-010 | Ch24 (剩余) + Ch25 + Ch26 + Ch27 (部分) |
| chunk-011 | Ch27 (剩余) + Ch28 + Ch29 + Ch30 (部分) |
| chunk-012 | Ch30 (剩余) + Ch31 + Ch32 + Ch33 (部分) |
| chunk-013 | Ch33 (剩余) + Ch34 + Ch35 (部分) |
| chunk-014 | Ch35 (剩余) + Ch36 + Ch37 + Ch38 + Conclusions (部分) |
| chunk-015 | Conclusions (剩余) + 过渡内容 |
| chunk-016 | Appendix A 开头 + 部分 |
| chunk-017 | Appendix A (剩余) + Appendix B |
| chunk-018 | Appendix B (剩余) + Notes 开始 |
| chunk-019 | Notes |
| chunk-020 | Notes (剩余) + Index |
| chunk-021 | Index (剩余) + 版权页 |

---

## 四、关键词定位表

> 搜索范围：全部 21 个 chunk  
> 搜索方式：不区分大小写，匹配子串  
> 匹配次数为粗略计数，包含正文、注释、索引中的出现。

| Keyword | Matching Chunk(s) | Approx. Location | Worth for Decision Bias Checker |
|---------|-------------------|------------------|--------------------------------|
| **System 1** | chunk-001 ~ chunk-016, chunk-018, chunk-020 | 贯穿全书，Part I 最密集 | ⭐ 核心概念，必读 |
| **System 2** | chunk-001 ~ chunk-016, chunk-018, chunk-020 | 贯穿全书，Part I 最密集 | ⭐ 核心概念，必读 |
| **intuition** | 几乎全部 chunk（001~021） | 贯穿全书 | ⭐ 核心概念，必读 |
| **anchoring** | chunk-005, 014~020 | Ch11 为主，附录/Notes 有引用 | ⭐ 核心启发式，必读 |
| **availability** | chunk-001, 004~006, 010, 013~015, 017~020 | Ch12–Ch13 为主 | ⭐ 核心启发式，必读 |
| **loss aversion** | chunk-004, 011~013, 017~020 | Ch28 为主，Part IV 密集 | ⭐ 核心概念，必读 |
| **sunk cost** | chunk-013~015, 019~020 | Ch34 / Notes 提及 | ⭐ 相关概念，建议读 |
| **confirmation** | chunk-004, 012~013, 017, 020 | 零星出现，非专章主题 | ⚠️ 非本书重点，可略读 |
| **overconfidence** | chunk-001, 004, 006~011, 016, 019~020 | Part III (Ch19–Ch24) 密集 | ⭐ 核心概念，必读 |
| **framing** | chunk-001, 004, 011~018, 020 | Part IV (Ch25–Ch34) 密集 | ⭐ 核心概念，必读 |
| **halo effect** | chunk-001, 004~005, 008~009, 019~020 | Introduction / Ch4 / Index 提及 | ⭐ 相关概念，建议读 |
| **planning fallacy** | chunk-010, 013, 016, 019~020 | Ch23 / Notes 提及 | ⭐ 相关概念，建议读 |
| **prospect theory** | chunk-001, 004, 011~017, 019~020 | Ch26 为主，附录 B 全文 | ⭐ 核心理论，必读 |
| **base rate** | chunk-006~008, 010, 016, 019~020 | Ch14–Ch16 密集 | ⭐ 核心概念，必读 |
| **status quo** | chunk-009, 011~012, 017~018, 020 | Ch26 / Ch27 附近 | ⭐ 相关概念，建议读 |
| **endowment effect** | chunk-001, 011~014, 018~020 | Ch27 为主 | ⭐ 核心概念，必读 |

### 关键词密度总览

| 优先级 | 关键词 | 核心对应章节 | 推荐 Chunk |
|--------|--------|-------------|-----------|
| P0（必读）| System 1 / System 2 / intuition | Part I (Ch1–Ch9) | chunk-001 ~ chunk-005 |
| P0（必读）| anchoring | Ch11 | chunk-005 ~ chunk-006 |
| P0（必读）| availability | Ch12–Ch13 | chunk-006 |
| P0（必读）| prospect theory | Ch26 + Appendix B | chunk-010 ~ chunk-012, chunk-017 |
| P0（必读）| loss aversion / endowment effect | Ch27–Ch28 | chunk-011 ~ chunk-013 |
| P0（必读）| framing | Ch29–Ch34 | chunk-011 ~ chunk-014 |
| P0（必读）| overconfidence | Ch19–Ch24 | chunk-008 ~ chunk-010 |
| P1（建议读）| base rate | Ch14–Ch16 | chunk-006 ~ chunk-007 |
| P1（建议读）| planning fallacy | Ch23 | chunk-009 ~ chunk-010 |
| P1（建议读）| sunk cost | Ch34 / Notes | chunk-013 ~ chunk-015 |
| P1（建议读）| halo effect | Ch4 / Index | chunk-004 ~ chunk-005 |
| P1（建议读）| status quo | Ch26–Ch27 | chunk-011 ~ chunk-012 |
| P2（可选）| confirmation | 零星提及 | chunk-004, 012~013 |

---

## 五、建议下一步优先读取的 Chunk

### 第一批：核心概念（P0）

| 优先级 | Chunk | 理由 |
|--------|-------|------|
| 1 | **chunk-001** | Introduction 定义全书框架，System 1 / System 2 首次系统阐述 |
| 2 | **chunk-005** | Ch10–Ch11，anchoring（锚定效应）专章 |
| 3 | **chunk-006** | Ch12–Ch14，availability（可得性启发式）专章 + base rate |
| 4 | **chunk-010** | Ch24–Ch26，prospect theory（前景理论）核心章节 |
| 5 | **chunk-011** | Ch27–Ch30，loss aversion / endowment effect / framing 密集 |
| 6 | **chunk-012** | Ch31–Ch33，framing / keeping score / reversals |
| 7 | **chunk-013** | Ch34–Ch35，frames and reality / Two Selves |
| 8 | **chunk-008** | Ch19–Ch21，overconfidence 专章开始 |
| 9 | **chunk-009** | Ch22–Ch24，expert intuition / outside view / planning fallacy |

### 第二批：补充与验证（P1）

| 优先级 | Chunk | 理由 |
|--------|-------|------|
| 10 | **chunk-004** | Ch6–Ch8，halo effect / norms / judgment 机制 |
| 11 | **chunk-007** | Ch16–Ch18，base rate / regression / intuitive predictions |
| 12 | **chunk-014** | Ch36–Ch38 + Conclusions，总结性内容 |
| 13 | **chunk-017** | Appendix B（Choices, Values, and Frames），prospect theory 原始论文摘要 |

### 第三批：索引与注释（P2，可选）

| 优先级 | Chunk | 理由 |
|--------|-------|------|
| 14 | **chunk-018 ~ chunk-021** | Notes + Index，用于交叉验证术语定义和引用来源 |

---

## 六、执行摘要

| 检查项 | 结果 |
|--------|------|
| 是否成功读取 txt | ✅ 是，1.2 MB 纯文本 |
| 是否进行了 chunk 切分 | ✅ 是，已切分为 21 个 chunk，存放于 `source-private/extracted-text/` |
| 建议优先分析的 chunk 列表 | chunk-001, 005, 006, 010, 011, 012, 013, 008, 009（P0 核心） |
| 是否有乱码或文本质量问题 | ⚠️ 存在少量 `鈥` 类乱码（引号/撇号转码问题），不影响阅读；存在 `\f` 分页符和少量页码残留 |
| 是否修改了业务代码 | ❌ 否，仅进行文本检查、chunk 切分和映射表生成 |
