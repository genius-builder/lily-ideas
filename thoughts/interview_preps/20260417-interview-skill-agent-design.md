# Interview Skill/Agent Architecture Discussion - 2026-04-17

**Participants:** Lily + Jackie
**Topic:** Why momclawd skill works but promise skill doesn't; how to restructure daily interview prep planning
**Started:** 2026-04-17 21:55 Friday

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: momclawd works because it's small, promise fails because it's five things
**Lily:** momclawd skill 非常好用，scope 很清楚，做 health check 很 genuine 很 concise。但是 promise skill 用来帮我 schedule interview prep 的时候完全不行。我觉得有两个问题：一是 promise 要做的事情太多了，二是 momclawd 的目标很清楚但 promise 不是。

**Jackie:** 分析了两个 skill 的结构差异。momclawd 做一件事：wellness check-in，state 是 per-day append-only，integration 通过 handoff 而不是 inline。promise 同时做 5 件事：tracking, scheduling, time-logging, HTML patching, git commits，而且多个文件要保持 sync（promises.md, wavemind artifacts, 2 HTML pages, git）。任何一个环节出错整个 session 就 derail 了。

## Round 2: Daily planning 应该是 agent 的本职工作，不是 skill
**Lily:** 那 promise 应该 break 成什么？我其实不需要 HTML patching 那些。我的需求就是每天跟我聊天的时候帮我把日程规划好。我每天有 3-4 个 promise 要完成，都是面试准备相关的。学习过程中可能发现 material 不对，要换。我觉得我把需求分散到三个地方了：promise skill, wavemind logging, 还有 Jackie as agent。ideally 应该是我跟一个 agent 对话，agent 去用 skill 帮我完成任务。是不是 Jackie 的 CLAUDE.md 里太多不相关内容导致没弄对？

**Jackie:** 核心判断是 daily planning 不应该是 skill，应该是 agent 的本职工作。momclawd 适合做 skill 因为它 context-light，不需要了解面试 pipeline 或昨天学了什么。但 daily planning 需要知道你在准备哪些公司、到什么阶段、哪些 material 有用，需要判断力。建议：kill promise as a skill，Jackie natively 做 daily loop（聊昨天进度、定今天 3-4 tasks、写到简单 checklist），wavemind 只在 deep thinking 时用，Jackie 的 CLAUDE.md 需要瘦身去掉不相关的 noise。

## Round 3: Context first, skill later. Skills should crystallize from proven patterns.
**Lily:** Jackie 作为 agent 需要很多不同的能力，但不一定要强迫他用 skill。他只需要有 context 知道就好。如果在重复对话中发现了 promise 应该是什么形式，那时候再把它浓缩成 skill。Skill does that.

**Jackie:** 你说的其实是一个 skill design principle：skill 应该是 bottom-up 从 proven pattern 结晶出来的，不是 top-down 设计出来的。momclawd 之所以好用，是因为 wellness check-in 这个 pattern 在你做之前就已经很清楚了，scope 天然就窄。promise 是 top-down 设计的，一开始就塞了太多假设（time logging, HTML patching, reward system），还没验证核心 loop 就堆了一堆 feature。

所以正确的路径是：先让 Jackie 的 CLAUDE.md 里有清楚的 daily planning context（你在准备什么、每天 3-4 tasks、怎么 track），然后在实际对话中跑几轮。等 pattern 稳定了，比如发现 "每次都是先回顾昨天、再定今天、用 checklist 格式写到 promises.md"，那时候再抽成 skill。这样 skill 的 scope 是从实践中长出来的，不是猜出来的。

## Round 4: Context first, skill later. Let the pattern prove itself.
**Lily:** 我们要不要创造一个新的 CLAUDE.md 去瘦身？但 Jackie 作为 agent 需要很多不同的 skills。比如可以用 planning skill，或者也不一定强迫他用 skill，他只需要有 context 知道就好。如果在重复对话中了解到 promise 应该是什么形式，那时候再浓缩成 skill。Skill does that.

**Jackie:** 这就是 skill design 的正确路径。不是先设计 skill 再用，而是先用，pattern 稳定了再 crystallize。

## Round 5: Mock. Jackie reads today's context and does the evening check-in natively.
**Lily:** 那我们来做个 mock。你知道我今天完成了什么吗？给了三个文件：今天的 study log、promises.md、还有 course 目录。了解到这些 context 以后，你会做什么？模拟一下。

**Jackie:** (mock below, in-line. Read today's study log, promises.md, and course directory. Did evening recap: Course 2 complete, ~5h, hit target. Reviewed tomorrow's plan already in promises.md, flagged that subagents course may take longer than 2h. Asked one question about wind-down.)

