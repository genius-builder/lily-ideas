# Rewriting Eureka - 2026-05-24

**Participants:** Lily + Claude
**Topic:** Analyzing and rewriting the Eureka DASFAA 2026 paper to fix the framing tension between general feature engineering and GPU-specific application
**Started:** 2026-05-24 15:16 Sunday

## Promises
- [ ] [0524-1] Rewrite abstract for arXiv preprint to foreground general FE contribution

---

## Round 1: The Paper Has an Identity Crisis (GPU Framing vs General FE)
**Lily:** I feel like the purpose of the entrepreneurial leadership section wants this to be GPU-related, even though the paper is very general. It is actually more like a global engagement problem, but it is forced to be a GPU resource allocation problem. Can you help me understand if this is correct?

**Claude:** Your intuition is correct. The core contribution is general. The methodology (Eureka Expert + LLM Feature Factory + Self-Evolving Alignment Engine) is entirely domain-agnostic. SFT injects domain knowledge, the factory generates features as code, GRPO optimizes with dual-channel reward. Nothing in Section 3 is GPU-specific. The 7 public benchmarks (healthcare, finance, social) confirm generality.

But the framing forces it into GPU. The title says "Cloud Resource Demand Prediction." The intro starts general ("feature quality is a deciding factor") but immediately pivots into two paragraphs about GPU workloads, foundation models, bursty demand. The conclusion opens with "we address the challenge of predicting enterprise GPU demand." The Application in Practice section is entirely Alibaba Cloud GPU management.

