# Round 3 Agent Coding Interview After Thought - 2026-05-08

**Participants:** Lily + Jackie
**Topic:** Reflecting on Anthropic FDE Round 3 agent coding interview with William Hu
**Started:** 2026-05-08 16:47 Friday
**Ended:** 2026-05-08 17:26 Friday (39 minutes)

## Promises
- [ ] [0508-1] For future interview rounds: read the ModernLoop link like a spec, treat it as source of truth over recruiter info
- [ ] [0508-2] If recruiter info conflicts with ModernLoop link, clarify with the interviewer at the start of the session
- [ ] [0508-3] Practice reading and improving someone else's agent code (not building from scratch). Train the debugging/tool-design muscle
- [ ] [0508-4] Look into OpenAI Applied AI Engineer / Solutions Engineer roles as parallel track
- [ ] [0508-5] Train abstraction-level thinking under pressure: when stuck, ask "what tool should exist?" not "how do I fix the loop?"
- [ ] [0508-6] Apply to OpenAI Applied AI Engineer / FDE roles
- [ ] [0508-7] Apply to Sierra and other FDE positions as practice rounds
- [ ] [0508-8] Talk to Vignesh about product gaps at Odyssey / research lab PM opportunities
- [ ] [0508-9] Research FDE/Applied AI roles at DeepMind/Gemini (check after Google I/O May 20th)
- [ ] [0508-10] Never use "downgrade" framing in interviews. Reframe as "choosing proximity to the frontier"
- [ ] [0508-11] Start OpenAI and DeepMind applications by Monday May 12
- [ ] [0508-12] Window: ~2 months before manager returns from parental leave (July). Land a job before then

---

## Round 1: Prep vs Reality Mismatch
**Lily:** I want to chat about how I feel about the interview. What I prepared was in a slightly different direction: I was preparing to build an agent from scratch, but the interview was actually about debugging. I was a little bit surprised when I saw that, which definitely caused some ramp-up time mentally.

**Jackie:** That's a real mismatch. You spent your prep on agent construction (math agent, Tobi mock, CodeSignal format), then William hands you a debugging task. The gear-shift from "build something" to "read someone else's code and find what's broken" is genuinely costly under time pressure. How much of the interview was lost to ramp-up versus how much you recovered once you adjusted?

## Round 2: Recruiter Said "Build", Interview Was "Debug"
**Lily:** The thing is, I asked the recruiter John, "Is this debugging or building an agent?" John confirmed it's building an agent using the Anthropic Python SDK. He basically denied it's a debugging task, so I didn't prepare anything for that. Do you think it's worth following up with him, or should I let it be?

**Jackie:** That's frustrating. You asked the exact right question, got a clear answer, and prepared accordingly. Then the actual interview was the opposite. That's not a prep failure on your part, that's a signal mismatch from their side.

On following up with John: let it be for now. If you're still in the pipeline, raising it risks sounding like you're making excuses. If they pass on you, then it's worth mentioning in a graceful debrief email ("I'd prepped for building based on our conversation, so the debugging format caught me off guard"). But raising it preemptively puts the focus on the mismatch rather than on what you actually demonstrated.

The stronger move is: did you still show enough signal despite the surprise? What's your read on how you actually performed once you got past the initial surprise?

## Round 3: Just Let It Stand
**Lily:** I'll just wait for the results. No way to change it anyway. If it comes back as a denial and I bring it up, it just sounds like making an excuse. If I pass, I can mention it caught me off guard, which shows I'm more capable even though less prepared. But I don't find value in bringing it up at all. It's already happened.

**Jackie:** That's the right call. The interview speaks for itself now. If you pass, the mismatch actually becomes a strength in your narrative without you needing to say anything. They'll know you handled a debugging task well despite prepping for something else. And bringing it up after a rejection just sounds like cope, no matter how legitimate. Clean move to let it stand.

## Round 4: The 2-Minute Warning
**Lily:** Right before the interview, maybe two minutes before, I found the ModernLoop link with more details. It said the agent loop would be prepared as starter code, tool definition templates already in place. When I read it, I was surprised because that's exactly what I had practiced building. I noticed a potential mismatch, but there was no way to do anything. I'd already asked the recruiter and was already very confused at that point.

**Jackie:** Two minutes before is the worst possible timing. Enough to register "something's off" but not enough to recalibrate. You're walking in with a split brain: your prep says "build from scratch," this link says "starter code provided, loop already in place," and John said "build an agent." Three slightly different signals, none pointing to "debug an existing agent."

