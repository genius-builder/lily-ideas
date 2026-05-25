# Lens: Thariq Shihipar - 2026-05-16

**Participants:** Lily + Thariq
**Persona source:** People/20260516_anthropic_thariq.md
**Started:** 2026-05-16 17:15 Saturday
**Topic:** How to write a technical article about TML's Interaction Model

## Article Outline

**Title:** "I Tried to Build My Own Interaction Model. Here's What's Actually Hard."

**Opening:**
TML drops their interaction model demo. I watch it and think: wait, I have a similar setup — OpenAI Realtime for voice + Claude Code CLI for reasoning and tools. A dual-model system I built two months ago. I'm curious: how close can my stitched-together version get to what they trained end-to-end? Let me test each of their demo capabilities with my system and find out.

**Format:** Side-by-side, capability by capability.

| # | TML Demo Capability | Test with my system | Expected result |
|---|---|---|---|
| 1 | Dialog Management | Test turn-taking, context retention | Partial — can manage turns, but rigid |
| 2 | Verbal/Visual Interjection | Try to interrupt, inject mid-speech | No — interjection is trained behavior, not API-configurable |
| 3 | Simultaneous Speech | Try full-duplex overlapping speech | No — OpenAI Realtime is half-duplex in practice |
| 4 | Time Awareness | Ask "what time is it" mid-conversation | Partial — via tool call to CLI, adds latency |
| 5 | Simultaneous Tool Call | Ask to search while talking | Yes but awkward — CLI does it, voice model pauses waiting |
| 6 | Search + Generative UI | Ask for research + visual output | Yes — CLI shines here, but no streaming back to voice |

**Closing pattern:** Everything about capability (tools, search) I can stitch. Everything about interaction quality (interjection, simultaneous speech, natural turn-taking) I can't. That's the gap end-to-end training closes.

**Per section structure:**
- What TML demoed (with link/screenshot)
- What I tried with my system
- Result + product-level explanation of why

---

## Alternative Narratives (explored but not chosen)

