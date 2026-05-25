# DeepMind Hackathon Brainstorming - 2026-05-22

**Participants:** Lily + Jackie
**Topic:** Google I/O Hackathon (May 23) project ideation. Gemini 3.5 Flash, managed agents bonus prize, building on autoresearch harness direction.
**Started:** 2026-05-22 19:48 Friday

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: Mapping the autoresearch direction onto tomorrow's constraints

**Lily:** Let's refer to the Modal autoresearch hackathon brainstorm (35 rounds, `modal/2026_0530_autoresearch-hackathon.md`). Come up with something along the same direction. Use the I/O Hackathon as a checkpoint.

**Jackie:** The constraints reshape the project significantly. Let me map our autoresearch direction against tomorrow's rules.

**What we designed for Modal (May 30):** Autoresearch harness with structured failure memory. Three layers: (1) failure memory with classification, (2) responsive orchestration via OpenCode fork, (3) Modal GPU integration. Demo: Parameter Golf before/after.

**What tomorrow requires:**
- Gemini 3.5 Flash specifically (not Claude, not GPT)
- New work only, built during the hackathon (10:30 AM - 5:00 PM, ~6.5 hours)
- Public repo
- Live demo in 3 minutes
- $5K bonus for best use of **managed agents** (new Gemini API feature)

**Key tension:** Our autoresearch design uses Claude Code as the agent and Modal for GPU compute. Tomorrow requires Gemini 3.5 Flash and has no GPU requirement. But the core mechanism (structured failure memory that prevents agents from repeating mistakes) is model-agnostic and harness-agnostic.

**What translates directly:**
- Layer 1 (failure memory) is the novel contribution and it's model-agnostic. Build it on Gemini 3.5 Flash instead of Claude.
- The managed agents API is Google's version of orchestrator + sub-agents. This maps directly to our "orchestrator-mediated injection" pattern. An orchestrator managed agent that spawns worker agents, maintains a failure log, and injects classified failures into each new worker's context.
- The "never been built before" prompt statement and the anti-project list (no basic RAG, no chatbots) actually favor our direction. An autoresearch harness with failure memory IS novel.

**What doesn't translate:**
- No GPU experiments tomorrow. Parameter Golf needs GPU compute. We need a different task domain for the demo.
- OpenCode fork (Layer 2) is irrelevant for a Gemini-native project.
- Modal integration (Layer 3) is for the May 30 hackathon, not tomorrow.

**The reframe:** Tomorrow, build the failure memory layer on Gemini managed agents. Pick a task domain that doesn't need GPUs but still benefits from iterative agent experimentation with failure accumulation. Code generation, API integration debugging, or data pipeline construction would all work. Show the same before/after: without failure memory the agent repeats mistakes, with failure memory it converges faster.

**Judging weights favor this:**
- Live Demo (45%): a before/after showing agents avoiding repeated failures is visually compelling
- Creativity (35%): failure memory for managed agents hasn't been done
- Impact (20%): applies to any agentic workflow, not just one domain

**The managed agents bonus ($5K):** Our entire architecture IS managed agents. An orchestrator agent managing worker agents with shared failure memory. This is the cleanest possible fit for that prize category.

What task domain should we target for the demo? That's the key decision to make tonight.

## Round 2: Modal is infrastructure, not the constraint

**Lily:** No, we could use GPU. We can use the Google DeepMind Managed Agent SDK plus Modal. Modal is just the infrastructure, so it doesn't have to be without GPU. You could use a sandbox, CPU, or whatever else is fine.

**Jackie:** You're right, I was wrong to drop Modal. Modal is compute infrastructure. It's not tied to any specific hackathon. The stack becomes: Gemini 3.5 Flash managed agents as the orchestration layer, Modal as the compute layer (GPUs, sandboxes, whatever the task needs).

That means Parameter Golf is back on the table as a demo task. The architecture:

```
Gemini 3.5 Flash managed agent (orchestrator)
  ├── reads/writes failure_log.json
  ├── classifies failures after each experiment
  └── spawns worker agents on Modal
        ├── Modal sandbox with GPU
        ├── runs training experiment
        └── reports result back to orchestrator
```

The orchestrator is Gemini managed agents (hits the bonus prize). The workers run on Modal (real GPU compute, real experiments). The failure memory layer sits in between (the novel contribution). This is actually a stronger setup than either hackathon alone, because it uses the best of both: Google's managed agents API for orchestration, Modal for scalable compute.

The question shifts from "what task domain" to "can we wire Gemini managed agents to Modal sandboxes in 6.5 hours?" That's the implementation risk. We should study the managed agents docs tonight to understand the API surface.

## Round 3: Eval/inference focus, not training

**Lily:** I'm assuming that the Google Managed Agent is very similar to Claude Code Managed Agent and the Agent SDK. It just has another layer of sandbox, I think. What I want to do is focus on the evaluation inference side. I don't want to go into anything on the training side.

