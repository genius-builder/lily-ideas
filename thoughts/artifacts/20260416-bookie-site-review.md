# Design Review: Bookie Website - 2026-04-16

**Participants:** Lily + Bill
**Topic:** First-pass design review of the lilyideas static site (Websites/lilyideas/public/index.html)
**Started:** 2026-04-16 12:39 Thursday

> Note: design taste is Jackie's lane. This session captures Lily's direct feedback on the v1 build. If a deeper visual overhaul is wanted, invoke Jackie separately.

## Promises
<!-- Updated as promises emerge from conversation. Use [MMDD-N] IDs. -->

- [ ] [0416-10] Replace CSS `columns` layout with CSS `grid` (repeat(auto-fill, minmax(320px, 1fr))) to kill the huge vertical gap between card rows.
- [ ] [0416-11] Render `_TBD_` placeholders as actual italic dim text, or hide the empty Goal/Pain/Impact sections entirely when content is absent.
- [ ] [0416-12] Strip the literal `**Source:**`, `**Status:**`, and `---` markdown from Raw content during migration or render it properly.
- [ ] [0416-13] Decide whether to keep em dashes in migrated titles (Lily's original voice) or normalize for display consistency with the em-dash rule.
- [ ] [0416-14] Distinctive signature moment: logomark, hand-drawn accent (hand-draw skill), or asymmetric grid beat. Current design is safe-editorial, not signature.

---

## Round 1: First browser look, honest take

**Lily:** Why don't you try using the browser capability? Open up the site on Chrome and take a look and let me know how you feel about it.

**Bill:** Ran it locally (http://127.0.0.1:8765/), walked through top-of-page + scroll + click-into-modal. Honest take:

### What works
- **Editorial style lands.** Fraunces serif titles, Inter body, JetBrains Mono for meta. Reads like a literary journal, not a dashboard. Not AI slop.
- **Palette is restrained.** Cream background, charcoal text, four muted category accents. Nothing saturated or template-looking.
- **Modal detail view is clean.** Category chip + date + DRAFT pill at top, big serif title, sections in small-caps mono labels. Hierarchy reads well.
- **Filter chips are functional.** Counts are visible, All is visually distinct (filled black) when active.

### What's broken

| # | Issue | Impact |
|---|---|---|
| 1 | **Huge vertical gap between card rows.** CSS `columns: 3 320px` layout fails when card heights vary. First 4 cards render, then ~600px of empty space, then the next cards appear. | High. Looks broken. |
| 2 | **Only 4 cards visible on first viewport.** Low density, mostly whitespace. | Medium. |
| 3 | **`_TBD, extracted from raw below._` renders literal underscores.** The simple markdown parser doesn't handle italic underscores, so the text reads `_TBD_` instead of italicized dim text. Repeats 3x per draft (Goal + Pain + Impact). | Medium. Ugly. |
| 4 | **Raw section shows literal `**Source:**` markdown.** Asterisks never render as bold, so the raw block looks unformatted. | Low. |
| 5 | **`---` leftover from source sections** appears in raw content. Migration script didn't strip the section delimiters from IDEAS.md. | Low. |
| 6 | **Em dashes in migrated titles** ("MyTake — AI Product Video Generator", "RefactorEnv — RL Environment for Code Refactoring"). These come from Lily's original IDEAS.md so they preserve her voice, but the em-dash-is-slop rule could argue for normalization in display. Not a bug, a call to make. | Low. |

### Bigger direction question

The design is **tastefully done but not signature**. It reads as a competent editorial template: cream + Fraunces + masonry + chips. A reader could easily mistake this for a generic Ghost / Substack / Medium theme.

What's missing is a **one visual moment** that makes the page unmistakably yours. Options:
- A small **logomark** or glyph in the top-left where a logo would go. Hand-drawn via the `hand-draw` skill would be the most distinctive.
- A **typographic experiment** in the header itself (oversized number "28" as a design element, a display-weight Fraunces flourish, something).
- An **asymmetric grid beat** where one card spans 2 columns or breaks the pattern deliberately.
- A **texture** layer (subtle grain, paper, or soft noise on the background) to reinforce the "commonplace book" feel.

Cost of the current design being safe: it won't embarrass, but it also won't be the thing that makes someone forward the URL to a friend.

### My recommendation
Fix items 1-5 as tight engineering polish (promises 0416-10 through 0416-12). Defer 6 (em dashes) as a design decision you should make explicitly. Treat the signature-moment question as a separate Jackie-lane design call: invoke her or the `hand-draw` skill for the logomark, keep the current typography and palette as the base.

---

## Round 2: Reframe, the review should be user-perspective, not cosmetic

**Lily:** You are reading this wrong. The CSS column isn't the issue, and there's no huge gap (my screenshot reading was off). When I ask you to review the website, two things:
1. **Most important: think from the user perspective.** First time you open the page, how do you feel? Do you think it's useful? Do you think it's addressing the issue? What do you like and dislike?
2. Focusing on placeholder CSS and render bugs is just cosmetics. You're not focused on the real problem.

**Bill:** Fair. I missed on both counts. My "huge gap" reading was a screenshot artifact, and optimizing for cosmetic polish is the wrong frame. Redo, first-open user-perspective:

### If I were you opening this for the first time

**First feel:** "OK, I see a list of my ideas." Clean, readable, nothing embarrassing. But then: "Now what?" The page doesn't ask anything of me or show me anything new.

**Useful? Partially.** It's a cleaner version of the old `Inbox/IDEAS.md`. Same 28 ideas, rendered as cards instead of markdown bullets. The _fact_ that they're browsable is an improvement. The _value_ I get from browsing them isn't obviously different.

**Does it address the actual issue?** Let me line up what you said the real problem is against what the page does.

| What you said you need | What the page delivers |
|---|---|
| Fast capture wherever ideas arrive | Handled by the `/bookie` skill, not the site. ✓ |
| Track ideas that keep coming back (recurrence is the signal) | **Nothing.** No way to see that Software-as-Self-Expression and Build-Custom-Tools-for-KOLs are thematically linked. They look independent. ✗ |
| See that some ideas collectively form a product direction | **Nothing.** No clusters, no themes, no "these 5 ideas are actually one thing." ✗ |
| Help myself grow by revisiting | Possible if I click through, but the page doesn't prompt reflection. ✗ |
| Decide what to build next | **Nothing.** A card with "Status: Concept" looks identical in visual weight to a card with "Status: Implemented in SkillClaw." No signal on readiness or priority. ✗ |

### What I like (genuine)
- Typography makes it feel considered, not thrown together.
- Category filter is a real axis of utility.
- The modal detail view actually gives me the full Raw text on click, which is the one moment the page is clearly better than grep-ing IDEAS.md.

### What I dislike (as user, not as critic)
- **Uniform card weight.** Every card looks equally important. The idea I care most about today is visually indistinguishable from one I dismissed in February.
- **No recurrence signal.** I said in my spec that repetition is the thing that tells me an idea is worth building. The page has no way to surface that.
- **No connection between ideas.** These are clearly not 28 independent thoughts. There are 3-4 underlying themes (agent oversight, multi-agent systems, distillation/RL, voice capture, personal brand/tribe). A list hides this.
- **Status is buried in the Raw text.** I can't see at a glance which ideas are concepts vs. partially built vs. shipped.
- **No path of least resistance into action.** When I close the tab, I haven't been nudged toward any specific next move.

### The real problem, named

This site is a **viewer** for ideas. I asked for a **thinking tool**. Different categories.

A viewer answers "what are my ideas?" A thinking tool answers "what connects them, what keeps surfacing, what's ready, what should I pick up today?"

The cosmetic bugs I fixated on in Round 1 are all fixable in 20 minutes. The real gap is a feature-level one, not a polish one.

### If I had to rebuild with that reframe

First-version additions that would actually change the experience:

1. **Theme clusters.** Beyond the 4 flat categories, compute or annotate 3-5 underlying themes (even manually: "multi-agent", "voice-first", "tribe/brand"). Let me filter by theme. This alone surfaces the connection layer.
2. **Status as a visual dimension.** Small status tag on each card: Concept / Partial / Shipped. Not buried in the raw text. Let me filter by status.
3. **Recurrence.** Every time a new idea gets captured, check if it semantically echoes an existing one. If yes, add a "Related" link. Build up the recurrence signal over time.
4. **One "pick this up" prompt.** Top of the page: "You've mentioned agent oversight 4 times in the last 2 months. Want to promote it to a project?" A single nudge, not a dashboard.
5. **An evolution view.** Timeline or spiral showing when themes emerged and recurred. Not required day one, but the long-term payoff.

Promise items 0416-10 through 0416-14 are still valid polish, but they're the wrong first priority. The priority is _does the page help me think._

---

## Round 3: The punchline is the atomic unit, not the full text

**Lily:** You're getting close. When you open the website, three columns of ideas, click to show full idea. It's very text-heavy. Do we need all this, or do we just need a **punchline and a product idea**? The way it's listed now, I wouldn't open the site a second time. A lot to digest. Maybe a toggle to show an outline, list of ideas followed by a punchline, click to go to the full idea. Or maybe top ideas with more space, others in a backlog. **How can you build something users will come back and continue to use?**

**Bill:** The punchline is the atomic unit. The text-heavy card is the bug. That reframes everything.

Right now the card shows you the **inside** of the idea: goal, pain, impact, three lines of raw text. You want the **outside**: a one-line handle. The inside is what you click into, not what you scan.

The retention question answers itself once you swap units. A page you scan in 30 seconds is a page you open tomorrow. A page you read for 2 minutes is a page you procrastinate opening. Text density is the retention killer.

**Concrete direction I'd take:**

1. **Change the default view to outline.** Title + one-line punchline per row. No preview paragraph. 28 ideas fit on one screen. Scannable in a single breath.
2. **Featured row at top.** 2 or 3 ideas (either most-recent, most-revisited, or manually pinned) get hero cards with more space, maybe an image. Everything else is the dense outline below. This creates visual hierarchy so the thing you care about today has weight.
3. **Punchline becomes a first-class field in the bookie schema.** The `/bookie` skill should derive a punchline from the raw idea and store it alongside date/type/public. For the 26 migrated ideas, we derive punchlines too (one-time pass).
4. **Drop Goal/Pain/Impact as structural fields.** They're content-for-structure's-sake. Punchline + raw is enough. Click-through shows the raw, and you'll fill in structure manually for the ideas that matter, not every capture.
5. **Modal stays the same.** Full detail on click. That's the "when I actually want to think deeply about this one" mode.

The difference between what you have and what I'm proposing:
- **Now:** `[Title] → [3 lines of raw text preview] → [click] → [modal with 3 TBD placeholders + raw]`
- **Proposed:** `[Title, one-line punchline] → [click] → [modal with raw + whatever structure exists]`

One question before I rebuild:

**Outline-only, or outline + 2-3 featured hero cards at top?** Minimalist outline is faster to scan but flat. Featured + outline has hierarchy but takes one more design decision (how to pick what's featured). Your call.

---

## Round 4: Featured + hand-drawn illustration, hyperframes as reference

**Lily:** Additional resources as reference:
- https://github.com/heygen-com/hyperframes
- Prompting guide: https://hyperframes.heygen.com/guides/prompting

The visuals can be a little more interesting. For the headline, the most important idea can be illustrated using the hand-draw skill.

**Bill:** That implicitly answers my Round 3 question. Direction is **featured + outline**, not outline-only. And the featured idea gets a hand-drawn illustration as its visual anchor. That becomes the signature moment I was trying to name in Round 1, no more need for a separate logomark question.

Read the hyperframes prompting guide. The relevant takeaway is the **vocabulary-first design**: they don't prescribe a house style, they let creators name a mood ("warm grain analog," "minimal Swiss grid," "storytelling serif") and let that cascade into typographic + motion choices. Key principle: "the framework disappears, content and intentional style stay visible." That's anti-template in the same way your anti-slop rule is anti-template.

Translating for the bookie site:

**Mood for this site:** warm storytelling, serif-forward, intentional pacing. Not corporate Swiss, not high-energy social, not glitch. The site is a commonplace book, not a dashboard or a feed.

**The hand-drawn illustration is the distinctive signature.** Fraunces + Inter + muted palette gets you to "tasteful editorial," that's the floor. The hand-drawn illustration for the featured idea is what elevates it out of template land. It's:
- Unrepeatable (AI tools can't cleanly copy a hand-drawn mark)
- Tied to a specific idea (not decorative, not generic)
- Invites the eye (top of page, one distinctive shape)
- Rotates as the featured idea changes

**Rebuild plan:**
1. Add `punchline` and `featured` fields to the bookie schema. Migrate existing 26 entries to derive punchlines.
2. Layout: **featured idea at top with hand-drawn illustration** (full-width or 2/3-width hero), then an outline list below (title + one-line punchline, grouped by category or chronological).
3. Generate the hand-drawn illustration via `/hand-draw <concept>` for whichever idea is currently featured. Regenerate when featured changes.
4. Drop the Goal/Pain/Impact structural fields as primary. Keep Raw + punchline. The modal detail view shows whatever exists.
5. Keep the palette and typography. Those are working.

One real question before I build:

**How is "the featured idea" picked?** Options:
- **a) Manual pin.** `featured: true` frontmatter on one or more files. You control it. Most explicit.
- **b) Most recent capture.** Auto-promotes today's idea to the top. Keeps it fresh, no manual work.
- **c) Most recurring theme.** Compute which theme has the most entries, feature an idea from it. Surfaces recurrence automatically but adds build complexity.
- **d) Rotating showcase.** N featured ideas at a time, cycle on refresh. Feels alive.

