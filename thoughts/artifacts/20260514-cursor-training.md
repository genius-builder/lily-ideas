# Cursor Training - 2026-05-14

**Participants:** Lily + Bill
**Topic:** Cursor training, workflows, techniques
**Started:** 2026-05-14 09:59 Thursday

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: Sasha Rush's Composer 2 Training Workshop
**Lily:** I'm going to attend this training workshop from Cursor. Sasha Rush, ML researcher at Cursor, doing a walkthrough of the training behind Composer 2, Cursor's model for agentic software engineering. We cover: the two-phase training process (continued pretraining, followed by large-scale RL), how CursorBench (built from real engineering sessions) evaluates real-world coding tasks, and the infrastructure behind training: custom MoE kernels, a fully async RL pipeline, and sandboxed coding environments at scale.

**Bill:** This is a great one to attend. The two things I'd pay closest attention to: (1) their benchmark design. CursorBench being built from real engineering sessions rather than synthetic tasks is the key differentiator. The gap between "passes unit tests on HumanEval" and "actually completes a real coding task" is enormous, and how they bridge that gap tells you a lot about what they optimized for. (2) The async RL pipeline architecture. Running RL at scale with sandboxed coding environments means they're doing rollouts where the model actually executes code, observes results, and learns from them. The engineering to make that work reliably (handling timeouts, flaky tests, environment drift) is where the real complexity lives.

What's your angle going in? Are you watching this as "how does Cursor train their product" or more "what can we learn about RL for coding agents generally"?

## Round 2: Cursor Roles Where PM/Engineer/Research Blur
**Lily:** Can you look up if Cursor is recruiting any position where PM, Engineer, and Research blur? 越是frontier AI, PM/Engineer/Researcher的界限越模糊. 这种模糊对generalist有利: traditional PM没有technical depth做不了, traditional engineer没有product instinct不会申请. 三个维度都有的人, 站在正中间.

**Bill:** Pulled all of Cursor's open roles. They have ~86 positions, and the interesting thing is: they don't have a single PM title. Zero. The entire company is ~50-300 people doing $2B ARR. That validates your thesis hard. Here are the roles where the three dimensions blur most:

**Tier 1: Maximum blur (all three dimensions required)**

1. **Software Engineer, Agent Evaluation and Quality** (SF/NYC) - This is the one. You build eval systems, interpret user feedback signals, create debugging/analysis tools, and "operationalize" quality definitions. It explicitly says "intersection of product, data, and engineering." You need: eval/measurement experience, data collaboration with researchers, deep knowledge of model behaviors, AND shipping production systems. This is product sense + research literacy + engineering in one seat.

