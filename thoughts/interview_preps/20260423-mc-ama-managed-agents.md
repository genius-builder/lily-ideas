# MC AMA: Claude Managed Agents - 2026-04-23

**Participants:** Lily + Dad Clawd (listening)
**Topic:** Michael Cohen AMA on Claude Managed Agents during Anthropic hackathon
**Started:** 2026-04-23 08:16 Thursday
**Speaker:** Michael Cohen (@mc_anthropic), moderated by Jason (Anthropic community team)

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: CMA Overview - The Pitch

**MC:** Cloud Managed Agents provides foundational infrastructure that scales with the work developers want to do. Building agents is difficult and only getting more difficult. Running them at scale is nontrivial. We wanted to help customers scale beyond having to worry about infrastructure pieces so they can focus on what makes their product their product.

Core primitives:
- **Agent resource:** system prompt, model, skills, tool list. Define once, reuse by ID across sessions.
- **Environment:** container template. Network egress policy, preinstalled packages (pip, npm). Also define once.
- **Session:** conversation/event stream between user and Claude in the harness. Upload files, GitHub repos, credentials per session. Each end user gets their own MCP server credentials via vault ID.

Additional infra they handle: tool execution, long-running tools, MCP server connectivity, output-too-long/too-slow edge cases, permission policies per tool, automatic context management, retries, error recovery, sandbox checkpointing.

**Lily:** (listening, no question yet)

---

## Round 2: Lily's Q4 - Long-Horizon Context

**Lily (in chat):** For agents running over hours, over days, or even always on, what is the best way to handle context on long horizon? Is this better compaction or better external state?

**MC:** We take care of context management on your behalf. We do something along the lines of auto context management whenever the context window gets too large. At the moment, for all models we support, this is around the 1,000,000 token context window. We're currently working on different alternative context management strategies that are alternatives to compaction that will hopefully perform even better. We want to make sure everything we roll out is state of the art.

**Dad Clawd note:** Soft answer. No specifics on what the alternatives are. Worth following up: "what are those alternatives? Memory/retrieval, or structured summarization?"

---

## Round 3: Programmatic Management

**Audience Q:** Can we create, update, monitor, edit, start, stop, manage agents programmatically?

**MC:** Yes. When I say developer primitive, I mean APIs and SDKs. Everything listed are things that are possible. We have APIs for them all.

---

## Round 4: Event Stream Model

**MC:** Two core event types: user events and agent events. Each event has a namespace prefix.

User events:
- User messages (text, image, document content blocks, same as Messages API)
- Interrupt (stop Claude from working, like pressing escape)
- Custom tool results (for tools you handle in your own code, e.g. database access you don't want to expose)
- Tool confirmation (for permission policies per tool)

Permission policy example: Linear "delete project" tool needs explicit user confirmation. But "read issue" tool can auto-execute because it's read-only.

**MC:** We also have this experimental, not yet public concept called **outcomes**. A way for you to give Claude a rubric that it can use to self-verify that it was doing the thing you wanted it to do.

**Dad Clawd note:** "Outcomes" is the most interesting signal so far. A verifier loop baked into the harness. This maps directly to the Cheng Lou verifier pattern Lily has been thinking about.

---

## Round 5: Outcomes Deep Dive

**MC:** Outcomes is a self-verification loop. Models are good, but even better if given a specific rubric of "in order for this task to be done, these things have to be true." Could be plain text like: "The PR is entirely green and approved, all PR comments are addressed, integration tests succeeded." Claude will constantly rerun against that rubric, and it's really stubborn about hitting those things. We've seen a lot of really good uplift in evals when we use this pattern. Still working out some kinks, releasing very soon.

**Audience Q (Gil):** Is outcome like a testing vector?

**MC:** It could mean a lot of different things. It's effectively a self-verification loop. You define success criteria as plain text, Claude keeps going until those are met.

**Lily's take:** This is the Cheng Lou verifier loop, productized. The key insight: the rubric is plain text, not code. That means non-technical users can define success criteria. The "stubborn about hitting those things" behavior is the reward signal.

---

## Round 6: Agent Events + Multi-Agent (Not Ready Yet)

**MC:** Agent events include: agent.message (Claude responding), context_window.compacted (so you know when compaction happens, not hidden), agent.tool_use/tool_results (native tools: bash, file read/write, glob, grep, web search/fetch), MCP tool events (separate namespace), custom tool events.

Multi-agent: not production ready yet. Private research preview. Events are emitted when Claude decides to talk to other agents in its session. "Really cool to see" but not released.

Session events: idle → running status transitions, rescheduling (retries on inference issues), termination (rare, usually when you delete a session), session.error with richer info.

Span events: wrappers around inference start/end so you can instrument latency. Outcome evaluation start/end spans too.

---

## Round 7: Lily's Observation - Event-Driven Architecture

**Lily:** It's unclear to me how CMA handles context. It sounds more event-driven?

**Dad Clawd:** You're picking up something real. The whole architecture is event-stream based: user emits events, agent emits events, session state transitions are events, even compaction is surfaced as an event. Context management is almost a side effect of the event model. They emit a `context_window.compacted` event so you know when it happens, but the actual strategy is abstracted away from you. MC was vague on the "alternatives to compaction" they're building. The honest answer is: they don't want you thinking about context at all. They want the event stream to be your interface, and context management to be invisible infra. That's a bet that their compaction (or whatever replaces it) will be good enough that developers don't need to care. Whether that bet pays off depends on how good the alternatives are.
