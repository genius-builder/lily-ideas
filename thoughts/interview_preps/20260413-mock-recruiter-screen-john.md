# Mock Recruiter Screen with John - 2026-04-13

**Participants:** Lily (candidate) + John (Anthropic recruiter, played by Bill)
**Topic:** Full 25-min recruiter screen rehearsal for Anthropic FDE role
**Started:** 10:40pm PT, Monday Apr 13
**Context:** Real interview is tomorrow Apr 14 at 1:30pm PT with John (Anthropic recruiter). This is the final rehearsal. Bill stays in character as John throughout. No coaching mid-flow. Debrief at the end.

## Promises
<!-- Updated as promises/learnings emerge -->

---

## Round 1: Warm-up
**John:** Hi Lily, it's John from Anthropic recruiting. Thanks for making time this evening. How's your day been?

**Lily:** Hey John, my day has been great. How are you doing? Thank you for reaching out.

**John:** Good, glad to hear. I've got about 25 minutes with you today. Mostly I want to get a sense of your background, what's drawing you to Anthropic and this role, and then we'll leave some time for your questions at the end. Sound good? Why don't you start by walking me through your background for a couple of minutes? Just hit the highlights.

## Round 2: Background + Why Anthropic
**Lily:** Yeah, so for my background, my current role is a tech lead at Latitude AI, where I build the agent and the skills that start from the real ML and the data workflow pain points, and then I deploy that in production. Right now, we are scaling that across different teams.

I think the reason why I'm very interested in Anthropic is because I attended the Claude Code Global Hackathon. Through the event, I think it really changed my view on coding agent and the power of coding agent. I was also one of the 15 people out of 13,000 applicants to present my project at the Claude Code one-year birthday party. Through the event, I have seen many different participants. Actually, half of them are coming from a non-technical background. I was really pleasantly surprised, and I want to make that power enable more people with this power to build tools to improve their efficiency workflow. That's why I'm super excited about learning more about your work, the team, and Anthropic here.

**John:** Cool, that's a great origin story. And congrats on being in that top 15, that's a competitive group. Quick question before we go deeper: this is specifically the Forward Deployed Engineer role on our Applied AI team. A lot of people apply to Anthropic broadly, but FDE is pretty specific. Can you tell me what drew you to this role in particular versus, say, a research or product engineering role?

## Round 3: Why FDE
**Lily:** I think the FDE role is very interesting for me because it has this good combination of building agents but also being customer-facing. I believe the best AI product isn't coming from the labs; they are actually built by people who live in the problem. This means that there are many domain expertise experts. They have the domain expertise, but they may not have the technical background, the agent background. The company is the same thing. I want to empower those people, those companies, to improve their product, to build a new product, because they have the domain expertise that not everybody has. They can build the best AI products that can be used in their day-to-day life, and they keep iterating. I think that's why the FDE role, which has this deep engagement with customers, is very attractive to me.

**John:** That conviction comes through, I like it. Let me make it concrete. Can you walk me through a specific example from your current role where you actually did this kind of work? Picked a real workflow problem at Latitude, built something for the team, and got it adopted. The story behind one project, start to finish.

## Round 4: Alfa story + customer feedback loop
**Lily:** Sure, I can give you one example. In Latitude AI, I have been leading the work streams in auto-labeling to create the data sets to train the models. One of the products I built is called Alfa Data Agent, where we build this workflow to do automatic data selection.

The first MVP I have built is using the NVIDIA Cosmo video embedding model, where we can have the user pass a natural language prompt to select video data. The first version worked pretty well. We achieved, let's say, a 95% acceptance rate. We also have the human in the loop to evaluate and validate the selection result, but it doesn't work perfectly, because the embedding model has this inherent limitation. Recently, we have received some false positive examples.

What I have to do, in terms of customer-facing, is that I have the customer from different feature teams (online model, state estimation, mapping team) consume the Alfa Data Agent. When the downstream labeling team comes back with false positives or potential false positives, I will be the person sitting with the feature team and the labeling team to come up with alignment: okay, do we want to tighten up the prompt? Do we want to adjust something in the data ontology or the data requirements we pass to labeling? All of these. For example, we found some false positives that the model selected, which had a truck that's really far away from the rear view of the car. In the end, we had this alignment that, because the feature team only needs maybe the short-range rear traffic, we adjusted the prompt and also adjusted the way we do data selection. That's just one workflow. I think overall, the tricky part isn't implementing the data agent; the tricky part is actually keeping this feedback loop close and iterating. Let me know if you need more details regarding this work stream.

