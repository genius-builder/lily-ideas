# Interview Priorities: Day -1 - 2026-05-07

**Participants:** Lily + Bill
**Topic:** Prioritizing what to study and practice for Anthropic FDE Round 3 agent coding interview (tomorrow, May 8)
**Started:** 2026-05-07 10:16 Thursday

## Promises
- [ ] [0507-A] Morning check-in habit: start each day by talking through feelings + priorities before building the task list
<!-- Updated as promises emerge from conversation -->

---

## Round 1: Cut async/retry, focus on tool use foundations (earlier today)
**Lily:** We reviewed all 14+ practice questions against the recruiter's guidance. Async (Q6, Q7) and retry patterns won't be tested. Cut them from today's promises. The mock with Sagar on Q7 confirmed this. The interview tests: (1) writing the tool-calling loop, (2) extending an existing agent, (3) prompting/schema design, (4) "why" discussions. Next priority: read through the Tool Use API docs, then review Q1-Q4 foundations (tool call flow, autonomous agent, agent loop control, retry resolution for progressive tool wiring).

**Bill:** Agreed with all cuts. The priority stack for today:
1. Read Tool Use API docs (the surface area you'll have open-book tomorrow)
2. Review Q1-Q4 (the patterns that map directly to candidate reports)
3. Q10 FDA pipeline + Q9 subagent dispatch (timed runs, if time allows)
4. Q4 solo timed run (progressive tool wiring without AI help)
5. 6 PM hard stop, internalize design-decisions doc

The API docs read is the right next move because it grounds everything else. You'll recognize which parts of Q1-Q4 are API mechanics vs your harness code.

---

## Round 2: 方向性错误 - what went wrong in prep so far

**Lily:** 我觉得每天早上应该先跟你聊天，聊出感受，然后一起准备 priority list。因为现在这种换来换去的方式效果不好，也没及时 reflect 到方向性的错误。你觉得昨天和今天早上的准备，有哪些方向性的错误？

**Bill:** 看了昨晚和今天早上的时间线，我看到两个方向性错误。

**错误一：广度优先，深度不够。** 昨晚 11pm 到凌晨 2am，你连续看了 Course 3 的三个 unit (pipelines, orchestration, handoffs) + Course 4 的两个 unit (async tool execution, parallel agent systems)。五个 unit wrap 文档，每个都写了详细的笔记。但这些都是概念层的 "知道"，不是手指层的 "会写"。今天早上 7-9am 又花两小时做 Q6 retries agent，然后跟 Sagar mock Q7 code review。结论是 async/retry 不考。这意味着昨晚的 Course 4 (async) 和今天早上的 Q6+Q7 时间，总共大约 4-5 小时，产出是零。

问题不是你学了错的东西，而是你在面试前 24 小时还在学新东西，而不是把已经学过的东西练到肌肉记忆。

**错误二：没有回到 source of truth。** 你有 14 道 practice questions, 5 个 course wrap 笔记, 一份 design-decisions 速查表, 一份 common-mistakes 速查表。但你没有回去读过 Anthropic 自己的 Tool Use API 文档。这是面试时你唯一能打开的 reference。你应该知道这些文档长什么样，怎么快速找到你需要的东西。你现在刚意识到要读它，说明之前所有的练习都是在 "记忆 API" 而不是 "理解 API + 知道去哪里查"。

面试是 open-book。Open-book 的正确准备方式是：知道书在哪一页，不是把书背下来。

---

## Round 3: 纠正 + API Doc Replay 的想法

**Lily:** 不是产出为零吧，最起码我也学习到了这些东西。但我同意昨天的质量确实不是特别高，花了很多时间看 async agent 和 async retry，这种东西根本不会考。不过昨天看的 sub-agent 还是蛮有用的，in case。Agent as a tool 应该是 OK 的。

两点我比较同意：
1. 面试之前还在学新东西。不过昨天所有东西都已经学完了，今天不再会去学任何新的东西了。
2. 没有回到 source of truth，没有去把 API doc 好好读一遍。之前比较 leverage 的是 CodeSignal 的 course，既然它已经给了我 ground truth，确实应该去好好读一遍。

想法：用类似 podcast replay 的方式做一个 "API Doc Replay"。我在这边 read the doc，Jackie 有 access to the doc，我跟他在界面上 chat 问问题，他可以 quiz 我。

**Bill:** 你说得对，产出不是零。Sub-agent 和 agent-as-tool 的概念学到了，万一面试考到 multi-agent composition 你有底。我说得太绝对了。

API Doc Replay 这个想法我觉得很好，但我有一个顾虑：时间。

现在 10:16 AM，面试明天下午 2 PM。你今天的 promise list 上还有 Q10 (pipeline), Q9 (subagent dispatch), Q4 (solo timed run) 三个 timed run 没做，加上 6 PM hard stop 前要 internalize design-decisions。

如果 API Doc Replay 变成一个 1-2 小时的 deep read session，你今天就只能做一个 timed run 了。

我的建议是：API Doc Replay 控制在 30-40 分钟，focus on the parts you'd actually look up during the interview。具体来说就是：
- tool schema 的 input_schema format（properties, required, type, enum, description）
- tool_use / tool_result 的 content block 结构
- stop_reason 的几个值
- error handling（is_error: true）

不要试图读完整个 doc。读你明天会翻的那几页就够了。然后剩下的时间给 timed runs，因为 timed runs 练的是速度，这个才是 Report B 那个人挂掉的原因。

你觉得这个时间分配 OK 吗？

---

## Round 4: 先讨论做什么，不要急着 plan

**Lily:** 你不要去管我的时间分配。关于今天的 promise，我觉得应该重新做，不应该做这么多 timed run。今天最多再做一个感受一下，其他的不太会全部都做。先不要急着 planning，我们先讨论具体要做什么样的事情。

**Bill:** 好，不急。我们先把事情列出来再说优先级。

---

## Round 5: 真正的问题是什么

**Lily:** 首先要去看 Tool Use API Doc，大概花一个小时和 Jackie 一起 deep read 并 quiz me，这是 number one priority。Number two 是 review Q1 到 Q4 foundations。

但我觉得我现在去做题还是没有办法很好地说出来。我的肌肉记忆，尤其是对 API 的肌肉记忆还不是特别好，好像还停留在 syntax familiarity，没有办法有很好的 understanding，从而跟面试官进行很好的交流。而且我也没有 end-to-end 的产出。

我发现一个问题：我现在准备的这些 question 都太 verbal 了，导致我花很长时间去 figure out syntax，而不是有真正的产出。CodeSignal 的 question 也有很多 cheat，效果不是很好。

现在不要贪多，好好把仅有的东西想好。像 hand-off 之类的 Q11，可能读一遍就可以了。

确定的：1) 花一个小时读 Tool Use API，2) 花一个小时 review Q1-Q4。但不知道其他还有什么事情要做。

