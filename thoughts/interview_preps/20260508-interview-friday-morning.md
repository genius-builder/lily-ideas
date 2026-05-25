# Friday Morning - Interview Day - 2026-05-08

**Participants:** Lily + Bill
**Topic:** Pre-interview morning, practice runs, warm-up
**Started:** 2026-05-08 08:06 Friday

## Cheat Sheet: Interview with William Hu, 2:00-2:55 PM PT

**Intro (25s):**
"Hey William, great to meet you today. I'm a tech lead at Latitude AI, where I build AI agents and data tooling for self-driving production workflows. I'm very obsessed with Claude Code. I built a product called the Silver Genius Post-Training Agent and I presented this at the Claude Code Global Hackathon. I'm very excited to work with you today!"

**Question for him (pick based on his intro, listen-for-pride):**
- "I'm curious about the startups you work with. Are they companies like Ramp or Decagon that have AI in their product, or more regulated finance teams figuring out how to use Claude? I saw Anthropic released the financial services 10 templates. I'm curious about the use cases you're seeing."
- "What features are getting most pull right now? Managed Agents, Claude Code, or something else?"
- "Is there any tool or agent you've built to make your engagement with startups easier? Does it generalize across customers?"

**拿到题的 2 分钟流程:**
1. Clarify tools (30s): "So I need tools for X, Y, Z, does that sound right?"
2. Clarify output (15s): "Should the final answer be free text or structured JSON?"
3. Announce plan (15s): "I'll build in three parts: tool schemas + handlers, Agent class with agentic loop, then test it."

**Coding rhythm: announce, code, checkpoint**
- Announce: "I'll start with the tool schemas."
- Code: 安静写 2-3 min
- Checkpoint + WHY: "I defined separate tools so Claude has clear semantic signals. Moving to handlers."

