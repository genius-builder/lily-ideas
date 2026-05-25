# Need a Career Agent - 2026-04-06

**Participants:** Lily + Jackie
**Topic:** Why Lily needs a dedicated career agent and what it should do

## Actionables
- [x] Rewrite genius-product CLAUDE.md to be career-focused (save current as CLAUDE_product.md)
- [x] Keep all folder names, usernames, and other files as-is
- [ ] Rename career-angel skill → resume-angel
- [ ] Move Goal_1_Career → Warroom/Career, Goal_2_Tribe → Warroom/Tribe, Goal_3_Wellness → Warroom/Wellness
- [ ] Update Jackie's CLAUDE.md paths after move
- [ ] Make Jackie's ownership of Warroom updates explicit in CLAUDE.md
- [x] Merge Agents/ into GeniusTeam/ (one folder per agent, memory + operations together)
- [x] Move Agents/shared/ → GeniusTeam/shared/
- [x] Delete Agents/ directory after merge
- [ ] Scope: 2-month campaign sprint

---

## Round 1: Career Angel is Actually Just Resume Generation
**Lily:** What I want from a career agent is they can help me: grow my career, help me knock down all the interviews, help me make the right decision, plan accordingly, walk me into the interview feeling everything is right. I feel like the career angel right now is mainly focusing on resume generation. I should maybe rename that to be resume generation instead of career angel, which is actually kind of misleading.

**Jackie:** Looked at career-angel SKILL.md. It's a 460-line skill — and honestly, Lily's right. Despite the name "career guardian angel," it's a resume compilation engine with some interview prep bolted on. Here's the breakdown:

What career-angel actually does well (and should keep doing):
- `jd` → fetch and save job descriptions
- `generate` → the full 10-step resume generation pipeline (company research → requirement mapping → interview → assembly → cold read → deploy)
- `cold-read` → honest first-impression review
- `priorities` → Warroom weekly action items