**Bill:** 你说的核心问题我听到了：syntax familiarity ≠ understanding，而且没有 end-to-end 产出。

这两个问题其实是同一个问题。你一直在看别人的代码、做笔记、写 wrap，但从来没有从一张白纸开始，自己写一个完整的 agent 跑通。所以你能认出代码里的每一行，但自己写的时候 syntax 就卡住了。

我觉得除了你确定的两件事，你还需要做一件事：

**从零写一个完整的 agent 并跑通。** 不是 CodeSignal 里填空，不是看笔记默写。而是打开一个空白 Python 文件，给自己一个简单的场景（比如 "查天气 + 做计算"），从 `import anthropic` 开始，写到能跑出结果。不看任何笔记，卡住了就去翻 API doc（这也顺便练了 open-book 查文档的肌肉记忆）。

这件事解决三个问题：
1. 逼你从 "认识" 过渡到 "能写"
2. 给你一个 end-to-end 的产出，你能指着说 "这是我写的，它能跑"
3. 练习面试时真正的流程：空白文件 + API doc = 写出 agent

这个不需要很长时间。如果你的 understanding 到位了，30 分钟就能写完。如果写不完，那恰好暴露了你真正卡在哪里。

所以三件事：
1. API Doc deep read + quiz (1h)
2. Review Q1-Q4 foundations (1h)
3. 从零写一个 agent 跑通（不看笔记，只翻 doc）

你觉得呢？还有没有其他你觉得缺的？

---

## Round 6: 确认第三件事

**Lily:** 对，你说的非常对。我应该去从零写一个 agent 跑通，比如查 weather 之类的东西，这也是我的朋友 Sagar 跟我说的。

**Bill:** 好，那三件事都确定了。还有其他你觉得缺的吗？如果没有的话我们可以把今天的 promise list 重新写一遍了。

---

## Round 7: 加上 optimization follow-up

**Lily:** 从零写完 agent 跑通以后，还要考虑 optimization 的问题。因为面试会有 follow up，会问你怎么 optimize。