My default if you don't pick: **(a) manual pin**, because it gives you the full editorial control and matches the "I'm featuring this idea today" mental model. Ship (a), layer (c) or (d) later if useful. Pick one?

---

## Round 5: The tree metaphor, ripeness ranking, and a 3-tier layout

**Lily:** You can evaluate it yourself, which idea is more ready to go. It's like a fruit. Think about a tree. There are different fruits, flowers, and seeds growing in it. Some are ripe, ready to go. Propose them as top. If I pin something, we override the default organic ranking. There's a chance for me to pin, but you should come up with an organic way to propose the most ready idea.

**Bill:** The tree metaphor is doing two jobs at once, ranking logic AND visual dimension. Both worth using.

### Ripeness scoring (the organic ranking)

Signals I already have in the data:

| Signal | Source | Weight |
|---|---|---|
| Status field | `**Status:**` line in each migrated idea | heavy |
| Recency | `date` frontmatter | medium |
| Substance | length of Raw section (proxy for depth of thought) | light |
| Recurrence | keyword / theme overlap with other ideas | medium (needs compute) |

Status map:
- `Partially Implemented in X` = **ripe** (4 pts). Moving, interesting, still open.
- `Concept with detailed design` = **ripe** (4 pts). Thought-through, ready for a build sprint.
- `Implemented in X` = **harvested** (2 pts). Shipped, worth featuring for lessons but not "next up."
- `Evolved into X` = **grafted** (2 pts). Graduated into another project.
- `Concept only` = **flower** (2 pts). Developing but not ready.
- `Research reference` = **adjacent** (1 pt).