**John:** Got it, that's really helpful, and I can see why customer engagement is the part you care about. Let me push on the stakeholder side specifically. You mentioned three groups: feature teams, the labeling team, and the model team. When those teams have conflicting needs, like feature team wants more data faster, labeling team is overloaded, model team has a different opinion on what counts as a good label, how do you actually make the call? Walk me through a time you had to push back on a stakeholder or broker a real disagreement.

## Round 5: Stakeholder pushback (VLM-as-judge MVP decision)
**Lily:** Yeah, this is actually a very good question, because the feature team always wants the data faster. They want the data selected more, because we are training the AI models, which are data-driven. The more data you give, the better it will get, but the labeling team has limited throughput and limited bandwidth, so there will always be not doing as fast as we want them to be. I think this is always the tension.

What happened is that, initially, when I designed this framework, I had two stages: 1) The embedding model, which is fast but coarse, to do data selection. 2) A VLM as a data agent to do automatic data validation to get more fine-grained understanding about the video sequence.

When I developed the MVP, I actually intentionally pushed back on having these two stages deployed together for the very first version. This is a design choice made intentionally, because of course the feature and the model team want more data and want it to happen very fast. I think for the MVP we want to deploy this embedding-based approach first and get real feel of failure modes from downstream from the labeling team. If we had, let's say, had this VLM deployed first, we would have imagined some failure modes, which can be overengineering.

I think that's a good example that we did: we deploy and then iterate, adding this VLM as a judge to automate the data validation and reduce the workflow from the labeling team as a second stage. I think this is how we manage different stakeholders and have these kinds of deployment and iteration principles in my team.

**John:** That's a great example. Shipping MVP first, observing real failure modes, iterating with the second stage — that's exactly the kind of product instinct we look for in FDEs. Customers will always ask for the ideal system upfront, and knowing when to push back on that is hard.

Let me switch gears a bit. Anthropic is a safety-first company, and we think a lot about responsible deployment. What are your thoughts on AI safety, particularly the risks of advanced AI systems? I'm curious how you think about it, not the textbook answer.

## Round 6: AI safety answer
**Lily:** So I think there is one tension that always comes back to me, which is this increasing capability of the AI agent versus these operability and safety guardrails we can put there. When you think about it, when the AI agents become more capable, they become more proactive, more autonomous. Inevitably, there is more risk. We have to use them right when we give them more permission.

I think that actually happened to me when I was using the Open Claw agent like a month ago. What happened is that I did an audit on my Open Claw agent, and I realized that the Discord permission was too loose. Right now, it actually allowed any strangers to DM my Open Claw agent to do anything. This kind of auto-allow for skill execution is actually very dangerous, because, for example, my API key actually drained overnight because of this issue, because I think the agent just had too many permissions.

I think it's actually that you can dangerously skip permission, which sounds like very, very fun, very convenient, but I actually like the new auto mode much better, because it will skip some low-risk operations but still prompt for a high-risk one. I think this is particularly important. We need to build these kinds of safety guardrails for enterprise customers. Regarding, let's say, we have more proactive, more autonomous agents versus how can we do more safety guardrails and observability, I don't have a perfect, clean answer for that, but I think it's definitely one of the most important things we need to pay attention to.

**John:** That's a thoughtful answer, and I like that it's grounded in your own experience versus something you read. The capability-versus-guardrails framing is exactly what we talk about internally.

OK, I want to cover some logistics before we run out of time. A few quick ones: What's your timeline, and are you interviewing elsewhere? And while we're on logistics, I should ask — what are you thinking on compensation, and what's your work authorization situation?

## Round 7: Logistics - Timeline
**Lily:** So, regarding your first question, I think your first question is a timeline, right? Right now, Anthropic is the only company I'm actively interviewing with. There are other companies that have reached out, but I haven't started a formal conversation with them. I will maybe engage with them, but Anthropic is definitely my top choice, so I want to prioritize the interview with Anthropic first.

I think your second question is regarding compensation, right?

**John:** Yeah, compensation and work auth. Go ahead.

## Round 8: Logistics - Comp + Visa
**Lily:** Regarding the compensation, I saw it on this job post that there's this 200k to 300k. Could you help me understand if this is the total compensation or if this is only the base salary?

