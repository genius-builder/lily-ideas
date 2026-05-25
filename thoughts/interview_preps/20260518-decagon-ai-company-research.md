# Decagon AI - Interview Prep Research
*Compiled 2026-05-18*

---

## 1. Company Overview

**What they do:** AI-native customer experience platform. Builds, optimizes, and scales AI agents that handle customer interactions across chat, email, voice, and SMS. Positions itself as "the AI concierge for every customer."

**Founded:** August 2023

**Founders:**
- **Jesse Zhang** - Co-founder & CEO. Harvard CS. Previously founded Lowkey (social gaming clip app, acquired by Niantic 2021). Former roles at Citadel and Google. Forbes 30 Under 30 AI.
- **Ashwin Sreenivas** - Co-founder & President/CTO. Stanford CS (BS 2017, MS 2019). Previously founded Helia (AI video startup, acquired by Scale AI 2020). Former strategist at Palantir.
- Both grew up competing in math/science Olympiads. Both had successful exits as solo founders before teaming up.

**HQ:** San Francisco, CA. Satellite offices in New York City and London.

**Employees:** ~102 (as of early 2026)

**Revenue model:** Two pricing tiers:
- Per-conversation: fixed rate per incoming inquiry, volume discounts
- Per-resolution: higher price, charged only when AI resolves without human intervention

---

## 2. Funding History

| Round | Date | Amount | Valuation | Lead Investors |
|-------|------|--------|-----------|----------------|
| Series A | Jul 2024 | $35M | - | - |
| Series B | Oct 2024 | $65M | $650M | Bain Capital Ventures |
| Series C | Jun 2025 | $131M | $1.5B | Accel, a16z Growth |
| Series D | Jan 2026 | $250M | $4.5B | Coatue Management, Index Ventures |

**Total raised:** ~$481M. Became unicorn in ~2 years (one of the fastest).

**Key investors:** Bain Capital Ventures, Accel, Andreessen Horowitz, Coatue Management, Index Ventures, Elad Gil, Chemistry VC, Definition Capital, Starwood Capital Group.

---

## 3. Product Deep Dive

### Core Platform
AI-native CX platform (not a bolt-on to legacy ticketing). Unifies voice, chat, email, SMS within a single intelligence layer.

### Key Differentiator: Agent Operating Procedures (AOPs)
Natural language instructions that **compile into structured logic** for agents to execute workflows. Teams "teach" agents the same way they'd onboard a new teammate. Non-technical users can build agent logic while technical teams control guardrails, integrations, and versioning. This eliminates engineering overhead for iterative changes.

### Build Phase
- **Integrations:** Ticketing platforms, CRMs, knowledge bases, CCaaS providers, custom systems
- **Brand consistency:** Unified knowledge, reasoning, and workflows across channels
- **AOP Copilot:** Converts rough ideas or SOPs into production-ready AOPs in seconds

### Optimize Phase
- **Testing/QA:** Simulated conversations and unit testing before production
- **Simulations:** AI-generated mock personas to validate agent performance
- **Transparent observability:** Full visibility into agent decision-making
- **Enterprise guardrails:** Strict controls for identity verification, refunds, etc.
- **A/B testing:** Route live conversations across agent versions, measure CSAT and deflection

### Scale Phase / Analytics
- **Duet:** NL analysis agent that reads and analyzes conversations in real-time
- **Watchtower:** Response review, flagging, auditing with sentiment monitoring
- **Knowledge suggestions:** Auto-identifies KB gaps, drafts articles from human agent resolutions

### Voice (launched 2025, Voice 2.0 Sept 2025)
- Partnership with ElevenLabs for natural voice models
- 65% latency reduction in Voice 2.0
- Customizable style, tone, speed, pronunciation
- Cross-channel memory
- Native outbound calling (appointment reminders, onboarding, upgrades)

### Decagon University (Sept 2025)
- Self-paced learning paths for CX/product/technical teams
- Sandbox for building real-world use cases
- "Certified AI CX Architect" credential

### Go-to-Market: FDE Model
White-glove enterprise engagement. Dedicated **Agent Product Managers (APMs)** and **Forward-Deployed Engineers (FDEs)** embed with customer teams to accelerate deployment.

---

## 4. Decagon Labs

**What it is:** The research and agent orchestration arm of Decagon's engineering team. Announced March 2026.

**Key stat: Over 80% of all model traffic at Decagon runs on self-trained models** that outperform foundation models on their specific use cases.

### Philosophy
"The future of enterprise CX isn't a bigger general-purpose model, but a system of smarter, more specialized models." Rather than one large foundation model, they built a **network of specialized models**, each responsible for a distinct function:
- Identifying end of user speech
- Executing workflows
- Detecting hallucinations
- And more

### Technical Approach
- **Training:** Supervised fine-tuning (SFT) + reinforcement learning (RL)
- **Models:** Suite of compact open-source models, fine-tuned for enterprise tasks
- **Data strategy:** Broad augmented dataset spanning multiple verticals and conversational tones
- **Training techniques:** Curriculum learning, mixed-objective fine-tuning to preserve instruction-following
- **Speculative decoding:** Custom EAGLE3 draft model (forked via SpecForge), pre-trained on conversational data, fine-tuned on Decagon domain data. **38% higher accept lengths** than open-source baselines.