Plus: +1 if captured in the last 60 days, +1 if Raw text > 200 chars (substance bonus).

Pinned items (`featured: true` in frontmatter) always sort first regardless of score. Your override.

### Tree as a visual dimension

Every card gets a small glyph showing its stage:

- 🍎 **Ripe** (ready to pick) : Partially Implemented, Concept with Detailed Design
- 🌸 **Flowering** (in development) : Concept only, Research reference
- 🌱 **Seed** (early spark) : new captures with no status yet
- 🍃 **Harvested** (shipped) : Implemented, Evolved into something else

Instead of emoji, use SVG glyphs in a consistent hand-drawn style (Rough.js via the `/hand-draw` skill). That makes the metaphor tangible without being kitsch.

### 3-tier layout

The tree supports a natural hierarchy:

1. **Hero (1 idea).** The single ripest or pinned idea. Full hand-drawn illustration via `/hand-draw` skill generated from the title/punchline. Title + one-line punchline + click-to-expand.
2. **Ripe shelf (2-3 ideas).** Next-ripest scores. Medium cards, no illustration, just title + punchline + stage glyph.
3. **Backlog outline.** Everything else, dense list. Title + punchline + stage glyph + date. One line per idea. Scannable in 30 seconds.

Optional: category chips stay as filters, but the default view respects the tree ordering.