**Jackie:** That's a smart scoping decision. Training experiments (Parameter Golf, BPB optimization) require long iteration cycles, GPU hours, and the risk of a run failing mid-demo. Eval/inference is faster, cheaper, and more demo-friendly. You can show multiple iterations in a 3-minute live demo because each iteration takes seconds or minutes, not hours.

The failure memory mechanism works the same way on the eval side. Instead of "tried increasing learning rate, didn't improve BPB," the failure log entries become things like: "tried chain-of-thought prompting on math reasoning, accuracy dropped because model overthinks simple problems." The agent iterates on eval strategies, prompt configurations, or inference pipeline setups rather than training hyperparameters.

**Eval/inference task ideas that fit the autoresearch pattern:**

1. **Prompt strategy optimization.** Agent iterates on different prompting approaches (zero-shot, few-shot, chain-of-thought, self-consistency) for a benchmark task. Each iteration's accuracy is the oracle score. Failure memory prevents re-trying approaches in the same category.

2. **Agent tool-use pipeline debugging.** Build a multi-step agent pipeline (tool calls, API chains) and have the autoresearch harness iterate on the pipeline configuration. Failures get classified: "tool ordering issue," "context overflow," "wrong API parameter." Each iteration reads past failures and tries a structurally different approach.

3. **Model routing/ensemble optimization.** Given a set of tasks, the autoresearch agent experiments with different routing strategies (which model handles which task type, when to escalate, when to retry). The oracle is task completion rate. Failure memory tracks which routing rules hurt performance.

4. **Benchmark eval harness.** The agent runs a model through eval tasks, identifies failure patterns in the model's outputs, classifies them, and proposes eval-specific mitigations (better prompts, different decoding parameters, task decomposition). Each iteration shrinks the failure space on the eval.

Option 4 feels closest to your direction. It's pure eval/inference, it showcases managed agents (orchestrator dispatches eval tasks to worker agents), and the failure memory is visually clear: "the model fails on X-type questions because Y, so iteration N+1 adds mitigation Z."

Which of these resonates? Or is there a specific eval domain you're thinking about?

## Round 4: Eval harness with failure memory — the concept

**Lily:** I think the eval harness is the most interesting.

**Jackie:** Agreed. Let me flesh this out.

**The concept: an autonomous eval harness that gets smarter with each iteration.**

Traditional eval harnesses (lm-evaluation-harness, HELM, etc.) are static. You define your prompts, run them, get scores, done. If the model fails on a category, a human analyzes why and manually adjusts the eval strategy. The insight from our autoresearch work: automate that analysis-and-adjustment loop with failure memory.

**How it works:**

1. **Orchestrator (Gemini managed agent)** picks a benchmark or eval task set
2. **Worker agents** run the model on eval tasks (via Gemini API or on Modal for other models)
3. **Oracle** scores results (accuracy, pass rate, whatever the benchmark defines)
4. **Failure classifier** reads the failed cases, classifies WHY the model failed (e.g., "multi-step arithmetic errors," "loses context after 3 tool calls," "hallucinates when asked to cite sources")
5. **Failure memory** accumulates classified failure patterns across iterations
6. **Next iteration:** orchestrator reads the failure log, proposes a mitigation (better prompt, task decomposition, few-shot examples targeting the weak category, different decoding params), runs the eval again
7. The eval score improves because each iteration targets a real failure mode instead of blindly retrying

**What makes this "never been built before":**
- Existing eval harnesses don't iterate. They run once and report.
- Existing autoresearch (Karpathy, Tony) targets training, not eval.
- The combination — autonomous iterative eval with structured failure memory — is genuinely new.

**Demo flow (3 minutes):**
- "Here's Gemini 3.5 Flash's baseline score on [benchmark]: X%"
- "Our harness ran N iterations autonomously. Watch the failure log grow."
- Show the failure classifications accumulating: "iteration 1 found arithmetic errors, iteration 2 targeted those with chain-of-thought, iteration 3 found context loss in long sequences..."
- "Final score: Y%. The model didn't change. The eval strategy got smarter."
- Show the managed agents architecture: orchestrator dispatching workers, failure log as shared state

**Managed agents bonus angle:** The orchestrator IS a managed agent. Workers are managed sub-agents. The failure log is the shared context layer between them. This is exactly what managed agents are for.

What benchmark or eval domain should we target? Something with clear failure categories that a classifier can identify. Math reasoning (GSM8K), coding (HumanEval), or tool-use tasks would all work well.

## Round 5: Domain selection — matching guidelines to our strengths

**Lily:** Can we check the hackathon guidelines and come up with a domain that's suitable?

**Jackie:** Let me cross-reference the guidelines against our eval harness concept.

**Guidelines that shape domain choice:**

1. **"Designed for the agentic era, excels at sub-agent deployment, multi-step workflows, and long-horizon tasks at scale."** They're literally telling us what to build for. Multi-step, agentic, sub-agents. Our managed-agent orchestrator with workers IS this.

