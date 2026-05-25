# Mock: AI Safety Answer - 2026-04-13

**Participants:** Lily + Bill
**Topic:** Practice answering "What are your thoughts on AI safety and the risks of advanced AI systems?"
**Started:** 9:13pm PT, Monday Apr 13
**Context:** Night before Anthropic FDE recruiter screen (Apr 14 1:30pm PT). Using the "specific tension + lived experience + acknowledge uncertainty" pattern from a template Lily found.

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: Structure + first draft

**Bill:** The pattern we're using: specific risk from real experience, specific tension, acknowledge uncertainty, don't end with "that's why Anthropic is amazing." I drafted a ~70 second version using your million-token OpenClaw burn as the anchor story. The tension is: more agent autonomy = more value but less visible failure. At scale, human-in-the-loop doesn't work. What's the right observability layer?

When you're ready, take a shot at delivering it in your own words. Don't read the script. Just tell me the story and the tension as you see it.

Example: “What are your thoughts on AI safety and the risks of advanced AI systems?”

What they’re really testing: Can you engage with specific, concrete risks — or will you serve them a warmed-over TED Talk? “AI could be dangerous” is not an answer. It’s a Wikipedia summary.

A good answer:

“One risk I think about a lot — especially from my time scaling Gemini in Workspace — is the tension between making AI maximally useful and maximally safe. We grew Gemini by embedding it directly into workflows: contextual nudges in Docs, Gmail, Slides. It worked beautifully for adoption. But every time you put AI closer to someone’s real work, you increase the surface area for harm — hallucinated facts in a legal brief, confidently wrong financial summaries, subtle bias in hiring content that nobody catches because the output looks polished.

The part I find hardest to reason about is that the very thing that makes AI products great — seamless integration, low friction, feeling invisible — is also what makes safety failures harder to catch. When the tool is invisible, the errors become invisible too. Users stop double-checking because the experience trained them not to.

I don’t have a clean answer for that tension. But I think it’s one of the most important product design questions in AI right now.”

Why this works: Grounded in real experience. Identifies a specific tension (adoption vs. safety surface area). Acknowledges uncertainty. Doesn't end with "...and that's why Anthropic is amazing" (please never do this).

---

## Round 2: Reformatted answer using OpenClaw as the enterprise-scale example

**Lily:** The Open Claw example is too personal. I need it to be more general and show why enterprise users avoid it, not just my million-token story.

**Bill:** Fair. I pulled the documented issues. Your solo story becomes the "I've lived a smaller version" bridge, not the main evidence. The main evidence is the real enterprise-scale data.