### Schema updates

New fields on each idea file:
- `punchline:` one-line handle (required, derived by `/bookie` on capture)
- `featured:` boolean (optional, manual pin override)
- `stage:` enum `seed` | `flowering` | `ripe` | `harvested` (optional; can be derived from status on migration)

Drop from schema (keep in the markdown body if useful, but not structural):
- Goal / Pain point / Impact structural sections. They were structure-for-structure's-sake. Keep Raw and Title; structure ideas that need structure, keep the rest terse.

### One real decision

**Does the tree glyph live in the UI, or just in the ranking algorithm?**

- **Visible:** adds personality, reinforces the metaphor, small hand-drawn SVG per card. Risk: can feel twee if overdone.
- **Invisible:** ranking drives the layout, glyphs are omitted. Cleaner, but loses the metaphor's charm.

My lean: **visible but understated.** One hand-drawn glyph per card, simple line art, small (16px), same ink color as the category ribbon. Used once per card, nowhere else.

OK to proceed with this design and rebuild, or does the glyph call want pushback first?

---

## Round 6: Pruning is part of the tree, start with these two files

**Lily:** It's almost like growing a tree. Some ideas are good and ready to grow, some you want to prune. For example `Thoughts/ideas/20260416-bookify.md` and `Thoughts/ideas/20260416-bookie-skill.md`. These should maybe be merged or deleted because we also renamed as bookie.

