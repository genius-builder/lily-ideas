# Plan for Apr 17 (Friday) - 2026-04-16

**Participants:** Lily + Bill
**Topic:** Plan tomorrow. Dr. Lin 10am Millbrae + interview prep. 6 days until Anthropic window opens.
**Started:** 2026-04-16 23:34 Thursday

## Promises

- [ ] [0417-1] Wake at 7:00. 30 min to get ready (shower). Drive to Millbrae by 8:00am.
- [ ] [0417-2] 8:00-10:00am Milli Cafe. CodeSignal Path Course 2 "Developing Claude Agents with Tool Integration", focus Unit 4 "Completing the Autonomous Agent Loop". Cover the multi-turn pattern and stop conditions.
- [ ] [0417-3] Afternoon at Millbrae library (after Dr. Lin + Porridge & Things lunch). Rehearse Glassdoor Mar 2026 + Report A Part 2 shape in 60-90 min:
  - [ ] Extend today's single-turn agent to multi-turn loop (iterate until `stop_reason != "tool_use"`)
  - [ ] Add a 3rd tool (schema + handler, your pick)
  - [ ] 15-min narrated optimization pass: tool consolidation, parallel calls, short-circuit, token bloat
- [ ] [0417-4] Before 22:00, ping a friend to plan a weekend meetup. Social recharge between prep sprints. Then devices downstairs, sleep by 23:00, Saturday wake 7:00am.