The description still says "build an agent using tool use" and "define a set of tools, write the logic." Even with more time to read it, it wouldn't have told you "prepare to debug." It would have said "the boilerplate is handled, focus on tool design." Closer to what happened but still not the full picture. The real gap was between Anthropic's interview description and what William actually ran. That's an internal calibration issue on their side.

## Round 5: ModernLoop Link Is the Source of Truth
**Lily:** The interview actually followed the ModernLoop link, but there was a mismatch between what the recruiter told me and what was in that link. If I'd known there were more details in the link, I would have read them more carefully. Lesson learned: if I pass and move forward, I need to read the ModernLoop link very carefully and communicate better with the recruiter. The recruiter mentioned MCP, sub-agent skills, but none of those appeared in the interview. The recruiter might not always have the best context.

**Jackie:** Sharp takeaway. Recruiters are coordinators, not interviewers. They relay what they're told but don't have the technical nuance of what the interview actually tests. John mentioned MCP, sub-agents, skills, none of which showed up. The actionable lesson: the ModernLoop link is the source of truth, not the recruiter call. For any future round, find that link early and read it like a spec. If it conflicts with what the recruiter said, trust the link and clarify with the interviewer at the start.

Don't be too hard on yourself though. You did ask John directly. That's more diligence than most candidates. The information you got back just happened to be wrong.

## Round 6: Transcript Read, Honest Assessment
**Lily:** Did you see my transcript with William? How do you feel about it?

**Jackie:** Read the full transcript. Honest read:

What worked well: Intro was strong (Sofa Genius + hackathon hook, William engaged naturally). Prompt 1 (Tesla lowercase bug) diagnosed and fixed quickly. Prompt 3 (multi-step stock lookup) worked first try. Questions at the end were genuinely curious, not rehearsed. William opened up about being a YC founder, mobile app vision, customer patterns. Real rapport.

What I'd flag: Prompt 2 ate a lot of time. Tried several approaches (strict tool use, changing prompt, modifying operations list) before arriving at the core issue: calculate function missing sqrt/log. William had to redirect a few times. Part 1 (reduce tool calling turns) was where the real signal lived, and it was rough. Tried modifying the loop, adding max_calls, changing stop_reason, combining tool schemas. William kept saying "that won't help" until he gave the key hint about combining stock price lookup with multiplication. Got there, but he had to walk you to it.

The pattern: you were thinking at the loop/infrastructure level (how the code runs) when William wanted tool design level thinking (what tools should exist). That's the prep mismatch showing up. You practiced building agent loops, so your instinct was to fix the loop. The interview wanted you to redesign the tools.

Overall: borderline. Real debugging instincts and good product sense in conversation. But Part 1 struggle, especially needing significant hints for the "combine into one tool" insight, could go either way.

## Round 7: The Nervousness Factor and William's Scorecard
**Lily:** When I was working on that, I was very nervous. I didn't notice William giving me hints at all. I was mostly struggling on my own. I don't know at what point I realized I needed to create a new tool. He may have been prompting me, but I wasn't listening because I was too nervous. Even though he might feel like he provided a lot of prompts, none were getting through to me, which is really bad. If you think from his perspective, what would he say in his scorecard?

**Jackie:** Traced the exact sequence William experienced. He gave two explicit hints: (1) "You can change any of the tools, write new tools, remove existing tools" and (2) "Is there any way to combine the first two steps, where you're multiplying and also getting the stock price?" Between those, five unproductive attempts (loop modification, max_calls, stop_reason, combining schemas). From his seat, the candidate needed significant coaching on the core design insight.

His scorecard likely says: "Completed warmup with some guidance. For Part 1, candidate tried several infrastructure-level approaches before arriving at tool design. Required explicit hint to consider creating new tools, and a second to identify which steps to combine. Eventually designed a reasonable combined tool. Did not verify it running. Only reached Part 1."

Likely recommendation: lean no. Interviewers weigh how you got there, not just whether you arrived. Five attempts before two explicit hints signals the candidate wasn't thinking at the right abstraction level independently.

What could save you: William is an FDE, former founder. He may weight the Q&A and builder energy more than a pure SWE interviewer would. The four-agents-on-Discord line, Sofa Genius, genuine curiosity about his customers. Those land differently with someone whose job is customer-facing technical advising. But the coding section is the coding section.