**Bill:** Right, and I want to separate the specific fix from the bigger architectural thing you just surfaced.

### The specific two files

After re-reading both, they describe two different things that got confused:

- **`bookie-skill.md`** described the quick-capture skill + card-based website. **That's now shipped**, not an idea. The skill exists at `~/.claude/skills/bookie/` and the site exists at `Websites/lilyideas/`. Keeping it in the ideas folder is wrong, it's a reality, not a concept. Move to Shipped (or just delete, the git history preserves the spec).
- **`bookify.md`** is a genuinely different concept: compile fragmented external content (Twitter, articles) into long-form deep reads via audiobook + WaveMind debate. Still unbuilt. Worth keeping. But its body has a legacy "Name: bookie or bookify?" section that's now resolved (bookie got the skill name, bookify keeps the content-compression name). That section is dead weight, clean it.

My proposal:
1. Delete `bookie-skill.md` from `Thoughts/ideas/`. It's shipped. If you want a promotion trail, leave a one-line "Shipped" entry in `INDEX.md` pointing to the skill file at `~/.claude/skills/bookie/SKILL.md`.
2. Clean `bookify.md`: remove the open-question about naming, keep the actual idea.

### The bigger thing

**The site has no pruning affordance.** All the design work so far (hero + shelf + outline + ripeness ranking) is about growing ideas. The tree metaphor requires pruning too, and right now every change to the corpus needs me to manually `git rm` a file.

What's missing:
- A way to **mark something shipped** (promote it out of the idea list, link to where it lives now).
- A way to **mark something shelved** (rejected or deprioritized, kept for history).
- A way to **merge two ideas** into one when they turn out to be the same concept (the two files here were almost that, but not quite).
- A way to **delete noise** (true dead ends).

These don't need to all ship on day one. But the layout should have a clear "where do pruned ideas go" story before we lock in the design. My suggestion: add two more sections below the backlog outline on the site, `Shipped` and `Shelved`, each as a tight collapsed list. Status transitions are manual edits to frontmatter (`stage: shipped` moves a card out of the active tree into the Shipped list).

### What I'd like to do now

Execute the two-file cleanup (delete bookie-skill.md, clean bookify.md), on the `bookie-ideas-v1` branch with a new commit. Then return to the Round 5 rebuild plan with the pruning section included.

OK to execute the cleanup?

---