### Infrastructure
- **Training & inference:** Modal (high-GPU-concurrency sweeps, persistent volumes, observability)
- **Serving:** Together AI Serverless Inference (B200 GPUs / NVIDIA Blackwell)
- **Inference engine:** SGLang (modified, optimizations being upstreamed)
- **GPUs:** H200 (Modal), HGX B200 (Together AI)

### Performance
- **p90 latency: 342ms** (sub-second voice)
- **p95 model latency: <400ms** per turn on inputs spanning tens of thousands of tokens
- **6x cost reduction** per turn vs. closed-source models like GPT-4 mini
- **Deployment velocity:** Weekly, sometimes daily model releases

### Key People
- **Max Lu** - Head of Research (quoted in Together AI case study)
- **Cyrus Asgari** - Lead Research Engineer for fine-tuning (Harvard SEAS)

### Published Research Areas
Four deep dives covering: VAD optimization, prompt engineering, off-policy training limitations, reranker optimization.

---

## 5. Customers & Results

### Enterprise Customer Base
100+ new global enterprise customers added in 2025. Spans F100 enterprises across airlines, banks, telecom, retail, plus high-growth tech.

| Customer | Category | Notable Result |
|----------|----------|---------------|
| Rippling | HR/IT platform | 32% deflection increase (38% to 50%+) |
| ClassPass | Fitness | 95% cost reduction, 10x higher deflection than expected |
| Substack | Media | 90% resolution |
| Flashfood | Retail | 90%+ auto-resolution |
| NG.CASH | Fintech | 70% deflection, avoided hiring 35+ agents |
| Notion | Productivity | 34% faster ticket resolution |
| Podium | Business comms | 3x productivity boost |

**Other named customers:** Duolingo, Bilt, Eventbrite, Oura Health, Affirm, Chime, Avis Budget Group, Mercado Libre, Deutsche Telekom, 1-800-FLOWERS, Hunter Douglas, Quince, Faire, Raise.

**Average across base:** 80% deflection rate, 93% agent quality score (per Decagon).

---

## 6. Competitive Landscape

| Competitor | Positioning |
|-----------|------------|
| **Sierra** | Closest direct competitor. Standalone enterprise AI platform. 40% of Fortune 50, $150M+ ARR. More managed/less DIY. Even more expensive (~$200K-$350K+ year-one). |
| **Intercom (Fin)** | Support platform with bolt-on AI, not autonomous-agent-first |
| **Ada** | Mid-to-enterprise automation, longer implementation timelines |
| **Forethought** | Enterprise AI for support, different architecture |
| **Cresta** | Agent assist + real-time coaching, less automation-first |

**Decagon's edge vs. competitors:**
- Research-driven (Decagon Labs, self-trained models)
- More direct control for technically capable teams (vs. Sierra's managed model)
- AOP paradigm (natural language to structured logic)
- FDE/white-glove deployment model
- Speed of iteration (weekly model releases)

**Market context:** Salesforce Service Cloud alone did $8B+ in 2024. Massive TAM for AI-native displacement.

---

## 7. Culture & Engineering

- **~102 employees** as of early 2026 (lean for $4.5B valuation)
- Mix of academic research culture and startup intensity
- Many hires from labs; genuine intellectual curiosity
- CEO Jesse Zhang emphasizes "clock speed - moving fast without lowering standards"
- Index Ventures cited team's "rigor, humility, and commitment to never stop learning"
- Hundreds of executive interviews conducted before building product (research-first approach)
- Hiring: ML Engineers, Software Engineers, Data Engineers, FDEs, APMs
- Interviews focus on ML fundamentals, statistics, practical implementation
- Strong fundamentals > specific framework experience

---

## 8. Key Talking Points for Interview

**Why Decagon is interesting:**
1. One of the fastest companies to reach unicorn status (2 years)
2. Building their own model stack rather than just wrapping foundation models (80%+ self-trained traffic)
3. AOP paradigm is genuinely differentiated - natural language that compiles to structured logic
4. Both founders are repeat-exit technical founders with deep ML backgrounds
5. Real enterprise traction: F100 customers, measurable deflection/resolution metrics
6. FDE model means you're embedded with customers solving real problems, not just shipping features

**Questions to ask:**
- How does the AOP compilation work under the hood? What's the intermediate representation?
- What's the split between self-trained specialized models vs. foundation model calls? Which tasks still need foundation models?
- How does the FDE team interact with Decagon Labs? Do FDEs contribute training signal from customer deployments?
- What does the evaluation pipeline look like for specialized models? How do you decide when a self-trained model is ready to replace a foundation model call?
- How do you handle the cold-start problem for new customers before domain-specific fine-tuning?
- What's the voice model architecture? End-to-end or cascaded (STT -> LLM -> TTS)?