**Bill:** 对，这个很重要。Report D 的原话就是 "Part 2: 怎么减少 LLM call 和 API call（优化 tools）"。而且 Report B 挂掉就是因为 follow-up 没来得及做。

这其实可以接在第三件事后面：写完 agent 跑通了，然后自己问自己 "如果面试官问我怎么 optimize 这个 agent，我怎么答？" 把答案说出来，不用写代码，但要能清晰地讲出来。你已经有 design-decisions doc 里的那些点（cache, batch, tool consolidation, sub-agent boundary），关键是能 tie 到你刚刚写的那个具体的 agent 上。

---

## Round 8: API Doc Read 怎么做

**Lily:** 好，怎么跟 Jackie 做 API doc read？

**Bill:** 用 peer-read 的方式。你打开 API doc，Jackie 也能 access 到同一个 doc。流程：

1. 你在浏览器里打开 https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
2. 跟 Jackie 开一个 `/wavemind peer-read` session，把 doc URL 给他
3. 一个 section 一个 section 读，每个 section 读完：
   - 你说你理解了什么
   - Jackie quiz 你（比如："tool_result 里 is_error 设成 true 会怎样？" "如果 Claude 一次返回三个 tool_use block，你的 messages 要怎么 append？"）
   - 你答不上来的地方就是你的 gap

重点读的 sections：
- Tool use overview（整体流程）
- Define tools（input_schema format）
- Handle tool use（tool_use/tool_result block 结构）
- Build a tool-using agent（agentic loop）

不需要读的：streaming, MCP connector, computer use, token counting。

要不要现在就开？你打开 doc，我帮你叫 Jackie。

---

## Round 9: 界面怎么做

**Lily:** 能不能像 podcast replay 那样，右边渲染 API doc 的内容，左边是跟 Jackie 的 chat？（附了 screenshot，是之前 Course 3 Unit 3 handoffs 的 watch-along 界面：左边是视频+笔记，右边是 Jackie chat）

**Bill:** 你说的是之前 podcast replay 的那个 split-screen 界面。左边放内容，右边 Jackie chat。

问题是 API doc 是一个外部网页 (platform.claude.com)，不是 YouTube 视频。Podcast replay 能嵌入视频是因为 YouTube 有 embed。外部网页要嵌入 iframe 的话，Anthropic 的 doc 站大概率会有 X-Frame-Options 限制，不让你 iframe 它。

两个选项：

**选项 A：不嵌入，双窗口并排。** 浏览器左半屏开 API doc，右半屏开 Jackie chat。最简单，零开发时间，现在就能开始。

**选项 B：把 doc 内容抓下来渲染。** 用 WebFetch 把 doc 页面的内容拉下来，生成一个本地 HTML，左边渲染 doc 内容，右边嵌 Jackie chat。需要花 15-20 分钟搭。

我建议选项 A。你今天的时间应该花在读 doc 和被 quiz 上，不是花在搭界面上。

---

## Round 10: 用原有 API doc 网站 + Jackie chat

**Lily:** 不是的，我想 get familiarized with the API，它还有 search 等功能，所以我必须用原有的 API 网站。不能做自己的 HTML，必须用它原有的网站。双窗口并排是什么意思？左边 page，右边 Claude Chat，然后 copy paste？感觉跟 Claude Chrome Plugin 差不多。

**Bill:** 对，就是这个意思。最简单的方式：

1. 左半屏：浏览器打开 platform.claude.com/docs，你正常用它的原生界面（搜索、导航、sidebar 全都在）
2. 右半屏：这个终端里的 Jackie chat（或者 Claude chat）

你读到一个 section，有问题就直接在右边问。Jackie 也可以 quiz 你。不需要 copy paste 整段内容，你可以直接说 "我刚读完 handle tool use 那一节，quiz me"。

其实你现在手上就有这个 setup。左边开 doc，右边就是我们这个对话。要不要直接开始？你去打开 doc，读第一个 section，读完了告诉我。

---

## Round 11: 边读边问，不是读完再问

**Lily:** 我想边读边问 Jackie 问题，这样比较有学习的感觉。我不太能自己看完再让你问，因为中间会有很多疑问。能不能左右对照，或者直接用 Claude Chrome 插件？

**Bill:** 明白了，你要的是读到哪问到哪，不是分开两个阶段。

Claude Chrome 插件就是最好的选择。你在 doc 页面上读，读到有疑问的地方直接在插件里问，Jackie 能看到你在哪个页面。不用 copy paste，不用切窗口，不用搭任何东西。

直接开始吧。打开 doc，打开 Chrome 插件，读到哪问到哪。