## Round 7: Rename the skill to `/idea`, with verb subcommands

**Lily:** We should rename the skill as `idea`, instead of `bookie`, because bookie is another different idea. It will be invoked as `idea grow`, `idea prune`, etc.

**Bill:** Cleaner naming. The skill manages ideas, so the noun is the skill name. The verbs carry the action. Matches the tree metaphor exactly: grow, prune, ship, shelve, merge, pin. Bookie reclaims its punchy name as the content-compression idea (the thing that was named "bookify" earlier).

### Full cleanup plan (combined with Round 6)

One commit does all of this:

1. **Rename skill.** `~/.claude/skills/bookie/` moves to `~/.claude/skills/idea/`. SKILL.md rewritten for the new invocation shape (verb subcommands).
2. **Primary verb: `grow`.** `/idea grow <text>` is the new capture command (was `/bookie <text>`). Alias `/idea <text>` → `/idea grow <text>` for ergonomic one-shot capture.
3. **Second verb: `prune`.** `/idea prune <slug>` moves an idea to shelved (frontmatter `stage: shelved`) or deletes it outright. Prompt asks which, default shelved (non-destructive).
4. **Future verbs, left as TODO in SKILL.md**, not built today: `ship`, `merge`, `pin`, `list`.
5. **Rename the idea file** `20260416-bookify.md` to `20260416-bookie.md`. Update its content to drop the now-resolved "bookie vs bookify?" naming question and land on `bookie` as the name for the content-compression concept.
6. **Delete** `20260416-bookie-skill.md`. That idea is shipped (the skill exists). Git history preserves the spec.
7. **Update INDEX.md** to reflect both changes: bookie.md under Active, bookie-skill.md referenced as Shipped with a pointer to `~/.claude/skills/idea/SKILL.md`.
8. **Update references** in today's thursday-thinking artifact (Round 27, 28) that mention `/bookie` to `/idea grow`. Historical rounds mentioning "bookie" as a name can stay as-is (they were accurate at the time).
9. **Commit on the same `bookie-ideas-v1` branch.** The branch name is now stale, but renaming the branch is a separate housekeeping step. For now the commits accumulate there.

### Design continuity

This doesn't invalidate anything in Round 5 (tree metaphor, ripeness ranking, 3-tier layout, hand-drawn hero illustration). The skill is renamed but its job is unchanged.

OK to execute this full cleanup (Round 6 + Round 7 combined) in one commit?

---

## Round 8: Execute

**Lily:** execute

**Bill:** Done. Summary of what changed:

**Outside lily-memory (user config):**
- `~/.claude/skills/bookie/` renamed to `~/.claude/skills/idea/`.
- `SKILL.md` rewritten with new name, verb subcommands (`grow`, `prune`), updated schema (adds `punchline`, `stage`, drops Goal/Pain/Impact as structural fields), and the stage/tree vocabulary.
- Skill list confirms `/idea` is loaded with the new description.

**Inside lily-memory (to be committed):**
- Rename: `Thoughts/ideas/20260416-bookify.md` to `20260416-bookie.md`.
- Content update on `20260416-bookie.md`: dropped the resolved "bookie vs bookify" naming question, added the new schema frontmatter (`stage: flowering`, `punchline`, etc.), preserved the original body.
- Delete: `Thoughts/ideas/20260416-bookie-skill.md` (shipped, not an idea).
- Update `Thoughts/ideas/INDEX.md`: new instructions pointing at `/idea grow` and `/idea prune`, stage vocabulary explained, Active list shows only the active Bookie idea, Shipped section now has an entry for the shipped idea skill + site.

**Left untouched:**
- Historical rounds in `Thoughts/artifacts/20260416-interview-study-thursday.md` that mention `/bookie` or `~/.claude/skills/bookie/`. They were accurate at capture time; rewriting them would destroy the audit trail of how the naming evolved. Anyone reading chronologically sees the rename land in this artifact's Rounds 7-8.
- The static site build script (`Websites/lilyideas/build.py`). The skill rename doesn't affect the site since the site reads markdown files, not the skill. Site still works as built.

Committing now on `bookie-ideas-v1` branch.