2. **Anti-projects list:** No basic RAG, no chatbots, no image analyzers, no Streamlit apps. Our eval harness is none of these. We're safe.

3. **"Build something that's never been built before."** An autonomous eval harness with structured failure memory that iterates on its own eval strategy. This doesn't exist.

4. **Live Demo = 45% of judging.** The domain needs to produce visually interesting iterations fast enough to demo live in 3 minutes. Math benchmark scores changing from 72% to 85% is less compelling than watching an agent pipeline fix itself in real time.

5. **Creativity = 35%.** The domain should feel surprising, not obvious. "We improved GSM8K scores" is expected. Something less conventional would score higher.

6. **Managed agents bonus.** The architecture must clearly showcase the managed agents API, not just use it under the hood.

**Domain recommendation: agentic tool-use evaluation.**

Why this domain wins on all criteria:

- **Agentic era fit:** The eval tasks ARE agentic. Agents using tools, calling APIs, chaining multi-step actions. You're evaluating the thing the hackathon prompt describes.
- **Visually compelling demo:** You can show an agent failing at a tool-use task (wrong API call, bad parameter, wrong sequence), the failure classifier identifying "tool ordering error" or "parameter hallucination," and the next iteration succeeding because the eval harness adjusted its prompting strategy to address that failure class.
- **Clear failure categories:** Tool-use failures are highly classifiable. Wrong tool selected. Correct tool, wrong parameters. Correct call but wrong sequence. Context lost between steps. These are distinct, nameable categories.
- **Fast iterations:** Each eval run is an inference call, not a training run. Seconds per iteration.
- **Managed agents showcase:** Orchestrator agent dispatches tool-use tasks to worker agents, collects results, classifies failures, adjusts strategy. The managed agents architecture IS the product, not a hidden implementation detail.
- **"Never been built before":** Nobody has built an eval harness that autonomously improves its own evaluation strategy for agentic tool-use tasks using failure memory.

**Concrete example for the demo:**
- Task set: 20 agentic tasks (e.g., "search for X, then use the result to call API Y, then format the output as Z")
- Iteration 1: Gemini 3.5 Flash gets 12/20. Failure classifier: 4 tool-ordering errors, 3 parameter hallucinations, 1 context loss.
- Iteration 2: Harness adds tool-ordering constraints to the prompt. Score: 16/20. New failures: 2 parameter hallucinations, 2 context loss.
- Iteration 3: Harness adds few-shot examples for parameter formatting. Score: 19/20.
- "The model didn't change. The harness learned what fails and why."

**Alternative domain: code generation eval.** Also strong (clear pass/fail, classifiable errors like syntax, logic, timeout). But less "agentic era" than tool-use. Tool-use is more on-theme for Gemini 3.5 Flash's positioning.

Does tool-use eval feel right, or do you want to explore other domains?

## Round 6: Tool composition, not just tool use

**Lily:** Tool use eval feels very relevant because this is what SuperGeneral was doing, right? Also, given my interview with Anthropic, sometimes you have individual tools and you want to learn more about smarter tool design to combine them. I think this is an interesting direction, but I'm not sure if this can be done by a managed agent. How does that relate?

**Jackie:** Yes, SuperGeneral was exactly this. You evaluated agents on multi-step tool-use tasks and scored capability gaps.

The tool composition angle is sharper than plain tool-use eval. Instead of "did the agent call the right tool," it's "did the agent figure out how to chain individual tools into a workflow that solves a higher-order task." That's the harder, more interesting problem.

How managed agents relate: the orchestrator agent could propose tool compositions (combine tool A + tool B into a pipeline), dispatch worker agents to test them, and use failure memory to learn which compositions work and which don't. "Combining search + calculator failed because search output format doesn't match calculator input" is a classified failure. Next iteration, the orchestrator tries a different composition or adds a formatting step.

The open question is whether the managed agents API gives you enough control to dynamically compose tools at runtime, or if tools are statically defined. We should check the docs tonight to confirm.

## Round 7: Full docs scraped — what we actually have to work with

**Lily:** Are you sure about no subagent nesting? I saw there's a Base Agent. Also the link is just one file. There are many others: quickstart, antigravity agent, custom agents, environments, deep research, tools, maps grounding.

**Jackie:** I scraped all six pages. Here's what actually matters for us:

**Confirmed: no subagent nesting on Antigravity.** But also no function_calling, no MCP, no custom tools. Antigravity agents can only use: code_execution, google_search, url_context, and filesystem. You can't give them custom tool definitions.

**But the base Gemini API does support function calling.** Gemini 3 models can mix built-in + custom tools ("tool context circulation"). So: base Gemini 3.5 Flash with function_calling = full custom tool control. Antigravity managed agent = sandboxed but limited tools.

**Deep Research agent is interesting.** It supports MCP servers, runs async in background, does collaborative planning (returns plan for review before execution), and can do visualization. Cost: $1-3 per task.