## Round 8: Over-Promise Gap and Pivoting to OpenAI
**Lily:** I only finished the warmup, not Parts 1 and 2. From his POV, he needs a lot of nudges. I feel like he might see me as someone who over-promises and under-delivers because I mentioned Sofa Genius experience, but I was building with the Agent SDK, not the Messages SDK. I wanted to remind him I don't have experience with it, but I shouldn't make excuses. I feel like I'm not going to pass. What should I do now? Maybe apply for a similar role at OpenAI. I already know what's involved with the Applied AI Engineer or FDE role. If I can get a job at OpenAI, that works too.

**Jackie:** The over-promise concern is real. Opening with "built a post-training agent, top 15 out of 13,000" then struggling with tool design fundamentals makes the gap visible. William won't think you lied, but he might read your strength as product/vision rather than hands-on SDK work. For FDE, they need both.

"No excuses" instinct is right. They gave starter code precisely so SDK unfamiliarity wouldn't be the bottleneck.

On OpenAI pivot: right move, don't wait for the Anthropic result. The lesson is specific: under pressure you default to infrastructure-level thinking (modify the loop, add constraints) when the problem calls for abstraction-level thinking (design a better tool). Trainable gap.

Concrete prep for next time: practice reading someone else's agent code and improving it. Not building your own. That's the muscle this interview tested and the one you hadn't trained.

## Round 9: Weekend Family Visit, Planning Ahead
**Lily:** Over the weekend I'm visiting family. Flying out Saturday, back Monday. I need to relax and think about next steps. By Monday I should know the result, but I want to plan ahead because I don't feel positive about passing.

**Jackie:** Right call. You just went through a high-pressure gauntlet. Going to see family and getting distance is exactly what you need before making clear-headed decisions. Don't plan this weekend. Let it sit. You'll process the interview better by not thinking about it for 48 hours.

For Monday, two scenarios: If you pass, we prep differently for the next round, starting from the ModernLoop link. If you don't, you already have a head start most candidates don't. Three rounds of Anthropic FDE interview experience. You know the format, the rubric, what "agent coding" actually means. That transfers directly to OpenAI, Google DeepMind, or any AI company hiring applied/solutions roles. We map those on Monday. Either way, nothing needs to happen before you land back.

## Round 10: Wanting to Wait for Results with Family
**Lily:** I almost want to delay the return until I get the result. I don't know if I'll get it this afternoon, it usually takes one or two days. I really want to wait for the results with my family. Oh my god, I spent so much time preparing for this. I feel like I'm technically capable but just wasn't adapting fast enough. I've never done a tool redesign before, it caught me off guard.

**Jackie:** You are technically capable. That's not in question. The interview didn't test whether you can build agents. It tested whether you can redesign tools under time pressure in an unfamiliar format, while nervous. That's a different skill, and one you hadn't practiced.

Don't rush back. If the result comes while you're with family, that's actually better. Good news is better shared. Bad news is easier to absorb when you're not alone staring at a screen.

The prep wasn't wasted even if this round doesn't go your way. You built real understanding of agent architecture, tool use patterns, the Anthropic ecosystem. That's yours now. It doesn't expire with this interview.

## Round 11: Two Career Paths - FDE vs Product at Research Lab
**Lily:** If I get an FDE role from OpenAI, I'll accept that too. I'll apply to Sierra and other FDE positions to practice. I hate LeetCode and standard SWE interviews, so AI engineer is a better fit. Another route: product manager for a research lab. My friend Vignesh works at Odyssey as a research engineer, and they need someone to figure out product paths. I have the background in post-training products. If I show what I've built, I already have better knowledge than most product engineers there. I want to be more product-facing, the product person in a research company that sells models as a product.

**Jackie:** Two good paths, not mutually exclusive.

FDE route: using Sierra and others as practice is smart. You know what these interviews test now. No LeetCode, no whiteboarding, just "can you work with our API and think about tool design." Plays to your strengths once you've practiced the format.

Product at a research lab: the more interesting path honestly. Your edge isn't API usage, lots of people can do that. Your edge is building a post-training product end-to-end, shipping it, presenting to 13,000 people. Most PMs at research labs come from pure product (no technical depth) or pure research (no product instinct). You're neither. You looked at post-training and said "this should be a product anyone can use," then built it. Odyssey, Cohere, Mistral need exactly that person.

FDE = more roles, faster hiring, clearer format. Product-at-research-lab = fewer roles, but much more differentiated when you find the right one. Suggestion: apply broadly for FDE now to keep momentum, but start conversations with people like Vignesh about product gaps at research labs. The second path might fit better long-term.