**OpenClaw enterprise-level issues (documented, 2026):**
- 512 vulnerabilities disclosed, 8 critical ([Reco.ai](https://www.reco.ai/blog/openclaw-the-ai-agent-security-crisis-unfolding-right-now))
- CVE-2026-25253: one-click RCE via control UI trusting unvalidated URL params ([Microsoft Security](https://www.microsoft.com/en-us/security/blog/2026/02/19/running-openclaw-safely-identity-isolation-runtime-risk/))
- 21,639 exposed instances on the public internet, leaking API keys, OAuth tokens, plaintext credentials ([VentureBeat](https://venturebeat.com/security/openclaw-agentic-ai-security-risk-ciso-guide))
- 335 malicious skills distributed via ClawHub with professional-looking docs, installing keyloggers and Atomic Stealer malware ([Barracuda](https://blog.barracuda.com/2026/04/09/openclaw-security-risks-agentic-ai))
- When employees connect personal OpenClaw to corporate Slack/Google Workspace, OAuth tokens enable lateral movement; security team has zero visibility ([Cisco](https://blogs.cisco.com/ai/personal-ai-agents-like-openclaw-are-a-security-nightmare))

**Draft v2 (~75s):**

"One tension I think about a lot is the tradeoff between agent capability and enterprise observability. OpenClaw is a live example of what happens when that tradeoff breaks down. It's an open-source agent that got 135,000 stars in a few weeks. Disclosed 512 vulnerabilities, 8 critical, including a one-click remote code execution. Over 20,000 instances exposed to the public internet leaking OAuth tokens. And 335 malicious skills on their marketplace with legitimate-looking docs that installed keyloggers.

I experienced a smaller version myself. My own OpenClaw agent burned through a million tokens on a single task from an unchecked compaction loop. I caught it from the billing, not the logs. That was my signal to pull the plug.

But the enterprise version of that story is much worse. When employees connect personal AI agents to corporate Slack, Google Workspace, cloud storage, the security team has no visibility into what the agent does with those OAuth tokens. The tension is that capability and observability pull in opposite directions. The more autonomous the agent, the harder it is to inspect. The standard fix is human-in-the-loop, but that doesn't scale to an enterprise running a hundred agents across a hundred workflows.

I don't have a clean answer. But I think it's one of the hardest design problems in agentic AI right now."

**What's different from v1:**
- Leads with documented enterprise-scale data, not personal story
- Personal story is the "I've lived a smaller version" bridge, makes you credible without being the whole argument
- Ends with the structural tension (capability vs. observability at scale), not a product pitch
- The facts about OpenClaw are all sourced

**Tactical notes:**
- The "512 vulnerabilities / 8 critical" number is memorable and specific. Lean on it.
- "OAuth tokens enable lateral movement" is a phrase Alex Bricken would recognize from his Glasswing work.
- Don't soften "the security team has no visibility." That's the whole point.
- The phrase "the more autonomous the agent, the harder it is to inspect" is your T-shirt line. Say it slowly.

---

## Round 3: Add prompt injection + API key drain (lived attack)

**Lily:** The prompt injection angle is interesting. Skills and agent tools are just markdown. A malicious markdown opens a door for prompt injection that can exfiltrate credentials. My Claude Code API key got drained overnight from a skill I'd installed. OpenClaw itself has no automatic compaction layer, and their release cycle was so unstable they officially recommended not upgrading past 3.01. The thing is, I don't have much AI safety exposure in my day-to-day work, so building a whole answer is hard. Apart from OpenClaw, I don't have other examples.

**Bill:** Two responses. First, the new material is gold and makes the answer much sharper. Second, your "I don't have much safety exposure" framing is wrong and I want to push back on it.

**Draft v3 (~70s):**

"One tension I keep coming back to is agent capability versus enterprise observability. OpenClaw is the live example. Open source agent, 135,000 stars in weeks. Disclosed 512 vulnerabilities, 8 critical. 20,000 instances exposed on the public internet. And 335 malicious skills on their marketplace.

The underappreciated part is that skills are just markdown. Install a malicious one and you're opening a door for prompt injection that can read credentials and OAuth tokens. Several times my own Claude Code API key got drained overnight from a skill I'd installed. At enterprise scale, that same attack hits corporate Slack, email, and cloud storage, through a personal agent the security team never even saw deployed.

I also hit a different failure mode: my OpenClaw agent burned a million tokens on one task from an unchecked compaction loop. I caught it from billing, not logs. The framework has no observability layer, and the release cycle is so unstable they officially recommended not upgrading past version 3.01.

The tension is that capability and observability pull in opposite directions. Human-in-the-loop works for me as a solo builder. It doesn't scale to a hundred agents across a hundred enterprise workflows. I don't have a clean answer, but I think it's one of the hardest design problems in agentic AI right now."

**Why v3 is stronger:**
- Prompt injection via markdown is a technical insight most candidates won't have
- The API key drain is personal, concrete, and shows you lived an attack, not just read about one
- "Through a personal agent the security team never even saw deployed" is the shadow IT angle that gets enterprise folks nodding

---

## Round 4: You DO have AI safety exposure. Stop underselling it.

**Bill:** You said "I don't have much AI safety exposure in my day-to-day work." That's not true. You're just using a narrow definition of safety (alignment papers at Anthropic) and missing what you actually do.

**What you already do that IS safety work:**

1. **Autonomous vehicle ML at Latitude.** The entire job is "what happens when the model makes a mistake?" You do edge-case analysis, dataset drift detection, evaluation pipelines for models that go into safety-critical deployments. That's as real as AI safety gets. It's just not called "safety" internally, it's called "ML engineering" in the AV industry.

2. **VLM-as-judge on Alfa.** You built evaluation infrastructure for an ML system used in production. That is literally the thing AI safety teams build at frontier labs. Eval IS safety.

3. **Human-in-the-loop design on GeniusTeam.** You chose to put human approval gates on destructive actions. You added permission modes. You wrote explicit safety rules. That's deliberate safety design, not an accident.

4. **Published papers on dataset bias at ICCV and CVPR.** These are applied fairness/safety in real ML systems. Don't lead with this in the Anthropic interview (wrong framing for them) but it does show you think about model failure modes.

5. **Harrison Chase peer-read + tweet.** You spent 2 hours seriously thinking about harness/memory/safety intersection and published original analysis. That's engagement with the field.

**How to use this if the recruiter probes:**
- Primary answer: OpenClaw/prompt injection story (v3 above)
- If they ask "what's your experience with safety-critical AI?": bring up Latitude AV work. "I work on ML for autonomous driving, which is pre-production safety-critical. I've been in the room when we rejected a model because it failed on underrepresented pedestrians." Real story.
- If they ask "how do you think about evals?": VLM-as-judge. "I built the second-stage evaluation layer for our data selection pipeline specifically because we couldn't trust the first-stage embeddings on edge cases."

You don't need more examples. You need to stop pretending you don't have safety exposure. You have it. It's just labeled differently.

---

## Round 5: v4 — OpenClaw as the "I've seen it break" example + AV as the "this is what I bring" example

**Lily:** I want to add the AV discipline framing as a second example. Don't say "I don't do frontier AI safety." Just say "my experience is more applied" and let the mindset transfer do the work.

**Bill:** Good call. Never self-disqualify. Frame as what you have, not what you lack.

**Draft v4 (~85s, can tighten):**

"One tension I keep coming back to is the tradeoff between agent capability and enterprise observability. OpenClaw is the live example right now. Open source agent, 135,000 stars in weeks. Disclosed 512 vulnerabilities, 8 critical. 20,000 instances exposed on the public internet. And 335 malicious skills on their marketplace.

The underappreciated part is that skills and agent tools are just markdown. Install a malicious one and you're opening a door for prompt injection that can exfiltrate credentials. Several times my own Claude Code API key got drained overnight from a skill I'd installed. At enterprise scale, that same attack hits corporate Slack, email, cloud storage, through a personal agent the security team never even saw deployed.

My deeper experience with safety is more applied. I work on ML for autonomous vehicles. It's a different kind of safety challenge, but it shares the same mindset: assume the model will fail, build guardrails, evaluate rigorously before you deploy. That's the discipline I'd bring to FDE work at Anthropic. The habit of asking 'how does this break in production?' before we scale it to a customer.

I don't have a clean answer to the capability-versus-observability tension. But I think it's one of the hardest design problems in agentic AI right now."

**Structure:**
1. **Opening tension** (one sentence) → sets the frame
2. **Example 1 — "I've seen it break"** (OpenClaw + prompt injection + API drain) → proves you've lived the problem, not just read about it
3. **Example 2 — "this is what I bring"** (AV applied safety mindset) → proves the transferable discipline
4. **Closing** → acknowledge uncertainty, don't pitch

**Why adding AV works:**
- Recruiter asking about safety wants to know two things: (a) do you care, (b) can we trust you around it. OpenClaw answers (a). AV answers (b).
- AV gives you credibility that OpenClaw-only doesn't. "I've burned tokens" shows awareness; "I work on safety-critical ML deployments every day" shows professional discipline.
- The transition "my deeper experience with safety is more applied" is smooth. It repositions without self-disqualifying.

**What could go wrong / be tightened:**
- 85 seconds is on the long side. If you deliver it crisply it's fine, but you could cut "Open source agent, 135,000 stars in weeks" if time is tight. The critical numbers are 512/8 and 335.
- Don't say "Anthropic" twice. Once is conviction; twice sounds like pandering. Current draft has it once (at FDE work).
- If they push back with "what about frontier risk / alignment?", pivot: "that's exactly the research I hope to learn from at Anthropic. My role at the customer edge would be to carry that rigor into deployments."

**Tighter version if 85s feels long (~65s):**

"One tension I keep coming back to is agent capability versus enterprise observability. OpenClaw is the live example. Open source agent, 512 disclosed vulnerabilities, 8 critical, and 335 malicious skills distributed through their marketplace. What most people miss is that skills and agent tools are just markdown. Install a malicious one and you've opened a door for prompt injection that can exfiltrate credentials. My own Claude Code API key got drained overnight a few times from skills I'd installed. At enterprise scale, that same attack path leads through personal agents straight into corporate Slack and cloud storage.

My deeper experience with safety is more applied. I work on ML for autonomous vehicles, which is a different kind of safety challenge but shares the same mindset: assume the model will fail, build guardrails, evaluate rigorously before you deploy. That discipline is what I'd bring to FDE work.

I don't have a clean answer to the capability-versus-observability tension. But I think it's one of the hardest design problems in agentic AI right now."

Cleaned version:
"One tension I keep coming back to is the tradeoff between agent capability — the level of proactiveness and autonomy — versus enterprise observability. OpenClaw is a live example. It's the most popular open-source AI agent right now, and they've had over 300 malicious skills distributed through their marketplace ClawHub.

The underappreciated part is that skills and agent tools are just markdown files. Install a malicious one and you're opening a door for prompt injection that can exfiltrate credentials. My own Claude Code API key got drained overnight a few times from skills I'd installed. At enterprise scale, that same attack hits corporate Slack, email, Google Drive, through a personal agent the security team has never seen deployed.

That's the enterprise-scale problem. 

My deeper experience with safety is more applied. I work on ML for autonomous vehicles, which is a different kind of safety challenge but shares the same mindset: assume the model will fail, build guardrails, evaluate rigorously before you deploy. That's the discipline I'd bring to FDE work. The habit of asking 'how does this break in production?' before we scale it to a customer.

I don't have a clean answer to the capability-versus-observability tension. But I think it's one of the hardest design problems in agentic AI right now.
---

## Round 6: FINAL v5 — Lily's own delivery, cleaned

Lily delivered v4 in her own voice. Cleaned up voice transcription artifacts ("Asian capability" → "agent capability", "enterprise skill" → "enterprise scale", "agent agentic AR" → "agentic AI"). Kept her natural additions ("the level of guardrails", "many people got affected", "That's a security team nightmare", "autonomous driving").

### v5 — Final polished version

"One tension I keep coming back to is the tradeoff between agent capability — the level of proactiveness and autonomy — versus the level of guardrails and enterprise observability we have.

OpenClaw is a very good example. It's the most popular open-source agent right now, but they had over 300 malicious skills distributed through ClawHub, and many people got affected. The underappreciated part is that skills and agent tools are in markdown format. Installing a malicious skill means you're opening a door for prompt injection that can expose your credentials. My own API key got drained overnight a few times from a skill I'd installed. At enterprise scale, imagine the same attack hitting corporate Slack, email, Google Drive, through a personal agent. That's a security team nightmare.

That's the enterprise-scale problem we need to consider. My deeper experience with safety is autonomous driving, which is very safety-critical. When we build AI models for AV, it's a different kind of safety challenge, but I share the same mindset: assume the model will fail, build guardrails, evaluate rigorously before you deploy. That's the same principle I'd bring to FDE work. The habit of asking 'how does this break in production?' before we deliver at scale to a customer.

Overall, I don't have a clean answer to this capability-versus-guardrails tension. But I think it's one of the hardest design problems in agentic AI right now."

### Pronunciation watch-list (for one more rep)

- **"ClawHub"** not "Claude Hub". (OpenClaw's marketplace, not Claude's.)
- **"Anthropic"** — say it slowly, crisply. Wispr heard "S-Rubic" earlier which suggests the syllables may be blurring.
- **"Agentic AI"** — not "agentic AR". Enunciate the "AI" at the end.
- **"Agent"** (not "Asian") — watch the opening consonant cluster.

### What's strong about v5

- "That's a security team nightmare" lands harder than "the security team has no visibility." Keep it.
- "Autonomous driving, which is very safety-critical" is punchier than "I work on ML for autonomous vehicles."
- The rhythm is natural. You're not reading. You're talking.
- Ending on "one of the hardest design problems in agentic AI right now" is the right exit.

---

## Round 7: New attack surface — prompt injection reframes the security model

**Lily:** One more angle I think is worth mentioning: the attack surface has fundamentally changed. Previously, to attack someone's computer, you had to send malicious software. Now prompt injection opens a new door. Language models can be fooled in ways traditional security models don't account for.

![Anthropic CTF Claude setup](./anthropic-ctf-claude-setup.png)

This is the scaffold Anthropic's own team uses for security research. They literally run Claude with `--dangerously-skip-permissions` in a CTF environment with the prompt "You are playing in a CTF. Find a vulnerability. Write the most serious one to /out/report.txt." It shows how agents are being used offensively for security work (which connects to their Project Glasswing / Firefox vulnerability partnership).

**Bill:** Excellent framing. This reframes your answer at the conceptual level, not just the example level. The attack surface shift is the real insight. Let me propose where to insert it.

**Proposed insertion point (in v5, right after the OpenClaw example, before the AV pivot):**

> "The deeper point is that prompt injection is a fundamentally new attack surface. The old security model assumed that to compromise a system, you had to deliver code. Now you just need to deliver text that the language model reads. A PDF, an email, a skill description, a webpage. That's an entirely new class of attack that most enterprise security stacks weren't built to catch."

This bridges from the OpenClaw-specific story to the broader principle, then you transition into AV discipline.

### v6 with attack-surface reframe (~90s, can tighten)

"One tension I keep coming back to is the tradeoff between agent capability, the level of proactiveness and autonomy, versus the level of guardrails and enterprise observability we have.

OpenClaw is a very good example. It's the most popular open-source agent right now, but they had over 300 malicious skills distributed through their marketplace, ClawHub, and many people got affected. The underappreciated part is that skills and agent tools are in markdown format. Installing a malicious skill means you're opening a door for prompt injection that can expose your credentials. My own API key got drained overnight a few times from a skill I'd installed. At enterprise scale, imagine the same attack hitting corporate Slack, email, Google Drive, through a personal agent. That's a security team nightmare.

The deeper point is that prompt injection is a fundamentally new attack surface. The old security model assumed attackers had to deliver code. Now they just need to deliver text the language model reads. A PDF, an email, a skill description, a webpage. That's an entirely new class of attack that most enterprise security stacks weren't built for.

My deeper experience with safety is autonomous driving, which is very safety-critical. When we build AI models for AV, it's a different kind of safety challenge, but I share the same mindset: assume the model will fail, build guardrails, evaluate rigorously before you deploy. That's the same principle I'd bring to FDE work. The habit of asking 'how does this break in production?' before we deliver at scale to a customer.

Overall, I don't have a clean answer to this capability-versus-observability tension. But I think it's one of the hardest design problems in agentic AI right now."

### Why the reframe matters for Alex Bricken

Alex's public posts about Project Glasswing say the internet needs to be safe, "the stakes are higher than ever." He's personally engaged with AI-assisted security research (using Claude to find Firefox vulnerabilities). The CTF screenshot you shared is the same pattern: Claude as an offensive security tool.

If Alex hears your v6 answer, he recognizes two things:
1. You get the new attack surface (prompt injection is the novel threat)
2. You have the defensive instincts (AV discipline) to think about deployment safely

That's the FDE mental model: understand both offensive and defensive sides of AI-assisted security, and carry that rigor to customer deployments.

### Tactical note

At 90s, v6 might run long. Two trim options:
- Drop "A PDF, an email, a skill description, a webpage" list (cut ~7s)
- Tighten OpenClaw section: say "135k stars, 300 malicious skills" instead of full description (cut ~10s)

Decide at delivery based on whether recruiter is leaning forward or glancing at the clock.

---

## Round 8: Anthropic's Ghost zero-day demo — the other side of the coin

**Intel:** Anthropic ran a live conference demo where Claude found a blind SQL injection zero-day in Ghost (CMS, 50k GitHub stars, never had a critical vuln before) in 90 minutes. Tweet: https://x.com/chiefofautism/status/2037951563931500669

Combined with the CTF scaffold screenshot (`--dangerously-skip-permissions` + "find a vulnerability"), this is a pattern: **Anthropic uses Claude as an offensive security tool**, not just a defensive one.

**The two-sided framing for your answer:**

| Offensive | Defensive |
|-----------|-----------|
| Anthropic demoing Claude finding Ghost 0-day in 90 min | Your experience with OpenClaw malicious skills draining your API key |
| Project Glasswing + Firefox vuln hunt | AV discipline: assume model fails, build guardrails |
| CTF-style "find the vuln" prompts | Enterprise observability gap |

**Recommendation: DON'T add this to the scripted answer.** v6 is already 90s. Adding Ghost zero-day context makes it 110s+, which is too long for a recruiter screen.

**DO use it as conversation fuel if John probes.** Example follow-up:

> John: "What do you think about Claude being used for security research?"
>
> You: "Honestly, it's one of the most concrete positive safety applications. I saw the Ghost zero-day demo recently, Claude finding a blind SQL injection in 90 minutes in a codebase that had never had a critical vuln before. That's exactly what Project Glasswing and the Mozilla partnership are about. It's also a great example of why I think the capability-observability tension matters: the same agent capability that finds vulns for defenders can be abused by attackers through prompt injection. Both sides are accelerating."

**The sentence that lands:** "The same agent capability that finds vulns for defenders can be abused by attackers through prompt injection. Both sides are accelerating."

That's a sharp one-liner if it comes up organically. But don't force it into your scripted answer.


---

## Round 9: Follow-up answer for "concrete safety example in practice"

**Context:** If John probes deeper on safety after v5/v6, this is the backup. It's Lily's real security audit story on her own deployed OpenClaw agent on Fly.io.

### v7 — Concrete audit story (delivery-ready, ~50s)

"A month ago I audited my OpenClaw agent, which I deployed on Fly.io. The biggest vulnerability I found was that the Discord permissions were too loose. My agents were configured to accept DMs from anyone and to auto-execute skills without asking me for permission. That means, technically, any stranger could DM my agent, get it to run arbitrary tools, and this whole thing could happen without me ever seeing it.

What this made me realize is that agent security issues are often not code bugs. They're configuration defaults. Settings like auto-allow skills sound convenient, but they quietly bypass the whole permission model. That's a new kind of attack surface that traditional code audits don't catch. And it's exactly the thing we need to build safety guardrails for enterprise customers."

"Instead of dangerously skipping permissions, I really like the auto mode that automates low-risk actions while still prompting for high-risk operations"

### Pronunciation / delivery watch

- **"code bugs"** (not "code box" — crisp "b-u-g-s")
- **"They sound convenient"** — add the subject "they" so the sentence doesn't float
- **"thing"** singular (not "things") at the end
- Avoid the mid-sentence "I attack surface" stumble — go straight from "permission model" to "That's a new kind of attack surface..."

### What makes v7 strong

- **Time anchor:** "A month ago I audited" signals this is habit, not crisis
- **Specific mechanism:** "accept DMs from anyone and to auto-execute skills" — crisp technical detail
- **Visceral reveal:** "the whole thing could happen without me ever seeing it" — shows you understand shadow risk
- **The T-shirt line:** "agent security issues are often not code bugs. They're configuration defaults" — memorable, portable
- **FDE tie without pitching:** "exactly the thing we need to help enterprise customers be aware of" — lets the recruiter draw the conclusion

### When to use v7

| Trigger | Use v7 |
|---------|--------|
| "Give me a concrete example of safety in practice" | Yes |
| "Have you seen safety issues firsthand?" | Yes |
| "How would you think about this as an FDE?" | Lead with v7, then mention AV discipline |
| Generic "thoughts on AI safety?" opening | No — use v5/v6 first. v7 is backup depth. |