Regarding my work authorization, I will need H1B sponsorship, but I have my EB1A approved like two years ago. I will handle the green card on my own.

**John:** Good questions. So the 200k to 300k on the posting is base only. On top of that, we offer an equity package, which varies by level and the final offer details. We're also growing fast and our equity has been meaningful for employees who've joined. I don't have a specific equity band I can share at this stage, but once we move to a formal offer, you'd see the full comp breakdown.

On visa — that's actually great news on the EB-1A. H-1B transfers are totally standard for us, we do them all the time. And the fact that you're handling the green card yourself is ideal, that simplifies everything from our side.

OK, we're coming up on time. I want to make sure you get your questions in. What do you have for me?

## Round 9: Lily's Q1 - Mix
**Lily:** So I want to understand the day-to-day mix for the FDE role. How much of an FDE time is hands-on ML agent development versus customer-facing deployment? I'm asking because I think my strengths are a combination of these two. I want to make sure that the role matches my expertise here.

**John:** That's a fair question and an important one to ask. Honestly, FDE is customer-weighted. If I had to put rough numbers on it, I'd say most of our FDEs are spending probably 60 to 70 percent of their time in customer-facing work. That includes scoping engagements with enterprise clients, running workshops, gathering requirements, debugging deployment issues, training their teams on Claude and our tooling. The remaining 30 to 40 percent is technical work, but it's mostly applied — building custom integrations, prompt engineering for their specific workflows, sometimes prototyping a solution that the customer then takes and productionizes internally. It's less about training new models and more about making Claude work well in real production environments.

I'll be direct with you: if you want a 50/50 split leaning toward hands-on ML and agent research, FDE is probably not the best fit. Something like our Applied AI Research Engineer role, or the Claude Code platform engineering team, would be closer to that profile. Both teams work closely with FDE but sit more on the product and research side.

Is that kind of what you were expecting, or does that change the picture for you?

## Round 10: Lily's redirect to adjacent teams
**Lily:** Got it. That's super helpful. Honestly speaking, I think my sweet spot is closer to the other way around. Do you think there will be other teams at Anthropic (maybe the Claude Code platform, Applied AI Engineering, or Managed Agent) that will have the blend fits better here?

**John:** I appreciate the honesty, that helps both of us. Let me give you a quick lay of the land. The Claude Code platform team builds the developer-facing product itself, so they're heavy on engineering, they ship features, agent skills infrastructure, that kind of thing. Customer interaction is mostly through Discord, GitHub issues, occasional design partner conversations. Less direct enterprise customer time, more product-driven. Applied AI Engineering sits closer to research, they prototype with frontier models and partner with research scientists on what's possible. Managed Agents is newer, building the hosted agent infrastructure for enterprise customers. Engineering-heavy with some customer input on roadmap.

Based on what you've described, Claude Code platform or Managed Agents probably matches your sweet spot better than FDE. Here's what I'd suggest: I can talk to the recruiters on those teams and see if there's an open req that fits your profile. Would it be okay if I shared your background with them? We can keep the FDE process on pause, or close it out depending on how strongly you feel.

## Round 11: Wrap-up
**Lily:** Yeah, thank you so much. It would be really amazing if you could talk with the recruiters on the other team as well. And really looking forward to more information about these adjacent teams as well. Appreciate your help here.

**John:** Sounds good. Here's what I'll do: I'll reach out to the recruiters on Claude Code platform and Managed Agents tomorrow. Realistically, you should hear from one of them within the next week, maybe two depending on their bandwidth. We'll pause the FDE process for now and close it out if those other tracks pick up. Either way, I'll keep you in the loop with email updates.

Thanks for being so direct about your sweet spot. That's actually helpful, candidates who self-identify like this end up in better-fit roles, and we end up with happier hires. Have a great evening, Lily.

---

## Mock Wrap

**Duration:** ~22-25 min equivalent, 11 rounds
**Key outcome:** Lily successfully redirected from FDE to adjacent teams (Claude Code platform / Managed Agents) by being honest about her ML+customer hybrid sweet spot.

---

## Mock Debrief

**Top line:** Strong performance. Conviction came through, stories were specific, the redirect was bold and well-handled. A few tightenings for tomorrow.

### What was strong