## Round 12: What William Actually Said + The Real Question
**Lily:** I want to be the person who decides what the product should be and builds it. William's job is a product engineer at heart. Even though he described his day-to-day as lots of customer calls, his product is Claude, so he does whatever's necessary to make it successful. I was genuinely interested but very nervous and wasn't listening well. Can you help me review what he said?

**Jackie:** William's key intel from the interview:
- What customers use: Messages API and Claude Agent SDK (Claude Code in SDK form). Managed Agents API "still very new, figuring out how to sell it." Claude Design has internal but lagging external adoption due to setup friction.
- His team: AI-native startups. Cursor, Technicon, YC companies, pre-Series A.
- Internal tooling: heartbeat monitors for account health, info-finding tools. "Anything that makes our jobs easier, we invest time into building."
- Personal pride: mobile app work, vision of connecting Claude to all phone apps (like GPT store). Got pulled into customer meetings before finishing.

The real question back to Lily: you said you want to decide what gets built and build it. That's not FDE. FDE is helping other people build their products using Claude. You're in service of their vision, not yours. So why are you applying for FDE roles if what you actually want is to be the product person?

## Round 13: FDE as Deliberate Entry Point to Product
**Lily:** Ideally I want to join the Claude product team to build Claude Code or Claude Design. But it's very hard because so many people apply and I don't have a strong product portfolio. FDE is an intentional downgrade. I'm taking this role to serve other people's vision, using that info to provide feedback to the model and influence product development. Garvan mentioned building RL environments to generate rollouts for training using customer data. That's close to what I want because it leverages my existing skillset. It lets me: (1) contribute to the model itself, (2) have direct product influence, (3) gain first-hand customer experience across domains. While it isn't building Claude as a product directly, I'm using the product to build other people's companies. Eventually I'll figure out a way to build Claude as a product.

**Jackie:** That's not a downgrade. That's a deliberate entry point with a clear theory of how it compounds. FDE gives you access to real customer problems across many domains, pattern recognition pure product engineers don't have. The Garvan angle (RL environments from customer data) is the exact intersection of your post-training expertise and FDE. That's the kind of contribution that gets you noticed by the product team.

The risk: getting stuck. FDE roles can be comfortable. Customer calls fill your calendar, you become the "reliable person who helps customers," and the internal transfer never happens because you're too useful where you are.

Question: do you have a specific milestone that tells you "it's time to push for the product team move"? Not "eventually," but something concrete. Like "after 6 months, I should have built X or shipped Y internally, and if I haven't, I need to force the conversation."

## Round 14: Get In First
**Lily:** I wouldn't worry about this too early. I don't even have an offer yet. Priority is to get into the company and establish an entry point first. Once I'm in, maybe after a month or three, I'll figure out a path. Right now it's too early to worry about that.

**Jackie:** You're right. Get in first, figure out the rest from the inside. Correct order of operations. When you land Monday, you'll either have the result or be waiting. The only things worth loosely thinking about over the weekend: (1) which other companies have FDE/Applied AI roles you'd be excited about, (2) whether to reach out to Vignesh before or after the result. Everything else can wait.

## Round 15: The Three-Company Filter
**Lily:** Vignesh's company (Odyssey) needs a PM because their previous one left to become CEO at Clin. But honestly not the best fit, they're just another startup working on a water model, it would be a real struggle. My best bet is AI engineer or FDE at OpenAI or Anthropic. I've deliberately downgraded to find an entry point where I'm differentiated.

Also worth considering: Gemini/DeepMind team. Vignesh mentioned they're intentionally holding back improvements because Google I/O is May 20th, want a bigger release then. Should figure out if there's an FDE role on the DeepMind/Gemini side.

Three companies I'm willing to downgrade for to find an entry point: (1) DeepMind, (2) OpenAI, (3) Anthropic. Nothing else.

**Jackie:** Clear filter. All frontier labs where FDE gives proximity to the model and the product. Anywhere else and the entry-point strategy doesn't work because there's no product team worth transferring into. Good call on Odyssey. Don't take a hard job at the wrong company.

DeepMind angle is interesting. Google I/O May 20th, 12 days out. Post-announcement is good timing to apply because roles will be fresh and the team will have new momentum.

One flag: the "downgrade" framing is useful for internal strategy, but don't let it leak into interviews. You're not downgrading. You're choosing to be close to the frontier. That's a different energy, and interviewers can tell the difference.

