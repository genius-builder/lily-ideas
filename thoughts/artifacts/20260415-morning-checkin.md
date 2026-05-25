---
id: 20260415-morning-checkin
title: Morning Checkin
date: 2026-04-15
participants: Lily + Bill
source: live-capture
---

# Morning Checkin

## Today's Timetable — 2026-04-15 (Agent Loop prep only)

| Time | Block | Item |
|---|---|---|
| **Now → 9:00** | Pre | Latitude interview prep |
| **9:00 → 10:00** | Conduct Latitude interview | fixed |
| **10:00 → 10:45** | Research (45m) | **0414-23** — Blind / Reddit / LinkedIn / Glassdoor scan for Anthropic Agent Loop trip reports |
| **10:45 → 12:00** | SDK warm-up (75m) | **0414-7** — raw Anthropic Python SDK multi-agent, <30m timed, then narrated redo |
| **12:00 → 13:00** | Lunch | — |
| **13:00 → 15:00** | Latitude day job | — |
| **15:00 → 15:30** | Transit + emails | Skydio withdraw to Paul. Anthropic HM scheduling follow-up. |
| **15:30 → 16:30** | Library #1 | **0414-22 session 2** — sub-agent pattern (parent invokes sub-agent via tool call) |
| **16:30 → 17:30** | Library #2 | **0414-22 session 3** — wrap as MCP server |
| **17:30 → 18:30** | Library #3 | **0414-24** — enterprise-flavored Agent Loop scenarios, sketch 2-3 domain mini-specs |
| **18:30 → 19:15** | Library #4 | **0414-22 session 4** — timed 45m mock build from your mini-spec, narrating, recorded |
| **19:15 → 20:00** | Library #5 | Review the recording. Note fumbles. Highest-signal output of the day. |
| **20:00 → 20:30** | Transit home | — |
| **20:30 → ?** | Flexible — journal cleanup, friends/family, or skip | — |

**Reminders:** no caffeine after 18:00. No matcha after dinner.

**Parked for Thu-Fri:** refine fake-spec library, second mock run, interviewer follow-up questions. All HM-flavored promises stay parked until an HM prep day is named.

---

## Round 1: Sleep, Schedule, Today's Plan

**Lily:** This morning, for some reason, I couldn't use Claude Code on my local computer anymore. It seems like their server is down, but it's kind of interesting that I can still use it on my Asian computer.

**Lily:** Yesterday I went to bed around 11:11, but I couldn't fall asleep. I think it's because I had too much tea. Maybe or maybe not. This morning I did get up early enough around 8:00. The thing is that I have an interview. I need to interview someone at 9:00. I hate my morning time to get some work schedule, it's kind of annoying.

**Lily:** I think I maybe shouldn't have so much matcha after dinner, so I need to think about my plan for today.
- Follow up with the Anthropic team to schedule the hiring manager meeting. (original transcription said "rabbit" — voice error, corrected)
- Prepare the agent code for the Signal interview.
- Yesterday I spent a lot of time doing this audio replay for my interview to generate audio for me and John, which is completely unnecessary because I recorded the conversation. I could just replay the interview exactly as a real interview, I don't have to do the audio generation part.

**Lily:** Also: clone lily-memory and change the wavemind data folder to point at lily-memory/Thoughts/artifacts so data gets saved and pushed to this repo.

**Bill:** Done. Cloned lily-memory, symlinked `wavemind/data` to `lily-memory/Thoughts/`. Your artifact now lives in the repo. One flag: CLAUDE.md says lily-memory changes need a PR with 3 approvals, exception only for `*/conversations/`. Thoughts/ isn't in that exception. Want me to push these as direct commits (treating wavemind artifacts like auto-saves) or add a carve-out rule for `Thoughts/`?

## Round 2: Skydio Withdrawal

**Lily:** I also need to confirm with Paul from Skydio, saying that I'm no longer interviewing with them so he doesn't come back over and over again to chase me. I'm not interested in working for a timeshare company.

