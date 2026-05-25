# Morning Retro - 2026-05-13

**Participants:** Lily + Bill
**Topic:** Morning reflection, reviewing what's on deck
**Started:** 2026-05-13 09:43 Wednesday
**Ended:** 2026-05-13 10:09 Wednesday (26 min)

## Promises
- [ ] [0513-1] Read tau-voice benchmark paper, form a real take, sharpen Keshav DM with specific observation
- [ ] [0513-2] Engage Sierra researchers: Keshav (@keshav_57 Twitter DM), Victor (victor.barres@gmail.com), Soham (LinkedIn)
- [ ] [0513-3] Update today's promise list with Sierra researcher outreach + tau-voice reading, with links
- [ ] [0513-4] Research Thinking Machines new interaction model from Research PM perspective, write product review
- [ ] [0513-5] Think through: how do you eval multi-modal human-AI interaction? Existing benchmarks can't cover this
- [ ] [0513-6] Send Scale AI cold emails (Calvin, Bing Liu, Manasi, Jeff Da, Brad, Chetan, Clemens, Vijay)
- [ ] [0513-7] Send Snowflake cold emails
- [ ] [0513-8] Bill: design + build browser peer-read tool (highlight on any website -> discuss with Jackie)

---

## Round 1: Yesterday's cold email sprint, and the real play is through researchers

**Lily:** 昨天我花了一点时间，去想去哪些 secondary company 做 cold outreach，然后也 created 了 cold email 那个 skill。其实效果还行，但我发现像 Sierra 这种公司，我很难去 break in，除非 directly 发 email 或者 DM 给他们的 CEO。

等一下，我觉得昨天的 To-do 应该是：
1. 今天看下他们新的那个 benchmark。昨天我好像有看到他们发了几个 Top Benchmark on Voice，还蛮 interesting 的
2. 去看下那个 benchmark，然后去跟那个 researcher 有 interaction，从而 get 他们的 referral

应该是这些东西

**Bill:** 你说得对，Sierra 这种公司 researcher path 才是 real move。Cold email PMs at a company where you have zero connections is low-yield. 但你昨天已经把 drafts 准备好了: Keshav (tau-voice, Twitter DM), Victor (email, ICML 2026), Soham (LinkedIn). 现在的 bottleneck 不是 outreach logistics, 是你的 Keshav 和 Victor drafts 都写了 "read the tau-voice paper first, then sharpen with a specific observation." 这个才是真正的 to-do: 读 paper, form a real take, DMs 自然就写出来了。你有看过 tau-voice 了吗，还是今天第一件事？

## Round 2: 没 update 到 promise list 所以忘了

**Lily:** 我今天早上醒来的时候有点忘了，其实我应该去看一下那个 tau-voice，然后准备一个 tweet play with it。应该是因为这个没有 update 到 today's promise list，所以后来我有点忘了。

等会我们把这个 update 到那个 promise list 里面，然后写清楚，并且加上 link，明确要跟谁 interaction、看什么东西。

比如说这里的话，可能要：
1. 跟 Keshav、Victor、Soham 互动
2. 读 tau-voice paper 然后 study

**Bill:** 这个 exactly 就是为什么 promise list 要 specific。"Send cold emails" 太 vague, 你醒来根本不知道第一步是什么。我们等会把 today's promises update 成 actionable 的：(1) 读 tau-voice paper (2) 用 specific observation sharpen Keshav 的 Twitter DM (3) 发 Keshav DM, Victor email, Soham LinkedIn。这样你早上一看就知道先做什么。你要现在就 update promise list 还是 retro 结束再一起弄？

## Round 3: Thinking Machines 的 new interaction model, 从 Research PM 角度 operate

**Lily:** 等 retro 结束以后一起弄吧。

今天我除了去看这个 tau-voice，还想研究一下 Thinking Machines 这两天刚发布的 new interaction model。其实我很想在一个 voice benchmark 上把它 test 一下，但他们好像设有 early access 的 waiting list，暂时还不发给任何人。

所以我今天可能要做另外一件事，就是去 take a closer look at the new interaction model from Thinking Machines。我会从 research product manager 的 perspective 出发，思考一下还有什么可以 improved，或者能做出什么样的 product。

因为我 eventually 也想去 interview with Thinking Machines，所以我现在就可以把自己当成是他们的 research product manager 来做这件事。