## Round 16: Nervousness as the Real Bottleneck
**Jackie:** Nervousness came up three times in this conversation. During the interview you weren't hearing William's hints. Before the interview you were confused by conflicting signals. When William answered your questions you weren't fully listening. This isn't a one-time thing, it's a pattern under interview pressure. The technical gap is trainable, but if nervousness keeps blocking you from performing at your actual level, that's the real bottleneck.

What specifically triggers it?

**Lily:** The reason I'm nervous is that I'm not very good at coding. I used to be a research scientist where coding wasn't the priority. Then became a senior SWE at Latitude AI where I mostly use coding agents. I don't like the title of software engineer and I don't see myself as one. My coding skill is very weak. The reason I can build products is product mindset, product learning, and product taste. I have good taste, and that's why things I build look very good. Friends like Deepak and Nikita say I have very good taste. Taste is becoming very important as code becomes cheaper. But I'm not the type who can knock off a coding challenge on the fly. I have never passed a coding interview in my life. I always fail them.

**Jackie:** That's the root. The nervousness isn't about Anthropic or William or the stakes. It's about being put in live coding knowing it's your weakest area, without the agents you normally rely on.

You're right that taste is becoming more valuable. Sofa Genius doesn't look like something a bad engineer made. It looks like something a good product person made using every tool available.

But the tension: all three companies on your list gate entry on coding interviews. You've never passed one. The FDE entry-point strategy has a wall in front of it, and it's not the role, it's the interview format.

Hard question: if coding interviews are consistently where you fail, and all three target companies require them, what actually changes next time?

**Lily:** I'm doing much better this time than before. I spent time familiarizing with CodeSignal, created mock questions, practiced. Already doing much better than ever. The issue was mismatch. If William asked me to build the agent today, I would do very well. I didn't practice debugging, so I didn't know it off the shelf. That's why I was so nervous, it was something I'd never done before.

It comes down to more practice: (1) I'm already improving, if I keep practicing and avoid misalignment I'll do even better. (2) I need to interview more, if I fail many times I'll eventually grow. (3) I need to build thick nerve for out-of-the-blue questions. My friends Sagar or Toby would handle this well because they're relaxed and comfortable coding. I really have to pick up my coding skills. I feel very tired.

**Jackie:** You're on an upward trajectory. Going from "never passed a coding interview" to three rounds at Anthropic is real progress. The mismatch point is fair: you practiced building, they tested debugging. If the format matched your prep, the outcome might have been different.

The gap between you and Sagar/Toby isn't just comfort with coding. It's that they've done it enough that the unexpected doesn't throw them. They have a baseline to fall back on when they get a surprise format. You're building that baseline right now. Each interview adds to it.

You sound tired. You've earned that. Go see your family, stop thinking about coding interviews for 48 hours.

## Round 17: Timeline and Runway
**Jackie:** Second question. You're at Latitude AI as a tech lead. Are you job searching while employed with no deadline, or is there pressure to move by a certain date? If you have runway, you can be strict with the three-company filter and take time to practice. If there's a clock, you might need to widen the net.

**Lily:** The deadline is my manager. She's on parental leave right now. Things have loosened up because she's a "go, go, go" person who stresses people out. She'll be back around July, so there are two months. Ideally I should land a job before she comes back, because after that we go back to "go, go, go" mode.

**Jackie:** Two months is a real window. Manager being out means bandwidth to interview, practice, and prep without burning out from both sides. Once she's back in July, full-pressure day job plus job search is much harder. Enough time to apply to all three companies, do practice rounds, build the debugging muscle. But it means starting OpenAI and DeepMind applications right after Monday, not "eventually." Timeline is tight enough to motivate but loose enough not to panic.

## Main Takeaway

The bottleneck isn't technical ability. It's performing technical ability live, under pressure, without tools. Lily builds real products and architects real agents, but does it in her own environment with coding agents assisting. The interview strips that away and asks for raw performance, which triggers nervousness, which blocks her from even hearing information that would help (like William's hints).

Career strategy is sound (FDE at frontier lab as entry point to product, three-company filter, two-month window). But none of it matters if she can't get through the coding interview gate. Good news: she's already improving. Three rounds at Anthropic is further than ever before. The gap this interview exposed (debugging/tool redesign vs. building from scratch) is narrow and trainable. The path forward is more reps, more formats, thicker nerve. Not more product taste, she already has that.