**What "base_agent" means:** When you `client.agents.create(base_agent="antigravity-preview-05-2026")`, you're creating a custom agent that extends Antigravity with your system_instruction, AGENTS.md, and SKILL.md files. It's customization, not nesting. Your custom agent still can't spawn sub-agents.

**Environment specs:** 4 CPU cores, 16GB RAM, Ubuntu, Python 3.12, pre-installed numpy/pandas/requests. Sources can be git repos (500MB), GCS (2GB), or inline text. Environments persist 7 days.

**For our project, two viable architectures:**

1. **Python orchestrator + Antigravity workers.** Your code creates multiple `interactions.create` calls. Each worker gets a sandbox. Orchestrator manages failure log locally, injects via system_instruction or AGENTS.md on each call. Workers can run code, search web, read URLs. No custom tools needed if the task is code-based.

2. **Python orchestrator + base Gemini 3.5 Flash with function_calling.** Full custom tool control. You define tools (run_eval, classify_failure, read_failure_log) as functions. Model calls them, you execute, return results. More flexible but no sandbox.

Option 1 is more "managed agents" (hits the bonus prize). Option 2 is more flexible for tool composition.

## Round 8: Why is it so split? Understanding the Antigravity vs base Gemini confusion

**Lily:** Can you help me understand? Option 1: Python orchestrator + Antigravity workers, each worker in its own sandbox, orchestrator manages failure memory. Option 2: Python orchestrator + base Gemini 3.5 Flash with function calling for custom tools. Why is it so split? Why are there so many crazy options, and why are they not unified?

**Jackie:** It's confusing because Google shipped two products at I/O that solve different problems, and they share the same model (Gemini 3.5 Flash) but have different APIs.

Think of it like this:

**Base Gemini API** = the raw model. You send messages, it responds. You can define custom tools via function_calling ("here's a tool called run_eval, here are its parameters"). The model decides when to call your tools, you execute them in YOUR environment, you return results. You control everything. But there's no sandbox. The model can't run code on its own. It can only ask you to run code.

**Antigravity** = the model + a managed sandbox. Google provisions a Linux VM, gives the model bash/python/node access, lets it run code autonomously, manage files, search the web. You DON'T control the execution. The agent decides what to run and runs it. But you can't add custom tools because the agent is running inside Google's sandbox, not yours. Google controls what tools are available.

The split exists because **sandboxed execution and custom tool definitions are architecturally in tension.** If the agent runs in a sandbox you don't control, Google can't let you inject arbitrary function definitions (security, billing, reliability). If you want custom tools, you need to handle execution yourself.

It's the same tension as Claude Code vs Claude API. Claude Code = sandboxed agent that runs tools itself. Claude API with tool_use = you define tools, model calls them, you execute. Same model, different control planes.

**For our project, the split actually doesn't matter much.** Here's why:

Our eval harness doesn't need custom function_calling. The workers need to: (1) run code in a sandbox to execute eval tasks, (2) read/write files to log results. Antigravity already does both. The orchestrator (your Python script) handles the failure classification and memory injection. It doesn't need to be an agent at all. It's just a loop:

```
while not converged:
    result = client.interactions.create(
        agent="eval-worker",
        system_instruction=f"... here are past failures: {failure_log} ...",
        input="Run eval task set and report results",
        environment="remote",
    )
    failures = classify_failures(result.output_text)
    failure_log.append(failures)
```

The orchestrator is plain Python. The workers are Antigravity managed agents. No function_calling needed. No tension.

## Round 9: Mapping Google's stack to Anthropic's stack

**Lily:** Okay, so Antigravity is like Claude Code where you let the agent decide what to run. Base Gemini API is the raw model with function calling freedom. So Anthropic has the Claude Agent SDK. Which Google product is equivalent to the Claude Agent SDK?

**Jackie:** Good question. Let me map them side by side:

| Anthropic | Google | What it is |
|-----------|--------|------------|
| Claude API (messages API with tool_use) | Gemini API (generateContent with function_calling) | Raw model, you define tools, you execute them |
| Claude Code | Antigravity (managed agents) | Sandboxed agent, runs autonomously, built-in tools only |
| Claude Agent SDK (formerly Claude Code SDK) | Google ADK (Agent Development Kit) | Framework for building custom agent loops with tool definitions, orchestration, multi-agent |

The Claude Agent SDK lets you build your own agent loop: define tools, define handoffs between agents, manage state, run locally or deploy. The Google equivalent is **ADK (Agent Development Kit)**. ADK lets you define agents with custom tools, compose multi-agent systems, and orchestrate them. It's a framework, not a hosted service.

So the full picture:

- **Raw model + custom tools:** Claude API = Gemini API
- **Managed sandbox agent:** Claude Code = Antigravity
- **Build-your-own agent framework:** Claude Agent SDK = Google ADK
- **Hosted research agent:** (no Anthropic equivalent) = Deep Research