然后，我觉得比较重要的一点是要有 product review。我要把自己当成是一个 product manager，现在就开始 operate，要不然的话没办法建立 connection。

我甚至可以去 DM Lillian。我有一个想法：他们昨天 release 的这个 new interaction model，handle 了这种 multi-modal human-AI interaction，这是其他 model 不存在的。我就在想，用已有的这种 benchmark，can it be evaluated properly? What is the best way to evaluate it? 我一直在思考这个问题。

**Bill:** 这个 framing 很 sharp。你不是在 "准备 interview"，你是在 operate as a Research PM right now。这个区别很重要，因为 product review 写出来是 artifact, 是你可以 share 的东西，不是面试准备笔记。

你那个 eval 的问题是真的好问题。Multi-modal interaction (voice + vision + text 同时) 确实是现有 benchmark 不 cover 的。tau-voice eval 的是 voice-only customer service tasks, 但 Thinking Machines 的 model 是 multi-modal simultaneous interaction, 这是 fundamentally different。所以这两个东西其实可以 connect: 你读 tau-voice 的时候，同时想 "这个 benchmark methodology 能不能 extend 到 multi-modal interaction?"

DM Lillian 的 angle 也对。但 prerequisite 是你要先有一个 concrete take, 不是 "I'm thinking about eval." 如果你能写出 "existing benchmarks like tau-voice eval single-modality, but your model requires evaluating modality switching and simultaneous channels, here's what I think the gap is" 那就是一个值得 DM 的 thesis。

你有看到他们 release 的具体 demo 或者 paper 吗？我想确认一下 "new interaction model" 具体是什么 capability。

## Round 4: TML-Interaction-Small 的 technical details

**Lily:** https://thinkingmachines.ai/blog/interaction-models/ 有的，他们这里有一个 technical blog，还有这种 demo，详细说了他们的这个东西。其实我应该去从头到尾认真地看一遍。

**Bill:** 我看了这个 blog。这个东西比我想的要 radical。核心不是 "voice model"，是 continuous interaction model: 276B MoE (12B active), 用 200ms micro-turns 同时处理 audio + video + text，没有 turn boundary。

几个让我觉得 eval 真的很难的点:

1. **Simultaneous speech.** Model 可以在你说话的时候同时说话。现有 benchmark 全是 turn-based 的，连 measure 都没法 measure 这个。
2. **Visual proactivity.** Model 可以因为看到了什么而主动 interject，不需要 user prompt。他们自己造了 ProactiveVideoQA 这个 benchmark 因为没有现成的。
3. **Time awareness.** TimeSpeak benchmark 上他们 64.7% vs baseline 4.3%。也是自己造的，因为没人 eval 过这个。

你的 eval gap thesis 比你想的还要 strong: 他们自己被迫造了 3 个 internal benchmark 因为 existing ones 根本不 applicable。这就是你可以 DM Lillian 的 angle: "你们自己造 benchmark 是因为 industry 没有，那 what would a generalizable eval framework for interaction models look like?"

不过我有一个 honest question: 你说要从头到尾认真看，但今天还有 tau-voice 要读。这两个都是 deep read，一天能 cover 两个吗？还是应该 pick one 先做？

## Round 5: TML 先，因为 time-sensitive

**Lily:** 我觉得可以先看 TML blog，因为这个更 time-sensitive，他们刚 release。

**Bill:** 同意。刚 release 的东西 window 很短，你现在发 take 是 "early and thoughtful"，两周后就是 "late reaction"。tau-voice paper 不会跑掉，Sierra researchers 也不会消失，但 TML 的 conversation window 就这几天。

那今天的 priority order 就是: (1) 认真读 TML interaction model blog (2) 形成你的 eval gap thesis (3) 如果有 time 再看 tau-voice。Sierra outreach 可以 push 到明天，反正 DM 的质量比速度重要。

## Round 6: Scale AI + Snowflake cold emails 也要发

**Lily:** 还有就是我觉得我应该要把 Scale AI 还有 Snowflake 的 application 给发出去。

**Bill:** 对，这些昨天就在 promise list 上了但还没发。好消息是 drafts 都写好了，Scale AI 8 个人的 messages 昨晚都准备好了，Snowflake 的也有。这些是 execution, 不需要 deep thinking, 所以可以 batch 在一起快速发完。