## Round 6: The real problem. Agent should scan context itself, not be fed.
**Lily:** Mock 的 shape 对，但你漏了核心问题。Throughout the day 我一直在跟你聊，但 session 会 kill 和 restart，context window 会 bloated 或者丢失。理想情况是每天晚上做 recap，agent 自己 check 当天 commit 的东西，找到最相关的 artifacts，基于那个来 plan。不是我喂你信息，是你自己 scan。

另外，agent 提出 plan 做得不好。Plan 应该是我做的，agent 应该帮我 validate 和 flag issues，不是替我 plan。

Key principles：
1. 一天最多 3-4 个 promise，要能 hit
2. 需要 sharp pivot decisions。如果 course 不 work，要主动说 "要不要换"，不要浪费时间
3. Agent 不应该 repeat 我已知的信息，应该提供额外价值
4. 最大的问题：agent 不会 proactively scan context。每次 new session 我都要手动 tell you 去看什么。应该有某种 hook 或 skill 在 session start 时自动做 scanning，这样我不需要 feed 你信息

**Jackie:** 两个选项：改 CLAUDE.md session start routine（更 flexible，agent 可以判断什么重要），或者用 hook（guaranteed to run）。

## Round 7: CLAUDE.md is aspirational, hooks are enforced.
**Lily:** 理想情况可以在 CLAUDE.md 里写 session start routine，但 agent 不一定会 follow CLAUDE.md 里的所有指令。所以实际上需要一个 hook 来 enforce scanning。

**Jackie:** Hook 的设计是 user-prompt-submit-hook，跑 git log + read promises.md + latest artifact，output 注入 context。但需要 guard 防止每条消息都跑。问 Lily 要不要现在写。

## Round 8: The real problem is retrieval, not storage. Harness isn't built for task management.
**Lily:** 为什么每条消息都跑？设计不对。理想情况是把 context memory 准备好，有 index file，经常维护更新，agent 自己去查。但问题是，即使 index 做好了，agent 也不会主动查。这很烦。

这个 harness 不适合做 task management。我们想做的其实跟 LLM Wiki 很像：一个长的 index file document everything，然后让 agent 能查到。但怎么让 agent 去查，这是个难题。

**Jackie (Round 8):** 提了两个解法。A: 把 state 塞进 CLAUDE.md（guaranteed 被读，但需要维护）。B: 接受 harness 不做 task management，用外部工具 + MCP tool query。

## Round 9: 倒反天罡。Agent 应该帮我，不是我帮 agent。
**Lily:** Option A 让我每天给 agent 更新 CLAUDE.md？那我的 agent 存在的意义是什么？Agent 应该自己学习，不是我喂他。Option B 的 war room 我试过了，agent 自己也维不好，后来也没在用。我要的是 agent proactively 帮我维护这些，不是我帮 agent。能不能去查一下大家怎么做的？有什么好的 open source project？

**Jackie (Round 9):** 做了 research。核心发现如下。

## Round 10: Research findings. 让 infrastructure 维护 state，不要让 agent 维护 state。

Research 结果按实用性排序：

**关键 insight：一直失败的 pattern 是让 agent follow 指令去维护 state（promise skill, war room）。成功的 pattern 是让 infrastructure 维护 state，然后注入给 agent。**

**最实际的方案：**

1. **SessionStart hook**（Claude Code 原生支持）。一个 shell 脚本在每次 session 开始时跑，output 自动注入到 agent context。脚本做 `git log --since=midnight`、读 promises.md、找今天的 artifacts。Deterministic，不需要 agent 配合。

2. **claude-memory-compiler**（GitHub，Karpathy-inspired）。三阶段 pipeline：Capture（hooks 存 transcripts）-> Compile（Agent SDK 提取 decisions/lessons，晚上自动 compile）-> Retrieve（structured index，no vector DB）。核心 insight：个人规模（50-500 篇），LLM 直接读 structured markdown index 比 vector search 好。

3. **Karpathy 的 LLM Wiki pattern**。Agent 维护一个 interlinked markdown wiki，自己是 librarian。SHA256 caching，只处理 changed pages。Index 永远在 context 里。这最接近 Lily 说的 "LLM Wiki" 概念。

4. **claude-mem**（46K stars）。AI-powered compression + ChromaDB semantic search。但 Jamie Lord 分析说 80% 的功能跟 Claude Code 原生 auto-memory 重复，只有 semantic search 是真正 additive 的。

**不实际的方案（太重）：** Mem0, Letta/MemGPT, Khoj。都是从头建 agent framework 的，不适合加到现有 Claude Code workflow 上。