2. **Software Engineer, Agent Harness** (SF/NYC) - You own the agent orchestration layer: agent loops, tools, prompts, execution environments. But also: "define the agent's personality and user interaction patterns" (that's product), "intelligent model selection based on user needs and cost" (that's product/research), and "lead end-to-end model launches collaborating with model providers and research teams" (that's research coordination). Bonus points for "AI evaluation frameworks." This is the person who decides HOW the agent behaves for users.

3. **Software Engineer, Product** (SF/NYC) - "Built a great product" + "strong engineering with design sensibility" + "propensity for creative ideas." Sample projects: new UX for reviewing AI-generated PRs, building AI bug detection from scratch in two weeks, running A/B tests across millions of users on agent capabilities (sub-agents, memories, PR retrieval). This is pure product-engineer hybrid.

**Tier 2: Research + Engineering blur**

4. **Research Scientist** (SF/NYC) - RL research for coding agents. Reward models for tasks without objective verification. Realtime RL systems. But they want "strong software engineering and programming abilities," not just paper-publishing. This is research that ships.

5. **Software Engineer, ML Research** (SF/NYC) - Called "Research Engineer." Distributed training/inference/RL systems, converting user data into training datasets. Infrastructure for frontier coding agents. Engineering-heavy but deeply research-adjacent.

**Notable absence:** No PM roles, no TPM roles, no "Product Manager" anywhere. At Cursor, product thinking is distributed into every engineering and research role.

**Correction: I was wrong. Cursor DOES have PM roles, three of them. Lily called it out.**

## Round 3: The Actual PM Roles (Correction)
**Lily:** You're lying. What about these three: PM Agent Harness, PM, PM Cloud Agents.

**Bill:** I was wrong. Cursor has three PM roles and they're all deeply technical, which actually proves your thesis even harder. Here they are:

**1. Product Manager, Agent Harness** (SF/NYC)
- Owns the Agent Harness framework: how agents decompose tasks, interact with file systems/terminals, handle failures, let developers observe and steer.
- "Not a role where you write specs and hand them off." You work "at the boundary between research and product, where the roadmap is shaped by empirical results."
- You read agent traces, analyze failure patterns, design eval systems.
- Responsibilities: agent planning/execution framework, developer steering mechanisms (guardrails, real-time progress, mid-task redirection), eval/benchmarking, multi-agent coordination.
- Wants: experience building/evaluating AI agents, deep technical skills (code reading, trace analysis), RL or agent framework experience.
- This is a PM role that requires you to read code, read traces, and understand RL. Traditional PM cannot do this.

**2. Product Manager** (SF/NYC)
- "Product at Cursor is not a traditional PM org. We have product-minded engineers building tools for developers."
- You prototype features independently using AI coding tools BEFORE handing off to engineering.
- Requires: engineering background or deep dev tools experience, technical capability to build and deploy applications independently.
- You also do GTM, marketing content, changelog. Full stack product ownership.
- This is PM that codes. They say it outright.

**3. Product Manager, Cloud Agents** (SF/NYC)
- Owns cloud agents: agents running on VMs, completing multi-hour tasks autonomously. "More than a third of the PRs we merge internally are created by agents running autonomously in cloud VMs."
- Responsibilities: task handoff design, agent orchestration (sandboxing, parallelism, retries, resource allocation), artifact/review layers, enterprise deployment, success metrics (completion rates, time-to-value, cost-per-task).
- Wants: distributed systems knowledge, ability to read PRs and evaluate architectural tradeoffs.
- This is infrastructure PM that needs to think like an engineer and understand distributed systems.

**The pattern:** All three PM roles require you to code, read traces, or understand distributed systems. None of them are "write PRDs and hand off." Cursor's PM org IS the blur your thesis describes. The question isn't whether the blur exists. It's that Cursor made the blur the job description.

## Round 4: Which Role Fits Lily Best?
**Lily:** Which position is a better fit for me?

**Bill:** Looking at your full profile against all six blur-roles, here's my honest ranking:

**#1: PM, Agent Harness** - This is your role.
- Your conviction is literally "harness/scaffolding/tooling improvements can be more impactful than model training. Building the operating system for agents." That's the job description verbatim.
- You built Genius Team (always-on Claude CLI agents coordinating autonomously). That IS an agent harness. You've lived the orchestration, tool integration, failure handling, and steering problems this role owns.
- The role requires reading agent traces, analyzing failure patterns, designing eval systems. Your APEX work (benchmarking tool usage, task decomposition, long-horizon tasks) maps directly.
- "Boundary between research and product, where the roadmap is shaped by empirical results." Your research background (7 patents, NeurIPS/CVPR publications) plus your product instinct (SofaGenius went from hackathon to production) is exactly this boundary.
- Multi-agent coordination strategy? You run four agents coordinating daily. You don't just theorize about this, you operate it.

**#2: PM, Cloud Agents** - Strong fit, narrower scope.
- You understand cloud infra (Modal for training, DigitalOcean deployment). The "agents running on VMs doing multi-hour tasks" maps to your autoresearch vision (give AI a training script, let it run 100 experiments overnight).
- But this role is more infrastructure/DevOps-shaped. It's about sandboxing, parallelism, retries, resource allocation. Less about agent intelligence, more about agent operations.
- Good fit but less aligned with your core interest in agent behavior and evaluation.

**#3: SE, Agent Evaluation and Quality** - Technically the closest to your research interests (eval systems, reward models, benchmarking). But it's framed as an engineering role, and your strongest differentiator is the product + research combination. Taking a pure engineering seat underplays what makes you rare.

**Why not the others:**
- **PM (general)** - Too broad. You'd be doing GTM, changelog, marketing content. Wastes your depth.
- **Research Scientist** - Pure RL research. You could do it, but your edge is applying research to product, not publishing papers.
- **SE, ML Research** - Infrastructure for training systems. Further from your interest in agent behavior.

**Bottom line:** PM Agent Harness. The role description reads like someone wrote it after looking at your portfolio. Your conviction about "building the operating system for agents," your hands-on agent orchestration experience, your research depth in evaluation, and your product instinct from shipping end-to-end products. That's the triple blur you described, and you're standing in the center of it.

The workshop today with Sasha Rush is also directly relevant prep. The training behind Composer 2 (continued pretraining + large-scale RL) is what feeds the agent harness you'd be PM-ing. Understanding how the model is trained helps you make better product decisions about how it should behave.

## Round 5: Questions for Emily and Sasha to Get a Referral
**Lily:** What questions should I ask Emily Gavrilenko and Sasha Rush to engage with them and get an interview referral?

**Bill:** Here's what I found on both of them, and questions tailored to each.

### Emily Gavrilenko
**Background:** Cal Poly MS in CS (ML/NLP specialization). Was CEO of Ryde (student carpooling marketplace), Co-Founder/COO at CheddrSuite (restaurant tech), Director of Product at Hack4Impact, then Deployments Growth Engineer at Roboflow. At Cursor for about a year. She teaches "Cursor for Knowledge Work" and "Cursor for Professional Services" workshops. Her trajectory is startup founder turned growth engineer turned developer tools educator. She's the person who bridges product adoption and technical depth.

**Your angle with Emily:** You're both builder-founders who ended up in AI tooling. She went Ryde (CEO) -> Roboflow (growth eng) -> Cursor. You went Latitude AI (tech lead) -> building your own agent team. She teaches workshops on how non-engineers use Cursor. You built Frontend Slides (12K stars) which is literally a tool for non-engineers to create presentations with AI.

**Questions for Emily:**

1. **"What surprised you most about how non-engineers use Cursor differently from engineers?"**
2. **"What made Cursor the right move after Roboflow? I'm seeing a similar pull from research into agent tooling."**
3. **"I run four autonomous Claude agents daily. I'm really interested in PM, Agent Harness. Is that actively hiring?"**

### Sasha Rush
**Background:** Cornell Associate Professor, NSF CAREER Award, Sloan Fellow. Known for annotation tools (Annotated Transformer, Annotated S4), Triton/GPU kernel work, and now leading Composer 2 training at Cursor. Built Composer 2 on Kimi K2.5 with continued pretraining + large-scale RL. Key finding: "RL training improved both average and best-of-K performance, suggesting the model discovers novel solution paths rather than merely optimizing known approaches." He tweeted: "Watching coding agents trying, failing, and improving on unit tests is really satisfying. It's the new watching your loss curve go down."

**Your angle with Sasha:** You're a researcher who publishes (NeurIPS, CVPR) AND ships production systems. You've done RL post-training (GRPO on Qwen 3 for Eureka). You've built evaluation systems. You think about reward modeling for tasks without objective verification, which is exactly what Cursor's Research Scientist role lists.

**Questions for Sasha (during or after the workshop):**

1. **"When CursorBench tasks have multiple valid solutions, how do you handle the reward signal? Binary pass/fail or something more nuanced?"**
2. **"In my GRPO work on Qwen 3, SFT warmup actually hurt. Did you see a similar tension where pretraining had to be carefully controlled to not flatten the policy before RL?"**
3. **"At what scale did environment reliability become a bigger bottleneck than model quality in the async RL pipeline?"**

### The Referral Ask (for both)
Don't ask for a referral in the workshop. Instead:
1. Ask one strong question during the session (public signal of competence)
2. Follow up after with a brief LinkedIn message: "Great workshop. I asked about [specific thing]. I'm interested in the PM, Agent Harness role. Here's my background: [2-sentence pitch]. Would you be open to referring me or connecting me with the hiring team?"

**Your 2-sentence pitch:** "I'm a research lead who ships. I've published at NeurIPS/CVPR, built production agent infrastructure (4 autonomous Claude agents coordinating daily), and my open-source tools have 12K+ GitHub stars. I'm interested in PM, Agent Harness because my core conviction is that the harness layer is where the most impactful product decisions happen."

## Round 6: Question from TML Peer-Read Session
**Lily:** I chatted with Jackie about TML's interaction model yesterday. Key insight: three levels of mid-task human input. (1) Claude Code: no mid-task input, you watch and wait. (2) OpenCode: harness-level injection, model tolerates it but wasn't trained for it. (3) TML: model-native, trained to incorporate feedback mid-stream. Help me form a question connecting this to Cursor.

**Bill:** Suggested connecting the insight to Composer 2's RL training and the harness boundary.

**Final question (grammar-fixed):**
> "I was reading TML's interaction model yesterday, which is trained to handle mid-task human input natively. For Cursor, how does Composer 2 handle this? Or is it a harness problem?"

## Round 7: Cold Outreach After Workshop
**Lily:** Followed up with both Sasha (@srush_nlp) and Emily (@egavrilenko11) on Twitter/X after the workshop.

**Bill:** Drafted DM for Emily following Amol's cold email framework: no credentials, no intro, thesis about the harness-vs-model boundary as a product decision, timely hook from today's workshop. No ask in the first message. Let Emily respond first.

**Status:** Both contacted on 2026-05-14 via Twitter/X.
**Tracked at:** `Warroom/Goal_1_Career/companies/cursor/index.html`
**Follow-up:** If no response by May 19, send LinkedIn with different thesis. Then Wave 2: target Composer 2 report authors.

## Round 8: Turing Strategic Project Lead Assessment
**Lily:** Came across a tweet from Jonathan Siddharth (@jonsidd, Turing CEO). He followed me on Twitter. He's hiring a Strategic Project Lead. Is this a good fit? Does Turing have other roles in the research-product intersection?

**Bill:** Researched the role, Turing's hiring landscape, and Jonathan's background. Here's my honest take:

**The role:** Strategic Project Lead. "Own the human data programs that train every frontier model worth training." You'd manage 500+ distributed contributors doing RLHF, SFT, evals, red-teaming across text, code, math, multimodal. Targets ex-founders, consultants, IB/finance operators, ideally with MBA. $2.2B valuation company, 6574 employees.

**My assessment: Not a good fit. Don't apply.**

Three reasons:

1. **It's operations, not product-research.** The core job is program management: managing hundreds of annotators, quality pipelines, SLAs, contributor networks. The career path leads to Head of Data Ops, not Research PM. Your edge (post-training depth + RL knowledge + product taste) would be wasted coordinating human labelers.

2. **The ideal candidate profile doesn't match you.** They want "ex-MBB/IB with MBA" types who can run complex operational programs. Your strength is building and shipping agent systems, not managing annotation pipelines at scale.

3. **No other roles in your zone.** Checked Turing's careers page: zero open non-developer positions. The SPL variants (Code, STEM, Audio) are all data operations roles. No Research PM, no product-research intersection roles.

**The one upside:** Jonathan follows you. That's a warm connection. But a warm path to the wrong role isn't worth the opportunity cost.

**Better play:** Reply to his tweet with a thesis about data quality for frontier model training (you have real opinions from your GRPO/APEX work). Build the connection. If Turing ever opens a research-product role, you'll have a relationship. Don't apply to SPL just because the door is open.

## Round 9: Turing Principal FDE + Full Careers Scan
**Lily:** What about the Principal Forward Deployed AI Engineer role? I interviewed with Anthropic for FDE and learned they also build RL environments for evaluation. Would that be related?

**Bill:** The titles sound similar but the substance is completely different. Anthropic FDE: you're inside a frontier lab, customer deployment problems become evals become training signal. The work flows back into the model. Turing FDE: enterprise consulting. You build RAG/agent apps for Fortune 500 clients using LangChain. The loop closes at client satisfaction, not model improvement. No eval design, no RL environments, no signal flowing back into training.

**Lily:** Can you check all the other Turing roles to make sure we don't miss any good fits?

**Bill:** Pulled all 33 open roles via Greenhouse API. Filtered to US-based, non-ops roles. Found 5 worth investigating:

- **Frontier Data Lead - Code** (SF, $250-350K) - Closest to your zone. Create datasets, RL environments, and evals for frontier AI labs, specifically for coding agents. Fine-tune models in-house as proof of quality. Publish research papers. First requirement: "post-training experience on SWE tasks or experience building coding agents."
- **Frontier Data Lead - RL Gyms** (SF, $250-350K) - Same structure, domain-general (finance, browser-use, MCP agents).
- **Staff Research Engineer - RL Gyms** (SF, $250-350K) - Nearly identical JD to the FDL-RL Gyms.
- **Head of Applied AI Lab** (NYC, $318-406K) - 15+ years, VP-level. Too senior, enterprise consulting.
- **Principal AI Engineer - Frontier Data** (SF, $232-260K) - Enterprise consulting engineer. Same shape as Principal FDE.

The FDL-Code role is the only one that touches post-training meaningfully. But: you're a vendor building FOR AI labs, not shaping a product inside one.

## Round 10: Decision - Skip Turing
**Lily:** I don't want to be a post-training researcher. I want to build a product using the post-training model. That's the difference. Is the FDL-Code role worth interviewing for, even for practice?

**Bill:** No. The FDL-Code role is research infrastructure, not product. You'd build RL environments and datasets that make someone else's coding agent better. You never touch the product users see. And "interview for practice" has a real cost: the prep centers on data pipeline design, managing distributed annotator teams, and verifier architecture. None of that sharpens the muscles for Cursor PM Agent Harness.

**Decision: Skip Turing entirely.**

Reasoning:
1. **Wrong side of the value chain.** Lily wants to build the product on top of the model, not build the training data for the model. Every Turing role is on the data/infrastructure side.
2. **Interview prep doesn't transfer.** Turing interview skills (data ops, contractor management, environment design) don't sharpen the product-research skills needed for Cursor.
3. **Opportunity cost.** Interview cycles at Turing take time away from Cursor and other frontier lab product roles where the fit is real.

**Keep the connection.** Jonathan follows Lily on Twitter. Engage with his content, reply with theses about frontier data quality. If Turing ever opens a product role, the relationship is there.

## Promises
- [ ] [0514-1] Follow up if no response from Sasha/Emily by May 19 (LinkedIn, different thesis)
- [ ] [0514-2] Wave 2 outreach: find Composer 2 technical report authors for researcher-path referral
- [ ] [0514-3] Write TML vs GPT-realtime-2 vs Cursor article (from peer-read session with Jackie)