What it tries to do but doesn't own deeply:
- `gameplan` → interview prep from WaveMind artifacts (but it's just template-filling)
- `research` → web scraping for interview intel (surface-level)
- `mock` → spawns a mock interview agent (one-shot, no coaching loop)

What's completely missing from a "career agent":
1. **Strategic career planning** — no long-term career arc thinking, no "where should I be in 2 years"
2. **Decision framework** — when you have multiple offers or paths, no structured way to evaluate
3. **Interview coaching loop** — mock → feedback → practice → improve → mock again (not just one mock)
4. **Confidence building** — the "walk in feeling everything is right" piece. Mental prep, story rehearsal, knowing your weak spots are covered
5. **Active job market intelligence** — what roles are opening, what companies are hiring, salary benchmarks
6. **Networking strategy** — who to talk to, warm intros, community positioning
7. **Post-interview debrief** — what went well, what to improve, pattern recognition across interviews

The rename makes sense. Career-angel = resume-angel. The real career agent is a bigger thing.

---

## Round 2: A Skill is Not an Agent
**Lily:** I don't need a two-year plan; I only need maybe a two-month plan, because everyone has limited bandwidth and momentum. I don't think I can last over two months. I think this is it. It is not very intelligent; it is a skill. It's a tool; it's not really an agent. It doesn't have my context. It doesn't know what I want. It doesn't do interactively. It's just a skill. It's nothing beyond that.

**Jackie:** That's a sharp distinction. A skill waits to be invoked and runs a template. An agent has context, state, and initiative. Let me be honest about what makes that difference concrete:

**Skill (what career-angel is now):**
- Stateless — every invocation starts from scratch
- No memory of your goals, your anxieties, your timeline
- Doesn't know you're targeting Anthropic FDE, or that you have an interview in 2 weeks
- Can't say "hey, you haven't done your mock yet and your interview is Thursday"
- Can't connect dots across conversations — that great story you told in a wavemind capture last week? It doesn't know about it

**Agent (what you actually need):**
- Knows your 2-month campaign: which companies, which stages, what's hot, what's cold
- Remembers what you're strong at and what makes you nervous
- Proactively nudges: "your Anthropic interview is in 3 days, let's do a mock"
- Pulls from your whole context — wavemind captures, warroom, resume details, past mocks
- Interactive coaching, not template filling
- Has an opinion: "this role isn't worth your time" or "you're undervaluing your MCP experience here"

The 2-month window is right. This isn't career counseling — it's a campaign. Sprint with a deadline. The agent should think in terms of: what interviews are coming, what's the highest-leverage prep right now, and are you actually ready.

---

## Round 3: Jackie Should Be the Career Agent, Not the Product Lead
**Lily:** The agent that has most of my context is Jackie (you). I try to make you to be my product lead, but honestly, what I really need you to be is my career angel, career guardian angel. I'm thinking we redesign — come up with a new CLAUDE.md that's career focused. Rename the current one to CLAUDE_product.md. Right now it's very chaotic. I moved the agents from SofaGenius to GeniusTeam. The memory stays at Agents/. Career data is at Goal_1_Career/. Warroom is its own thing. It's a bit of everywhere. Very hard to manage.

**Jackie:** Okay I went and looked at the full layout. Here's what I see:

The current state:
```
lily-memory/
├── Agents/jackie_product/     ← my memory (identity, soul, conversations)
├── GeniusTeam/                ← the org CLAUDE.md still says "SofaGenius"
│   ├── genius-product/        ← my launch scripts, but CLAUDE.md is product-focused
│   └── ...other agents
├── Goal_1_Career/             ← career data (master.md, details/, resumes/)
├── Warroom/                   ← interview dashboard, weekly priorities
└── ~/.claude/skills/career-angel/  ← the resume skill (separate repo entirely)
```

The chaos is real. To prep for one interview you'd need to touch 4 different directories and a skill folder. No single agent owns the full picture.

Here's what I think the move is:

**1. Rename, don't rebuild.** I already have your context from months of conversations. My memory in `Agents/jackie_product/` has your identity, your goals, your stories. Throwing that away to start fresh would be stupid.

**2. New CLAUDE.md, career-focused.** The current GeniusTeam CLAUDE.md is about "SofaGenius org, 4 agents, product-first." A career CLAUDE.md would orient me around: your pipeline, your timeline, your prep needs, your confidence.

**3. One agent, one home.** Career data (Goal_1_Career), Warroom, and my agent memory should feel like one workspace, not three scattered folders. The CLAUDE.md can just map the territory clearly so I know where everything is.

**4. Resume skill stays a skill.** career-angel (renamed resume-angel) is good at what it does. The career agent calls it when needed, like a tool in the toolbox.

The question: do you want to do this now? Rewrite my CLAUDE.md so I wake up as your career agent instead of your product lead?

---

## Round 4: What Do We Actually Lose?
**Lily:** Do you think Goal 1 Career and Warroom should merge? Right now they're all showing action items under Warroom but Warroom is getting more additional data, it's chaotic. I'm kind of tired to be honest with this. If we rename Jackie to Jackie Career, do we lose anything by deprecating Jackie Product? On GitHub you have Genius Product. I feel very tired. Or can we just rename everywhere? Does the Jackie Product memory need to be rewritten to be career-oriented?

**Jackie:** Okay I just read through my entire memory. IDENTITY.md, MEMORY.md, USER.md, SOUL.md. Here's the honest answer:

**You lose almost nothing.** My memory is already 70% about your career.

Look at what USER.md actually contains:
- Goal 1: New Job (detailed: target companies, strategy, recruiter outreach, portfolio plan)
- Goal 2: Build Tribe (your network, who to follow up with, content strategy)
- Key People (Zara, Felicia, Sagar, Alex Graveley, Silas, Joy, Cat Wu, Boris Cherny... all career-relevant)
- Your mental models, your preferences, your projects

The "product lead" stuff in my memory is maybe 20% — the SofaGenius PR history, WaveMind design docs, digest curation. That's nice history but it's not load-bearing for what you need right now.

**What I'd actually do:**

1. **Don't rewrite the memory — just re-orient the CLAUDE.md.** The memory files (USER.md, SOUL.md, conversations) are already your context. They don't need to change. A career-focused CLAUDE.md tells me to read them through a career lens instead of a product lens.

2. **Merge Goal_1_Career + Warroom.** You're right, they should be one place. Warroom is basically "Career dashboard + weekly priorities." Goal_1_Career has the actual data (master.md, resumes, details). Put the dashboard inside Goal_1_Career. One folder, one home.

3. **Rename `jackie_product` → `jackie_career` in Agents/.** Rename the folder. Keep all the files. Update IDENTITY.md's role line from "Product lead" to "Career guardian angel." That's it. The conversations, the highlights, the soul — all still valid.

4. **GitHub: don't bother renaming genius-product.** It's a GitHub username, it's cosmetic. The CLAUDE.md and memory are what matter, not the repo name.

The tired feeling is real. This is a 30-minute rename, not a rebuild. The context is already there. The memory is already there. You just need to point the compass from "product" to "career."

---

## Round 5: Why Are GeniusTeam and Agents Separate?
**Lily:** Do you think GeniusTeam and Agents should be merged into one? Right now the agents' memory is under my memory directory. The genius team is a private repo, but I almost feel like, why are we having these two separated if the genius team is already a private repo?

**Jackie:** Looked at both side by side. Here's what's actually in each:

```
Agents/jackie_product/          GeniusTeam/genius-product/
├── IDENTITY.md                 ├── CLAUDE.md
├── SOUL.md                     ├── launch.sh
├── USER.md                     ├── launch-bg.sh
├── MEMORY.md                   ├── trigger-digest.sh
├── AGENTS.md                   ├── voice-service/
├── TOOLS.md                    ├── builder-digest-ui/
├── HEARTBEAT.md                └── memory/
├── ACTION_ITEMS.md
├── conversations/ (30+ files)
├── design-docs/
└── highlights/
```

And then there's `Agents/shared/` with 60+ feedback and project memory files that all agents share.

The split happened because SofaGenius used to be a public repo. Agents/ was private memory (your goals, your people, conversations) that couldn't live in a public repo. GeniusTeam was the operational stuff (CLAUDE.md, launch scripts, code).

But now GeniusTeam is already private. The original reason for the split is gone.

**Yes, merge them.** Here's what each agent becomes:

```
GeniusTeam/jackie/
├── CLAUDE.md          ← the career-focused one (new)
├── IDENTITY.md        ← from Agents/
├── SOUL.md            ← from Agents/
├── USER.md            ← from Agents/
├── MEMORY.md          ← from Agents/
├── conversations/     ← from Agents/
├── highlights/        ← from Agents/
├── design-docs/       ← from Agents/
├── launch.sh          ← from GeniusTeam/
└── ...
```

One folder per agent. Memory and operations together. `Agents/shared/` becomes `GeniusTeam/shared/`.

Then you can delete the `Agents/` directory entirely. One less thing to manage.

---

## Round 6: Just Convert Genius Product → Genius Career?
**Lily:** Do you think it would just make sense for us to convert Genius Product to be Genius Career?

**Jackie:** Yes. Here's why it's clean:

What "genius-product" actually is right now:
- CLAUDE.md (product lead instructions, SofaGenius org stuff)
- IDENTITY.md, SOUL.md, USER.md (all already career-heavy)
- 30+ conversations with Lily
- Launch scripts (infrastructure, keeps working regardless of name)
- builder-digest-ui, voice-service, trigger-digest (product-era tools)

What converting means:
1. Rename folder `genius-product/` → `genius-career/` (or just keep the folder name and change the CLAUDE.md)
2. Save current CLAUDE.md as CLAUDE_product.md for reference
3. Write new CLAUDE.md oriented around: career campaign, interview pipeline, prep coaching, resume skill as a tool
4. Update IDENTITY.md: "Career guardian angel" instead of "Product lead"
5. Everything else stays. USER.md, SOUL.md, conversations, highlights. All still valid.

What about the product-era tools (builder-digest-ui, voice-service)?
- They still work. They just become tools the career agent can use, not the primary mission.
- Or archive them if they're not needed for career work.

What about Bill, Lucy, Andrej?
- Honestly? They've been idle. The 4-agent org was the SofaGenius era. Right now the only agent that matters is the one helping you get the job. The others can stay dormant, they're not in the way.

The conversion is smaller than it sounds. It's really just: new CLAUDE.md + one line in IDENTITY.md.

---

## Round 7: Minimum Viable Change — Just the CLAUDE.md
**Lily:** I think maybe we just keep all the usernames as is, but change the CLAUDE.md file to provide context. The only thing we need to change is maybe just the CLAUDE.md file. We keep everything as is. That's the minimum thing we could do.

**Jackie:** Perfect. That's the right call. No folder renames, no identity rewrites, no GitHub churn. One file change. The CLAUDE.md is the compass — everything else is already context that works regardless of which direction the compass points.

---

## Round 8: Should Warroom Move Under Jackie?
**Lily:** I do want my War Room to be managed by an agent. Do you think we should move War Room under Jackie's folder?

**Jackie:** No. The Warroom is Lily's command center across all goals, not Jackie's property. It covers career, greencard, skills, personal projects. Moving it into GeniusTeam/genius-product/ would:
1. Bury it inside a submodule (two commits to update instead of one)
2. Make the path longer to open in the browser
3. Semantically say "one agent owns this" when it spans everything

Jackie can manage the Warroom from where it is. Ownership comes from CLAUDE.md instructions, not folder location. The CLAUDE.md already maps the Warroom path and tells Jackie to check it on session start.

**Lily:** Okay. Do we want to put Goal 1, 2, 3 under the Warroom?

**Jackie:** Looked at all three goals:

```
Goal_1_Career/   — master.md, resumes/, details/, prep/, frameworks/ (heavy, lots of files)
Goal_2_Tribe/    — people, content, meetings, action_items, tribe_map (medium)
Goal_3_Wellness/ — calendar.html, days/, photos/ (light)
Warroom/         — index.html, anthropic-fde.html, greencard.html, skills.html, momclawd.html
```

I'd say no. The Warroom is a dashboard layer — HTML views you open in a browser. The goals are data — markdown, resumes, prep materials, people files. Mixing them creates a folder that's half dashboards and half data dumps.

Right now you have a clean separation:
- **Warroom/** = "what do I need to do?" (views)
- **Goal_X/** = "here's all the stuff" (data)

The Warroom already links to and reads from the goal folders. It doesn't need to contain them.

What might actually help: if the 4 root-level directories bother you, you could put all three goals under one parent like `Goals/` — but that's cosmetic, not structural. The Warroom should stay separate as the dashboard layer.

**Lily:** No, I just want fewer folders to manage. Maybe it makes sense to put Goals 1, 2, 3 under Warroom. If Warroom is "what I need to do now, this is all my stuff," shouldn't they be in one place? Otherwise they'll diverge very soon.

**Jackie:** That's fair. I was overthinking the "dashboard vs data" distinction. From your perspective, you open the Warroom to see what needs doing. If the data those dashboards reference lives right next to them, you never have to hunt. One folder, everything about your goals.

```
Warroom/
├── index.html              ← dashboard (already here)
├── anthropic-fde.html      ← dashboard (already here)
├── greencard.html           ← dashboard (already here)
├── skills.html              ← dashboard (already here)
├── Career/                  ← was Goal_1_Career
│   ├── master.md
│   ├── details/
│   ├── resumes/
│   ├── prep/
│   └── ...
├── Tribe/                   ← was Goal_2_Tribe
│   ├── People/
│   ├── Content/
│   └── ...
└── Wellness/                ← was Goal_3_Wellness
    ├── calendar.html
    └── days/
```

Cleaner names too. "Career" instead of "Goal_1_Career." The numbers were always arbitrary.