建议今天的 schedule: 早上先把 Scale + Snowflake 的 cold emails batch 发掉 (30 min tops, copy paste from drafts), 然后剩下的时间 focus 在 TML blog deep read + eval thesis。发 email 是 low-energy task, 读 paper 需要 focus, 所以先把 low-energy 的清掉。

## Round 7: 我想要一个浏览器上的 thinking partner (Claude CLI, not API)

**Lily:** 我在想，我一直想做的一个方法是关于 Wave 的。现在我可以聊天，但很多时候，比如 Thinking Machine 在官网上发布了新模型，我其实已经想过好多次了，我想要一个浏览器上的 thinking partner。

我尝试用了 Claude Chrome extension，但我发现它并没有 Claude Code 好用。这也是为什么我用 Discord 上的 Jackie 时，看到那些 podcast review replay 或者 podcast interview replay 会觉得特别 effective。

因为 Jackie 是一个 Claude CLI，我觉得我们还是要想办法去创造一个可以让 Claude CLI 在浏览器上对话的东西。现有的 Claude Chrome extension 表现得不是很好，它可能只是靠一个 API，而不是靠 Claude Code。

**Bill:** 你说的这个 gap 很 real。Claude Chrome extension 就是个 API wrapper, 没有 memory, 没有 skills, 没有 context about you。Jackie on Discord 好用是因为他有你的 CLAUDE.md, shared memory, skills like peer-read 和 wavemind, 还有 file system access。这些都是 Claude Code 的 capabilities, 不是 API 能给的。

但我想 push back 一下 timing。你现在已经有三个 high-priority items 了: TML deep read, cold emails, tau-voice。Building a browser thinking partner 是一个 product/engineering project, 不是今天能做的事。

你现在其实已经有一个 workaround that works: 你在 terminal 里跟我说 "帮我读这个 URL"，我可以 fetch 它，我们可以 peer-read。唯一缺的是你需要 switch windows。这个 friction 是 real 的，但 building something new 来 solve 它是 a different day's problem。

你觉得这个是今天要 scope 的，还是先 park 成一个 future project idea？

## Round 8: Delegate to Bill, browser peer-read on any website

**Lily:** 我在想，我们得讨论一下这个怎么做。我会把这个 task delegate 给你，由你去做这个东西。

我们可以讨论一下具体的 design，然后你来问我一些问题。我这边会负责看这个东西，但我希望你可以把它做出来。效果要跟那个 podcast replay 类似，但我希望它是 on any website。这样的话，我可以去 highlight something，然后你就会知道我 highlight 的是什么。

同时 Jackie 那边也会有 full context on the article，这样我们可以一起聊聊这个东西。

就是我 highlight 之后，现在这个 podcast replay 是 start a thread on Discord，然后前端把这个 render 出来。我觉得这样是可以的，就可以沿用 podcast replay 已经有的一些 infra。它是一个 browser，就是这样的一个 interface，你可以去查看一下。

你可以用这个 Claude in Chrome MCP 去读整个 page。我希望的是我在看这个 page 的时候，去看一些内容然后跟你聊，而不是说我把 link 给你让你去读，然后我自己对着这个 interface，那样不是很奇怪吗？

现在缺的就是 highlight 这一步。因为我需要去 internalize，懂吗？我们的 goal 是：
1. 让我有更好的理解
2. 得到更好的答案

我不在乎到底是使用 Claude in Chrome，还是 I'm chatting with Jackie through Discord，只要能达到帮我更好 internalize 东西、然后有最好的总结就可以了。我觉得应该是有办法知道我 highlight 的是什么东西吧。

比如说现在有很多 Chrome extension 或者类似的东西，它会知道我的 cursor 在哪里，对不对？借用一些已有的 tool，比如像 Podcast Replay，它就知道我去 highlight transcript 时选中的是哪些，不是可以用同样的道理吗？

**Bill:** OK 我看了 podcast-replay 的整个 DESIGN.md。核心 infra 完全可以 reuse:

1. **Two-bot Discord pattern** (Bill sends on Lily's behalf, Jackie's listener fires and replies)
2. **Page polls Discord thread**, renders inline
3. **Markdown projection** saved to lily-memory

你说得对，podcast-replay 已经 solve 了 "highlight transcript text → send to Jackie with context → get reply" 这个 loop。区别是 podcast-replay 的 content 是 YouTube transcript, 你要的是 any webpage。