The structural tension: the paper tries to satisfy two things at once. (1) A general automated feature engineering framework (the actual technical contribution). (2) An industry deployment story at Alibaba Cloud (likely required by DASFAA's industry track). The result is that the intro oscillates between general FE motivation and GPU-specific motivation in a way that makes the general contribution feel subordinate to the application. The 7 public benchmarks are almost treated as secondary validation, when they're actually the stronger evidence of generalizability.

---

## Round 2: Can I Change the Title and Abstract Post-Publication?
**Lily:** So the original paper was submitted for the Industry Track, but I want to break it into the coding agent domain. I'm thinking about rewriting the intro a bit, but I'm not sure if I can change the title because the paper was already published at DASFAA 2026. It was also published in their new books, and they actually have two slightly different versions. Do you think it is legitimate for me to change the abstract? I'm not sure if it is okay for me to change the title as well.

**Claude:** Important clarification first: what exactly are you trying to do with the rewritten version? There are a few different scenarios, and the answer depends on which one:

1. **Rewriting for a new submission to a different venue** (e.g., a workshop, NeurIPS, ICML). You can absolutely change the title, abstract, and framing. You'd be extending the work, repositioning it for a new audience. This is standard academic practice. You just need to cite the original DASFAA paper and make clear what's new. The concern here is dual-publication policy, not title changes.

2. **Updating the arXiv/preprint version.** Totally fine to revise title, abstract, everything. ArXiv versions are explicitly versioned (v1, v2...) and researchers update them routinely. You'd note "Extended version of paper published at DASFAA 2026" in the abstract footer.

3. **Modifying the published DASFAA proceedings version.** This you cannot do. The Springer LNCS version is the version of record. Once it's in the proceedings, the title and content are fixed.

The fact that there are already two slightly different versions (proceedings vs. book) actually works in your favor. It shows the content was already adapted for different contexts. A new venue submission with a new angle (coding agents) is a legitimate extension, not a duplicate.

So the real question is: where do you want to submit the rewritten version, and what's the new angle? "Breaking it into the coding agent domain" is interesting. Are you thinking of Eureka's framework applied to coding agent tool-use or code generation, rather than GPU demand prediction?

---

## Round 3: ArXiv Preprint Strategy
**Lily:** I'm not trying to do a resubmission. Since it doesn't have a preprint version yet, I'm not trying to modify the published DASFAA proceeding; we'll just leave it as is. I will mostly just upload the archived version. For the archived version, I can certainly change the abstract, but I can't change the title because it's essentially the same paper.

**Claude:** That makes sense. For an arXiv upload of a published paper, you can revise the abstract to better frame the general contribution without changing the title. The title stays, but the abstract is your chance to lead with what matters: domain-agnostic agentic feature engineering, benchmarked across 7 domains, with production validation at Alibaba Cloud as the case study rather than the headline.

What specifically do you want the abstract to emphasize differently? The "coding agent" angle, or just making the general FE contribution more prominent?

---

## Round 4: The Paper IS Code Generation
**Lily:** Correct me if I'm wrong here. I believe the paper is the feature engineering contribution, but the way they generate features is actually generating code, right? That was the code generation perspective I wanted to bring up. Because they make everything programmable, it's very easy to use.

**Claude:** Yes, you're right. The LLM Feature Factory (Algorithm 1, Phase 3) literally does: rationale -> formula -> executable Python code. The figure caption says "generates mathematical formulas and Python code for feature creation." The case study traces a feature (scaled_vcpu_gpu_volatility_ratio) from domain insight all the way to code that gets executed on real data.

So the pipeline is: domain knowledge (SFT) -> feature design plan (JSON) -> executable code (Python) -> run and evaluate. Features aren't abstract descriptions. They're programs. The RL feedback loop (GRPO) is optimizing code generation quality.

That's a legitimate reframe. The paper is an agentic code generation system where the generated code happens to be feature transformations. The "programmable" angle is strong because it means the framework is composable: any domain expert can plug in their knowledge via SFT, and the system outputs runnable code, not just feature suggestions. That's what makes it generalizable across 7 benchmarks.

For the abstract, you could lead with: agentic code generation for feature engineering, rather than "feature engineering for cloud demand prediction."

---

## Round 5: ArXiv Abstract Must Match the PDF
**Lily:** In the abstract on arXiv, we really need to state the archive. For the archive shown on the abstract here, should that be the same in the paper? I think it should be the same, right? Otherwise, when people open up the paper and find something different, it's going to be weird.

**Claude:** Yes, they should match. The arXiv page pulls the abstract directly from the PDF's \begin{abstract} block. If you change the abstract in the LaTeX, it automatically shows on the arXiv listing page. There's no separate "arXiv abstract" field you fill in independently.

So the move is: rewrite the abstract in the LaTeX source, recompile, upload as the arXiv preprint. One abstract, one source of truth.

---

## Round 6: Drafting the New Abstract
**Lily:** Can you create an MD file, put the original abstract and the new abstract together, and just do a side-by-side comparison?

**Claude:** Created `abstract-comparison.md` in the Eureka repo. The proposed abstract leads with the reframe: feature engineering as agentic code generation. The pipeline is made explicit (SFT -> JSON plan -> Python code -> GRPO). The key sentence: "features are not static data transformations, but executable programs." GPU/cloud validation is repositioned as secondary ("We further validate") rather than the headline. Includes a diff table at the bottom showing what changed and why.

---

## Round 7: What Actually Changed?
**Lily:** The proposed version actually reads pretty well. What is the main change? Did you just change the first two lines and then keep the Eureka framework as is?

**Claude:** Three changes, not just the opening:

1. **Opening reframe** (lines 1-2): "feature quality matters" becomes "feature engineering is a code generation problem." Sets the lens for everything after.

2. **Pipeline description** (middle): The original says generic names (Expert Agent, Automated Feature Generator, RL Loop). The proposed makes each step concrete: SFT on domain knowledge -> JSON design plans -> executable Python via chain-of-thought -> GRPO with dual-channel reward. Same three components, but now you can see the actual mechanism.

3. **Transfer claim** (new sentence): "Because features are expressed as programs, the learned generation patterns transfer across domains." The original never explains WHY it generalizes. It just says it was tested on 7 benchmarks. The proposed gives the reason: code is the portable representation.

The last two sentences (benchmarks + Alibaba Cloud results) are nearly identical, just with "Furthermore" changed to "We further validate" to make the GPU story feel like validation, not the headline.

---

## Round 8: Side-by-Side Comparison Website
**Lily:** Could you create a website to highlight the main changes you have done? The left side can be the original abstract, and the right side can be the new one. Just highlight the changes you've made.

**Claude:** Created `abstract-comparison.html` in the Eureka repo. Two-column layout: original on the left, proposed on the right. Three highlight colors: red for removed/replaced text, green for new content, blue for reframed/made-concrete text. Bottom section summarizes the four key changes.

---

## Round 9: Does the Introduction Need Updating?
**Lily:** Beyond the abstract, do we need to update anything from the introduction as well?

**Claude:** Yes, two alignment issues between the new abstract and the current intro:

**Problem 1: The opening paragraph (lines 118-120).** It leads with general FE, then immediately spends 5 sentences on GPU/cloud specifics (GPU clusters, foundation model workloads, bursty demand, service reliability). The new abstract frames this as a general code generation problem. The intro should match: lead general, keep GPU as a motivating example rather than the primary context.

**Problem 2: The three limitations (lines 129-133).** Items (2) and (3) are phrased GPU-specifically: "failed to capture bursty demand patterns" and "does not adapt to irregular, bursty patterns in AI workloads." These should be generalized since the abstract now claims domain-agnostic applicability.

**What doesn't need changing:** The contributions list (lines 177-183) and the closing paragraph (line 186) already mention both benchmarks and Alibaba Cloud. The contributions describe the pipeline generally. These are fine.

Recommendation: rewrite the opening paragraph and generalize items (2) and (3). The rest of the intro can stay.

---

## Round 10: Full Comparison Doc with Introduction
**Lily:** Can you update abstract-comparison.md to rewrite the comparison and also update the introduction to show the original and the newly proposed?

**Claude:** Updated `abstract-comparison.md` with four sections: (1) Abstract, (2) Opening paragraph, (3) Three limitations, (4) Eureka description + closing. Each section shows original vs proposed with a "what changed" summary. Four key intro changes: opening paragraph compresses 5 GPU sentences into 1 example and introduces the code generation thesis early; limitations (2) and (3) generalized to remove GPU-specific language; Eureka description changed from "agentic feature engineering framework" to "agentic code generation framework for feature engineering"; closing paragraph reordered to put benchmarks before Alibaba Cloud.