**Bill:** Clear call. One question before you send it: is this a "close the door and lock it" or a "close the door but stay warm with Paul" message? Paul as a person might be worth keeping around even if Skydio isn't. The wording shifts a lot depending on which one. Timeshare framing stays in your head, not in the email.

**Lily:** The reason I don't want to work for this company is because I think Skydio is still a hardware company. It's working on autonomous drones. Drone businesses sell drones and a subscription. I just don't think this kind of business model scales very well. Also, I think my position there will be more on the perception side. I don't want to work for a hardware company going forward.

**Bill:** That's a real filter, worth writing down. Two things to test it against:

1. "No hardware going forward" — is this a clean rule, or a Skydio-shaped rule? Tesla, Waymo, Anduril, Figure, Physical Intelligence all ship hardware and all have strong scaling stories. If you'd take Physical Intelligence tomorrow, the rule isn't "no hardware," it's something more specific (single-product drone company? narrow TAM? hardware-first culture?). Worth naming the actual filter.

2. Perception roles are where hardware ML lives. If you're ruling out perception-on-hardware, you're also ruling out a big chunk of applied ML jobs. That's fine if it's intentional, but it narrows the target list a lot. What's the positive version of what you DO want? Research? Agents? Infra? Something applied but software-only?

Worth a minute to write the actual filter out, so the next recruiter conversation passes through it cleanly.

**Lily:** No, I just wanna move away from robotics in general. I don't think robotics scales very well in the US. Also, I don't think technology-wise robotics is ready. I don't want to waste my time further on this route.

**Bill:** Cleaner filter. "No robotics" rules out Skydio, Waymo, Tesla robotics, Figure, Physical Intelligence, Anduril, most of Meta Reality Labs. That's a lot of recruiter pings you can auto-reject now. Two things worth doing with this:

1. Put it somewhere Warroom/Goal_1_Career can see — so when I, Jackie, or future-you are scanning ops, this filter applies without re-deriving it.
2. The pushback: "robotics not ready, doesn't scale in the US" is a bet on timing. If you're right, great. If wrong by 3 years, you'll watch people you passed on ship. Doesn't change the call, but worth being honest that you're making a timing bet, not just a preference call.

What's the positive side? You've said what's OUT. What's the short list of what you actually want to spend the next year on?

## Round 4: Today's Work Compiled + Feedback

**Lily:** As part of the morning routine, you don't need to keep asking me "what else is on?" Just compile the list of promises and work for today. After we compile it, give me constructive feedback. Look at `lily-memory/Warroom/Goal_1_Career/companies/anthropic-fde/20260414-interview-reflection.md` — there's a list of promises I made after the interview. Factor those into what to tackle today.

**Bill:** Feedback memory saved: don't prompt mid-dump. Compile, then review.

### Today's Work (2026-04-15, Wed)

**From this morning's dump:**
- 9:00am — conduct interview (already scheduled)
- Follow up with Rabbit team to schedule HM meeting
- Prepare agent code for Signal interview
- Email Paul at Skydio to withdraw
- Drop audio-replay prep (learning, not a task): use the real recording for interview prep, no TTS

**From Anthropic-FDE reflection (20260414), 24 open promises. Grouped:**

- **Hiring Manager deliverables:** 0414-1 (rewrite Why Anthropic), 0414-5 (mine Twitter), 0414-9 (three-hook card), 0414-10 (travel-question swap), 0414-11 (separate background + Why Anthropic), 0414-12 (onboarding-doc answer verbatim), 0414-13 (menu-not-meal), 0414-14 (lead with impact), 0414-15/16/17 (memorize Sofa Genius, Alpha, Why Anthropic), 0414-19 (two-question close), 0414-20 (hackathon over family-teaching), 0414-21 (agent-fleet reframe)
- **Agent Loop (Signal?) deliverables:** 0414-7 (raw SDK multi-agent, time + narrate), 0414-22 (4-session sequence, ~4h), 0414-23 (delegate research), 0414-24 (enterprise domain prep)
- **Habits to rehearse during mocks (not to-dos):** 0414-3 (pause-then-parse), 0414-4 (circle-back), 0414-8 (mission-level Qs in-the-moment), 0414-18 (pause + count parts of compound Qs)
- **Ready/decided:** 0414-2 (Open Claw audit proof point — ready, use when asked), 0414-6 (FDE vs Field Researcher — already defaulted to FDE, should close)