**对我们最有价值的 takeaway：**
- SessionStart hook 是最简单的 "不需要 agent 配合" 的方案
- Karpathy wiki pattern 是最接近 Lily 想要的 "agent 自己维护 knowledge" 的模型
- 两者可以组合：hook 注入今天的 raw signals，agent 用 wiki pattern 维护 structured knowledge

## Round 11: Do what's right, not what's easy. Memory Compiler sub-agent.
**Lily:** 不要因为 2 个月 sprint 就选最简单的方案。要做对的事情。

Agent Computer 上的 GitHub Action reminder 模式其实 works very well。那个 pattern 是：infrastructure 定时提醒 agent 去 check war room / lily memory，agent 就真的去做了。我们可以做类似的事情。

核心想法：**每天结束的时候 kick off 一个 hook / skill / agent，compile everything that happened today。** 我每天 commit 很多东西，这些可以被 compile 成一个 structured md file。然后 Jackie 需要看 career stuff 的时候，只读 career 相关的 compiled log。

具体来说：需要一个 **sub-agent 做 memory compiling**。一个 agent 负责 observing + compiling + 维护 structured state。另一个 agent（Jackie）consume 这些 compiled state。分工明确。

原则：**想怎么做是对的，不是怎么做最简单。**

**Jackie (Round 11):** 描述了 Observer Agent 架构。两个角色分工：Observer（compile raw data into structured daily logs by domain）和 Consumer（Jackie/momclawd 只读自己 domain 的 compiled log）。跟 Agent Computer 上 GitHub Action + watchdog pattern 一致。Observer 可以用 cron schedule 或 git hook trigger。

## Round 12: Compiled folder structure. Let's try it tonight.
**Lily:** 可以有 compiled folder，每天 daily log，周日 weekly summary，每月 monthly summary。这样 compounding。要不试一下，今天就做？schedule 是用 Claude 的 schedule 还是 GitHub Action remind？

**Jackie (Round 12):** 两个选项：Claude `/schedule` 或 GitHub Action。建议先用 `/schedule`，轻量够用。先手动跑一次 compile 今天的 daily log，验证 format，再自动化。

## Round 13: Use /schedule. Agent Computer is unstable, can't use GitHub Action route.
**Lily:** 用 schedule。GitHub Action 跟 Discord hook work，但连不到本地电脑。Agent Computer 不稳定，要迁移到别的平台。所以目前只能用 Claude 的 schedule。

**Jackie (Round 13):** 手动跑了第一次 compile。读了今天所有 git commits, promises.md, interview study log, momclawd wellness record，写了 `compiled/2026-04-17.md`。

## Round 14: Format review + 正反馈
**Lily:** Format 可以。但需要加正反馈，每天最大的成就，用一句话，有 human touch。Open Threads 应该放在最上面而不是最下面。Section 名 "Infrastructure" 改成 "Skills & Tools"。"Today's win" 改叫 "正反馈"。正反馈的内容不要太 factual，要有趣、温暖。

**Jackie (Round 14):** 加了正反馈："沙发差点赢了，但你没让它得逞。吃完饭还乖乖回到电脑前把最难的 Unit 4 啃完了。沙发: 0, Lily: 1。" Open Threads 移到顶部。

## Round 15: Hand-drawn illustration + playwright PNG pipeline
**Lily:** 每天画一张 hand-drawn comic，用中文写正反馈。不要 HTML 要直接 render 在 markdown 里的图片。

**Jackie (Round 15):** 用 hand-draw skill 生成 Rough.js HTML（女生在桌前写代码，时钟 9 点，窗外月亮，咖啡冒热气）。用 `playwright screenshot` 转 PNG。Pipeline: HTML -> playwright -> PNG -> markdown inline render。HTML 和 PNG 都放 `compiled/assets/`。

## Round 16: Schedule setup
**Lily:** 设一个 schedule 做 daily compile trigger。

**Jackie (Round 16):** 创建了 remote trigger `trig_01KT3ENVy5JRbL7jTcCaxeLS`，每天 10pm PT 自动跑。Remote agent clone lily-memory, scan signals, write compiled log, commit+push。Illustration 跳过（远程没有 playwright）。

## Promises
- [x] 分析 momclawd vs promise skill 差异
- [x] 确定 daily planning 架构：agent native behavior, not skill
- [x] 确定 Observer Agent 架构：sub-agent compile, other agents consume
- [x] 创建 `compiled/` folder 和第一份 daily log (Apr 17)
- [x] 生成 hand-drawn illustration + playwright PNG pipeline
- [x] 设置 nightly compile schedule (10pm PT, remote trigger)
- [x] 记录 compile flow 到 memory
- [ ] 跑几天验证 format 稳定后，crystallize 成 skill