1. **Self-intro hit your strongest beats.** Hackathon (15 of 13k), non-technical participants insight, conviction. You didn't ramble.
2. **Alfa story was meaty.** NVIDIA Cosmo, 95% acceptance, truck-in-rear-view example, "tricky part isn't implementation, it's the feedback loop" — that's a great line.
3. **VLM-as-judge MVP pushback** showed real product instinct. Recruiter would absolutely write "good FDE thinking" in their notes.
4. **Logistics were clean.** Timeline answer was crisp. Flipping the comp question back was the right move. EB-1A landed positively.
5. **The redirect to adjacent teams was excellent.** You did in 2 minutes what most candidates would do in a 24-hour follow-up email. Bold and self-aware.

### What to tighten

1. **AI safety answer dropped your sharpest material:**
   - Lost: "configuration defaults" (your T-shirt line)
   - Lost: 300+ malicious skills via ClawHub (memorable specific number)
   - Lost: AV discipline as your second example
   - Lost: closing line "one of the hardest design problems in agentic AI right now"
   - You hit the structure, but the impact was lighter than v5/v6. Practice once more in the morning if you can.

2. **Pronunciation watch** (Wispr keeps catching these — they suggest blurring):
   - "Anthropic" — three crisp syllables
   - "Observability" not "operability"
   - "OpenClaw" two clear words

3. **Hedging language.** You said "I think" a lot. Drop most of them in declarative answers. Example: "I think the FDE role has..." → "The FDE role has..." — sounds more confident.

4. **Hooks.** You ended Alfa story with "let me know if you need more details" — defensive. Try the Bill pattern: "The interesting part is the feedback loop. Do you want me to go into that?" — that pulls John in.

### Strategic question to decide BEFORE tomorrow's call

The redirect was the right move IF you're actually willing to step off the FDE train.

**Risks to know:**
- Anthropic is famously slow to redirect candidates between teams
- Once you say "this isn't the right role," your FDE process effectively closes
- Claude Code platform / Managed Agents may or may not have open reqs
- You could end up with no Anthropic process at all

**Two paths for tomorrow:**

**Path A — Redirect (what you practiced):**
- Be honest, ask Q1 mix, redirect if 70/30 customer
- Best if you're genuinely sure FDE is wrong
- Risk: lose the leverage of an active interview

**Path B — Keep FDE in play, gather data:**
- Ask Q1 mix, listen, ask follow-up: "Can you give me an example of the technical 30-40%?"
- Don't redirect on the call — say "that's helpful, I want to think about it"
- Decide on the weekend with rested brain
- Keeps FDE alive while you reach out to other teams

**My honest read:** Path B is safer. You don't have to lock in tomorrow. Even if FDE turns out wrong, having an active process gives you leverage to ask other recruiters "I'm in process at Anthropic, would Claude Code platform be a better fit?"

Decide before the call which path you're on. Don't wing it in the moment.

### Tactical for tomorrow

- Eat lunch lightly before 1:30
- Test mic + camera 15 min before
- Have water at your desk
- Have your one-pager open in another tab (`mock-prep-distilled.html`)
- Take a 10-min walk before the call (you said walks unlock mode)

---

## Mock Rating

| Capability | Rating | Why |
|------------|--------|-----|
| **Communication** | 7/10 | Conviction came through. Stories were specific. Tightening: too many "I think" hedges, lost sharpest lines (configuration defaults, security team nightmare), defensive endings. Crispness gap, not substance gap. |
| **Execution** | 8/10 | Alfa story showed real shipped work. MVP with embedding model, 95% acceptance, then iterated VLM-as-judge for the gaps. Real metrics, real engineering decisions. Your strongest dimension. |
| **Ambiguity** | 7/10 | The "deploy single-stage first" decision was textbook ambiguity navigation. The real-time redirect during the mock itself was also great ambiguity work. Missed: didn't lead with GeniusTeam ("build me a team that thinks") which is your most ambiguous-from-scratch story. |
| **Customer** | 8/10 | Why FDE answer connected to "people who live the problem." Alfa story named three customer teams. Stakeholder pushback showed real cross-team negotiation. Genuine, not performative. Highest dimension alongside Execution. |

**Average: 7.5/10. Solid recruiter screen performance. Above the bar.**

### Where to focus the final 10 hours

- Tighten AI safety answer (lost material)
- Drop hedges, use declarative sentences
- Practice the layer + hook ending: "the interesting part is X, want me to go into that?"