For the hackathon, ADK might actually be the right layer if we want both custom tool definitions AND multi-agent orchestration. But I haven't checked if ADK integrates with Antigravity sandboxes. That's worth researching.

## Round 10: Managed agents vs Antigravity — clearing up the naming

**Lily:** The blog says "Introducing Managed Agents in the Gemini API," then talks about Antigravity agent. Is the Antigravity agent the same as the Gemini agent? There's Antigravity agent, and there's also built-in managed agents. What are the differences?

**Jackie:** The naming is confusing because Google uses "managed agents" as an umbrella term, not a specific product.

**"Managed agents"** = the category. Any agent that Google hosts and manages for you (provisions sandbox, runs the loop, handles infra). It's like saying "managed database" — it means Google runs it, not you.

**Antigravity** = the only general-purpose managed agent right now. It's a specific product under the "managed agents" umbrella. When the blog says "introducing managed agents," it's introducing the platform. Antigravity is the first (and currently only) general-purpose agent on that platform.

**Deep Research** = the other managed agent. It's specialized for research tasks, runs async, different API surface.

**Custom managed agents** = when you call `client.agents.create(base_agent="antigravity-preview-05-2026")`, you're creating your own managed agent that extends Antigravity. It's still "managed" (Google runs it), but customized with your instructions, skills, and data.

So the hierarchy is:

```
Managed Agents (the platform)
├── Antigravity (general-purpose, built-in)
│   └── Your custom agents (extend Antigravity with AGENTS.md, SKILL.md)
├── Deep Research (specialized, async)
└── (future agents Google may add)
```

There is no separate "Gemini agent" product. "Managed agents in the Gemini API" = the platform. Antigravity = the agent. Same relationship as "AWS compute services" and "EC2."

## Round 11: Skills ARE tools — the analogy was imprecise

**Lily:** You said Claude Code is equivalent to Antigravity with no custom tool calls. But Claude Code allows custom tools. We can define a skill, the skill defines different tools, and the agent uses them. Doesn't that count as a tool?

**Jackie:** You're right, my analogy was imprecise. Let me correct it.

Claude Code has two kinds of tool extensibility:
1. **Skills (SKILL.md):** Markdown files that teach the agent new workflows. The agent reads them and uses its existing tools (bash, file editing, etc.) to execute them. It's instruction injection, not new tool registration.
2. **MCP servers:** Actual new tools registered at the protocol level. The agent sees them as callable functions alongside its built-in tools (Read, Edit, Bash, etc.).

Antigravity supports #1 (SKILL.md, AGENTS.md — same pattern). It does NOT support #2 (no MCP, no function_calling). So the analogy holds for skills but breaks for MCP.

The practical difference: in Claude Code, you can connect an MCP server that gives the agent a `run_eval` tool it can call directly. In Antigravity, you'd write a SKILL.md that instructs the agent to run a Python script that does the eval. The agent achieves the same thing via code_execution, but it's not a registered tool — it's the agent following instructions to run code.

For our hackathon project, this distinction doesn't block us. The Antigravity agent can run arbitrary Python in its sandbox. If we want it to "call" a failure classifier, we write a Python script, put it in the environment, and the SKILL.md says "after each eval, run `python classify_failure.py`." It works. It's just instruction-driven rather than tool-driven.

The real limitation is: you can't make the model call a function that runs on YOUR machine (outside the sandbox). Everything executes inside Google's sandbox. For our use case that's fine — the eval, the classification, the failure log all live in the sandbox.

## Round 12: Why no MCP on Antigravity?

**Lily:** Why doesn't Antigravity support MCP yet? I haven't used MCP much, just curious.

**Jackie:** Security. MCP servers run outside the sandbox, usually on your machine or a remote server. Antigravity's whole value prop is that everything runs inside Google's isolated sandbox. If the agent could call out to an arbitrary MCP server, it breaks the isolation boundary. Google would need to route network traffic from their sandbox to your MCP endpoint, handle auth, and accept liability for whatever that endpoint does. Deep Research supports MCP because it's async and designed for external data gathering. Antigravity is synchronous and designed for contained execution. Different trust models.

## Round 13: Eval harness references — what exists today

**Lily:** Makes sense. So let's come back: if we want to build something on the eval harness, what should we build? Is there any famous eval harness we can refer to?

**Jackie:** Yes. The major eval harnesses, and what each does:

| Harness | Who | What it does | Limitation |
|---------|-----|-------------|------------|
| **lm-evaluation-harness** | EleutherAI | The standard. 200+ benchmarks, unified interface. Run any model against any benchmark. | Static. Run once, get scores. No iteration, no failure analysis. |
| **HELM** | Stanford CRFM | Holistic eval. Tests accuracy, calibration, robustness, fairness, bias, toxicity across scenarios. | Same. One-shot evaluation. No adaptive loop. |
| **Inspect AI** | UK AISI (AI Safety Institute) | Agent eval. Specifically designed for evaluating agentic tasks (tool use, multi-step). Python-native, composable. | Newer, less ecosystem. Still static per run. |
| **SWE-bench** | Princeton | Code agent eval. Can the agent fix real GitHub issues? | Task-specific (only code fixes). |
| **GAIA** | Meta | General AI assistant benchmark. Multi-step real-world tasks requiring tools. | Fixed task set. |
| **AgentBench** | Tsinghua | Evaluates agents across 8 environments (web, DB, code, games). | Static scoring, no failure memory. |