Health / discipline:
- [ ] Morning BP + evening BP (2x/day rule, Dr. Lin's ask)
- [ ] No caffeine after 18:00, no matcha after dinner
- [ ] Devices downstairs by 22:00, sleep by 23:00

---

## Round 1: Bill's draft plan

**Lily:** Let's make a plan for tmr.

**Bill:** One focus: **Agent SDK fluency for Round 3 prep**. Interview window opens Apr 23 (6 days out).

Three tasks (max):

1. **Milli Cafe study block** (after Dr. Lin 10am + Porridge & Things lunch). CodeSignal Agent SDK **Unit 2** + start Unit 3. ~90 min. Cafe is the forcing function, already planned.
2. **Latitude day job** (afternoon, hard stop 5pm). PR/meeting block. Don't let it spill like Wed did.
3. **Library evening** (5:30-9:00pm). Finish Agent SDK Unit 3, bridge into Path Course 2 (Tool Integration), aim for Unit 4 "Autonomous Agent Loop" by end of weekend.

Fixed slots: 10am Dr. Lin, BP morning + evening, no caffeine after 6pm, sleep by 11pm.

Why this shape: Agent SDK fluency is the primitives backbone; Path Course 2 Unit 4 is the Report A shape. You need both before the greenfield mock exercise.

One question before I write the timetable: does the library 5:30-9:00 still hold given the Dr. Lin appointment drains morning energy, or do you want a lighter evening and push library to Saturday?

---

## Round 2: Lily's shape + thinking about Promise 3

**Lily:** Still get up at 7:00. First thing is to continue the CodeSignal course, the one with the **agent loop** content (checked the promises.md research — that's Path Course 2 "Developing Claude Agents with Tool Integration in Python", Unit 4 "Completing the Autonomous Agent Loop").

Milli Cafe opens at 8am tomorrow. Plan: up at 7:00, 30 min to get ready (shower), drive to Millbrae, at Milli Cafe by 8am. Study until Dr. Lin at 10am (~2 hours).

Stay in Millbrae for the rest of the day. After lunch at Porridge & Things, go to **Millbrae library** and keep studying. Aim: **3 hours morning study** (counting the pre-appointment Milli block + a bit more). Afternoon TBD but "just keep studying, finish all the courses, practice as much as possible."

Promises:
- **Promise 1:** Wake at 7:00
- **Promise 2:** Milli Cafe 8am, study CodeSignal agent-loop course. Stay in Millbrae all day (library after lunch).
- **Promise 3:** ??? Help me think about this.

**Bill:** My strong recommendation: **Promise 3 = 30-min timed greenfield build (afternoon, Millbrae library)**.

Rationale: morning + midday is **absorption** (reading the course, doing guided exercises). Report A's actual interview test is a **30-minute build under pressure with Claude only as evaluator**. Without one rep of building from scratch — empty Python file, no course scaffolding, timer running — the course study stays passive recognition, not production muscle. This is the highest-leverage thing you can do all day because it tests interview shape directly.

Shape of the exercise (Promise 0416-6 Stage 1):
- Empty Python file
- 2 tools given (e.g., file_read + grep)
- `from anthropic import Anthropic` or `from claude_agent_sdk import query`
- 30 min on a timer, single-turn agent
- Claude only runs/evaluates, does not author code

Two alternatives if greenfield feels too ambitious tomorrow:

- **Alt A (volume):** Complete Path Course 2 Units 1-4 by end of day. Clear finish line, measurable. Pros: more course hours before greenfield. Cons: still all passive.
- **Alt B (discipline):** Devices downstairs by 10pm, sleep by 11pm. Anchors the following day's 7am wake.

My lean is the greenfield build. Your call?

---

## Round 3: Stage 1 is already done, shift to Stage 2

**Lily:** I already did the Greenfield build today. I wasn't taking; I was actually coding using the terminal with an empty file with two given tools, grep and glob.

**Bill:** Then Stage 1 of Promise 0416-6 is done today, not a future task. I had you mis-modeled — I thought today's CodeSignal work was guided-exercise absorption. It was actual hand-coded production.

That shifts Promise 3 up a level. Natural next rung: **greenfield Stage 2 = multi-turn agent.** Take today's single-turn (file_read + grep) skeleton, add a third tool, and loop until `stop_reason != "tool_use"`. 30-45 min timer, from scratch again. This matches the Glassdoor Mar 2026 shape ("alter an existing agent loop to add additional tool calls"), which is what the newer Anthropic round actually tests.

So revised Promise 3: **Stage 2 greenfield multi-turn build** in the afternoon at Millbrae library. Same rules: empty Python file, Claude as evaluator only, 30-45 min timed.

Morning (Milli Cafe) stays as: Path Course 2, focus on **Unit 4 "Completing the Autonomous Agent Loop"**. That unit is the loop-extension tutorial. So the sequence is:
- 8-10am: read/run Unit 4 (loop pattern, stop conditions, iterative tool use)
- Afternoon at Millbrae library: apply it from scratch, Stage 2 greenfield

Timetable confirm: want me to write it out now or keep it loose?

Also will update Promise 0416-6 in promises.md to mark Stage 1 as done today.

---

## Round 4: Anchor Promise 3 to the actual interview prompt

**Lily:** Promise 3 should be to **modify an existing agent loop with an additional tool**, because that's literally one of the questions from the research. Check [interview_3_research.md](../../Warroom/Goal_1_Career/companies/anthropic-fde/interview_3_research.md) and help me find one reasonable promise.

**Bill:** Read the research. Two sharp sources land directly on your shape:

- **Glassdoor March 2026 FDE**: "Alter an existing agent loop to add additional tool calls, with optimization discussions."
- **Report A Part 2** (Colab Anthropic candidate, Sep 2025): *"part2 是问你怎么减少 LLM call 和 API call（优化 tools）"* — how to reduce LLM/API calls by optimizing tools.

These are the same question pattern: **extend a loop, then discuss optimization.** Your Promise 3 nails that exact rehearsal if we make it concrete:

### Promise 3 (proposed)

**Take today's single-turn agent (file_read + grep on docusaurus). Do three things in sequence at Millbrae library, 60-90 min total:**

1. **Extend** it to a multi-turn loop: keep calling the model until `stop_reason != "tool_use"`. No more single-shot.
2. **Add a third tool** of your choice (e.g., `count_by_extension`, `read_first_n_lines`, `semantic_search`). Wire schema + handler.
3. **Optimize for 15 minutes** as if in the Report A Part 2 discussion. Write down decisions:
   - Can two tools be consolidated into one broader tool that returns richer data?
   - Can parallel tool calls replace sequential ones?
   - Can the loop short-circuit when the first tool result is conclusive?
   - Are any tool descriptions over-verbose (= token bloat)?

The third step is the highest-leverage one you haven't practiced yet. It's where the real interview signal lives, and it's the part Report B candidate failed on.

Tight, specific, directly from the research. Your single promise tomorrow.

---

## Round 5: Add a 4th promise, social recharge + Saturday anchor

**Lily:** Jon already explained it's the Python agent loop variant, so drop that question. Better to anchor Saturday. Maybe 7am wake is better. When I finish all the planning tomorrow by 10pm, try to ping a friend to meet up over the weekend. That's the 4th promise.

**Bill:** Added. Promise 4: before 22:00, ping a friend to plan a weekend meetup, then devices downstairs, sleep by 23:00, Saturday wake 7:00am.

This is load-bearing for the prep arc. 6 days of solo library grinding without social contact compresses your nervous system. One human check-in before bed is the reset. It's also a low-cost action (one text, 2 minutes) so the 10pm cap doesn't slip.

Final 4-promise shape for Friday:
1. Wake 7:00 + Millbrae by 8:00
2. Milli Cafe morning course (Unit 4 Autonomous Agent Loop)
3. Millbrae library afternoon rehearsal (extend + add tool + narrate optimization)
4. By 22:00: ping a friend, devices down, 23:00 sleep, 7:00am Saturday wake