### Proposed priority for today

**Must (1-2h total):**
1. Email Paul / Skydio withdraw. 5 min. Clears mental overhead.
2. Rabbit follow-up. 10 min. Moves the chain.
3. **Start 0414-7** — raw SDK multi-agent, timed, <30 min. Highest-risk item because code-under-screen-share is hardest to wing.

**Should (2-3h):**
4. 0414-1 (rewrite Why Anthropic) + 0414-5 (mine Twitter). These feed 0414-17 (memorize the answer), so do them in order.
5. 0414-23 — fire off the research delegation to Andrej. 5 min to spec, runs async.

**Could (if energy left):**
6. 0414-9 — print the three-hook card. 2 min.
7. Begin first memorization rep on 0414-15 or 0414-16.

**Defer (spread across week):**
- Full 0414-22 four-session sequence
- Remaining memorizations

### Constructive feedback on the promise list itself

1. **24 promises is a wall with no priority signal.** Next time, tag each with which interview it's for (HM / AgentLoop / on-site / always) and whether it's a deliverable or a habit. Habits (0414-3, 4, 8, 18) aren't to-do items, they're practice targets during mocks. Mixing them flattens priority.
2. **No interview dates on the promises.** You can't prioritize without knowing which call is first. Are HM and Agent Loop scheduled? Put the dates in the artifact so the order is obvious.
3. **"Signal interview" ambiguity.** If Signal = Anthropic Agent Loop, call it Agent Loop so it links cleanly to 0414-7/22/23/24. If it's a different company, it needs a separate prep doc. Don't merge the threads by accident.
4. **Heaviest item is code prep (0414-7/22).** It's also the easiest to procrastinate because it's uncomfortable. Front-load today, not later in the week.
5. **0414-6 is a quietly-open decision.** You already defaulted to FDE. Close the loop: mark it done, or name the condition that would flip it. Open decisions drain attention.

## Round 5: Clarifying "Rabbit"

**Lily:** What do you mean by "rapid follow-up"? Do you mean an epic follow-up?

**Bill:** Not rapid, not epic. **Rabbit** — as in the company. Earlier in Round 1 you said "follow up with the rabbit team to schedule the hiring manager meeting." I carried it through as "Rabbit." Possible that was a voice-transcription error on the way in. Which company/team did you actually mean?

**Lily:** No, I meant Anthropic, not Rabbit.

**Bill:** Got it, voice error — corrected Round 1. That actually tightens everything: the HM follow-up connects directly to the 24 Anthropic-FDE promises. Priority list still holds as-is. Rabbit not on the list at all.

## Round 6: Today's Timetable

**Lily:** Can you give me a timetable of when to do what based on the promise list?

**Bill:** Here's a draft. Two unknowns I'm assuming: (a) the 9am interview is ~60 min, (b) you work through until ~6pm with a real lunch break. Adjust if wrong.