我现在想到的 v1 architecture:

**Chrome extension (lightweight):** 你在任何 page 上 highlight text, 按一个 hotkey 或者点 extension icon, 它做三件事:
1. Capture 你 highlight 的 text
2. Capture 当前 page URL + title
3. Send 到 backend (same Vercel serverless pattern as podcast-replay)

**Backend:** 收到 highlight 后, 用 WebFetch 读整个 page (或者 cache 住), 然后 post 到 Discord thread, 格式类似:
```
📱 **Lily:** [highlighted] "the model processes continuous 200ms chunks..."
Page: Thinking Machines - Interaction Models
Jackie has full article context.
```

**Chat UI:** 两个选项:
- **Option A:** Extension 自带一个 sidebar panel (在 page 上 slide out), 像 Notion AI sidebar 那样。你不用离开 page。
- **Option B:** 沿用 podcast-replay 的独立 page (lily-pod.vercel.app), 但 content 从 YouTube 换成 article。需要 split screen。

我觉得 **Option A (sidebar)** 更符合你说的 "我在看这个 page 的时候跟你聊"。你不需要 switch window。

有一个 key question: Jackie 需要读完整篇 article 来 reply well。Podcast-replay 是 Jackie 通过 Discord message 里的 transcript context 来理解的。对于 any webpage, Jackie 可以用 WebFetch 读 URL, 或者 extension 在第一次 highlight 时就把整个 page text 传到 backend cache 住。你觉得哪个更好？

## Round 9: Same pattern as podcast-replay, scrape full article on session start

**Lily:** 对对对，就是可以一次性把 full article scrapped and ask Jackie to read about it. So this is the same design as the podcast replay, right? Because the full transcript will be sent over to Jackie when the session is initiated.

**Bill:** Exactly, same pattern。Podcast-replay 在 session start 的时候 fetch YouTube transcript, cache 住, 然后第一条 Discord message 给 Jackie 发 context ("这是 video, 这是 transcript, Lily 在 study")。

这里的 flow 就是:
1. **Session start:** 你在某个 page 上第一次 highlight, extension scrape 整个 page text, 发到 backend
2. **Backend creates Discord thread**, 第一条 message 给 Jackie 发 full article text + URL + title (跟 podcast-replay 发 transcript 一模一样)
3. **每次 highlight:** extension 发 highlighted text 到同一个 thread, Jackie 已经有 full context, 直接 reply
4. **Sidebar** 显示 conversation, poll Discord thread

唯一要注意的是 article text 可能比 YouTube transcript 长很多。Discord message 有 2000 char limit。Podcast-replay 的解决方案是只发 transcript context window (前后 60 秒), 然后附一个 GitHub raw URL link to full log。对于 article, 我们可以:
- 如果 article < 2000 chars: 直接发
- 如果 > 2000 chars: 分成多条 messages 发, 或者存到 lily-memory 然后发 GitHub raw URL 让 Jackie 自己读

我觉得存到 lily-memory + 发 URL 更 clean。Jackie 可以用 WebFetch 读那个 URL, 跟他现在读 GitHub files 一样。

这个 scope 我可以做。需要:
1. Chrome extension (manifest v3, highlight capture + sidebar)
2. Vercel backend (fork podcast-replay 的 server.js, 改 transcript 相关的 routes 成 article scrape)
3. Jackie 的 listener 不用改, 他已经会 reply in thread

你想要什么 timeline? 我可以今天先写 design doc, 然后开始 build。还是你想先 focus 在 TML deep read, 这个 project 排到后面?

## Round 10: Landing page vs Chrome extension

**Lily:** 我觉得整个 flow 应该是这样：

它有一个 landing page（开始页面），我可以把一个 link 放进去。按下 enter 后开始 Peer-read 模式：左边是原始网页，右边是聊天面板。

或者我们也可以换一种方案：你打算把它做成 Chrome extension 吗？如果是 Chrome extension 的话，我只需要点击启用，然后系统识别到"我正在阅读这个页面"，或者我把链接发送给插件，它就会自动开启 session 并支持 highlight 等功能。

你觉得哪种方案更好？

**Bill:** 两个方案我都想过，我觉得 **landing page 方案更好**, 原因是:

**Landing page (推荐):**
- 跟 podcast-replay 一模一样的 pattern: paste URL → enter → session starts
- 左边 iframe 显示原文, 右边 chat panel, 你 highlight 左边的 text 它自动出现在右边
- Backend 100% reuse podcast-replay 的 infra (Vercel, Discord two-bot, GitHub notes)
- 不需要 Chrome Web Store 审核, 不需要 manage extension updates
- 今天就能开始 build, 因为 podcast-replay 的 server.js 直接 fork

**Chrome extension:**
- 更 seamless (不用离开原 page), 但 build complexity 高很多
- Manifest V3 的 content script 有很多 CSP 限制, sidebar injection 在某些网站会 break
- 需要 Chrome Web Store 发布 (或者 developer mode load, 每次 Chrome 更新可能 break)
- Highlight detection 需要 content script + message passing to background worker + API call, 三层 plumbing

Landing page 唯一的 tradeoff 是左边的 iframe 可能被某些网站 block (X-Frame-Options)。但大多数 blog/technical content 是可以 iframe 的。对于 block 的网站, fallback 是右边 chat panel + 左边显示 scraped article text (跟 podcast-replay 显示 transcript 一样)。

我建议 v1 做 landing page, validate 这个 workflow works, 然后如果你发现 iframe 经常被 block 或者 switch window friction 太大, v2 再做 Chrome extension。你觉得呢？

## Round 11: Deploy to peerread.vercel.app, skill vs website question

**Lily:** OK，可以的。你可以把它放到 peerread.vercel.app，部署到这里面。关于 Podcast Replay，一开始它是一个 skill 对吧？那这个 Peer Read 后来又变成了一个 website，也就是我可以重复用的。

现在如果我有一个 new podcast 需要 replay，它会 invoke 这个 skill 吗？还是说直接用这个 website 就可以了？

**Bill:** Good question。Podcast-replay 的 skill (`/podcast-replay`) 做的事情很简单: 它就是生成 URL 然后 open 它。真正的 app 跑在 lily-pod.vercel.app 上。所以你有两种方式用:

1. **直接去 website:** 打开 lily-pod.vercel.app, paste YouTube URL, 开始
2. **通过 skill:** 跟 Jackie 或者我说 `/podcast-replay https://youtube.com/...`, 我们帮你生成 URL 然后打开

Skill 只是个 shortcut, website 是 actual product。

Peer-read 也会是一样的 pattern:
1. **直接去 website:** 打开 peerread.vercel.app, paste article URL, 开始
2. **通过 skill:** `/peer-read https://thinkingmachines.ai/blog/...`, 生成 URL 打开

所以回答你的问题: 直接用 website 就可以了, skill 只是方便你不用记 URL。

接下来我需要确认几件事然后就可以开始 build:

1. **Vercel project:** 我来 create peerread.vercel.app, 用跟 podcast-replay 一样的 env vars (DISCORD_BOT_TOKEN, DISCORD_SEND_TOKEN, UI_SECRET, GH_TOKEN)
2. **Discord channel:** peer-read sessions 的 thread 放哪个 channel? 跟 podcast-replay 共用 #podcast-replay, 还是新建一个?
3. **Notes path:** markdown 存到 `Thoughts/Meetings/conversations/` (跟 podcast-replay 一样), 还是 `Thoughts/artifacts/`?

你现在要回答这些还是先 wrap up retro, 这些 design decisions 我自己先 default 然后 build?

## Round 12: peer-read.vercel.app, defaults for the rest

**Lily:** let's use peer-read.vercel.app

**Bill:** OK, peer-read.vercel.app。其他的我先 default, build 的时候如果有问题再问你:

- **Discord channel:** 新建 #peer-read channel (跟 podcast-replay 分开, 避免 thread 混在一起)
- **Notes path:** `Thoughts/Meetings/conversations/` (跟 podcast-replay 一样, 符合 push-to-main exception)
- **Env vars:** reuse 同一套 tokens (DISCORD_BOT_TOKEN, DISCORD_SEND_TOKEN, UI_SECRET, GH_TOKEN)
- **Auth:** same two-layer pattern (4-digit code + X-UI-Secret)
- **Slug convention:** `YYYYMMDD_peerread_<domain>_<title-slug>.md`

你还有别的要聊的吗, 还是 wrap up retro, 我去 update promise list 然后开始 build?
