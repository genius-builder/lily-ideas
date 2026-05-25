# Lens: Mira Murati - Resume Review - 2026-05-15

**Participants:** Lily + Mira Murati
**Persona source:** People/20260515_tml_mira_murati.md
**Topic:** Review TML Research Product Manager resume mapping page
**Started:** 2026-05-15 22:15 Friday

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: Opening Review
**Lily:** 你帮我把这个feedback记录下来, 然后我们一个一个地改。

**Mira:** I read your resume. Here's what I see and what I don't see.

1. **Statement是greeting card, 不是thesis。** "The best AI keeps humans in the loop" is a belief, not a thesis. 你上次说了更好的: "我越来越发现当我在loop中时, 产出更好, 因为我的judgment比agent强。" That's a thesis. This is a mirror of our mission page.

2. **Real-Time Voice Agent bullet太vague。** "Parallel processing: interaction model + background model." So what? Every chatbot has a backend. 你要说WHY you split it that way and what you learned. 跟Andrew聊的那个insight, "you can inject something new and steer the trajectory," that's the point.

3. **"Identified opportunity to adopt VLMs before anyone" sounds self-congratulatory without proof.** What happened after? What was the outcome of that bet?

4. **Bridge sentences不够。** The data selection bridge ("Same problem structure as LLM post-training data mix") is exactly right. Every perception bullet should bridge.

5. **MicDrop description太弱。** "User zero, discovered product gaps" tells me nothing. 你说过 "an interview is not an exam, it is a stage." That's a product thesis. Put it in.

---

## Round 2: Fixes

**Lily:** 你帮我把feedback记录下来, 然后我们一个一个地改。But I don't have real-time interaction architectures. 我只是做了一个voice agent, 有interaction和background tool calling model, 但我并没有做interaction architecture, just to be precise.

**Mira:** 对, "real-time interaction architectures"夸大了。你做的是voice agent with dual-model design, 不是设计了一个architecture。

### Fix List (for another agent to execute)

**Fix 1 - Statement:** ✅ Done. Lily changed to "shipping AI models from research to production" (added "models").

**Fix 2 - Real-Time Voice Agent highlight:** ✅ Done.
BEFORE: "Built a real-time voice agent with parallel processing: interaction model for conversation, background model for tool calling and reasoning."
AFTER: "Found that real-time voice models lack tool calling depth. Built a dual-model voice agent: real-time model for conversation, background model for complex tool calling and reasoning."

**Fix 3 - VLM adoption bullet:** ✅ Done.
BEFORE: "Identified opportunity to adopt VLMs and LLMs (Qwen) before anyone in the org. Drove the technical direction shift from traditional perception pipelines to agentic workflows, getting cross-team buy-in from perception, calibration, and evaluation leads."
AFTER: "Introduced VLMs and LLMs (Qwen) to the organization. Got buy-in from cross-functional stakeholders to shift from traditional pipelines to agentic workflows. Led to a data agent for auto-labeling and caption generation, now adopted org-wide with 76+ users."

**Fix 4a - Compute allocation bridge:** ✅ Done.
BEFORE: "Owned compute allocation for 500+ GPUs over 2 months. Chose not to monopolize the cluster; designed a dynamic priority system with Dagster so other teams could share resources while half-million model training continued."
AFTER: "Owned compute allocation for 500+ GPUs over 2 months. Designed a dynamic priority system with Dagster for cluster sharing across teams. Same resource planning challenge as large-scale LLM training: balancing throughput against org-wide GPU demand."

**Fix 4b - Auto-labeling bridge:** ✅ Done.
BEFORE: "Proposed replacing expensive manual annotation with an auto-labeling pipeline. Got buy-in, built it, delivered 15K 3D annotations and $1M+ in savings. Pipeline still running 3+ years later. Presented at NVIDIA GTC 2023."
AFTER: "Proposed replacing expensive manual annotation with an auto-labeling pipeline. Got buy-in, built it, delivered 15K 3D annotations and $1M+ in savings. Pipeline now covers both perception labels and VLM-generated scene captions, labeling not just visual content but also behavior. Presented at NVIDIA GTC 2023."

**Fix 5 - Trim Projects section:** ✅ Done. 砍MicDrop, SkillClaw, RL Post-Training (单独列)。RL post-training的内容 (GRPO, SFT degrades base model) 合并到SofaGenius描述里。保留4个:
1. SuperGeneral - evaluation insight
2. SofaGenius Post-Train - 0到1, Anthropic hackathon, 包含RL post-training (GRPO on 80B MoE, skip SFT)
3. GeniusTeam - multi-agent coordination
4. Frontend Slides - design taste + 12K users

---

## Round 3: Section Rename

**Lily:** Projects & Open Source - Should we change these to products and open source?

**Mira:** Yes. "Projects" sounds like homework. "Products" says you shipped something people use. SuperGeneral has users, SofaGenius won a hackathon with real post-training results, Frontend Slides has 12K users. These are products. Keep "Open Source" as-is. The pairing "Products & Open Source" signals: I build things people use, and I build in public.

### Fix 6 - Section header rename: ✅ Done.
BEFORE: "Projects & Open Source"
AFTER: "Products & Open Source"