| Time | Block | Item | Why now |
|---|---|---|---|
| **Now → 9:00** | Quick-wins (≤20 min) | Skydio withdrawal email to Paul. Anthropic HM scheduling follow-up. Fire 0414-23 research delegation to Andrej. | Clears mental overhead before the 9am interview. Async items start running. |
| **9:00 → 10:00** | Conduct interview | (fixed) | — |
| **10:00 → 10:30** | Reset | Walk, snack, re-read today's plan. Do NOT open Slack/Discord yet. | Transition decompression. Don't kill the post-interview energy on notifications. |
| **10:30 → 12:00** | Deep work #1 (90 min, high energy) | **0414-7: raw SDK multi-agent, timed <30 min, then redo narrating out loud.** | Hardest item. Code-under-screen-share is what wins or loses Agent Loop. Do it while fresh. |
| **12:00 → 13:00** | Lunch + walk | No screens. | Real break. Afternoon block needs recovered attention. |
| **13:00 → 14:30** | Deep work #2 (90 min, writing) | **0414-1 (rewrite Why Anthropic) + 0414-5 (mine Twitter).** Output = the actual answer text. | These feed 0414-17. Have to write before you can memorize. |
| **14:30 → 14:45** | Break | Tea (not matcha — it's late). | Energy dip is real. 15 min resets it. |
| **14:45 → 15:30** | Rehearsal #1 | **0414-17 first memorization rep — Why Anthropic, spoken out loud, no reading.** | Same-day consolidation beats next-day cramming. Do it while the rewrite is fresh. |
| **15:30 → 16:00** | Housekeeping | 0414-9 print three-hook card. Close 0414-6 (mark FDE). Add dates + `[HM]`/`[AgentLoop]` tags to remaining promises. | Low-cognitive-load work for the post-lunch slump. Cleans the decision surface. |
| **16:00 → 17:00** | Rehearsal #2 | **0414-15 OR 0414-16 first memorization rep** (Sofa Genius or Alpha — pick the one likely to be asked first). | Second memorization slot. Don't stack three in one day, retention curve collapses. |
| **17:00 → 17:30** | Wrap | Update promise list with what closed. Note what carries to tomorrow. Push lily-memory. | End-of-day commit discipline. Future-you reads it tomorrow. |
| **After 18:00** | No caffeine. | — | Matcha-after-dinner hypothesis. Test it tonight. |

**What's intentionally NOT on today's list:**
- 0414-22 sessions 2-4 (spread across this week, not one day)
- 0414-15/16 memorization (you do ONE of them today, other goes on Thursday)
- 0414-2, 10, 11, 12, 13, 14, 19, 20, 21 — these are shape/content refinements that get one pass each, batch across Thu-Fri
- 0414-24 — after Andrej's research comes back (0414-23), not before

**Risk flag:** if the 9am interview runs long or drains you, collapse the afternoon plan to just 0414-1 + 0414-5 (writing is easier than coding when tired) and move 0414-7 to tomorrow morning. Don't skip 0414-7 entirely — just reschedule.

## Round 7: Correcting the Timetable

**Lily:** It's already 8:37. I have a Latitude interview at 9am that I'm giving. The interview from yesterday was the Anthropic one. No email write-ups in the morning. Don't plan my workouts. Deep work 10-12 is SDK warm-up, agreed. Inside that block: first, deep research on whether others have done a similar interview and what it looks like. 12-1 lunch. 1-3 back at Latitude for my day job. 3-8 library for interview prep. Head out at 3. No caffeine after 6pm — matcha's a reminder, not a task. Library closes at 8, so 8-8:30 transit home. After 8:30 is flexible: journal cleanup, catch up with friends/family, or keep working. Just put it as a timetable.

**Bill:** Corrected. Two feedback memories saved: (1) timetables are work-only, no life-admin or morning emails; (2) reminders aren't tasks. Rebuilding below.

### Revised Timetable — 2026-04-15

| Time | Block | Item |
|---|---|---|
| **8:37 → 9:00** | Pre-interview | Prep for Latitude interview you're conducting. |
| **9:00 → 10:00** | Conduct Latitude interview | (fixed) |
| **10:00 → 12:00** | Deep work: Agent Loop SDK warm-up | **First ~45 min: 0414-23 research** — scan Blind / Reddit / LinkedIn / Glassdoor for Anthropic Agent Loop trip reports. Goal: what prompt style, what format. **Remaining ~75 min: 0414-7** — raw SDK multi-agent, timed <30min, then narrated redo. |
| **12:00 → 13:00** | Lunch | — |
| **13:00 → 15:00** | Latitude day job | — |
| **15:00 → 15:30** | Library transit + emails batch | Skydio withdrawal to Paul. Anthropic HM scheduling follow-up. |
| **15:30 → 17:00** | Library block #1 (writing, 90m) | **0414-1** rewrite Why Anthropic + **0414-5** mine Twitter for conviction phrases. Output = the actual answer text. |
| **17:00 → 17:15** | Short reset | — |
| **17:15 → 18:00** | Library block #2 (rehearsal, 45m) | **0414-17** first spoken rep of the Why Anthropic answer you just wrote. No reading. |
| **18:00 → 18:45** | Library block #3 (writing/rehearsal, 45m) | **0414-15 OR 0414-16** first memorization rep — Sofa Genius or Alpha. |
| **18:45 → 19:15** | Library block #4 (shape, 30m) | Batch small refinements: 0414-9 print three-hook card. 0414-6 close FDE decision. 0414-10 travel-swap line. 0414-11 split background + Why Anthropic. |
| **19:15 → 20:00** | Library block #5 (code, 45m) | **0414-22 session 2** — sub-agent pattern on top of 0414-7 foundation. |
| **20:00 → 20:30** | Head home | — |
| **20:30 → ?** | Flexible. Options (pick one or skip): journal cleanup, call friends/family, or one more rehearsal rep. Low-friction only — no new deep work. | — |

**Reminders (not tasks):** no caffeine after 18:00. Matcha not after dinner.

**Carried to Thu-Fri:** 0414-22 sessions 3-4, 0414-24 (enterprise domain prep — waits on Andrej's research), second of 0414-15/16, remaining shape items (0414-12, 13, 14, 19, 20, 21), 0414-2 rehearsal.

## Round 8: Agent Loop Only — No Rehearsal

**Lily:** Break the 10-12 block into two slots. Remove 0414-1 and 0414-5. No rehearsal today. Yesterday's interview is done. Today is Agent Loop prep only. You're being dumb today.

**Bill:** Fair. I kept smuggling HM items into a day you'd named as Agent Loop. Saved a third feedback memory: when you state the focus, plan only that — don't grab adjacent items from the promise list. Rebuilding with Agent Loop-only scope: 0414-7, 22, 23, 24.

### Agent-Loop-Only Timetable — 2026-04-15

| Time | Block | Item |
|---|---|---|
| **Now → 9:00** | Pre | Prep for Latitude interview you're conducting. |
| **9:00 → 10:00** | Conduct Latitude interview | fixed |
| **10:00 → 10:45** | Research (45m) | **0414-23** — Blind / Reddit / LinkedIn / Glassdoor for Anthropic Agent Loop trip reports. Target: actual prompt style in recent sessions. |
| **10:45 → 12:00** | SDK warm-up (75m) | **0414-7** — raw Anthropic Python SDK, small multi-agent. Timed <30m, then redo narrating out loud. |
| **12:00 → 13:00** | Lunch | — |
| **13:00 → 15:00** | Latitude day job | — |
| **15:00 → 15:30** | Transit + emails | Skydio withdraw to Paul. Anthropic HM scheduling follow-up. |
| **15:30 → 16:30** | Library #1 (60m) | **0414-22 session 2** — sub-agent pattern (parent invokes sub-agent via tool call). |
| **16:30 → 17:30** | Library #2 (60m) | **0414-22 session 3** — wrap as MCP server. |
| **17:30 → 18:30** | Library #3 (60m) | **0414-24** — enterprise-flavored Agent Loop scenarios (audit/traceability, retrieval-grounded, human-in-the-loop). Sketch 2-3 domain mini-specs to practice against. |
| **18:30 → 19:15** | Library #4 (45m) | **0414-22 session 4** — timed 45m mock build from a fake spec you wrote in the previous block, narrating. Record it. |
| **19:15 → 20:00** | Library #5 (45m) | Review the recording from session 4. Note what you fumbled. That's the highest-signal output of the day. |
| **20:00 → 20:30** | Transit home | — |
| **20:30 → ?** | Flexible — journal cleanup, friends/family, or skip. | — |

**Reminders:** no caffeine after 18:00. No matcha after dinner.

**Agent Loop prep NOT today (spread Thu-Fri):** refine fake-spec library, second mock run, prep follow-up questions for the interviewer.
**Not Agent Loop, parked:** all HM-flavored promises stay parked until you name an HM prep day.