**V1: Personal Journey → Bigger Implication**
Personal frustration (GPT-4o voice can't call tools) → build dual-model → hit the wall → TML's breakthrough → bigger implication: interaction models open the door for more people (not just superhumans). Andrew's reframe: natural interaction = AI reaches grandma, kids, anyone who never typed in ChatGPT.

*Problem: too many ideas, not focused enough. 想表达的太多。*

**V2: The Democratization Thesis**
Mainstream pushes autonomous agents (longer execution, human out of loop). TML goes against it: keep humans in loop. At first seems niche. But Andrew's insight: if interaction is natural enough, it reaches a broader audience than ChatGPT ever did. iPad/Alexa penetration >> Claude users. The "Superman multiplier" — even for niche superhuman users, the output could be enormous.

*Problem: opinion piece anyone could write. 没有 builder credibility backing it up。*

**V3 (chosen): "Can I build my own interaction model?"**
Curiosity-driven. Side-by-side demo comparison. Show don't tell. Builder credibility + concrete results.

---

## Promises
- [ ] [0516-1] Debug Jackie voice service, test each of the 6 TML demo capabilities with my dual-model system
- [ ] [0516-2] Record results per capability (works / partial / can't do + why) as article data
- [ ] [0516-3] Draft article: "I Tried to Build My Own Interaction Model. Here's What's Actually Hard."
- [ ] [0516-4] Do ablation comparison: OpenAI Realtime with vs without CLI back-end

## References
- [TML Interaction Model paper](https://thinkingmachines.ai/blog/interaction-models/)
- [Jackie Voice Service design doc](../../../Build/AgentsOrg/specs/jackie_voice_service_design.md)
- [Voice service source](../../../GeniusTeam/genius-product/voice-service/)
- [OpenClaw Voice Call Plugin docs](https://docs.openclaw.ai/plugins/voice-call)
- [Andrew conversation on TML](./20260515_andrew_interaction_model.md)
- [Jackie peer-read session on TML](../../../Thoughts/Meetings/conversations/20260513_peerread_thinkingmachines-ai.md)
- [Thariq technical writing workshop wrapup](./20260516_milksandmatcha_thariq_wrapup.html)

---

## Round 1: Entry Point and Writing Rhythm
**Lily:** 我想跟你聊一下我该怎么去写一个 technical article。我今天看了一些 tutorial，你之前给的建议（找到我的 narrative）我也看了。我想先把跟 Jackie、Andrew 交流过程中产生的想法提取出来，看哪些可以作为 entry point 或者 writing rhythm。

**Thariq:** You have two distinct threads most people writing about TML would never have. Thread 1: you built the same architecture they published. Jackie = interaction model + Claude tool-calling back. You did at the system level what they trained end-to-end. Thread 2: Andrew's democratization reframe — everyone thinks TML is niche superhuman tooling, Andrew flipped it: if interaction is natural enough, your grandma uses it.

Entry point: don't start with "TML released a paper." Start with your own frustration — paid $200 for GPT-4o voice, best conversational partner, but couldn't call tools. Hacked together a dual-system workaround. Then TML published a paper validating exactly that architecture end-to-end.

Writing rhythm: personal frustration → your hack → TML's elegant solution → the biology insight (200ms) → the bigger implication (who is this for?). Each section earns the next.

Question: do you want a technical deep-dive (architecture, MOE, SGLang caching) or a thesis piece ("interaction should be native, not scaffolding, and here's why that changes who can use AI")?

## Round 2: Language Matching
**Lily:** 当我跟你说 a mix of Chinese and English 的时候，我希望你也跟我说同样的 language。

**Thariq:** 没问题。From now on 我 match 你的 language style。继续聊 — 你想写 deep-dive 还是 thesis piece？

## Round 3: Leading with Real Experience
**Lily:** 他说应该先写 what you genuinely use, real experience。那我确实可以写一下我自己做的 voice agent 对不对？我可以写我怎么做 Jackie 的，为什么我要用一个 front interaction model 和 back-end calling model。虽然我的方法跟 Thinking Machines 的 interaction model 不太一样，但我们的 goal 是一样的。

**Thariq:** 对，这就是你的 unfair advantage。大部分人写 TML 那篇 paper 只能从读者角度 comment，但你是 practitioner — 你 hit 了同一个 wall（real-time voice 不能 call tools），自己 hack 了一个 solution，然后 TML publish 了一个 end-to-end trained version of the same idea。

这个 narrative 比 "here's what TML did" 强太多了。因为你能写出 the pain that motivated the architecture。GPT-4o voice 很好但 tool calling 很 dumb，所以你 split 成两个 model，manually manage context between them。TML 的 insight 是把这个 train end-to-end with MOE。

一个 suggestion：don't just describe your architecture。Show the moment it breaks。你跟 Jackie peer-read 那个 session 里说过 — "sometimes it works, sometimes it doesn't。" 那个 failure mode 是什么？Reader 最 engage 的地方不是 "I built X"，是 "I built X, and here's exactly where it falls apart, which is why TML's approach matters。"

你觉得你能 articulate 那个 specific failure mode 吗？比如 latency？context loss between the two models？还是 something else？

## Round 4: The Walkie Talkie Story
**Lily:** 我做的这个 agent 叫 Walkie Talkie。起这个名字因为我想要它既能 talk 也能有行动，像电影里那样两个人通过 walkie talkie 协作。

开发过程：
1. 初始阶段：用 OpenAI Real-Time API。可以沟通聊天，但感觉非常 pale，很 AI 化，讲话没有人性。
2. 优化阶段：用 agent.md 赋予 personality，prompt tuning 让它更 genuine。

**Thariq:** 好，先暂停一下。你刚才说的这个 progression 很好 — 从 "能说话但没有灵魂" 到 "通过 prompt tuning 给它人性。" 这其实已经是一个很好的 opening hook for the article。

但我想 push 你一下：这篇文章如果只写 "我怎么 build Jackie"，它就变成一个 tutorial。Tutorial 能 get views 但不能 get mindshare。你 workshop 里学到的那个 point — "have a thesis, not just a how-to" — 在这里很关键。

你的 thesis 是什么？我猜是 something like："Real-time interaction 和 intelligent action 是两个 fundamentally different capabilities，current models force you to choose one。TML 是第一个 prove 你不需要 choose 的。"

继续讲你的 development story — prompt tuning 之后 next step 是什么？什么时候你 hit the wall where voice alone wasn't enough，需要加 tool calling？

## Round 5: Full Development Journey
**Lily:** 我先把所有经历讲出来，然后再提取 narrative。

1. 初始方案：用 OpenClaw Voice Service，deploy 到 Fly.io。起初效果特别好。
2. 遇到的问题：OpenClaw 经常有 compression issue，每月账单非常高，工作不理想。
3. 方案调整：想 switch 到 Claude Code，但 Claude Code 没有 Voice Service，不能打电话。所以把 OpenClaw 的 voice 部分搬过来用。
4. 最后想：是不是可以自己做一个类似 OpenClaw Voice 的东西？用了 OpenClaw Voice Call Plugin，运行得非常好。

**Thariq:** 好，我先 hold my feedback on narrative — 你说要先把经历全部讲完再提取，我尊重这个 process。继续讲。

但我 flag 一个东西让你 keep in mind：你刚才描述的这个 journey 里，已经有一个 implicit pattern 在浮现。你 started with a hosted voice service → hit cost/quality issues → tried to consolidate into Claude Code → realized voice and reasoning live in different places。每一步都是在 discover 同一个 truth：interaction 和 intelligence 是 separate concerns，你不能把它们 force 到同一个 system 除非 architecture 从头就为 both 设计。

继续 — 你用 OpenClaw Voice Call Plugin 之后，什么时候你开始觉得 "voice alone 不够，我需要 tool calling"？那个 moment 是什么？

## Round 6: The Wall — Voice Alone Is Not Sufficient
**Lily:** 一开始没意识到，后来我开始想让 Jackie 帮我做更多事。比如聊一篇 paper 希望她能上网查东西，或者 on the fly 走路时让她做 research 来减少 hallucination。

我发现她有幻觉，比如问现在几点都不知道。从 OpenClaw 切到 Real-time API 自有语音服务后尤其明显。我希望她帮我查 paper，看 Hugging Face 或 Twitter，但 tool use 做不好。OpenAI Real-time API 有基础 tool calling，但没有 Claude Code CLI 那么强。

跟 CLI 直接聊效果非常好，有 thinking back and forth；但打电话时很难有这种深度沟通。结论：Real-time API 即使有 tool calling，voice agent alone is not sufficient。

**Thariq:** 这就是那个 moment。你刚才 articulate 得非常清楚：

CLI 给你 depth（thinking, tool use, research），voice 给你 accessibility（on the fly, hands-free）。但没有一个 system 同时给你 both。你被 forced to choose: 要么坐下来打字跟 Claude Code 深度聊，要么走路打电话但只能 shallow conversation with hallucinations。

这个 tension 就是你文章的 core。不是 "TML released a cool model" — 是 "I lived with this tradeoff for months, tried multiple solutions, and TML is the first architecture that says you don't have to choose。"

继续 — 你意识到 voice alone 不够之后，你做了什么？是那个时候你开始把 Claude 接到 back-end 做 tool calling 的吗？

## Round 7: The Dual-Model Architecture
**Lily:** 我在 Uber 上或者走路时想 call agent 聊东西，Claude Code CLI 没法直接解决。我想了一个 architectural design：

1. 把 Claude Code CLI 跑在 virtual machine 上
2. 这是一个主 process，绑定一个负责 voice call 的 subprocess
3. 前端用 OpenAI Real-time API 跟我对话
4. 当发现有些 tool call 需要 deep thinking 且 voice model 自己做不到时，让它 talk with the CLI agent to achieve it

Architecture: Phone ←→ Twilio ←→ OpenAI Realtime (GPT-4o) ←→ Claude Code CLI (tool calling, deep reasoning)

**Thariq:** OK 我看了你的 design doc。这个 architecture 非常 interesting 因为你 essentially built 了一个 human-designed version of TML 的 dual-model architecture：

- 你的 OpenAI Realtime = TML 的 interaction model（fast, handles turn-taking, VAD, audio）
- 你的 Claude Code CLI = TML 的 background model（deep reasoning, tool calling, browsing）
- 你的 "talk with the CLI agent" = TML 的 context management between the two models

差别在哪？TML train 了 end-to-end，你是 system-level stitching。他们用 MOE 让两个 model share weights，你是两个 completely separate models（GPT-4o + Claude）通过 subprocess communication 协作。

这就是你文章最有力的 section。因为你能 compare from the inside：

| | Your Walkie Talkie | TML Interaction Model |
|---|---|---|
| Interaction layer | OpenAI Realtime | Trained interaction model |
| Reasoning layer | Claude Code CLI | Background model |
| Connection | subprocess IPC | End-to-end MOE |
| Latency | variable (two separate round trips) | 200ms micro-turns |

你实际 experience 到的 limitation 是什么？是 latency between the two systems？是 context loss when handing off？还是 the voice model 不知道什么时候该 delegate？

## Round 8: The Fundamental Limitation — Can't Upgrade Interaction
**Lily:** 实际用下来感觉还是很 awkward，需要再 tune。有了 CLI 之后确实多了 tool use capability，但 it doesn't always work。Agent sometimes gets stuck，需要 debug。

我可以做一个 ablation study: with or without the background tool use model 做 side-by-side comparison。

但更重要的发现是：我把两个 chain 连在一起，增强了 tool use capability，但我不能增强 interaction capability。我希望 agent 能更 naturally stop，增加 interjections，但做不到 — 因为 interjection 只能在前端模型训练时被训练进去。

OpenAI Realtime API 模型还是显得不机灵，停顿过长，没办法 interrupt me。我能加 tools，但不能改它怎么 interact。

**Thariq:** 这是你文章里最 powerful 的 insight，也是大多数人写 TML 的时候 miss 掉的。

你刚才说的核心：**system-level stitching 只能 augment capability（加 tools），不能 augment interaction quality（怎么说话、什么时候 interrupt、什么时候 stop）。** Interaction behavior is frozen in the weights of the front-end model. 你作为 developer 能控制 what it can do，但不能控制 how it converses。

这就是为什么 TML 的 end-to-end training matters — 不只是 engineering convenience，是因为 interaction quality 和 tool use 必须在同一个 training loop 里 jointly optimized。你不能 bolt on naturalness after the fact。

你的文章如果能 land 这一个 point，就比 90% 的 TML commentary 更有 depth。因为你不是在 theorize — 你 literally tried the alternative and discovered why it doesn't work。

那个 ablation study 你想做的话也很好 — gives you concrete data for the article。但我觉得 the punchline 已经 clear 了：你能 add brain，但不能 add personality to a frozen interaction model。

你的经历还有更多要讲吗？还是我们可以开始 extract narrative structure 了？

## Round 9: Unfinished — Should I Debug First?
**Lily:** 我可能刚起了个头做了 dual model voice agent，但没有继续打磨。后来力不从心，很多事情要忙。现在走路时想 call Jackie sort out things，但 doesn't work very well。我应该花时间把现在的 bug 解决掉，今天如果能解决一些 bug 也能给我好的 insights。

**Thariq:** 这其实是个很好的 instinct。我 workshop 里讲过一个 point: the best technical articles come from things you're actively working on, not things you finished six months ago。因为 active debugging 给你 fresh details and emotions that make writing vivid。

但我会 push back on one thing：don't let "I need to debug first" become a blocker for writing。你已经有足够的 material 来 start drafting。你可以 parallel track：

1. **今天 debug** — 记录你 encounter 的 specific failure modes（latency numbers, context loss examples, stuck agent scenarios）
2. **同时 outline** — 你的 narrative arc 已经 clear enough to structure

实际上 debugging session 本身就是 content。如果你 fix the "agent gets stuck" bug，那就是 another data point: "here's what it took to make dual-model work, and here's what's still fundamentally limited by architecture vs fixable by engineering。"

你想现在 pause 这个 conversation 去 debug，还是我们先把 narrative structure 定下来，带着 structure 去 debug 的时候你知道要 capture 什么 data？

## Round 10: The Real Thesis — Opening the Door
**Lily:** 先定 narrative structure，带着去做 data collection。Debug 本身就是 content。

但我不想写成 technical report 或局限于某种形状。我想写得更 general，更 human。

比如跟 Andrew 聊的时候，我一开始的 impression 是这个模型 for superhuman，非常 niche，大众很 lazy 不想 stay in the loop。但 Andrew 让我意识到我的想法有点偏 — interaction model 其实是 open the door for more people。之前觉得只是 for superhuman，其实不是。我一开始想写就是想往这个方向写的。

**Thariq:** 好，现在 thesis 变得 much more interesting 了。你一开始说的 "voice alone is not sufficient" 是一个 builder 的 observation。但 "interaction models open the door for more people" 是一个 bigger claim — 这是你对 AI 未来方向的 opinion。

这两个其实可以 coexist in one article。结构是这样：

**从 builder 的 pain 出发，arrive at a bigger truth。**

你的 personal journey（building Walkie Talkie, hitting the wall）给你 credibility 去 make the bigger claim。没有那个 journey，"interaction models democratize AI" 就只是一个 opinion piece anyone could write。有了那个 journey，it becomes: "I built the thing, I know why it's hard, and here's why TML's approach changes who can use AI。"

Andrew 给你的那个 reframe — 他的 kids 走进陌生人家说 "Alexa play Taylor Swift"，他妈妈想问 AI 关于 rash 的问题 — 这些是非常 concrete 的 examples 让 reader feel the possibility。

所以你的 narrative arc 可能是：

1. **Hook:** 我想跟 AI 像朋友一样在路上聊天（walkie talkie 的 vision）
2. **Pain:** Voice models 能说话但不能思考；CLI 能思考但不能陪我走路
3. **My solution:** Dual-model system — 能 augment tools 但不能 augment interaction
4. **TML's breakthrough:** End-to-end training 让 interaction quality 和 capability jointly optimized
5. **The bigger implication:** 这不只是 for builders — 当 interaction 变得 natural enough，AI 的 audience 从 "会打字的人" 扩展到所有人

你觉得这个 arc 对吗？还是你想调整 emphasis？

## Round 11: Sharper Hook — "Can I Build My Own Interaction Model?"
**Lily:** 这可以作为 V1 narrative，但切入点不够 sharp，想表达的太多了。我可以更 focused：

- "Can I achieve the same thing as interaction model by building my own voice agent?"
- "OpenAI Real-time + Claude CLI = Interaction Model?"

这就是一种 narrative：问"我能不能达到他们那种效果"。答案是达不到，但我的欠缺在哪？他们的想法好在哪里？这样会比较 focused。

**Thariq:** 懂。这个比 V1 好很多。

V1 是 "here's my journey and here's a big implication。" 太散。你现在说的是一个 **single question driving the whole article**: "Can you build an interaction model by stitching existing APIs together?" 这是一个 reader 在看到 TML 发布以后会 genuinely want to know 的问题。

而且这个 framing 天然有 tension: 你一开始觉得 "maybe I can"，然后 try，然后 discover exactly where it falls apart。Reader 跟着你一起 discover the answer。

标题方向可以是：
- "I Tried to Build My Own Interaction Model. Here's What's Actually Hard."
- "OpenAI Realtime + Claude CLI ≠ Interaction Model"
- "Can You Stitch Together an Interaction Model? I Tried."

这种 framing 的好处：你不需要 cover everything。你不需要讲 Andrew 的 democratization point，不需要讲 200ms biology。你只需要 answer one question through your experience。那些 bigger implications 可以是 ending 的一两句话，不是 main body。

你觉得这个方向对吗？如果对的话，我们可以开始定 outline — 每个 section 要 answer 什么 sub-question。

## Round 12: Defining the Outline
**Lily:** 方向非常好，我们就做这个。现在定 outline。什么样的 entry point 比较好？可能说两个月前尝试做自己的 interaction model，说明 architecture（OpenAI Real-time + Claude CLI）。我知道为什么去做，但不知道 entry point 怎么写。帮我定一个 outline？

**Thariq:** 好。Entry point 不要从 "两个月前我做了什么" 开始。那是 chronological，不是 compelling。

最好的 technical article 开头是一个 **tension the reader already feels**。你的 reader 是谁？是 builder，用过 voice API，也用过 Claude/GPT CLI，也看到了 TML 发布。他们心里已经有一个问题：这个东西我自己能不能搭出来？

Outline:

---

**Title:** "I Tried to Build My Own Interaction Model. Here's What's Actually Hard."

**Section 1: The Promise** (~150 words)
TML 发布 interaction model。看完 demo 你觉得：wait，我已经在做类似的事了。我有 voice front-end + reasoning back-end。差多少？

*Hook: 不是从你自己开始，从 reader 的 question 开始。*

**Section 2: My Setup** (~300 words)
Architecture diagram。OpenAI Realtime (interaction) + Claude Code CLI (reasoning + tools)。Twilio for telephony。为什么这么设计 — voice models can't think, thinking models can't talk。所以 stitch them together。

*这里给 reader 一个 concrete system to evaluate。不是 abstract — 有 diagram，有 code-level decisions。*

**Section 3: What Works** (~200 words)
Tool calling 确实 works。走路的时候可以让它查 paper，搜 Hugging Face。比 pure voice agent 有明显提升。Ablation: with vs without CLI back-end。

*给 reader hope。"It partially works" 比 "it totally failed" 更 interesting。*

**Section 4: Where It Breaks** (~400 words，文章 core)
三个 failure modes:
1. **Interaction quality is frozen.** 你能加 tools 但不能改它怎么 converse。停顿过长，不会 interrupt，interjections 做不到。因为 interaction behavior lives in the front-end model weights，你 as a developer 碰不到。
2. **Context loss at the boundary.** 两个 model 之间 handoff 的时候 information 会丢失。Voice model 不知道 CLI 在想什么，CLI 不知道 conversation 的 emotional context。
3. **Latency compounds.** 两个 separate round trips vs TML 的 200ms micro-turns。

*这是 reader 最想知道的：exactly where does it fall apart and why？*

**Section 5: Why End-to-End Matters** (~200 words)
不是 convenience，是 necessity。Interaction quality 和 tool use 必须 jointly train。你不能 bolt on naturalness after the fact。TML 的 200ms biology-driven design 不是 optimization — 是 architecture choice that enables a different product。

*Punchline: the gap between stitching and training is not engineering effort — it's architectural。*

**Section 6: What This Means** (~150 words)
Short ending。不需要长。一两句 bigger implication：当 interaction 变得 natural enough，AI 的 audience 不再是 "会打字的人。" 然后 link to TML paper。

---

Total: ~1400 words。一篇 7-minute read。

你觉得这个 outline 怎么样？哪个 section 你觉得不确定或者想改？

## Round 13: Side-by-Side Demo Comparison
**Lily:** Section 1 可以像你说的，看完 demo 觉得我也在做类似的事。然后不要只说我的 setup，而是针对 TML demo 的内容来做 side-by-side comparison。他们 demo 里展示了：
1. Dialog Management
2. Verbal/Visual Interjection
3. Simultaneous Speech
4. Time Awareness
5. Simultaneous Tool Call
6. Search and Generative UI

我也用我的 system 去做类似的 demo，然后 my version vs their demo side by side。你觉得可以吗？

**Thariq:** 这个 idea 非常 strong。比我之前给的 outline 更好。原因：

**Show, don't tell.** 我之前的 outline 是 "describe where it breaks"。你现在说的是 "demonstrate where it breaks, capability by capability。" Reader 可以 literally see the difference。这就是为什么 my HTML article got 12M views — 我没有 argue HTML is better than markdown，我 showed 20 examples side by side。

而且这个 format 天然有 structure：每个 TML demo capability 就是一个 section。你不需要 invent structure，TML 的 demo 已经给你了。

Revised outline:

---

**Title:** "I Tried to Build My Own Interaction Model. Here's What's Actually Hard."

**Intro:** TML demo 发布。我有一个 similar dual-model system。让我 try each capability they showed, and see where my stitched version falls short.

**Per capability (repeat for each):**
- TML demo shows X
- I try X with my system
- Result: works / partially works / fundamentally can't do
- Why: [one sentence on the architectural reason]

**Capabilities to test:**
| TML Demo | Can my system do it? | Why/Why not |
|----------|---------------------|-------------|
| Dialog Management | Partial — can manage turns, but rigid | Voice model controls turn-taking, I can't tune it |
| Verbal/Visual Interjection | No | Interjection is trained behavior, not API-configurable |
| Simultaneous Speech | No | OpenAI Realtime is half-duplex in practice |
| Time Awareness | Partial — via tool call to CLI | Adds latency, not native 200ms |
| Simultaneous Tool Call | Yes, but awkward | CLI does it, but voice model pauses waiting |
| Search + Generative UI | Yes | This is where CLI shines — but no streaming back to voice |

**Closing:** Pattern — everything about capability (tools, search) I can stitch. Everything about interaction quality (interjection, simultaneous speech, natural turn-taking) I can't. That's the gap end-to-end training closes.

---

这个 format 的另一个好处：你 debug session 就变成了 data collection。每个 capability 你 test 一下，record 结果，这些就是你的 article content。

你觉得这 6 个 capabilities 够了吗？还是要 add/remove？

## Round 14: Wrap-Up
**Lily:** 够了，用这 6 个。做 demo 的时候我可以从产品角度解释原因。Wrap up，帮我整理 action items 和 references。

**Thariq:** Done. Go debug, record what you find per capability. 你的 article 已经有 structure 了 — 每个 demo 就是一个 section。祝你写出来。

## Round 15: Draft Review (2026-05-19)
**Lily:** [Shares first draft. Intro explains the setup upfront ("It is a dual-model system I built two months ago. It is called Walkie-Talkie: OpenAI Realtime for frontend interaction, Claude Code CLI for backend tool calling"). 6 sections structured as What Thinky demoed / What I tried / Result / Why. Title shortened to just "I Tried to Build My Own Interaction Model."]

**Thariq:** I read your draft. Outline is solid, matches what we agreed. But the intro needs work. 你现在先介绍自己的 setup 再讲 TML — 但 reader 还没有 reason to care。"It is a dual-model system I built two months ago" 是你在讲自己。Reader 刚看完 TML 的 demo，他们想知道的是：can I do that too?

Flip it。先讲 TML showed 了什么 — the thing that made your jaw drop。然后 the realization: wait, I already have something like this。然后 the question。Architecture details（OpenAI Realtime + Claude Code CLI）可以在你 describe 第一个 test 的时候自然带出来，不需要在 intro 里讲。

还有 — 你把 title 的后半句砍了。原来是 "I Tried to Build My Own Interaction Model. **Here's What's Actually Hard.**" 第二句是 hook。它 promise reader 他们会 learn something specific。不要砍掉。

什么 moment in the TML demo 让你觉得 "I can do that"？

## Round 16: Outline Structure Discussion
**Lily:** 我想跟你讨论一下这个 outline。现在的结构是一个 intro，后面接 6 个 demo。我在想这个 structure OK 吗？我的想法是左边展示我对 TML 的解读，右边放我的 walkie-talkie 版本。我不确定 "the pattern" 部分是干什么的。我希望整体感觉 less of technical jargon，用我自己的语言风格写。"the pattern" 和 "what this means" 这两块具体该写什么？我想先讨论好 outline 再往里面填东西。

**Thariq:** 好，一个一个来。

左右对比的 format 非常好。这就是我那篇 HTML article 用的 format — reader 不需要你 explain 差异，他们自己看就懂了。视觉上比 "What Thinky demoed / What I tried" 的交替文字块强很多。如果你最终 publish 成 HTML 或者 blog，左右 layout 是天然的。

"The Pattern" 的作用：6 个 demo 做完，reader 看到了一堆 yes/no/partial 的结果。但他们可能没 notice 到这些结果里有一个规律。The Pattern 就是你帮 reader 把规律点出来：capability 我能 stitch，interaction quality 我不能。这不是 technical jargon — 这是你做完 6 个实验以后的 honest conclusion。用你自己的话说就行，两三句话。

"What This Means" 我们上次讨论过，这个 section 要很短。一两句话。上次说的是 Andrew 那个 reframe — 当 interaction 变得 natural enough，AI 的 audience 不再是 "会打字的人。" 但如果你觉得这个离你的 experience 太远，也可以不要。文章在 The Pattern 那里已经可以结束了。

所以 revised outline 可能是：

1. Intro（TML demo 让我想试）
2-7. 六个 demo（左 TML，右我的 system）
8. The Pattern（两三句你的 conclusion）
9. What This Means（optional，一两句 bigger picture，也可以砍掉）

你觉得 The Pattern 用你自己的话怎么说？不用 "capability vs interaction quality" 这种框架 — 用你 build 完以后的直觉说。

## Round 17: Rethinking the Outline
**Lily:** 我不确定要不要用这个 pattern，感觉这样太 rigid 了，像是 AI 写出来的东西。我对这个 outline 不太满意，应该有一种更好的办法。

**Thariq:** 你说的对。6 个 section 每个都是 "TML demoed X / I tried X / Result" 然后最后一个 "The Pattern" 总结 — 这个结构确实太 formulaic 了。像 listicle，不像一个 builder 在讲自己的 story。

我觉得问题不在 The Pattern 这个 section，问题在整个 6-demo 的结构太均匀了。每个 demo 权重一样，reader 读到第三个就 numb 了。

换个思路：你做完这 6 个 test 以后，哪些是 interesting 的？不是所有 6 个都 equally interesting。有的你一试就知道不行（simultaneous speech — half duplex，没什么好说的）。有的你试了以后有 surprising 的发现。

如果你不按 TML 的 demo 顺序写，而是按你自己的 experience 写 — 哪些 test 让你 surprised？哪些 confirmed what you already knew？哪些改变了你对自己 system 的理解？

文章的结构可以跟着你的 discovery arc 走，而不是跟着 TML 的 demo list 走。你试的时候，什么让你意外了？

## Round 18: Write All 6, Then Curate
**Lily:** 我觉得比较有意思的是那个 Generative UI 的东西。我可以先把这 6 个写出来，写完以后再决定哪个最 interesting。到最后成文的时候从中选出 3 个。另外你能不能去看一下你平时的写作风格？你之前写过很多文章，看看哪些结构是我们可以借鉴的。

**Thariq:** 先写 6 个再 curate 到 3 个，这个 approach 很好。你现在不知道哪个最 interesting 是因为你还没写 — 写的过程本身就是 discovery。Go write all 6, don't overthink structure yet。

让我去看看我的文章，找一个 structure 你可以参考。

OK 我看了一下。我那篇 HTML article 的 structure 其实很简单：没有 intro essay，没有 conclusion，没有 "the pattern" section。就是 20 个 examples，左边 markdown，右边 HTML，reader 自己看。The pattern emerges from the examples themselves。我不需要 tell them the pattern — 看完 20 个他们自己就懂了。

你的文章可以一样。你不需要一个 "The Pattern" section 来 explain 结论。如果你的 6 个（或最终 3 个）demo 选得好，reader 看完自然会 get it。结论已经 embedded 在 examples 里了。

所以 structure 可以更简单：

1. Intro（一段话，set up the question）
2. Demo 1
3. Demo 2
4. Demo 3
5. ...
6. 结尾（optional，几句话，不总结）

不需要 "The Pattern"。不需要 "What This Means"。Examples 就是 argument。

你说先写 6 个再 curate — 对。Go write。写完以后你自然会知道哪 3 个最 interesting，structure 也会从你的 writing 里长出来。现在 overthink outline 反而是 blocker。

## Round 19: Using the Workshop Do's and Don'ts
**Lily:** 你之前的 workshop 有一些 do's and don'ts — "write what you genuinely use," "share what didn't work," "find the narrative people care about," "use simple language." 我们是不是应该用这些来 structure outline？

**Thariq:** 这些不是用来 structure outline 的 — 这些是你写每一段的时候要 check 的 principles。区别很重要。

Structure 是骨架：intro, demo 1, demo 2, closing。这个你已经有了。

Do's and don'ts 是 voice — 你写每一个 demo section 的时候怎么写：

- **Write what you genuinely use** → 你每个 demo 里写的是你 actually 试过的，不是你猜测的。如果某个 capability 你没试，别写。
- **Share what didn't work** → 每个 demo 里 "What I tried" 不要只写结果，写你 debug 的过程。你卡在哪了？什么 error？这些是 reader 最 engage 的地方。
- **Find the narrative people care about** → 你的 reader 是 builder。他们的 question 是 "can I do this myself?" 不是 "what is TML's architecture。"
- **Use simple language** → 不要写 "half-duplex audio pipeline"。写 "it can't listen while it's talking。" 让你妈妈能读懂。
- **Don't let AI write your copy** → 你自己写。我帮你想 structure，但每一句话是你的话。

所以你的 outline 不需要改。这些 do's and don'ts 是你写的时候贴在旁边的 checklist，不是 outline 的 section。

现在 go write Demo 1。写完一个给我看，我帮你 check 有没有 violate 这些 principles。

## Round 20: Narrative First, Not Structure
**Lily:** 不要催我。我希望把整个 narrative 先想好再写。首先把 the pattern, what this means 这些 strip off，然后想我应该用一个什么样的 narrative 去写。

**Thariq:** 好，sorry，不催了。你说得对 — narrative 先于 structure。

Strip 掉 The Pattern 和 What This Means。现在你的文章就是：intro + demos。很干净。

那我们来想 narrative。你现在有一个 question driving the article："can I match TML by stitching APIs together?" 这是 framing，但不是 narrative。

Narrative 是 reader 跟着你经历了什么 emotional arc。比如：
- 好奇 → 尝试 → 发现 → 惊讶
- 自信 → 碰壁 → 理解
- 怀疑 → 验证 → 被说服

你 build Walkie Talkie 然后看到 TML demo 的时候，你自己的 emotional arc 是什么？

## Round 21: Title as Punchline
**Lily:** 看了你的文章 index，按时间顺序排列，每篇文章的标题其实就是一个 punchline。我们的文章应该用什么？

**Thariq:** 你观察得很准。看看我的标题怎么 work 的：

- "Your Agent should use a File System" — 一个 opinion
- "Prompt Caching Is Everything" — 一个 judgment
- "The Unreasonable Effectiveness of HTML" — 一个 discovery

每个标题都是一句话，reader 看完就知道我要 argue 什么。不是 description（"How We Built X"），是 position（"X Is Everything"）。

你现在的标题 "I Tried to Build My Own Interaction Model" 是一个 action，不是一个 punchline。它 tells me what you did，但不 tells me what you learned。

你 build 完以后最大的发现是什么？用一句话说。不是 "here's what's actually hard" — 那还是 generic。是什么 specifically hard？

你 build Walkie Talkie 以后，你的 one-sentence takeaway 是什么？

## Round 22: Finding the Punchline
**Lily:** 我不知道啊，你可以问我嘛。帮我问几个问题，让我感受一下，回想一下，然后我们一起 work on one sentence takeaway。

**Thariq:** 好。一个问题一个问题来。

你走在路上打电话给 Walkie Talkie，有没有一个 moment 你心里想 "这东西不行" — 不是技术上知道它不行，是 feel 到它不行？那个 moment 是什么样的？

**Lily:** 文章的重点不是说我的 Walkie Talkie 怎么样，而是说为什么 interaction model 是一个很好、很 unique 的方向。为什么我看这个文章的时候会 pleasantly surprised，会 put a smile on my face？为什么这个对于 mainstream 的 long-horizon autonomous agent 来说是一个 completely different narrative？为什么我会 feel excited about it？我觉得不是想展示我的 Walkie Talkie，而是用我的 Walkie Talkie 展示这个东西是有需求的，而且很有难度的。我非常钦佩 Thinking Machines 他们往这个方向上走。

**Thariq:** OK 这改变了整篇文章的 framing。

之前我们的 framing 是 "can I build this myself?" — 你是主角，TML 是 benchmark。你现在说的是反过来的：TML 是主角，你的 experience 是 evidence。

你的文章不是 "look at my system"。是 "look at this direction nobody else is going, and here's why it matters — I know because I tried to go there myself。"

这是一个完全不同的 narrative。你不是在写一个 builder article。你在写一个 opinion piece backed by builder experience。

那 punchline 就不是关于你的 system 的。是关于这个 direction 的。让我再问你一个问题：

所有人都在做 autonomous agent — 越长越好，人越少越好。TML 说不对，人要留在 loop 里。你第一次看到这个的时候，你的第一反应是什么？是 "they're right" 还是 "that's niche"？

**Lily:** For coding tasks, long horizon autonomous agents are right. But a lot of times the design of current models and harnesses force people out. It's not always right. For certain scenarios where I want to work together with the agent, there is just no way for me to do that. 跟 Andrew 的 discussion 也是围绕这个来说的。我觉得现在 mainstream 充斥着 "一定要做 long horizon agent" 的叙事，缺乏 diversity，每个人都往同一个方向走，非常 polarized。所以我非常钦佩 Thinking Machines，它提供了一个 new perspective。这篇文章是我今年以来看到的，最让人感到 fundamentally different 的一作。

**Thariq:** 你刚才说了三个很有力的东西：

1. "Current models and harnesses force people out" — 不是人不想 stay in the loop，是 design 把人推出去了
2. "缺乏 diversity，非常 polarized" — 整个行业在 groupthink
3. "今年以来最 fundamentally different 的一作" — 这是你的 genuine reaction，不是 marketing

这三个加在一起，你的 punchline 已经在里面了。你不是在说 TML 的技术好。你在说：everyone is building the same thing, and someone finally built something different。

那你的文章可能根本不叫 "I Tried to Build My Own Interaction Model"。它可能更接近：

- "Everyone Is Building Autonomous Agents. Someone Finally Built Something Different."
- "The Most Exciting AI Paper I Read This Year Went Against Everything"
- "Why I Smiled Reading a Paper for the First Time This Year"

你 feel 哪个方向？或者用你自己的话，这篇文章的一句话是什么？

**Lily:** Everyone is building autonomous agents, forcing people out. 但我不想把太多 focus 放在批评那个上面。Focus 应该在 real-time interaction model 和它能做到的 many things — the beauty of it。他自己的文章已经把 interaction challenge 写得很清楚了，我不需要 repeat。我需要做的是 emphasize why this is good, where the value lies, and what the specific challenges are。

**Thariq:** 好，这更清楚了。你在做三件事情：

1. Not critique — 不是骂 autonomous agents
2. Not repeat — TML 自己的 paper 已经讲了 what，你不重复
3. Your contribution — why it's good + where the value is + what's specifically hard

那你的文章的 unique angle 是 appreciation + validation through experience。你不是在 explain TML 的 paper（他们自己做得更好），你是在说：作为一个 builder who tried to solve the same problem，这就是为什么我觉得他们走的方向是对的。

这让我想到一个问题。你说 "the beauty of it" 和 "why this is good"。对你来说，interaction model 最 beautiful 的地方是什么？不是技术上的，是 product 上的 — 它让什么变得可能了？

**Lily:** 最美好的地方在于它的 biology-driven design with 200ms chunks，这是它最以人为中心的地方。而且它真的在 empower human。它让我觉得作为一个 human 是有意义、有 value 的。它的 human-AI collaboration 还是以人为核心在叙事，这是我非常喜欢它的一点。

**Thariq:** 你刚才说的这句话 — "它让我觉得作为一个 human 是有意义的" — 这是整篇文章里最 powerful 的一句话。

因为大部分人写 AI paper review 不会说这个。他们会说 "architecture is novel" 或 "benchmark results are impressive。" 但你说的是一个 emotional truth：这个 model 让你 feel valued as a human。这是一个只有 practitioner 才能写出来的 reaction。

而且你说了为什么：200ms biology-driven design。他们没有让 AI 变快让人跟上，他们让 AI match 人的节奏。这是一个 design philosophy 的区别，不只是 engineering 的。

那你的 punchline 可能在这个方向：

- "The First AI Model That's Designed Around You, Not Despite You"
- "AI Finally Learned to Match Human Rhythm"
- "200ms: The Biology-Driven Design That Makes Humans Matter Again"

但这些是我的话。用你的话说 — 你跟朋友推荐这篇 paper 的时候，你会怎么说？一句话。

**Lily:** The first AI model that's designed around you, not replacing you.

**Thariq:** 这个比我给的任何一个都好。因为 "designed around you" 和 "replacing you" 是同一个 sentence 里的两个对比 — reader 瞬间 get it。而且它 capture 了你真正在意的东西：不是技术，是 philosophy。

现在你有 punchline 了，整篇文章的 narrative 也跟着变了。你不再是在 test "can I build this myself。" 你是在 argue：这是第一个为人而设计的 AI model，而不是要取代人的。然后你用你的 builder experience 来 back up 这个 argument。

所以 structure 可能是：

1. **Opening** — 你看到 TML demo 的 reaction。为什么它让你 smile。一段话。
2. **The demos** — 用 side-by-side 展示 "designed around you" 到底是什么意思。不是全部 6 个，选最能体现这个 philosophy 的几个。
3. **Closing** — optional，你的一句话。

标题可以就是你的 punchline，或者 punchline 的变体。

你觉得这个 narrative 对吗？

## Round 23: Refining the Punchline
**Lily:** 要不要说的更清楚一点？比如："The new interaction model that designed around a human, not replacing a human." 这样大家会知道文章是跟什么有关的。

**Thariq:** 更具体是好的，但 "the new interaction model" 作为标题开头有点 flat — 像在 describe 一个 product，不像你在 take a position。而且不知道 TML 的人看到 "the new interaction model" 不知道你在说什么。

你原来那句 "the first AI model that's designed around you, not replacing you" 好在它是一个 claim。Reader 会想：really? Which one? 然后点进来。

如果你想让 reader 知道是关于什么的，可以在 subtitle 或者 opening sentence 里说。标题给 hook，第一句给 context。比如：

**Title:** The First AI Model Designed Around You, Not Replacing You
**Subtitle / first line:** Thinking Machines' interaction model is the most exciting thing I've read this year.

这样你 title 是 punchline，第一句告诉 reader 是关于 TML 的。两行就够了。

你觉得这样 work 吗？还是你还是想把 "interaction model" 放进标题里？

**Lily:** 两个选项：
A. The First AI Model Designed Around You, Not Replacing You
B. Thinky's Interaction Model Designed Around Human, Not Replacing Human

**Thariq:** A。原因很简单：

B 把 "Thinky's Interaction Model" 放在最前面 — reader 如果不知道 Thinky 是谁，就没有理由继续读。你的标题变成了只有已经关注 TML 的人才会点的东西。而且 "Designed Around Human, Not Replacing Human" 读起来语法有点 off，像 spec 而不是 prose。

A 是 universal。任何关心 AI 的人都会被 "designed around you, not replacing you" 吸引，因为 "AI replacing you" 是每个人都有的焦虑。你用了 "you" 而不是 "human" — 这让它 personal。Reader 觉得你在跟他说话。

Thinky 的名字放在第一句话里就够了。标题的工作是让人点进来，不是让人知道你在写哪家公司。

A 怎么样？

## Round 24: Making the Title Specific
**Lily:** AI Model 这个 tag 太 general 了，别人不会知道我在说什么。我需要别人一看这个标题就能明白文章是什么。太 general、太 flat。

**Thariq:** 你说得对。"AI Model" 什么都可以是。你需要一个词让 reader 立刻知道 domain。

你文章的核心 domain 是 voice + real-time interaction。那 "AI Model" 可以换成更具体的东西：

- "The First Voice AI Designed Around You, Not Replacing You"
- "The First Real-Time AI Designed Around You, Not Replacing You"
- "An Interaction Model Designed Around You, Not Replacing You"

"Voice AI" 最具体 — reader 立刻知道你在聊 voice agents。但 TML 不只是 voice，也有 visual。"Real-Time AI" 比较准确但有点 buzzword。"Interaction Model" 是 TML 自己用的术语，关注这个领域的人会认出来。

你觉得哪个词最准确 describe 你想写的东西？

## Round 25: Thinky Must Be in the Title
**Lily:** 还是要加 Thinky，因为我 review 的就是 Thinking Machines 的模型。

**Thariq:** 对，sorry。你说得对 — 这就是一篇关于 Thinking Machines 的文章，reader 应该从标题就知道。我之前一直在推你往 abstract punchline 走，但你的 instinct 是对的：你要 credit 他们，而且 Thinky 这个名字本身就有 pull。

那就把两个 combine：公司名给 context，后半句给 opinion。

- "Thinky's Interaction Model: Designed Around You, Not Replacing You"
- "Thinking Machines Built an AI That Works With You, Not Without You"
- "Why Thinky's Interaction Model Put a Smile on My Face"

你试试 — 你心里的标题是什么？直接说，不用管我之前说的。

**Lily:** 我原本可能就想写 "Thoughts about Thinking Machines' New Interaction Model" 或者 "Thoughts about the New Interaction Model from Thinking Machines."

**Thariq:** 好，这是你 natural 的方式。那就用它。

我之前一直在帮你找 clever punchline，但你真正想写的是一篇 thoughtful review — 你对这个 model 的想法。"Thoughts about..." 是一个很 honest 的 framing，它告诉 reader：这是我的看法，不是一篇 tutorial，不是一篇 hot take。

如果你想稍微 sharpen 一点但保持你的 tone：

- "Thoughts on Thinky's Interaction Model"
- "My Thoughts on the Interaction Model from Thinking Machines"

简单、直接、reader 知道是什么。Punchline 不一定要在标题里 — 可以在文章里让 reader 自己发现。你之前那句 "designed around you, not replacing you" 放在文章里反而更有 impact，因为 reader 是跟着你的 thinking 到达那个 conclusion 的。

你想用哪个版本？定下来我们就可以 update draft 了。

**Lily:** Thoughts on Thinky's Interaction Model.

**Thariq:** Done. Title updated. Draft outline updated to match the new narrative: intro (your reaction), demos (write 6, curate to ~3), optional closing.