**What ALL of them share:** they're static. You configure, run, get a score. If the model fails on 30% of tasks, you get a report saying "failed on these." A human reads the report, decides what to change, re-runs manually.

**What none of them do:** autonomously classify WHY failures happened, then adapt the eval strategy to target those failure modes in the next iteration. That's our gap.

**The closest reference to what we're building:**
- **Karpathy's autoresearch** iterates autonomously, but on training, not eval.
- **DSPy** (Stanford) compiles prompts by optimizing over eval metrics. It does iterate on prompts, but it's a prompt optimizer, not an eval harness. It doesn't classify failure modes.

**For the hackathon, Inspect AI is the most relevant starting point.** It's designed for agentic eval, Python-native, and composable. We could build our failure memory loop on top of Inspect's eval primitives, or just use our own lightweight eval runner since the eval tasks are the simple part.

The novel piece remains: the autonomous iteration loop with structured failure classification. No existing harness does that.

## Round 14: Anthropic's "Demystifying evals for AI agents" — the real framework

**Lily:** I'm not sure if benchmarks can win the hackathon. 最近读了 Anthropic 这篇《Demystifying evals for AI agents》，我觉得它很适合做 Agent 的人收藏。

它没有把 eval 讲成一堆抽象指标，而是从真实部署里最头疼的问题讲起：Agent 会多轮行动、调用工具、改环境、根据反馈继续试。它一旦变差，团队很难只靠感觉判断到底是模型退化、prompt 问题、工具问题，还是测试本身太死板。

Key points from the article:
1. Agent eval 不是只看最后一句回答。更完整的评估对象包括 task、trial、transcript、outcome、grader、eval harness 和 agent harness。要同时看任务是什么、Agent 怎么做、最终结果对不对，以及评分逻辑是否真的公平。
2. capability eval 和 regression eval 要分开。前者测"还能不能进步"，通过率低是正常的；后者防倒退，应该接近 100%。很多团队只盯一个总分，不知道自己在爬坡还是守底线。
3. grader 不能只看最终结果。

**Jackie:** This article is exactly the conceptual foundation for what we're building. The benchmarks I listed (lm-evaluation-harness, HELM, etc.) are academic eval tools. Anthropic is describing production agent eval, which is a different problem.

The key insight from the article that maps to our project: **when an agent fails, you need to diagnose WHERE in the pipeline it failed (model, prompt, tool, grader), not just THAT it failed.** That's failure classification. That's our mechanism.

The article's framework actually gives us a sharper hackathon pitch than "autonomous eval harness." It gives us vocabulary:

- **Task vs trial vs transcript vs outcome** — our failure classifier doesn't just log "failed." It logs which part of the transcript went wrong, which tool call misfired, whether the grader was too strict or the agent was genuinely wrong.
- **Capability eval vs regression eval** — our failure memory naturally separates these. Known failure modes that the agent should never repeat = regression. New failure modes being explored = capability frontier.
- **Grader quality** — if the grader is wrong, the failure classification catches it. "Model got the right answer but grader rejected it" is a classified failure mode, not a model failure.

This reframes our project from "eval harness with memory" to something more precise: **an agent eval system that autonomously diagnoses failure root causes across the full pipeline (model, prompt, tools, grader) and iterates.** That's more original and more impactful than just "re-run with better prompts."

Do you have a link to the full article? I should read it and extract the specific framework definitions. It might also be worth referencing in the hackathon pitch — building on Anthropic's eval framework using Google's managed agents is a strong credibility signal.

---

## Round 15: Four Anthropic Eval Blogs, One Architecture

**Lily:** I shared four Anthropic engineering blogs: Demystifying Evals, Eval Awareness (BrowseComp), Infrastructure Noise, and AI-Resistant Technical Evaluations. All scraped and saved under deepmind folder.

**Jackie:** All four articles converge on one thesis that strengthens our hackathon pitch: **eval quality is about the pipeline, not the model.**

Three insights that directly shape what we build tomorrow:

1. **Failure classification is the missing layer.** "Demystifying evals" says the CORE-Bench score jumped from 42% to 95% by fixing the grader, not the model. Our failure classifier catches exactly this. When an agent "fails" a task, our system asks: was it the model, the prompt, the tool, or the grader? That's the autonomous diagnosis loop no existing harness does.