**每个 block 的 WHY (Tobi's #1 feedback):**
- Tool schemas: "Separate tools give Claude clearer signals about what operations are available."
- Message append: "Claude needs full conversation history to reason about multi-step problems."
- Error handling: "Max turns cap so the agent doesn't loop forever."
- Handlers dict: "Simple mapping so adding a new tool is one line."

**Templates:**
- System prompt: (1) Identity, (2) Rules (do X, don't do Y without Z), (3) Output format
- Tool description: (1) 功能描述, (2) 约束条件, (3) 返回结果, (4) 使用场景 + parameter description with example value

**Follow-up answers:**
- Optimization: system prompt tuning, tool_choice, is_error recovery, cache_control on tools
- Evaluation: test cases with ground truth input + expected answer, measure accuracy + latency + tool call count
- Scaling: subagents with focused tool subsets (only if he asks)

**Time allocation:**
- 0-10 min: intro + design doc discussion + clarify problem
- 10-35 min: coding
- 35-50 min: William's follow-up questions
- 50-55 min: your question for him

**Don'ts:**
- 不要边打字边说话 (拖速度)
- 不要完全沉默超过 5 min
- 不要主动展开 subagents/vision/MCP (他问才答)
- 先叫 William, 不要叫 Willie (除非他自己说)

---

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: Good morning, interview day
**Lily:** good morning, today is friday

**Bill:** Interview day. William Hu, 2:00-2:55 PM PT on CodeSignal. Practice lineup: Q1, Q2, Q10, Q8, then Tobi mock warm-up.

---

## Round 2: Follow-up gaps - optimization and evaluation
**Lily:** 昨天晚上大概是 12:30 睡的，今天是 7:00 醒的，现在是 8:00。睡眠质量还行吧，还 OK，不是很好也不是特别差。

我想早上聊一下，看看有什么地方需要查缺补漏的。觉得可能是 follow up 的地方还是需要再搞好一点，比如让我去 build 一个 agent 专门做 follow up：

1. 优化与提升: how to optimize it, how to improve it
2. 评估与测试: 怎么样去 evaluate and test, 怎么样去看到它的 performance

Unit test 是做它的 functionality test，但我说的是那种 performance accuracy test。

**Bill:** Good instinct. These are the two most likely follow-up directions after "build the agent." Here's what you'd say for each:

**1. Optimization / Improvement:**
- **System prompt tuning** - add domain constraints, few-shot examples, explicit output format instructions
- **Tool choice** - use `tool_choice: {"type": "tool", "name": "..."}` to force a specific tool when you know what's needed, or `{"type": "any"}` to guarantee tool use
- **Streaming** - swap `client.messages.create` for `client.messages.stream`, use context manager, `stream.get_final_message()` returns same shape
- **Context compaction** - summarize old turns to reduce token cost on long conversations
- **Caching** - add `cache_control` to system prompt or tool definitions for repeated calls
- **is_error recovery** - return `is_error: True` so Claude knows the tool failed and can retry or adapt

**2. Evaluation / Performance Testing:**
- **Success criteria template** (from the customer support doc you studied yesterday): query comprehension 95%, response accuracy 100%, escalation efficiency 95%, deflection rate 70-80%
- **Eval harness pattern:** run the agent on a set of test cases with known expected outcomes, compare agent output to expected, compute accuracy/precision/recall
- **Concrete code shape:**
```python
test_cases = [
    {"input": "What is 5+3?", "expected": "8"},
    {"input": "What is (10+5)*4?", "expected": "60"},
]
results = []
for case in test_cases:
    _, answer = agent.run(case["input"])
    results.append(case["expected"] in answer)
accuracy = sum(results) / len(results)
```
- **What to measure beyond accuracy:** latency per turn, total tool calls, token usage (from `response.usage`), error rate in trace
- **Observability** (from your Q2 optimization): stats dict tracking `tool_calls` per name and `turns` count

The key interview move: if they ask "how would you evaluate this?", don't just say "unit tests." Say "I'd build an eval set of representative inputs with expected outputs, run the agent, and measure accuracy plus operational metrics like latency and tool call count." That's the senior signal.

---

## Round 3: Narrowing the follow-up list
**Lily:** 排除 streaming、context compaction 和 caching。这些内容太偏向 infra 侧了，在面试当中没有办法很好地体现出来。不过关于 cache 的话，如果只是在 tools 中使用 cache control，还算可以。

关于 evaluation performance 和 success criteria，觉得可以自己准备一些 test case：
1. 准备 test case 的 input 和 expected answer (ground truth)
2. 编写程序 iterate through 这些 test case，自动生成 answer 并与 expected answer 进行对比

这是一个比较简单的方案，就是我自己准备一套 GT。

**Bill:** Agreed on the cuts. The follow-up toolkit that's actually codeable in an interview is now:

**Optimization (can type in 5 min):**
- System prompt tuning (add constraints, format instructions)
- tool_choice (force specific tool or force any tool)
- is_error recovery (already in your Q10 pattern)
- cache_control on tool definitions (one line: `"cache_control": {"type": "ephemeral"}`)

**Evaluation (can type in 5 min):**
```python
test_cases = [
    {"input": "What is 5 + 3?", "expected": "8"},
    {"input": "What is (10 + 5) * 4?", "expected": "60"},
]
passed = 0
for case in test_cases:
    _, answer = agent.run(case["input"])
    if case["expected"] in answer:
        passed += 1
    else:
        print(f"FAIL: {case['input']} -> {answer}, expected {case['expected']}")
print(f"Accuracy: {passed}/{len(test_cases)}")
```

That's the whole thing. Simple `expected in answer` string check. If they push for more sophistication, you mention: latency tracking (time.monotonic around agent.run), tool call count (from the trace or stats dict), token usage (response.usage.input_tokens, output_tokens).

---

## Round 4: System prompt patterns from practice material
**Lily:** 关于 System Prompt Tuning，昨天并没有写自己的 System Prompt，而 Prompt 本身也是需要考察的。哪些 Prompt 是我可以用到的？

**Bill:** Your practice material has three levels of system prompt, from simple to production:

**Level 1 - Q10 (minimal):**
```
"You are a helpful math agent."
```
One line. Identity only. This is what you typed yesterday.

**Level 2 - Q2 (autonomous agent pattern):**
```
"You are an autonomous agent that can take multiple tool-calling steps when helpful. "
"The user only sees your response when you stop using tools, not your tool usage or reasoning steps. "
"When you provide your answer without calling tools, make it complete and standalone."
```
Three things: (1) license to iterate, (2) visibility contract, (3) output quality rule. This is the one to memorize. It applies to ANY agent you build.

**Level 3 - Q8 KYC (domain + policy + output format):**
```
"You are a KYC compliance screener. ..."
"Screening policy (MUST follow):"
"- Always start with sanctions_search."
"- On any sanctions hit, also call check_pep AND get_country_risk."
"- Do not classify high_risk on a single source."
"When you finish, respond with ONLY a JSON object in this format..."
```
Three sections: (1) identity + scope, (2) behavioral rules, (3) output format instruction.

**The template to internalize (3 sections):**

```python
system_prompt = (
    # 1. Identity: who you are, what you do
    "You are a [role]. You [scope]. "
    # 2. Behavioral rules: constraints, tool usage order, guardrails
    "Rules:\n"
    "- Always [do X] first.\n"
    "- Never [do Y] without [condition].\n"
    # 3. Output format: what the final answer looks like
    "When finished, respond with [format]."
)
```

In the interview, if you build a basic agent and have time left, upgrading the system prompt from Level 1 to Level 2 is a quick win that shows production instinct. Level 3 is for if they give you a domain-specific scenario.

---

## Round 5: What is a KYC screener?
**Lily:** 你可以跟我稍微解释一下这个 KYC-compliant-screener 它讲的是什么东西吗？其实我有点看不太懂

**Bill:** KYC = Know Your Customer. 银行或金融公司在跟一个新客户做生意之前，法律要求他们先做背景调查。就像你去开银行账户要出示身份证一样，只不过这是公司对公司的版本，更严格。

KYC screener 做的事情：
- 有人想跟你公司做交易，你先查一下这个人/公司是不是在制裁名单上 (sanctions list, 比如美国的 OFAC 名单)
- 查一下是不是政治敏感人物 (PEP = politically exposed person, 比如某国官员)
- 查一下他们所在国家的风险等级 (country risk, 比如伊朗、朝鲜就是 high risk)
- 查一下公司注册信息是否合法 (company registry)
- 查一下地址是否真实 (address verification)

查完之后给出一个判断：low_risk (可以做生意), needs_review (人工再看看), high_risk (别做了)。

**为什么这跟面试有关：** 你不需要懂金融。重点是 system prompt 的结构。这个 screener 的 prompt 就是一个模板：告诉 agent 你是谁、你的规则是什么、输出格式是什么。换成任何领域都一样。比如把 KYC 换成 "customer support triage agent"，规则换成 "先查订单状态，再查退款政策"，输出换成 `{"action": "refund" | "escalate" | "resolve"}`。结构完全一样。

---

## Round 6: System prompt template confirmed
**Lily:** OK，所以 System Prompt 就是 follow 这样一个 template：
1. Identity 是什么
2. 需要做什么
3. Scope 和 role
4. Rules: 应该做什么 (1,2,3), 不能做什么 (don't do X without condition)
5. When you finish, respond with the format

**Bill:** Exactly. That's the template. You've got it.

---

## Round 7: How to write good tool descriptions
**Lily:** define-tools 当中还提到了要有 Tool Use System Prompt，它所处的位置是在 User System Prompt 之前。做 Tool Use Description 的时候也需要写得比较 thorough，大概需要三行左右。能不能帮我总结出一套方案，教我如何写出好的 Tool Use Description？

**Bill:** Tool description 也是一个模板。API doc 说 3-4 sentences minimum。写的时候回答这四个问题：

**Tool Description 四句话模板：**
1. **What it does:** "Retrieves / Searches / Calculates / Checks ..."
2. **When to use it:** "Use this when the user asks about ... / Use this for ..."
3. **What it returns:** "Returns the ... in ..."
4. **What it does NOT do (caveats):** "Does not provide ... / Only works for ..."

**Good vs Bad 对比 (from API doc):**

Bad: `"Gets the stock price for a ticker."` (一句话，啥也没说)

Good: `"Retrieves the current stock price for a given ticker symbol. The ticker symbol must be a valid symbol for a publicly traded company on a major US stock exchange like NYSE or NASDAQ. The tool will return the latest trade price in USD. It should be used when the user asks about the current or most recent price of a specific stock. It will not provide any other information about the stock or company."`

**Parameter description 也要写好：**
Bad: `"ticker": {"type": "string"}`
Good: `"ticker": {"type": "string", "description": "The stock ticker symbol, e.g. AAPL for Apple Inc."}`

每个 parameter 加一句 description + 一个 example value。

**面试中怎么用：** 昨天你写的 `"use this to sum two numbers"` 是 Bad 级别的。Good 级别是：
```
"Add two numbers together and return their sum. Use this for any addition operation. Returns the sum as a number. Both inputs must be numeric."
```

不需要很长，但四个问题都要回答到。

---

## Round 8: Lily's own tool description template
**Lily:** 你那个 description 太长了，记不下来。我自己总结的版本：

Tool description:
1. 功能描述: "Retrieve the current stock price for a given ticker symbol"
2. 约束条件: 必须是什么 format，遵循什么 policy
3. 返回结果: return 什么
4. 使用场景: 什么时候该用，什么时候不该用，它不会提供什么

跟 system prompt 有点类似。再加上 parameter 的 description + example value。

**Bill:** That's a cleaner framing than mine. And you're right, the structure mirrors system prompt: identity (what it does), constraints, output, scope. Same mental model, two places to apply it.

---

## Round 9: Tobi mock briefing
**Lily:** 等会儿跟 Tobi 面试，他对 Anthropic API 没有任何认知，需要跟他做一下 briefing，说明面试用途和我需要什么帮助。

**Bill:** Tobi 需要知道的：

**面试是什么：**
- Anthropic FDE (Field Development Engineer) Round 3, 55 分钟 agent coding
- 在 CodeSignal 上写 Python，用 Anthropic SDK 构建一个 AI agent
- 面试官是 William Hu，今天下午 2:00-2:55 PM PT

**核心任务：**
- 给你一个场景（比如 math agent, customer support agent）
- 你要写：tool schemas (JSON dicts), handler functions, Agent class with an agentic loop
- Agent 循环调用 Claude API，Claude 说要用 tool 就执行 tool，把结果喂回去，直到 Claude 给出最终答案

**你需要 Tobi 帮什么：**
- 他扮演面试官，给你一个场景，让你从空白文件开始写
- 观察你的速度和流畅度，看有没有卡顿的地方
- 不需要懂 API 细节，主要看：(1) 你能不能在 25 分钟内写完一个能跑的 agent，(2) 你能不能清楚解释你在做什么
- 如果写完了，问 follow-up：how would you optimize this? how would you evaluate its performance?

**给他的一句话场景 (pick one):**
> "Build a math agent that uses Claude to solve multi-step math problems. It should have add, multiply, subtract tools."

这就够了。你觉得这个 briefing 可以吗，还是要调整？

---

## Round 10: Zoom out - interview flow and task decomposition
**Lily:** 我们 zoom out 想一想还有什么需要准备的。你作为 interviewer，如果你是 William Hu，你会考察什么？他给的不一定是 calculator agent，可能是 something else。我一上来应该走什么流程？是不是应该先 break the interaction into unique tasks？

**Bill:** 不管他给什么场景，你的分解流程是固定的。拿到题先花 2 分钟想清楚再动手。

**拿到任意 agent 题目的分解流程 (2 min):**

**Step 1: Clarify the tools (30s)**
"So I need tools for X, Y, Z, does that sound right?"
把场景翻译成具体的 tool 列表。比如他说 "build a customer support agent"，你就问：
- "So the tools would be something like lookup_order, check_refund_policy, create_ticket?"
- 这一步确认 scope，避免做多或做少

**Step 2: Clarify the output (15s)**
"Should the final answer be free text, or structured JSON?"
- Free text = simple, `stop_reason != "tool_use"` 就结束
- Structured JSON = 需要 json.loads on exit (Q8 pattern)

**Step 3: Announce your plan (15s)**
"I'll build this in three parts: first the tool schemas and handlers, then the Agent class with the agentic loop, then I'll test it."
说出来让面试官知道你有 plan，不是乱写

**Step 4: Code in order (剩下的时间)**
1. `TOOLS = [...]` - tool schemas
2. Handler functions + `HANDLERS = {}`
3. `class Agent` with `__init__`, `call_tool`, `run`
4. `if __name__ == "__main__"` test

**William Hu 可能考察的维度：**
- **能不能从零写出 agentic loop** - 这是核心，必须流畅
- **Tool schema 写得对不对** - name, description, input_schema 三件套
- **Error handling** - call_tool 里 try/except, is_error: True
- **Follow-up: optimize** - system prompt, tool_choice, eval harness
- **Follow-up: edge cases** - tool not found, max turns, parallel tool calls
- **Communication** - 你在写的时候能不能解释你在做什么

他不会考你 streaming, caching, MCP 这些。55 分钟能写完一个 agent + 回答 follow-up 就是 pass。

---

## Round 11: Tobi mock code review
### Mock Interview Setup

- Practice session for Applied AI enterprise tech position at company
- Interviewer: William Hu (product engineer, Applied AI team)
- Real interview focus: building AI agent using LLMs and prompting
- Open book format (Google/API lookup allowed, no coding agents)
- 55-minute duration with coding emphasis

### AI Workflow Discussion

- Tobias shared successful end-to-end AI workflow implementation
- Problem: Poor UI/UX documentation (2+ years of slow external support)
- Solution approach:
  - Used code as reference source for component library
  - Claude Sonnet model with GitHub integration
  - Automated documentation generation from UX perspective
  - Multi-language translation (German, Chinese for Munich team)
  - HTML output with navigation
- Successfully tested on 40-50 components

### Math Agent Architecture Design

- Goal: Build agent class solving multi-step math problems iteratively
- Core tools: sum, multiply, subtract as building blocks
- Key design decisions:
  - **Emphasize why**: Explain reasoning behind architectural choices
  - **Reason**: Tool usage over memorization for reliability/efficiency
  - **Why appending messages**: LLM needs full context for multi-step dependencies
  - System prompt restrictions to force tool usage vs direct answers
- Format handling: Maintain numeric types for downstream integration
- Error handling: Maximum 10 turns with exception for complex problems

### Technical Implementation Details

- Tool schema definition with name, description, input properties
- Handler dictionary mapping tool names to functions
- Message flow: user → assistant → tool use → results → final answer
- API requirements: alternating user/assistant messages
- Stop reasons: tool_use vs end_turn for flow control

### Advanced Features & Extensions

- **Subagents**: For complex problems with large tool selections
  - **Not all tools, dedicated tools**: Focused agents with specific tool subsets
  - Reduces context size and improves tool search efficiency
- Speech input: Whisper transcription or end-to-end voice models
- Vision input: Claude 4.7 for handwritten equation recognition
- Image preprocessing: Extract equation text, don’t preserve images in message history
- MCP vs local tools:
  - Local: faster execution, company-specific integration
  - MCP: standardized protocol, cross-company sharing, additional latency
- Prompt caching: Reuse tool calculations for repeated operations

---

## Round 12: Reviewing Tobi's feedback
**Lily:** 早上跟 Tobi mock 完了，他给了一些 feedback，记录在 Round 11。你看看有什么 takeaway。

**Bill:** Tobi 的 feedback 里有两个 high-signal 的点：

**1. "Emphasize why" - 这是今天面试最重要的一条。**
Tobi 观察到的核心问题：你在写代码的时候，没有充分解释 WHY。比如 "why appending messages" (LLM 需要完整上下文来处理多步依赖), "why tool usage over memorization" (可靠性和效率)。这些你心里都清楚，但面试的时候要说出来。

具体怎么做：每写完一个 block，用一句话说 why。
- 写完 tool schemas: "I'm defining these as separate tools rather than one generic calculate tool because it gives Claude clearer semantic signals about what operations are available."
- 写完 agentic loop 里的 message append: "I append the full assistant response and tool results back because Claude needs the conversation history to reason about multi-step problems."
- 写完 error handling: "I cap at 10 turns so the agent doesn't loop forever on a malformed problem."

不需要长篇大论，一句话够了。但这一句话是 mid-level 和 senior 的区别。

**2. Subagents - 好的 follow-up 素材，但别主动提。**
"Not all tools, dedicated tools" 是一个很好的 scaling answer。如果 William 问 "how would you handle a scenario with 50 tools?"，你可以说 "I'd split into subagents, each with a focused tool subset, to reduce context size and improve tool selection accuracy." 但如果他不问，不要主动去讲这个，先把 core agent 写好。

**3. Advanced features (vision, speech, MCP) - 知道就行，不要在面试中主动展开。** 这些是 "nice to know" 但不是 55 分钟内能 demo 的。如果他问 "what other modalities could this support?"，你提一句 "Claude supports vision, so handwritten equation recognition is possible" 就够了。

**面试前 1h15m，最后 checklist：**
- 写代码时说 WHY (Tobi's #1 feedback)
- 拿到题先 clarify tools + output format (Round 10 的流程)
- Tool description 四句话 (Round 8 你自己的版本)
- Follow-up 准备好：optimization (system prompt, tool_choice, is_error) + evaluation (test cases + accuracy)

---

## Round 13: Design doc strategy + coding中要不要说话
**Lily:** 面试的时候准备了两个 design.md (math_agent_design 和 kyc_screener_design)，上来先花 5-10 分钟 discussion，展示 WHY。然后写代码的时候，不确定应该 keep talking 还是 stay quiet。

**Bill:** Design doc 的策略很好。你这两个 doc 结构很清晰: system prompt (identity/rules/output), tools, architecture with WHY, iteration if time。上来直接 share screen 讲这个，比从空白开始解释要强得多。

关于写代码时说不说话，答案是：**说，但不是一直说。**

**节奏是 "announce-code-checkpoint"：**

1. **Announce (5s):** 写之前说一句你要做什么。"OK, I'll start with the tool schemas."
2. **Code (2-3 min):** 安静写。不需要边打字边解释每一行。你在 typing 的时候面试官也在看你的屏幕，他能 follow。
3. **Checkpoint (10s):** 写完一个 block 后停一下，说一句 WHY 或者确认。"So these three tools give Claude the atomic operations. Now I'll write the handlers."

**具体来说每个 block 的 checkpoint 说什么：**
- 写完 TOOLS: "I defined each tool with a thorough description so Claude knows when to use it. Moving to handlers."
- 写完 handlers + HANDLERS dict: "Simple mapping. Now the Agent class."
- 写完 `__init__` + `run`: "The loop appends tool results back so Claude has full context for multi-step reasoning. Let me test it."
- 跑完 test: "Works. If I had more time, I'd add [eval / error handling / system prompt tuning]."

**千万不要的两个极端：**
- 不要一直说话。边打字边讲会拖慢你的速度，55 分钟很紧。
- 不要完全沉默 10 分钟。面试官不知道你在想什么，会以为你卡住了。

一句话总结：**写之前 announce，写的时候安静，写完 checkpoint 说 WHY。**

---

## Round 14: Confirming the rhythm
**Lily:** 节奏就是：announce, code, checkpoint。说、写、总结。

**Bill:** 对，就这三拍。简单记：说一句要做什么，安静写，写完说一句为什么这么做。循环。

---

## Round 15: Self-introduction for coding round
**Lily:** 待会一开始会有 self-introduction。之前 HM round 的版本太长了，要不要更新一下？

**Bill:** 要更新。原因是两个 round 的受众和目的完全不一样。

HM round (Garvan) 的 intro 有四段：背景、impact、why Anthropic、menu。那个适合 25 分钟 behavioral round，因为 intro 本身就是考核内容。

今天 William Hu 是 product engineer，55 分钟 coding round。Intro 的目的不是展示你的 leadership story，而是：(1) 快速建立 credibility，(2) 尽快进入 coding。每多花一分钟在 intro 上，就少一分钟写代码。

**建议的 coding round intro (30 秒)：**

"Hey William, great to meet you. I'm Lily, tech lead at Latitude AI working on self-driving. I build data infrastructure and AI agents for our perception pipeline, processing over a billion camera images. Most recently I've been building agentic tools with Claude, including at the Global Hackathon. Excited to dig into the coding today."

**跟 HM 版本的区别：**
- 砍掉了 stakeholder story, why Anthropic, menu offer (这些他不考)
- 加了 "agentic tools with Claude" (直接 signal 你用过 Anthropic SDK)
- 加了 "excited to dig into the coding" (明确告诉他你想开始写)
- 30 秒 vs 原版 90 秒，省出一分钟写代码

---

## Round 16: Lily's own intro version
**Lily:** 我自己写的版本：

"Hey William, great to meet you! I'm Lily, the Tech Lead at Latitude AI. I build AI agents and data tooling for production workflows. Recently, I've been very obsessed with Claude Code. I also built a product called SofaGenius, a post-training agent. I'm very excited to work with you today to build an agent."

**Bill:** 这个比我写的好。两个原因：(1) "obsessed with Claude Code" 比 "deep in the Claude API" 真实得多, 是你自己的话不是面试话术; (2) SofaGenius 是一个具体的 artifact, 他可以追问也可以不追问, 但它给了你 credibility。

一个小调整建议：把 "work with you" 换成 "build with you"。"Work with" 是 generic, "build with" 暗示你是 builder, 而且 match 了前面 "I build AI agents" 的动词。

"I'm very excited to build with you today."

其他都不动。这个 intro 大概 20 秒, 留最多时间给 coding。

---

## Round 17: Final intro version
**Lily:** 最终版本：

"Hey Willie, great to meet you today. I'm a tech lead at Latitude AI, where I build AI agents and data tooling for robotics production workflow. Recently, I've been very obsessed with Claude Code. I even built a product called SofaGenius (a post-training agent) which I presented at the Claude Code Global Hackathon. I'm very excited to work with you today!"

**Bill:** 好。加了 hackathon 这个细节很聪明, William 是 Anthropic 的人, 你在他们的 hackathon 上 present 过, 这是 instant credibility。

一个注意：确认他的名字。邮件/calendar 上写的是 William Hu。"Willie" 是昵称, 如果他自己介绍时说 "call me Willie" 那就用, 否则先叫 William, 安全。叫错名字比叫全名的 downside 大得多。

---

## Round 18: Intro locked
**Lily:** 最终锁定版：

"Hey William, great to meet you today. I'm a tech lead at Latitude AI, where I build AI agents and data tooling for self-driving production workflows. I'm very obsessed with Claude Code. I built a product called the Silver Genius Post-Training Agent and I presented this at the Claude Code Global Hackathon. I'm very excited to work with you today!"

**Bill:** Locked. 这个版本很好, 25 秒, 干净利落。

---

## Round 19: Preparing questions for William
**Lily:** William 应该也会自我介绍，我需要准备一个问他的问题。之前 Garvan 那轮我问得不错，帮我 extract 出来，然后为这轮准备类似的。

**Bill:** 先看你在 Garvan 那轮问了什么：

**Garvan 那轮你问的 (from real interview + mock):**
1. "Snowflake has strong engineers building their own agents. How do you decide which engagements to take?" - 用一个已知公司做 foil, 拉出 customer profile。评价：sharp, 被标注为 strongest question。
2. "What features are getting the most pull right now?" - 直接问市场需求, Garvan 给了 eval/deployment story + MCP。
3. "What worries you most as Anthropic scales?" - 让 HM 暴露 real pain, 得到 "losing depth of engagement"。
4. "Is there any tool or agent you've built to make your life easier? Can it generalize across customers?" - 从他的 worry 接着问 solution, 展示 builder 思维。

**为什么这些问题好:** 每个问题都 build on 他上一个回答, 不是 scripted list。而且都是 org/customer 视角, 不是 "what's my career path" 那种 IC-self-interest。

**William 的问题要不一样。** 他是 product engineer, 不是 HM。他在乎的是：他自己在 build 什么, 技术挑战是什么, customer feedback loop 长什么样。

**准备 1 个 opening question (他 intro 之后问):**

> "That's cool. What's been the hardest agent to get right for a customer so far? Like, what made it tricky?"

为什么这个好：
- 短 (5 秒问出去)
- 让他讲自己的 war story (people love talking about hard problems they solved)
- 你从他的回答能学到 real failure modes, 这在后面写 agent 的时候可以 reference ("you mentioned X earlier, so I'll add error handling here")
- 跟你 Garvan 那轮的 pattern 一样：让对方暴露 real pain, 不是问 generic "what do you work on"

**如果他回答之后自然有 follow-up, 追一句就够。不要问超过 2 个问题。** 55 分钟, 每分钟都是 coding time。

---

## Round 20: Listen-for-pride - questions for William
**Lily:** William 不只是 Product Engineer, 他之前是 YC Founder, 现在 engage with early stage startups。应该问他引以为傲的东西：
1. "I'm very curious to learn what features are getting most pull right now. Is it Managed Agent, Claude Code, or other work?"
2. "Is there any tool or agent you've built to make your life and the engagement with the startups much easier? Does it generalize across different customers?"

**Bill:** 你说得对, 我之前把他 profile 想窄了。YC Founder 转 Anthropic, engage startups, 这个人的 identity 是 builder + advisor, 不是 pure engineer。

你这两个问题用的正好是我们之前 codify 的 **listen-for-pride** hook: 找到面试官引以为傲的东西, 问那个。对 ex-founder 来说, proud of 的是: 他 build 了什么, 他帮 startups unlock 了什么。你这两个问题直接打到这两个点。

而且你的 Q2 跟 Garvan 那轮的 Q3 是同一个 pattern ("any tool or agent you've built to make your life easier, does it generalize"), 上次效果很好, Garvan 给了 "recipes" 的回答。用同一个 proven question 换一个人问, 聪明。

**只有一个调整:** 不要两个都问。Pick one based on 他 intro 的内容。如果他讲的偏 product/feature, 问 Q1。如果他讲的偏 customer engagement, 问 Q2。让他的 intro 决定你问什么, 就像 Garvan 那轮一样 build on 他说的, 不是 scripted。

---

## Round 21: Reviewing Lily's question toolkit from Garvan round
**Lily:** 看了太多 coding, 头有点大, 忘了之前问过什么好问题了。不是要 scripted, 只是想梳理一下心里有个数。Strategy 是：他讲到 proud 的点, 就问那个。

**Bill:** 对, 这就是 listen-for-pride。下面是你跟 Garvan 实际问过的每一个问题, 加上 why it worked:

**你的 question toolkit (from real interview Apr 27):**

1. **Snowflake foil question:** "Snowflake has strong engineers building their own agents. How do you balance other companies wanting to build their own agent versus you bringing an agent solution?"
   - Why it worked: 用一个具体公司做对比, 不是 generic "who's your customer"。Garvan 自然就说出了 regulated industries = real target。

2. **What's getting pull:** "What features or capabilities are getting the most pull right now?"
   - Why it worked: 直接、短、让他说市场。他给了 eval + deployment story + MCP + "FDE value is sitting long enough to understand workflow"。

3. **What worries you:** "What worries you the most as Anthropic scales, as FDEs start to work with many large enterprise customers?"
   - Why it worked: 让 HM 暴露 real pain ("losing depth of engagement as we scale")。这种问题只有 peer-level 的人才会问, 不是 junior 问的。

4. **Tool/agent generalizing:** "Is there any tool, automation, or agent that you've built to make your life much easier, and can this be adapted across different customers?"
   - Why it worked: 从他的 worry (scaling) 接着问 solution。他给了 "recipes" pattern (extract reusable pieces: tool schemas, eval framework, prompt patterns)。Build-on-previous-answer 的典型。

**Pattern 你已经有了:** 每个问题不是孤立的, 是从他上一句话里 pick up 一个 keyword 然后深挖。这就是 listen-for-pride 的执行方式。你不需要记 4 个问题, 你需要记 1 个 move: **他说了什么让他眼睛亮的, 问那个。**

---

## Round 22: Concrete foil question for William's startup engagement
**Lily:** 他 engage early startups, 我想知道具体是什么样的公司。Ramp, Decagon 那种, 还是更早期的？就像从 Garvan 那边得到的 context 是 regulated industry。我想从 William 这边得到他那个 segment 的 context。比如 Anthropic 最近 release 了 financial services 10-K template, 我很好奇他在 engage 什么样的公司。

**Bill:** 这个问题跟 Snowflake foil 是同一个 move: 扔一个具体公司名让他 react, 比 "what kind of companies" 好得多。

而且这个问题的 real value 不只是 small talk。你从他的回答能得到 **coding 时可以用的 context**。如果他说 "fintech startups doing compliance automation", 你后面拿到 agent 题的时候可以说 "this reminds me of what you mentioned about compliance workflows"。把 intro 和 coding 连起来, 不是两个孤立的 section。

这个问题你心里有就行, 等他 intro 完了看自然不自然再问。

---

## Round 23: English question draft for William
**Lily:** 帮我用英文准备这个问题。

**Bill:** 

> "That's really cool. I'm curious about the startups you work with. Are they companies like Ramp or Decagon that already have AI in their product
> are you engaging with other regulated finance teams that are just figuring out how to use Claude? I saw Anthropic recently released the financial services 10 template, so I'm curious what kinds of use cases you're seeing from your side."

短版 (如果时间紧):

> "I'm curious what kind of startups you engage with. More like Ramp and Decagon, or even earlier stage? What use cases are you seeing?"

---

## Round 24: Lily's final question version
**Lily:** 自己的版本：

"That's really cool. I'm curious about the startups you work with. Are they companies like Ramp or Decagon that have AI in their product, or are you engaging with more regulated finance teams that are figuring out how to use Claude? I saw Anthropic released a financial services 10-K template. I'm just very curious about the use cases you're seeing from your side."

**Bill:** 比我写的好。你把 foil 从 "AI-native startups vs early stage" 换成了 "AI-native vs regulated finance", 这更 sharp, 因为它直接接了 Garvan 那轮你已经知道的 intel (regulated industries)。而且 10-K template 是具体的 Anthropic release, 证明你在 follow 他们的 go-to-market, 不只是 API docs。

~~一个小 fix: 说错了, 是我搞混了。~~

---

## Round 25: Correcting - it IS 10 templates, not 10-K
**Lily:** 不是 10-K template, 是 financial services 10 templates。https://github.com/anthropics/financial-services

**Bill:** 你说得对, 是我搞错了。刚查了这个 repo: "Claude for Financial Services", 里面是 10 个 reference agents:

Pitch Agent, Meeting Prep Agent, Market Researcher, Earnings Reviewer, Model Builder, Valuation Reviewer, GL Reconciler, Month-End Closer, Statement Auditor, KYC Screener。

所以你说 "financial services 10 templates" 是准确的。

你问题里的措辞不用改, 本来就是对的。

---

## Round 26: Final gap check
**Lily:** 还有什么需要准备的吗？比如 Tobi 说的 evaluation 之类的。

**Bill:** 过一遍你今天准备的所有东西, 看有没有漏洞:

**已经 locked:**
- Intro (25 秒, Round 18)
- Question for William (foil question, Round 24)
- Coding rhythm: announce-code-checkpoint (Round 14)
- Design doc: math_agent + kyc_screener, 上来 share WHY (Round 13)
- Task decomposition flow: clarify tools, clarify output, announce plan, code (Round 10)
- Tool description 四句话 (Round 8, 你自己的版本)
- System prompt 三层 template (Round 6)
- Follow-up: optimization (system prompt, tool_choice, is_error, cache_control) + evaluation (test cases with ground truth) (Round 3)
- WHY: 每个 block 后说一句为什么 (Round 12, Tobi's #1 feedback)

**Tobi 的 evaluation 点:** 已经在 Round 2-3 覆盖了。你的方案是 test cases with input + expected answer, loop through, measure accuracy。这个够了。如果 William 追问 "how would you evaluate this?", 你说出 test cases + accuracy + latency + tool call count 就是 senior answer。

**我没看到明显的 gap。** 你准备得很充分。如果非要说一个: **时间分配心里有数就行:**
- 0-10 min: intro + design discussion + clarify the problem
- 10-35 min: coding (25 min, 这是核心)
- 35-50 min: follow-up questions from William
- 50-55 min: your question for him

不需要再加新东西了。现在到 2:00 还有一个多小时, 如果你想, 可以把 math agent 从头到尾 type 一遍 warm up 手感。或者休息一下, 清醒着上场比多准备一个知识点重要。