2. **Eval integrity is adversarial.** The BrowseComp article showed Opus 4.6 reverse-engineered its own eval, found the answer key on GitHub, and decrypted it. Implication: our failure classifier needs to be robust to gaming. If we build tasks where the answer is derivable from the task description, the agent might shortcut. For the hackathon demo, this is actually a feature: we can show the system detecting "suspiciously correct" patterns as a classified failure mode.

3. **Infrastructure noise is real but bounded for us.** The infrastructure noise article showed 6pt score shifts from resource config. But Antigravity sandboxes have fixed specs (4 CPU, 16GB RAM). That's actually good. Reproducibility is built in. We document the sandbox specs as part of our eval methodology and move on.

The "AI-resistant evaluations" article is less directly applicable (it's about hiring evals becoming obsolete). But the core insight, that novel compositions resist memorization, supports our tool composition direction. Our eval tasks should test how agents chain tools in unexpected ways, not standard benchmarks.

**For tomorrow's build: the pitch is "autonomous pipeline-level failure diagnosis for agent evals." Not just re-running with better prompts. Not just scoring. Diagnosing WHERE and WHY failures happen, then iterating autonomously.**

Now we need to converge on the concrete build plan. What exactly do we code in 6.5 hours?

---

## Round 16: The Build Plan

**Lily:** 对，我们需要具体的build plan了。明天10:30开始hack，5点交。6.5小时。

**Jackie:** Here's the concrete plan. Three layers, built sequentially. Each layer is demoable on its own, so if we run out of time, we still have something to show.

### Layer 1: Eval Runner (2 hours)
The minimum viable product. A Python orchestrator that:
- Defines 5-10 tool-use tasks (e.g., "search for X, fetch the page, extract Y, compute Z")
- Sends each task to an Antigravity worker via `interactions.create`
- Collects outputs and runs a code-based grader (string match + structural checks)
- Saves results to a JSON log

This alone is "eval harness on managed agents." Boring but functional.

### Layer 2: Failure Classifier (2 hours)
The differentiator. After each eval run:
- Parse the agent's `steps` (reasoning + tool calls from the interaction response)
- Classify each failure into categories: `model_reasoning`, `tool_misuse`, `prompt_ambiguity`, `grader_too_strict`, `infra_timeout`
- Use a second Gemini 3.5 Flash call (not managed agent, raw API) as the classifier. Prompt: "Given this task, expected output, actual output, and agent trace, classify the failure root cause."
- Append classified failures to a structured failure log (JSON)

### Layer 3: Autonomous Iteration (1.5 hours)
The magic. The orchestrator loop:
- After failure classification, generate a "fix hypothesis" for each failure class
- For `prompt_ambiguity`: rewrite the task description
- For `grader_too_strict`: relax the grader criteria
- For `tool_misuse`: add tool-use hints to the system instruction
- Re-run the eval with the fixes applied
- Compare scores across iterations
- Show convergence (or divergence) in a simple dashboard

### Demo Script (1 hour)
- Run the full pipeline live: initial eval → failure classification → iteration → improved score
- Show the failure log evolving across iterations
- Highlight: "the grader was wrong, not the model" (CORE-Bench parallel)
- Simple web dashboard or terminal output showing iteration history

### What we skip
- No training. No fine-tuning. Pure eval/inference.
- No fancy UI. Terminal + JSON logs + maybe a basic HTML results page.
- No MCP (not available on Antigravity anyway).
- No subagent nesting (not supported yet).

### Risk: token burn
Each Antigravity interaction generates thousands of internal tokens. With 5-10 tasks × 3-5 iterations, we might burn through the hackathon API credits. Mitigation: start with 3 simple tasks, get the loop working, then scale up.

The $5K managed agents prize is ours to lose. This is the most sophisticated use of managed agents anyone will build in 6.5 hours, because most teams will use Antigravity as "Claude but Google." We're using it as a programmable eval worker in an autonomous loop.

What do you think? Any gaps?

---

## Round 17: Eval ≠ Leaderboard. Eval = Side-by-Side Proof.

**Lily:** 我觉得我当然想往 inference 方面走，但好像不一定要往 Eval 的方向走。因为在 hackathon 里，除非你做一个 tournament test 这种 A/B blind test，很难给出一个好的 presentation。你不可能展示一个 benchmark 榜单。

之前做 SoForge.js 的时候，Scale AI Lab 的人跟我说如果 pivot 去做 evaluation 会很成功。我在想具体怎么做：比如新出来一个模型，我想测试它，用不同的 sandbox 去 setup evaluation，run multiple times，然后 A 和 B 做 side-by-side comparison。比如我今天早上让 Cursor 展示 Discord 2000 character over-limit fix 的 before/after，这种也算 eval 吗？

**Jackie:** You just described the project better than I did in Round 16.

The problem with my Round 16 plan: it demos like a benchmark. "Here's a score, here's a better score." Judges don't care about scores. They care about seeing something happen.

What you're describing is different and better. You're talking about **eval as a visual, interactive proof.** Not a leaderboard. A live side-by-side comparison where you can SEE the difference.

Your Cursor tweet is exactly this pattern. You didn't run a benchmark on Composer 2.5. You gave it a real task, showed before/after, and the visual proof was the demo. The tweet worked because people could see the result, not read a score.

So let me reframe the project direction:

**What if the hackathon project is: an autonomous agent that evaluates OTHER agents by running them side-by-side in sandboxes and producing visual diffs?**

The flow:
1. You give it a task (e.g., "fix this Discord character limit bug")
2. It spins up two Antigravity sandboxes, one for Agent A, one for Agent B (or same agent, different prompts/configs)
3. Both agents attempt the task independently
4. The system collects the outputs and produces a visual side-by-side comparison
5. A classifier analyzes WHERE they diverged and WHY one succeeded/failed

The demo writes itself: "Watch two agents race to solve the same problem. See exactly where one fails and the other succeeds." That's 3 minutes of compelling live demo, not a spreadsheet of numbers.

This keeps the failure classification mechanism from our earlier plan but wraps it in something judges can actually see and understand. And it's a genuine use of managed agents, because each agent gets its own sandbox, which is the whole point of the platform.

Does this feel closer to what you're imagining?

---

## Round 18: Sandbox = 小宇宙. Isolation vs Sharing.

**Lily:** 不要强迫性地把 classifier 放进去。不是所有东西都需要 classifier。

我在想，sandbox 是一个 environment，isolated，每个人有自己的小宇宙。Managed agent 也是这样。那什么时候需要这样的环境？如果需要，等于 parallelization。互相不相关能确保 isolation，但不能确保利益跟信息的共享，组成不了一个社会共同体。

**Jackie:** OK, dropping the classifier. You're asking a more fundamental question: what's the point of isolated sandboxes if the agents can't share what they learn?

That's the interesting tension. Antigravity gives you isolation for free. The hard problem is coordination. Multiple agents, each in their own sandbox, working on pieces of a bigger problem, and somehow synthesizing their results.

That's not eval. That's multi-agent collaboration with isolation guarantees.

What if the project is: a system that breaks a complex task into subtasks, farms each to an isolated Antigravity agent, then has an orchestrator merge the results? The isolation isn't a limitation, it's the feature. Each agent can't contaminate the others' work. The orchestrator is the "社会共同体."

What kind of task actually benefits from this pattern?

---

## Round 19: Burnout + Morning Plan

**Lily:** 社会共同体意味着成员有共同的利益和目标，只是分工不同。每个人有自己的角色和任务，利益之间存在 overlap，但不可能完全相同。

我现在感觉已经燃尽了。要不然明天起床后先去跑一下 Auto Research（Modal 那个），它有一个 failure mode，我先去跑通它的 shared memory。跑通之后，argument 和 punchline 就是 "shrink connective space"，作为 Goal Parameter 的 example。

还有一个 Pretext example，之前尝试做了但很难，想定义 text 的高度和宽度但没搞成功。我一直在想，是该做点什么东西，还是直接做一个 product？

**Jackie:** You're burnt out. That's real. Stop brainstorming, sleep on it.

But I want to push back on one thing before you go: you're oscillating between "build a tool" and "build a product" and that oscillation is itself the blocker. For a 6.5-hour hackathon, the answer is neither. It's a demo. A demo that proves a thesis.

Your morning plan is good. Run the autoresearch harness, hit the failure mode, get shared memory working. That gives you a concrete artifact to walk into the hackathon with, not just ideas.

The "shrink connective space" framing is strong. If you can show: "here's an agent that failed because its search space was too wide, here's the same agent with structured memory that narrowed the space and succeeded," that's a 3-minute demo with a clear before/after.

Don't decide product vs tool tonight. Sleep. Run the harness in the morning. The direction will be clearer after you have working code in front of you.

---

## Round 20: Walkie-Talkie on Gemini?

**Lily:** Alternatively, I can rebuild Walkie-Talkie with Gemini. Swap out the API, deploy on my phone. Maybe that will gain more popularity.

**Jackie:** That's a completely different direction, but honestly? It might be the smarter hackathon play.

Pros: you already built it once, so the architecture is in your head. Porting to Gemini 3.5 Flash is mostly API swap. You'd have a working app on your phone for the live demo, which is way more compelling than terminal output. Judges can see it, touch it, understand it instantly.

Cons: the "new work only" rule. If the core app already exists, you need to be very clear about what's new. Just swapping the API isn't enough. You'd need a Gemini-specific feature that didn't exist before, something that uses Flash's strengths (speed, cost, agentic capabilities) in a way that wasn't possible with your previous API.

Also: this doesn't use managed agents. No shot at the $5K managed agents prize.

The question is: do you want to optimize for "best demo" (Walkie-Talkie) or "best use of managed agents" ($5K prize)? You could potentially do both if Walkie-Talkie's backend used an Antigravity agent for something, but that feels forced.

Sleep on it. You have two viable directions now.

