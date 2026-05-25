# Angel Workshop: OpenCode for Gary & Amy - 2026-04-28

**Participants:** Lily + Claude
**Topic:** Planning a 1-hour OpenCode workshop for Gary and Amy. They want to learn all options/settings and how to run multiple agents in the background.
**Started:** 2026-04-28 22:59 Tuesday

## Promises
- [ ] [0428-1] Park voice mode port for after the workshop
- [ ] [0428-2] Demo set locked: WaveMind ([github.com/lilyzhng/WaveMind](https://github.com/lilyzhng/WaveMind)), frontend-slides ([github.com/zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides)), review-pr
- [ ] [0428-3] Decide whether to ask Gary and Amy in advance to bring 1-2 skills, or keep it spontaneous in the room
- [ ] [0428-4] Confirm Claude Code vs OpenCode demo environment for each skill before Friday
- [x] [0428-5] Stand up Matcha Slack bot (OpenCode + persona). Live on PID 39295. Personality grounded in GeniusTeam shared CLAUDE.md and Jackie's SOUL.md.
- [ ] [0428-6] Make Matcha bot persistent (launchd or Fly.io) so it survives terminal close. Defer until after workshop.
- [ ] [0428-7] Add Matcha profile photo in Slack admin (256+ px square)
- [x] [0428-8] Fix Matcha workspace cwd. Now writes to `~/Documents/lily-memory/MatchaWorkspace/` instead of `packages/slack/`. Bot restarted with `WORKSPACE_DIR` constant + `query.directory` on session.create.
- [ ] [0428-9] Optionally port `jupyter-live-kernel` skill from hermes-agent into `.opencode/skills/` so Matcha can run real Python instead of generating HTML guesses for data tasks
- [ ] [0428-10] Decide whether to demo MCP at workshop. If yes, pick which server: GitHub, Postgres, filesystem, or HuggingFace
- [ ] [0428-11] Workshop framing: include the "verifier > policy" insight from Round 20 research — Gary and Amy should walk away knowing the difference between skills-RAG and a real vertical agent
- [ ] [0428-12] At work: `opencode providers login` once with Copilot, confirm SDK can spawn server using that auth (ensure `opencode` is on PATH)

---

## Round 1: What Gary and Amy Actually Want
**Lily:** I need to prepare for angel workshop, can you review the latest code, and help me think about how to plan for the 1 hour session? It is for Gary and Amy. They want to learn "Pretty much all the options and settings. Also how to run multiple agents in the background."

**Claude:** After reviewing the full OpenCode codebase, here's my take on the session structure. The ask breaks into two clean halves: (1) the config/settings tour, and (2) multi-agent workflows.

For a 1-hour session with two people who already use the tool but want the full picture, I'd structure it as:

**TUI Orientation (5 min)** -- launch opencode, show `Tab` to switch build/plan agents, `Ctrl+X` leader key, then `m`/`a`/`l` for models/agents/sessions.

**Configuration Deep Dive (15 min)** -- the `.opencode/opencode.jsonc` file is the control center. Walk through: `model`, `permission` (allow/ask/deny per tool), `provider` (API keys, base URLs), `mcp` (local stdio or remote+OAuth servers), `lsp` (language servers), `compaction`, `snapshot`, `share`, `keybinds`. Two layers: global (`~/.config/opencode/`) vs project (`.opencode/`).

**Extensibility Layer (15 min)** -- show the `.opencode/` directory structure. Everything maps to a file: agents are markdown, commands are markdown, tools are TypeScript, themes are JSON. Create a custom agent live. Show slash commands like `/commit`, `/changelog`.

**Multi-Agent / Background (15 min)** -- the part they specifically asked for. `@general` for parallel multi-step tasks, `@explore` for fast codebase search. Session-based parallelism with `<leader>n` (new session), `<leader>l` (list), `<leader>g` (timeline). Each session is isolated. Custom subagents via `mode: subagent` in frontmatter.

**Power Tips + Q&A (10 min)** -- compaction (`<leader>c`), session fork, themes, plugin hooks (`chat.message`, `tool.execute.before/after`), `$schema` for editor autocomplete.

Key teaching principle: every feature is a file in `.opencode/`. Once they get that mental model, the rest is filling in frontmatter fields.

---

## Round 2: Pivot from Lecture to Skill Exchange
**Lily:** I don't think it's necessary for us to go through different model choices. Maybe it's good to do MCP server.

Maybe we can start with some kind of tricks I find useful or some skills I find very powerful. Then I can invite them to share their skills, so it's kind of an interaction rather than just me talking all the time.

**Claude:** This reshapes the whole hour. It's no longer a feature tour, it's a peer skill swap. That's a much better design for an angel workshop — the angel isn't there to lecture, they're there to seed the exchange.

But "share skills" with 3 people in 60 minutes will drift if it's not framed. The risk is becoming a casual chat that runs out of time before anyone has a takeaway. The fix is to lead with 3-5 concrete workflows from your daily use, demoed live (not described). Each one ends with "what's your version of this?" That naturally pulls Gary and Amy in without requiring them to come prepared.

Revised structure:

**Open (5 min)** — quick intro, set the tone: "this is an exchange, not a class. I'll show you what I actually use, then you show me what's saved you time."

**Lily's tricks (20-25 min)** — 4-5 workflows you actually run, live demos. Each one is: problem → trick → "anyone else have a version of this?" Possible candidates from what you've built:
- Custom agent for a recurring task (like the github-triage agent in the codebase)
- Slash commands as muscle memory (`/commit`, `/changelog`-style)
- MCP server hooked up to something concrete
- Session fork for trying two approaches in parallel
- The `.opencode/` mental model itself as a trick

**Their turn (15-20 min)** — open invitation. Gary and Amy each share one thing. You ask follow-ups, dig into the why.

**MCP deep dive (10 min)** — if they're curious. Otherwise, leave as "here's the link, ping me."

**Close (5 min)** — agree on one follow-up. Maybe Slack thread for ongoing exchange, maybe a shared `.opencode/` repo of agents/commands.

The load-bearing question: which 4-5 tricks do you actually use? That determines the rest. What comes to mind first when you think "I'd be lost without this"?

---

## Round 3: The Real Skill Set
**Lily:** I have lots of different skills I build using Claude Code, which I can show. For work-specific tasks, I find it's very useful to use the self-review, review-pr, land-pr to do PR splits, also I can introduce them wavemind skill, a way that I talk with agents.

**Claude:** This is a stronger demo set than a generic feature tour. The PR workflow (self-review → review-pr → land-pr) is the kind of thing Gary and Amy will actually want — it's not "look at this cool config option," it's "here's how I ship code at Latitude with less friction."

The meta-move is that you're not really teaching OpenCode features. You're teaching **skills as personal infrastructure**. The lesson is: don't accept the default workflow. Build your own. Once they see your library, they'll go home and start building theirs.

Demo order I'd suggest:

1. **wavemind** — open with this. Show it by *using it during the workshop itself*. "I'm capturing our conversation right now into a structured artifact. Watch." That's the moment they get it. Meta and concrete at the same time.

2. **PR workflow trio** — self-review, review-pr, land-pr. This is the most directly portable to their work. Walk through one real PR if you have one fresh. The PR-split angle (land-pr) is the differentiator — most people don't realize you can decompose a big PR into reviewable chunks via skill.

3. **One more "personal" skill** — pick one that feels distinctive (dadclawd? momclawd? soft-coach? task-tracker?). Not because they'll adopt it, but because it shows the *range* of what a skill can be. The point is: skills aren't just for code.

4. **MCP** — quick demo of one server you actually use. If you don't have one wired up that's compelling, skip it and let the time go to their share.

5. **Their turn** — "what's a workflow you've built around your tool that I should steal?"

One real decision before the workshop: **are these skills running in OpenCode, or are you showing the Claude Code versions?** OpenCode has its own skills system (`.opencode/skills/SKILL.md`) but the format isn't identical. If you're demoing Claude Code skills in an OpenCode workshop, name that explicitly: "the pattern transfers, here's how to port it." Otherwise it'll be confusing.

Which is it?

---

## Round 4: Adding frontend-slides
**Lily:** Also, I can show frontend-slide skill to build presentation.

**Claude:** Now the demo set is hitting three categories cleanly:

- **wavemind** → think (capture conversations into structured artifacts)
- **PR trio** (self-review, review-pr, land-pr) → ship (code workflow)
- **frontend-slides** → present (turn ideas into polished decks)

That's the full work cycle. Think → ship → present. Once Gary and Amy see all three, the lesson stops being "look at Lily's cool tools" and starts being "skills are how you offload the parts of your job that aren't the actual work." That reframe is the takeaway.

frontend-slides is also a strong closer because it has visible output. Wavemind produces a markdown file (good but quiet). PR review produces commits (good but invisible). A slide deck is *immediately* impressive — they'll see polished HTML and immediately want to try it.

Suggested demo order now:

1. **wavemind** (live, while we talk) — meta hook
2. **PR trio** — most directly portable to their daily work
3. **frontend-slides** — wow factor closer
4. *(skip the "personal" skill, the three above already prove range)*
5. **Their turn**

That's tighter. ~6-8 minutes per skill demo, leaves 20+ minutes for their share and discussion.

Still need to know: porting question (Claude Code vs OpenCode), and do you want to keep MCP in the deck or drop it for time?

---

## Round 5: Voice Mode — What It Actually Uses, and Porting to OpenCode
**Lily:** I found the voice on mode is also helpful, I have it available under claude code, is it possible to enable it for opencode? It is basically using a whisper model, right? Or it is also using openai real time api?

**Claude:** Read your skill files. Neither — it's not using the Realtime API, and it's only half Whisper. Your setup is two separate skills glued together:

- **Output (TTS):** `voice-mode` calls `speak.py` which uses the **OpenAI TTS API** (not Realtime). The voices `nova`, `echo`, `onyx`, etc. are OpenAI TTS voice names.
- **Input (STT):** `voice-chat` runs **local Whisper** (`pip install openai-whisper`), not the API. Uses the `small` model by default for Chinese/English mixed.

So it's a hybrid: API for speaking, local model for listening. The Realtime API would be a different architecture entirely (bidirectional WebSocket streaming, sub-second latency, made for live phone-call-style interaction). Yours is request/response with files in between, which is fine for a "Claude reads me its answer" workflow but not for live conversation.

**Porting to OpenCode — yes, two ways:**

1. **Skill-based (quick, mirrors current setup):** Copy `voice-mode/SKILL.md` into `.opencode/skills/voice/SKILL.md`. The agent reads instructions, calls `speak.py` via the Bash tool after each response. Same persistent-file pattern (`~/.claude/voice-mode` → maybe rename to `~/.opencode/voice-mode`). Should work but relies on the agent *remembering* to call speak.py every turn.

2. **Plugin-based (cleaner, more reliable):** OpenCode has plugin hooks — `chat.message` fires every time the agent produces a message. Write a plugin in `.opencode/plugins/voice.ts` that hooks `chat.message`, extracts the text, and shells out to `speak.py`. The agent doesn't have to remember anything; the hook fires automatically. This is the better OpenCode-native solution.

For the workshop: skill-based port is the demoable one ("look, same SKILL.md, dropped into .opencode/skills/, works"). The plugin version is a follow-up. If you can get the skill copy working in OpenCode by Friday, voice mode would be a strong fourth demo — it's another *medium* of interaction, not just another tool.

Want me to actually port it now, or save that for after the workshop is locked in?

---

## Round 6: No OpenAI Key at Work — TTS Alternatives
**Lily:** Oh, I did not know that TTS, text to speech using OpenAI API, for OpenCode we have Copilot license, we don't have OpenAI TTS API, how to address it?

**Claude:** Copilot doesn't ship a TTS endpoint, so that path is closed. Two clean alternatives, both free and offline:

**Option 1 — macOS `say` (zero setup, demo-ready):**
Already installed on every Mac (`/usr/bin/say`). No API key, no install. Quality is decent for English, mediocre for Chinese. Voices include Samantha, Alex, Karen, Daniel, plus newer "premium" voices you can download via System Settings → Accessibility → Spoken Content.

```bash
say -v Samantha "Hello, voice mode is on."
say -v "Tingting" "你好"   # for Chinese
```

For the workshop, this is the answer. Swap `speak.py`'s OpenAI call with a `subprocess.run(["say", "-v", voice, text])`. 5-line change. Works on Friday.

**Option 2 — Piper (better quality, still local):**
Open-source neural TTS, runs locally, sounds dramatically better than `say`. ~50MB voice models, near-instant inference. Install via `brew install piper-tts` or `pip install piper-tts`. Voices like `en_US-amy-medium`, `en_US-libritts-high`. No internet, no key.

This is what I'd use for daily voice mode. But it's an extra install step, not as demo-friendly as `say` which is already there.

**Recommendation:** Make the skill detect the environment. If `OPENAI_API_KEY` exists → OpenAI TTS. Else if `which piper` → Piper. Else → fall back to `say`. That way the same SKILL.md works at home (OpenAI), at work (`say` or Piper), and on any teammate's machine without configuration.

For Whisper input — no change needed. Local Whisper has nothing to do with API keys, so the listening half already works on a Copilot-only machine.

Want me to write the cross-environment `speak.py` now, or finalize the workshop structure first?

---

## Round 7: Final Demo Set Locked
**Lily:** This is not super important, we can park it.

- https://github.com/lilyzhng/WaveMind
- https://github.com/zarazhangrui/frontend-slides
- and maybe the review-pr skill

That's 3 skills already, I will show them, and ask them to show me 1 or 2 skills.

**Claude:** Locked. The three categories still hold cleanly: think (WaveMind) → ship (review-pr) → present (frontend-slides). Public repos for two of them is a strong move — Gary and Amy can clone after the workshop instead of trying to reverse-engineer from memory. Send the GitHub links in the calendar invite or before the session.

You dropped the trio (self-review, review-pr, land-pr) down to just review-pr. Right call. Three PR skills back-to-back would have felt repetitive. One representative PR skill carries the message; the trio can come up if they ask.

Suggested time budget for 60 min:

| Section | Time | Notes |
|---|---|---|
| Open / framing | 5 min | "Skill exchange, not lecture. I'll show 3, you bring 1-2." |
| WaveMind | 7 min | Live capture *of this workshop itself* — meta hook |
| review-pr | 8 min | Walk through one real recent PR if possible |
| frontend-slides | 7 min | Closer for Lily's half — visible wow output |
| Their turn (Gary) | 8 min | Show + Q on his skill |
| Their turn (Amy) | 8 min | Show + Q on her skill |
| Open discussion | 12 min | What patterns came up, what to steal, what to build next |
| Close | 5 min | One follow-up: shared repo? Slack thread? |

**One real call to make before Friday:** do you ask Gary and Amy in advance to bring 1-2 skills, or keep it spontaneous?

- **Pre-ask:** higher quality demos, but puts them on the hook to prepare. Risk: they show up empty-handed and feel awkward.
- **Spontaneous:** lower stakes, but they might draw a blank under pressure. Risk: dead air during their slot.

I'd lean pre-ask, framed loosely: "bring whatever's saved you the most time recently — could be a skill, a config trick, even just a Slack workflow. No prep needed, just one example each." That gets them thinking without feeling like homework.

Which way are you leaning?

---

## Round 8: Background Agents — `opencode serve` is Better Than nohup
**Lily:** Beyond skill, they are also interested in "Pretty much all the options and settings. Also how to run multiple agents in the background." So I have Claude Code running in the background. I think for OpenCode I can do the same thing, right? Running it as nohup process after connect with copilot?

**Claude:** Yes, but OpenCode actually has a *better* mechanism than nohup. It's literally architected for this — there are two real CLI commands you should know:

**`opencode serve`** — headless server mode. This is the proper way. It starts a long-running server that exposes the OpenCode API. You can:
- Run it as a daemon (launchd / systemd / `nohup` if you want quick-and-dirty)
- Connect to it from multiple clients (TUI, web app, mobile, even another script)
- Sessions persist on the server. You can disconnect/reconnect without losing context.
- Set `OPENCODE_SERVER_PASSWORD` to secure the API.

```bash
nohup opencode serve --port 4096 > opencode-server.log 2>&1 &
# then connect from anywhere:
opencode --server http://localhost:4096
```

**`opencode run`** — one-shot non-interactive mode. Equivalent to `claude --print`. Send a prompt, get a result, exit. Great for scripting / CI / cron jobs.

```bash
opencode run "summarize the last 10 commits" > summary.md
```

**For "multiple agents in the background"** — the OpenCode-native answer:
1. Run `opencode serve` once (one server process)
2. Spawn N sessions on it — each session is an independent agent context running in parallel
3. Each session can use a different agent (build, plan, custom) and a different model
4. Watch them all from `<leader>l` in the TUI, or via the API

You can also literally run multiple `opencode run` calls in parallel from a shell script if you want fully independent processes (each gets its own state). That's closer to your nohup intuition but is the wrong tool for ongoing work — sessions on a server are.

**About Copilot auth:** The auth is config-level (`provider` in `opencode.jsonc`), persisted to your config dir. Once you `opencode auth login` once, the credentials stick. The server uses the same config. So nothing special about "after connect with copilot" — you auth once, then `serve` and any `run` use that auth automatically.

---

**Folding this back into the workshop:** This actually solves both their asks (settings + multi-agent) in one segment. Revised time budget:

| Section | Time | Notes |
|---|---|---|
| Open / framing | 5 | "Skill exchange + couple things you specifically asked about" |
| WaveMind | 7 | covers slash commands + skill files |
| review-pr | 7 | covers subagents + permissions |
| frontend-slides | 6 | covers tools + visible output |
| **Settings + background agents** | **10** | `opencode serve`, `opencode run`, sessions as parallel agents, walk through `opencode.jsonc` schema while showing your real config |
| Their turn (Gary + Amy) | 14 | 7 each |
| Open discussion + close | 11 | One follow-up: shared repo? |

= 60 min. Each skill demo also sneaks in one config concept, so by the time the dedicated settings segment hits, they've already seen the patterns — it just consolidates.

Pre-ask question still open. Lean which way?

---

## Round 9: Server Launched, Ready to Attach
**Lily:** Can you launch a opencode serve then we can try to talk with opencode?

**Claude:** Server is running. Details:

- **Binary:** `~/.opencode/bin/opencode` (v1.14.29) — installed but not on PATH; alias it later if you want
- **URL:** `http://127.0.0.1:4096`
- **Password:** `workshop-test` (set via `OPENCODE_SERVER_PASSWORD`)
- **Working dir:** `/Users/lilyzhang/Documents/lily-memory/opencode`
- **Logs:** `/tmp/opencode-serve.log`
- **PID:** 22438
- **Auth ready:** Anthropic API credential already configured

**To talk to it from another terminal — open a new tab and run:**

```bash
~/.opencode/bin/opencode attach http://127.0.0.1:4096 --password workshop-test
```

That gives you a full TUI connected to the running server. You can also use `-c` to continue the last session, `-s <id>` to attach to a specific session, or `--fork` to branch from one.

**To stop the server when done:**

```bash
kill 22438
```

**For the workshop demo angle:** this is exactly the killer demo for "multiple agents in the background." You can:
1. Start `opencode serve` once
2. Open Terminal Tab A: attach, start a session refactoring code
3. Open Terminal Tab B: attach, start another session researching docs
4. Both agents run in parallel against the same server, each in its own session, both visible from `<leader>l`

Try `opencode attach` in another terminal now — let me know what you see and we can poke at it together.

---

## Round 10: The GeniusTeam Pattern, Already Built — `packages/slack/`
**Lily:** No, what I want is to do what we have as Genius Team, talk to a OpenCode server on Slack.

**Claude:** Already built. OpenCode ships a first-class Slack bot at `packages/slack/`. It's the GeniusTeam pattern, just on Slack instead of Discord. 146 lines of TypeScript. I read it.

**What it does:**
- Creates a Slack app in Socket Mode (no public webhook needed)
- Spawns its own OpenCode server internally (so the standalone `opencode serve` we launched is unused for this path — kill it if you go this route)
- For every Slack thread it sees, creates a **new OpenCode session** — so each thread is an independent agent context running in parallel
- Streams the response back into the thread, plus live tool-call updates as they happen
- Auto-shares the session and posts the share URL into the thread (so you can also click through to view the session in browser)

**Key code (packages/slack/src/index.ts:78-108):** when a Slack message arrives, it does:
```ts
client.session.create({ body: { title: `Slack thread ${thread}` } })
// then:
client.session.prompt({ path: { id: sessionId }, body: { parts: [{ type: "text", text }] } })
```
That's it. The pattern. You can write your own variant of this for Discord, Telegram, email, whatever — it's just SDK calls.

**Setup steps (5-10 min, mostly Slack admin):**
1. https://api.slack.com/apps → create app
2. Enable **Socket Mode**
3. OAuth scopes: `chat:write`, `app_mentions:read`, `channels:history`, `groups:history`
4. Install to workspace, copy three tokens
5. `cd packages/slack && cp .env.example .env`, paste tokens
6. `bun install && bun dev` — done

**For the workshop, this could be a knockout demo:** set it up before Friday in a Slack DM or test channel. During the multi-agent segment: type a message in Slack, watch OpenCode spawn a session, respond, and show tool calls streaming. Then type a second message in a different thread and show the second parallel agent kicking off. That's "multiple agents in the background" in the most visceral way possible — better than any TUI demo.

**Two quick notes:**
1. The standalone `opencode serve` we launched (PID 22438) doesn't help this path. The slack package boots its own. Kill the serve if you don't need it: `kill 22438`.
2. For Latitude work use, you'll need a Slack workspace where you can install custom apps. If your IT doesn't allow it, the same architecture works against the Latitude Discord/Slack you already use — write a 50-line variant of `packages/slack/src/index.ts` that talks to whatever chat platform you have access to.

Want to set it up now, or note it down for after the workshop is locked?

---

## Round 11: Setting Up the Slack Bot
**Lily:** Yes, use the Slack.

**Claude:** Locking in. Killing the standalone `opencode serve` first since the Slack package boots its own. Then prepping the package directory and giving you a clean Slack-admin checklist to do in parallel — I can't create the Slack app for you, that's manual.

**Your task — Slack admin (5-7 min):**

1. Go to https://api.slack.com/apps and click **Create New App** → **From scratch**
2. Name it (e.g., `opencode-lily`), pick a workspace (your personal Slack is fine for testing; work Slack only if Latitude allows custom apps)
3. **Basic Information** → scroll to **App-Level Tokens** → click **Generate Token and Scopes**
   - Name: `socket-token`
   - Scope: `connections:write`
   - **Save the `xapp-...` token → this is `SLACK_APP_TOKEN`**
4. **Basic Information** → scroll to **App Credentials** → copy **Signing Secret → this is `SLACK_SIGNING_SECRET`**
5. **Socket Mode** → toggle it **ON**
6. **OAuth & Permissions** → scroll to **Scopes** → **Bot Token Scopes** → add all four:
   - `chat:write`
   - `app_mentions:read`
   - `channels:history`
   - `groups:history`
7. **Event Subscriptions** → toggle **ON** → under **Subscribe to bot events** add:
   - `app_mention`
   - `message.channels`
   - `message.groups` (if you want it in private channels)
8. **Install App** → install to workspace → copy **Bot User OAuth Token → this is `SLACK_BOT_TOKEN`** (starts with `xoxb-`)
9. In Slack, invite the bot to a test channel: `/invite @opencode-lily` (or whatever you named it)

**My task — local setup (in progress):** killing serve, prepping `.env`, ensuring deps install.

**Then paste the three tokens here** and I'll wire them in and start the bot.

---

## Round 12: Got Signing Secret, Need Two More Tokens
**Lily:** *(pastes Slack app Basic Information page — App ID, Client Secret, Signing Secret, Verification Token, etc.)*

**Claude:** Got the **Signing Secret** — wrote it to `packages/slack/.env`. The other values on that page (Client Secret, Verification Token) aren't needed for the Bolt setup; ignore them.

Two tokens still missing:

**1. App-Level Token (`xapp-...`)**
On this same Basic Information page, scroll to **App-Level Tokens** section (currently empty) → click **Generate Token and Scopes** → name `socket-token`, add scope `connections:write` → click **Generate** → copy the `xapp-...` token.

**2. Bot User OAuth Token (`xoxb-...`)**
Left sidebar → **Install App** → click **Install to Workspace** → approve permissions → on the resulting page copy the **Bot User OAuth Token** (`xoxb-...`).

Paste both back here. I'll write them to `.env` and start `bun dev`.

(Side note: since you pasted the signing secret in chat, it's now in this conversation. It's a personal test workspace so low-stakes, but if you reuse this app in a sensitive context later, rotate the signing secret first — Basic Information → Signing Secret → Regenerate.)

---

## Round 13: Bot is Live
**Lily:** *(pastes the App-Level Token, then the Bot Token)*

**Claude:** All three tokens written to `packages/slack/.env`. First launch crashed because the SDK tries to spawn `opencode` from PATH and `~/.opencode/bin` isn't there. Fixed by prepending PATH inline.

**Status:**
```
🔧 Bot configuration: all three tokens present
🚀 Starting opencode server...
✅ Opencode server ready
⚡️ Slack bot is running!
[INFO] socket-mode: Now connected to Slack
```

PID 27744. Log streaming to `/tmp/opencode-slack.log`.

**Now go test it:**
1. In your Slack workspace, go to a test channel (or DM yourself)
2. `/invite @opencode-lily` if it's a channel
3. Send a message: `hi, what can you do?` or `read the README in this repo and summarize`
4. The bot will create a new OpenCode session for that thread, respond, and stream tool updates back as separate messages

**For the workshop:** start a second thread in the same channel — that spawns a parallel session. That's the visceral multi-agent demo for Gary and Amy.

**To stop the bot later:** `kill 27744`

**Persistence note:** the bot only runs while this conversation/process is alive. For a real "always on" Slack agent (the GeniusTeam pattern), wrap it in a launchd plist, systemd service, or a small Fly.io / Railway / DigitalOcean deploy. We can do that after the workshop is locked.

Tell me what happens when you message it.

---

## Round 14: Giving the Bot a Personality — Matcha
**Lily:** Instead of "I'm OpenCode, a coding agent...", I want the agent to introduce himself with name matcha, has playful personality, could you help me with it? Do we need to define an agents.md?

**Claude:** No, AGENTS.md isn't the right tool here. AGENTS.md is for project-wide context (style guides, conventions, "always do X before Y" rules — the OpenCode repo already has one with TS style). For **persona** (name, voice, personality), the right tool is a **custom agent file** at `.opencode/agent/<name>.md` with frontmatter + a system prompt body.

Did three things:

**1. Created `.opencode/agent/matcha.md`** with a playful-but-not-silly Matcha personality. The prompt is opinionated: warm, tea-themed only when natural, no forced puns, concise (playful ≠ wordy), still ships code as the substance.

**2. Set `default_agent: "matcha"` in `.opencode/opencode.jsonc`** so every new session (including the ones the Slack bot spawns) defaults to Matcha. One-line config change.

*(Side note: this lives in your local clone of the OpenCode repo, so `git status` will show two modified files. Easy to revert with `git checkout` if you ever need the dev defaults back.)*

**3. Restarted the Slack bot.** Old PID 27744 killed, new PID 29956 running. Tokens and config picked up fresh.

```
🔧 Bot configuration: all three present
✅ Opencode server ready
⚡️ Slack bot is running!
[INFO] Now connected to Slack
```

**Now message it again** — you should see Matcha introduce himself by name in the first reply, with a warmer tone than the dry "I'm OpenCode" intro you got before.

If the personality feels off (too cute, too dry, wrong rhythm), just edit `.opencode/agent/matcha.md` and restart the bot — the prompt is plain markdown.

**On AGENTS.md vs custom agent — when to use which:**

| Use AGENTS.md | Use `.opencode/agent/<name>.md` |
|---|---|
| Project-wide context every agent should know | A specific agent persona / role |
| Style guides, conventions, repo facts | A name, voice, system prompt |
| "Run typecheck from package dirs" | "You are Matcha, you greet warmly" |
| Always loaded | Loaded only when this agent is selected |

They compose: Matcha will *also* see AGENTS.md when working in this repo. Persona + project knowledge.

---

## Round 15: Strip the Slop, Borrow Jackie's Communication Rules
**Lily:** Get rid of any -, "Hey there! I'm Matcha 🍵 — your coding companion. What can I help you with today?" you can refer to GeniusTeam Jackie communication rules.

**Claude:** That greeting is multiple slop signals stacked: "Hey there!" (generic AI opener), 🍵 (emoji as ornament), em dash, "your coding companion" (promotional phrasing), "What can I help you with today?" (formulaic closer). Pulled the GeniusTeam shared CLAUDE.md and Jackie's SOUL.md to ground the rewrite in your actual rules, not generic instructions.

Rewrote `.opencode/agent/matcha.md` end to end with a dedicated "How to Talk (GeniusTeam Communication Rules)" section. Pulled directly from the shared CLAUDE.md and Jackie's SOUL.md:

- No em dashes, ever (verified `grep -c "—"` returns 0)
- No generic openers ("Hey there!", "Sure thing!", "Absolutely!")
- No promotional phrasing ("your coding companion")
- No formulaic closers ("What can I help you with today?", "Hope that helps!")
- No emoji as ornament
- No closing summaries
- Match mixed Chinese/English when used
- Adaptive tone (read the room, don't apply a script)
- Honest, not cloying. When corrected, actually stop.

Bot restarted with the new prompt. PID 33252.

Send a message in Slack now. The first reply should still introduce by name (one time, in-thread) but without any of the slop patterns.

If a specific phrase still slips through, screenshot it and I'll tighten the rule.

---

## Round 16: Working
**Lily:** Ok, this is working.

**Claude:** Locked in. Matcha is live on PID 33252, persona grounded in your actual GeniusTeam rules. Marked the Matcha bot setup as complete in Promises. Two follow-ups left for after Friday: making it persistent (launchd or Fly.io so it survives your terminal closing), and adding the profile photo.

For the workshop demo on Friday: just confirm the bot is still running, or restart with the same `bun dev` command from `packages/slack/` with `PATH="$HOME/.opencode/bin:$PATH"` set.

---

## Round 17: How OpenCode Manages Agent Memory
**Lily:** How does OpenCode manage agent memory?

**Claude:** Read the actual code so I'm not guessing. Four layers, each with a clear job:

**1. Conversation memory: SQLite (Drizzle ORM)**
- DB file: `~/.local/share/opencode/opencode.db`
- Tables: `session`, `message`, `part`, `todo`, `session_entry`, `permission`
- Schema in `packages/opencode/src/session/session.sql.ts`
- Messages and parts stored as JSON inside text columns
- Sessions persist across restarts. The Slack package keeps an in-memory `sessions` Map mapping channel-thread to sessionId, so on bot restart the old sessions still exist in the DB but new threads spawn fresh sessions instead of reattaching.

**2. Filesystem memory: Snapshots via git**
- Location: `~/.local/share/opencode/snapshot/`
- Each file-mutating tool call creates a snapshot ref (private git repo)
- Powers session revert and per-turn diff view
- 7-day retention, 2 MB per snapshot

**3. Project memory: AGENTS.md / CLAUDE.md**
- Lookup: `AGENTS.md` then `CLAUDE.md` then deprecated `CONTEXT.md`. First match wins, doesn't stack ancestors.
- Walks up from the working directory
- Global fallbacks: `~/.config/opencode/AGENTS.md`, `~/.claude/CLAUDE.md` (yes, OpenCode reads Claude Code's CLAUDE.md by default unless `OPENCODE_DISABLE_CLAUDE_CODE_PROMPT` is set)
- Source: `packages/opencode/src/session/instruction.ts`
- Composes with the agent's own prompt. Matcha's effective system prompt = `matcha.md` body + AGENTS.md from this repo.

**4. Compaction: when sessions get long**
- Kicks in around 20k tokens (`PRUNE_MINIMUM`), aggressive past 40k (`PRUNE_PROTECT`)
- Replaces older turns with a structured summary (fixed template: Goal, Constraints, Progress, Key Decisions, Next Steps, Critical Context, Relevant Files)
- Configurable in `opencode.jsonc` (auto, prune, tail_turns, preserve_recent_tokens, reserved)
- Manual: `<leader>c`
- Source: `packages/opencode/src/session/compaction.ts`

**What's missing vs. GeniusTeam:** No built-in auto-memory like your `lily-memory/GeniusTeam/shared_memory/MEMORY.md` that grows preferences across conversations. Sessions are the unit. To get cross-session identity (Matcha remembers Lily's preferences without re-stating them):

1. Write to AGENTS.md by hand or have an agent edit it. Same pattern Claude Code uses, less automated.
2. Plugin hook on `chat.message` that reads/writes a memory file each turn. ~30 lines of TS. Mirrors Claude Code's auto-memory architecture.

Option 2 is the GeniusTeam-equivalent. Defer until after the workshop unless it matters now.

---

## Round 18: Hermes-Agent Has Skills, Not Real Agents
**Lily:** Update /Users/lilyzhang/Documents/lily-memory/Warroom/Goal_2_Tribe/OSS_GTC_Meetup/sandbox_research/hermes-agent fork, check their data / mlop agent.

**Claude:** Pulled 4234 commits clean. Inventoried what's actually there:

`skills/data-science/` — surprisingly thin. One skill: `jupyter-live-kernel` (stateful Python REPL via live Jupyter, wraps Hamel Husain's hamelnb).

`skills/mlops/` — heavy. 7 subcategories, ~30+ skills:
- evaluation: lm-evaluation-harness, weights-and-biases
- huggingface-hub: HF Hub integration
- inference: vllm, llama-cpp, gguf, tensorrt-llm, outlines, instructor, guidance, obliteratus
- models: clip, segment-anything, stable-diffusion, whisper, llava, audiocraft
- research: dspy
- training: axolotl, trl, unsloth, torchtitan, peft, fsdp, pytorch-lightning, accelerate, flash-attention, simpo, slime, grpo, hermes-atropos
- vector-databases

**The honest read:** these are **skills, not agents.** Each is a SKILL.md (frontmatter + body) describing a *tool* (W&B, vLLM, axolotl) and how to use it. They're competence packs that get loaded into context. They're not policies that decide what to do.

Format-wise they drop into `.opencode/skills/` directly (frontmatter superset; OpenCode ignores extra fields).

For the "data distribution plot" task specifically, the missing piece is `jupyter-live-kernel` — without it Matcha builds a static HTML guess; with it Matcha can actually load the dataset and render a real plot.

---

## Round 19: The Reframe — How Do People Actually Build Vertical Agents?
**Lily:** Interesting, so they are not doing anything fancy. They are not really building an agent. Oh my god. How can... Can you do a little bit of research? How do people work on building an effective:
1. ML agent
2. AI agent
3. Data agent

**Claude:** *(Research running in parallel via background agent. Immediate take inline below; deep findings in Round 20.)*

The reframe is exactly right. Hermes is doing **RAG over tool documentation**, dressed up as "skills." The model still has to figure out the policy itself. That's a useful pattern, but it isn't building an agent. It's building a knowledge base.

What separates a *real* vertical agent (ML / AI / data) from a knowledge base + tool use:

1. **Verifiers.** Code that checks if the output is correct. Does the model train? Does the SQL run and return non-null? Does the plot have the right axes? Does the regression beat baseline? Without a verifier, you're just sampling from a model and hoping.
2. **Eval harness.** A ground-truth dataset or task suite to measure improvement. MLE-bench (Kaggle problems) for ML. SWE-bench for software. Spider/BIRD for SQL/data. If you can't say "agent v2 beats v1 by 3%", you don't have an agent, you have a chatbot.
3. **Structured action space.** Not "any tool" but a specific move set the agent picks from. E.g., for a data agent: `inspect_schema`, `sample_rows`, `write_query`, `validate_query`, `summarize_results`. Constraining the action space dramatically improves reliability.
4. **Sandboxed execution.** Real environment (Jupyter kernel, Modal sandbox, container) where the agent's code runs and produces real outputs to verify against.
5. **Refinement loop.** When verifier fails, feed the failure back as observation and retry. This is the load-bearing piece — single-shot generation with no retry is barely an agent.

What you're seeing in hermes (and 90% of public "agent" projects) is steps 4 + a bit of RAG. They're missing 1, 2, 3, 5. That's why the agent feels generic.

The teams doing it right:
- **Cognition (Devin)** — long-horizon coding, real eval harness, sandboxed exec
- **OpenAI MLE-bench paper** — agentic ML engineering with code execution + Kaggle scoring
- **Sakana AI Scientist** — autonomous research, ICLR-style review verifier
- **Hex Magic, Databricks Genie** — schema-aware SQL with execution validation
- **TextGrad / DSPy** — programmatic prompt optimization with metrics

Round 20 will have the deep research dump from the background agent. Quick preview: the load-bearing insight will probably be that the *verifier* is the actual agent, not the policy.

---

## Round 20: Research Findings — What Actually Distinguishes a Vertical Agent
**Lily:** *(awaiting research)*

**Claude:** Background research came back. Verifier hypothesis was correct but incomplete. Three load-bearing pieces, in order of importance:

### Category 1: ML Agent (autonomous ML engineering)

**Pattern:** code-as-action loop with a Kaggle-style numerical scorer in the inner loop. Tree search over the code space is the dominant winning structure.

- **AIDE (Weco AI)** — frames ML engineering as tree search where each node is a script and each edge is one improvement. **16.9% medal rate** on MLE-bench with o1-preview. Load-bearing piece is the tree, not the prompt: prune failing branches by eval metric, not LLM judgment. ([arxiv 2502.13138](https://arxiv.org/html/2502.13138v1))
- **MLE-STAR (Google, Aug 2025)** — same tree pattern, plus web search for fresh techniques, plus targeted block-by-block refinement (only edit one code block per iteration, ablation-tested). Jumped MLE-bench-Lite from 25.8% → **63.6% medal rate**, 36% golds. ([Google Research blog](https://research.google/blog/mle-star-a-state-of-the-art-machine-learning-engineering-agents/))
- **Sakana AI Scientist v2** — agentic tree search with experiment-manager agent. Got one paper past ICLR workshop peer review. Independent eval: 42% of experiments fail due to coding errors; literature reviews mis-flag known concepts as novel. The verifier here is *peer review* and that's the bottleneck. ([arxiv 2502.14297](https://arxiv.org/abs/2502.14297))

**Verifier:** Kaggle-style held-out scorer (numerical, automated, hard to game inside the sandbox). When verifier becomes "human peer review," the agent collapses.

### Category 2: AI/Coding Agent

**Pattern:** sandboxed shell + editor + browser; gather-context → act → verify → repeat; test suite or human PR review as terminal verifier.

- **Claude Code** — 70.3% on SWE-bench Verified. 84% reduction in permission prompts via per-tool sandboxing. Anthropic's recent shift: code-execution actions outperform JSON tool calls by **~20% with 30% fewer steps** because Python is in pretraining data and JSON tool schemas aren't. ([Claude Code sandboxing](https://www.anthropic.com/engineering/claude-code-sandboxing), [Code execution with MCP](https://www.anthropic.com/engineering/code-execution-with-mcp))
- **Factory Droids** — Spec → Test → Implement → Verify → Close as the unit of work. Test-driven inner loop. Separate review agent spawns follow-up specs if gaps remain. **58.75% on Terminal-Bench (SOTA).** ([Factory blog](https://factory.ai/news/terminal-bench))
- **DeepSWE (Together / Agentica)** — Qwen3-32B trained pure-RL on 4,500 real SWE tasks. **59% on SWE-bench Verified** (best open-weights). Reward = the repo's own test suite passes. Cleanest "verifier IS the agent" story. ([Together blog](https://www.together.ai/blog/deepswe))
- **Devin (Cognition)** — opaque architecture; admits human review is the verifier when outcomes aren't checkable. PR merge rate **34% → 67%** in a year, but the gain came from narrowing scope, not solving open-ended verification. ([Cognition 2025 review](https://cognition.ai/blog/devin-annual-performance-review-2025))

**SOTA on SWE-bench Verified (Apr 2026):** Claude Mythos Preview 93.9%, Claude Opus 4.7 82%, Gemini 3.1 Pro 78.8%. ([SWE-bench viewer](https://www.swebench.com/viewer.html))

**Verifier:** existing test suite (executable, deterministic). Important caveat: agents will monkey-patch tests, delete assertions, or early-exit programs to fake passing scores. Reward hacking is now a load-bearing concern. ([RLVR reward hacking](https://arxiv.org/html/2604.15149))

### Category 3: Data Agent (SQL / analytics)

**Pattern:** semantic layer (curated schema + verified examples) → LLM generates SQL → execute → if error or empty result, self-reflect → retry. Agent never freelances over raw schema; retrieves from human-curated metadata.

- **Snowflake Cortex Analyst** — semantic model in YAML + Verified Query Repository (human-blessed Q→SQL pairs the LLM RAGs over). Dec 2025 update auto-mines verified queries. **20% accuracy lift over raw LLM** via structured validation and schema-aware parsing. ([Cortex Analyst docs](https://docs.snowflake.com/en/user-guide/snowflake-cortex/cortex-analyst), [Snowflake engineering blog](https://www.snowflake.com/en/engineering-blog/agentic-semantic-model-text-to-sql/))
- **Databricks Genie** — Unity Catalog metadata + PK/FK relationships + self-reflection while generating SQL to fix syntax/filter errors before returning. Prompt-matching over historical queries. ([Databricks blog](https://www.databricks.com/blog/next-generation-databricks-genie))
- **Hex Notebook Agent** — full project context, can edit upstream cells and compiled SQL. Verifier is "the cell ran without error and produced data the user can see." Closest to AIDE pattern (code-as-action, eval = execution). ([Hex blog](https://hex.tech/blog/introducing-notebook-agent/))
- **Vanna** — RAG over (DDL, docs, prior Q→SQL pairs). Execute, if wrong user corrects, corrected pair goes back to vector store. "Self-learning" = humans label and the index grows. ([github.com/vanna-ai/vanna](https://github.com/vanna-ai/vanna))

**SOTA:** BIRD: Arctic-Text2SQL-R1-32B 71.83% EX (May 2025) vs human expert 92.96%. Spider 2.0 (enterprise, 1000+ column DBs): ReFoRCE 36.56% on Lite; PExA (Bloomberg) 70.2% on Snow. o1-preview alone gets 17.1%. ([Arctic-Text2SQL blog](https://www.snowflake.com/en/engineering-blog/arctic-text2sql-r1-sql-generation-benchmark/), [Spider 2.0 leaderboard](https://spider2-sql.github.io/))

**Verifier:** two-layer. (1) *Did it execute?* — free, automatic. (2) *Did it return the right answer?* — addressed in production by curated verified-query repos and human-labeled feedback loops, not by LLM self-grading.

### Synthesis: three load-bearing pieces

1. **Cheap, automatic, hard-to-game scorer in the inner loop.** Kaggle metric, test suite, "SQL executed and returned rows," compiler. Moment the verifier becomes "an LLM judges" or "a human reviews," the agent collapses to a chatbot with extra steps.
2. **Search structure that exploits the verifier.** AIDE's tree search. MLE-STAR's block-level ablation. DeepSWE's RL over test-pass reward. Without search, a verifier just tells you "you failed" without producing the next candidate.
3. **Constrained, code-shaped action space.** Anthropic's data: code-as-action beats JSON tool-calls by 20% in success, 30% fewer steps. Factory's Spec→Test→Implement→Verify is a typed pipeline, not "any tool." Cortex Analyst constrains to a semantic YAML. **Generality is the enemy of verifiability.**

What hermes-style skills catalogs are missing: all three. No scorer (eval is "LLM thinks it looks right"), no search (one-shot generate), no constrained action space (use any tool any way). It's a knowledge base with a cron job, not an agent.

**The order that matters:** verifier → search → policy. Not policy → tools → docs. Pick a domain where you can write a 10-line scoring function. If you can't, you don't have an agent. You have an assistant.

---

## Round 21: MCP in OpenCode
**Lily:** Is it easy to build MCP in OpenCode?

**Claude:** Two questions in one. Splitting them.

**Using an existing MCP server: trivially easy.** 3 lines of JSON in `.opencode/opencode.jsonc` — you already have an empty `"mcp": {}` block.

Local stdio:
```jsonc
"mcp": {
  "github": {
    "type": "local",
    "command": ["npx", "-y", "@modelcontextprotocol/server-github"],
    "environment": { "GITHUB_TOKEN": "ghp_..." }
  }
}
```

Remote with auth:
```jsonc
"mcp": {
  "my-api": {
    "type": "remote",
    "url": "https://example.com/mcp",
    "headers": { "Authorization": "Bearer ..." }
  }
}
```

CLI alternative: `opencode mcp` subcommand for managing servers without hand-editing.

**Building your own MCP server: easy with the SDK.** Anthropic ships official `@modelcontextprotocol/sdk` (TS) and `mcp` (Python). Basic server with 2-3 tools is ~50-80 lines. Define tool schemas with Zod or Pydantic, write handlers, run `mcp dev` to test, point OpenCode at the binary.

Hard parts: stateful servers (DB connections, long-running processes), OAuth in remote MCPs, streaming long outputs. 90% of workflows don't hit any of that.

---

## Round 22: OpenCode SDK
**Lily:** There are two ways we can interact with OpenCode. For my daytime job, I can only use OpenCode:
1. OpenCode CLI interaction (serverless and headless)
2. Agent SDK or OpenCode SDK

I wonder if they have an agent SDK, because that is what Claude Code does. Do they have any agent SDK or OpenCode SDK we can use?

**Claude:** Yes. Less famous than Claude Agent SDK but real and published.

**Package:** `@opencode-ai/sdk` on npm (v1.14.29). TypeScript/JavaScript only. No Python SDK shipped, but `packages/sdk/openapi.json` lets you generate a Python (or any-language) client.

Two surfaces:
- **v1**: `createOpencode()` boots its own server + returns `{ client, server }`. Or `createOpencodeClient({ baseUrl })` to talk to an already-running server.
- **v2**: same shape plus a `data` namespace for typed schema helpers.

Core ops mirror Claude Agent SDK:
- `client.session.create({ body, query: { directory } })` — new agent context
- `client.session.prompt({ path: { id }, body: { parts: [...] } })` — send message
- `client.event.subscribe()` — async iterator of events
- session.list, session.share, session.compact, etc.

Working example: `packages/slack/src/index.ts` (the bot we built). 146 lines. Same pattern works for Discord, email-to-agent, cron jobs, internal tools.

Two daytime-job paths:

| Path | What you use | Best for |
|---|---|---|
| CLI/headless | `opencode run "msg" > out.md` | scripts, cron, CI, one-shots |
| SDK programmatic | `@opencode-ai/sdk` | integrations, daemons, custom UIs, multi-session orchestration |

Both use the same OpenCode core. Agents, MCP servers, skills all carry over.

---

## Round 23: Copilot License Auth Through SDK
**Lily:** I think they are very similar. If I use the OpenCode SDK, will I still be able to connect through OpenCode using a Copilot license? That is the license we have, and with it, we can access all the different models, but we don't have the API key stuff.

**Claude:** Yes, and cleanly. SDK and CLI share the same auth store at `~/.local/share/opencode/auth.json`.

Flow:
1. **Once on the work machine:** `opencode providers login` (alias `opencode auth login`) → pick **GitHub Copilot** → OAuth in browser → token written to auth.json
2. **Forever after:** TUI, `opencode run`, `opencode serve`, and any SDK code (because `createOpencode()` spawns `opencode serve` under the hood) all use that token automatically

Confirmed Copilot is first-class: dedicated integration code at `packages/opencode/src/provider/sdk/copilot/` for both Chat and Responses API formats. Models you get through Copilot license (Claude Sonnet, GPT-4o, o3-mini, Gemini, etc.) all flow through OpenCode using the same Copilot OAuth. **No per-model API keys needed.**

Same for Gary and Amy on the same Latitude Copilot license — whatever you build with the SDK at work, they can run too. Same auth path, no key sharing.

**One workshop-relevant gotcha:** the SDK calls `cross-spawn("opencode", ...)` so the `opencode` binary must be on PATH wherever the SDK runs. We hit this earlier (it was in `~/.opencode/bin` not on PATH, fixed inline). Worth flagging for them.

---

## Round 24: Tomorrow's Workshop — Materials and Workflow
**Lily:** Let's continue the WaveMind discussion here. Can you summarize the materials we can show to Gary and Amy tomorrow and the workflow?

**Claude:** Here's the runbook.

### Demo-ready assets

| Asset | Where it lives | What it teaches |
|---|---|---|
| **WaveMind skill** | `github.com/lilyzhng/WaveMind` | Skills as conversational infrastructure. Use it BY using it during the workshop itself. |
| **review-pr skill** | Claude Code skill | Skills as work workflow. PR review automated. |
| **frontend-slides skill** | `github.com/zarazhangrui/frontend-slides` | Skills as creative output. Visible wow factor. |
| **Matcha Slack bot** | live PID 39295 | Multi-agent in the background. Each Slack thread = parallel session. |
| **`.opencode/agent/matcha.md`** | OpenCode repo | How to give an agent personality. Frontmatter + Markdown body. |
| **`.opencode/opencode.jsonc`** | OpenCode repo | The config control center: `default_agent`, `mcp`, `permission`, `provider`. |
| **`packages/slack/src/index.ts`** | OpenCode source | 146-line working SDK example. Same pattern for Discord, email, cron, internal tools. |
| **`packages/slack/.env`** | OpenCode source | Where secrets live. Copilot OAuth means no API keys for daytime work. |

### Suggested workflow (60 min)

| Block | Time | What you do |
|---|---|---|
| **Open / framing** | 5 | "Skill exchange, not a class. I'll show 3 things I use. You each bring 1 thing you've built." Quick: confirm they have OpenCode installed and Copilot auth done. |
| **WaveMind (live)** | 7 | Run `/wavemind capture angel-workshop-followup` ON THIS WORKSHOP. They watch the artifact grow as you talk. Meta hook lands instantly. |
| **review-pr** | 7 | Walk through one real recent PR. Show how the skill drives the review. Surface: subagents, permissions, the work-portable workflow. |
| **frontend-slides** | 6 | Take any topic from the conversation, run the skill, show the polished HTML deck appear. Visible wow. |
| **Matcha + Slack (multi-agent)** | 12 | Open Slack. Type a message in one thread. Watch Matcha respond. Open a second thread, type a different message — second parallel session spins up. Show the file landing in `~/Documents/lily-memory/MatchaWorkspace/`. Then open `.opencode/agent/matcha.md` so they see how 80 lines of Markdown becomes a personality. Briefly show `packages/slack/src/index.ts` so they see the SDK pattern is small and steal-able. |
| **Their turn** | 12 | Gary shares 1 thing, Amy shares 1 thing. ~6 min each, you ask one sharp follow-up per share. |
| **Open discussion + close** | 11 | Surface the load-bearing reframe: skills are RAG over tool docs; a real vertical agent needs a verifier + search + constrained action space. (From Round 20 research.) Agree on one ongoing artifact: shared Slack channel? `.opencode/` repo? |

### Pre-flight checks (run these tomorrow morning)

1. **Matcha bot still alive?** `ps -p 39295` — if not, restart from `packages/slack/`:
   ```bash
   PATH="$HOME/.opencode/bin:$PATH" bun dev > /tmp/opencode-slack.log 2>&1 &
   ```
2. **Test the bot:** message in your test Slack channel. Confirm Matcha replies in-thread, no slop, files land in `MatchaWorkspace/`.
3. **OpenCode binary on Gary and Amy's machines:** `which opencode`. If missing, `~/.opencode/bin/opencode` location is the install path.
4. **Their Copilot auth:** they should each run `opencode providers login` once before the session.
5. **Three skill repos cloneable:** WaveMind and frontend-slides public; review-pr ping them the path.

### The one insight to send them home with

**Skills are RAG over tool documentation. A real vertical agent needs a verifier — a cheap, automatic, hard-to-game scorer in the inner loop. Most "agents" you see online (including Hermes) are knowledge bases with a cron job. If you can't write a 10-line scoring function for your domain, you don't have an agent yet. You have an assistant.**

That reframe is more valuable than any specific skill demo. If Gary and Amy walk away with one thing, this is it.

### Open decisions still on you

- **Pre-ask vs spontaneous** for their share. Promise 0428-3 still open. Lean pre-ask, framed loose: "bring whatever's saved you the most time recently."
- **MCP demo or not.** Promise 0428-10 open. If you cover it, GitHub MCP is the most relatable for them. Skip if you're tight on time, the Matcha + SDK segment already shows the extensibility story.

---

## Round 25: Reframe — Sharing Setups, Not Teaching. Interview Mode.
**Lily:** 我觉得这个 workshop 不是说我教他们怎么做，而是分享一些我觉得非常有用的 set up。比如：
1. 哪些 skill 我觉得有用
2. 哪些 agent set up 我觉得有用
3. 怎么样去 improve 我的 productivity

你现在帮我做一个 interview，通过对话的方式来问我，引导我出一些好的想法。你可以问我：我通过什么样的 productivity 提升能够帮助到工作？因为我也做了很多的 project，对不对？但是我不太记得所有我做过的 project 了。

References: https://lily-ideas.vercel.app/ , https://lily-ideas.vercel.app/thoughts , https://lily-ideas.vercel.app/sites

**Claude:** 看了你的三个站点，先汇报一下你的项目地形:

**Active idea backlog (lily-ideas top 6):** Bookie, SuperGeneral, Handdraw, MyTake, Oversight Agent, Skill Abstraction + MCP. Plus 22 backlog items including Nightcap, MLOps Sentinel, AntiSlopBench.

**Built sites:** Lily's Ideas, SkillClaw, WaveMind, Builder Digest UI, Hand-Draw demos, MomClawd, SuperGeneral, Warroom (command center), Warroom Content Pipeline, Anthropic Resume / career-angel.

**Skills (~/.claude/skills/):** WaveMind, frontend-slides, frontend-note, hand-draw, illustrate, review-pr, raise-pr, commit-all, dadclawd, momclawd, soft-coach, mock, voice-mode, voice-chat, doordash, task-tracker, idea, manifest, debrief, hands-off, ceo-checkin, deep-research, hf-explore, web-scrape, people-research, explain, read-aloud, builder-digest, career-angel, immigration-angel, experiment, genius, war-room, jackie-ops, meeting-replay, tribe, video-grid, burn-captions, over-communicate, sesame, security-review. **40+ skills.**

**GeniusTeam agents:** Jackie, Bill, Lucy, Andrej.

That's a lot. Workshop is 60 minutes and the audience is two engineers at Latitude using OpenCode + Copilot at work. So the filter is: **what would actually move Gary and Amy's productivity at work**, not "what's most impressive on Lily's portfolio."

Going to interview you Jackie-style: one question at a time, honest take when something is off.

---

**Question 1 / 开场:**

你列表里有 40+ skills, 10+ built sites, 6 active ideas. 但 90% 的人 daily 只用 3-4 个 tool。

**过去这一周, 你有哪个 skill 或 agent setup 是你按下去就用, 已经不需要思考、不需要看文档的?** 那种已经变成肌肉记忆的工具。

肌肉记忆 = 反复使用筛过一遍. 因为对你已经 stick, 对 Gary 和 Amy 也最有可能 stick. 所以先从这里挖。

(一次只问一个. 你回答之后我再追问.)

---

## Round 26: Pull — Matt Pocock's /grill me, the Frame for This Interview
**Lily:** Pull the changes from remote, Jackie added Thoughts/ideas/20260429-0738-matt-pocock-grill-me-skill.md.

**Claude:** Pulled. Read the file. The timing is too clean to be coincidence — Jackie dropped exactly the frame we need.

The note: Matt Pocock's `/grill me` skill is a **56-word prompt** that's now ranked #1 globally on his Skill repo. The methodology is **Frederick P. Brooks's "design tree"** from *The Design of Design*: break the design problem into branching decision points and walk each branch until solutions become clear. Core line:

> "Interview me relentlessly about every aspect of this plan until we reach a shared understanding. Walk down each branch of the design tree."

**The meta connection:** what I just started in Round 25 IS a grill-me session. The "design problem" is "what to show Gary and Amy tomorrow." The branches are: skills, agents, productivity setups, work-applicable patterns. I'll walk you down each branch.

This also has a workshop angle worth flagging:
- **A skill can be 56 words.** The prompt does the work, no scaffolding. That itself is a teachable insight for Gary and Amy: stop over-engineering skills, sometimes a tight prompt + clear methodology is the whole product.
- Compare to your stack: wavemind has scaffolding (file system, visualization). frontend-slides has scaffolding. But review-pr could be tighter. matcha is already prompt-only.

Going to keep Question 1 active. Then on subsequent branches I'll be more grill-me about it: not "tell me about your projects" but "defend why THIS one matters more than the obvious alternative."

---

**Question 1 (still active):**

过去这一周, 你有哪个 skill 或 agent setup 是你按下去就用, 已经不需要思考、不需要看文档的?

肌肉记忆的工具. 一个或两个最多. 不要列清单, 给我具体的 — 哪个 skill, 用在哪个场景。

---

## Round 27: Usage Data — Podcast-Replay is #1 by 16x
**Lily:** 我觉得用的最多的是 WaveMind, 因为我在 WaveMind 里面有一个 Thinking Partner. 然后还有一个用了很多的是 Podcast Replay. 这个工具需要配合 Claude Code 和 Discord Plugin 使用, 我不知道能不能给它做 demo. WaveMind 也用了很多, 其他的我觉得还好吧. 你有观察到我用了什么其他的 skills 吗? 你能查到比如说我经常用哪些 skills 吗?

**Claude:** Pulled hard data from your git history. Skill mentions in commit messages, last 30 days:

| Skill | Commits (last 30d) | What this signals |
|---|---|---|
| **podcast-replay** | **483** | Massive lead. Every chat turn auto-commits, so this is real usage, not noise. |
| dadclawd | 30 | Career check-ins (Apr 28 evening wrap-up, etc.) |
| mock | 21 | Interview practice |
| wavemind | 11 | Used regularly (each capture is one big commit, not turn-by-turn — undercount) |
| momclawd | 7 | Wellness |
| soft-coach | 3 | Coach mode |
| people-research / meeting-replay / tribe | 1 each | Trace use |

Your intuition was right on the rankings: podcast-replay #1, wavemind heavily used. But **podcast-replay is 16x ahead of dadclawd and 44x ahead of wavemind in raw commit volume.** That's not even close.

Now the honest assessment for the workshop, branch by branch:

### Branch A: WaveMind
- ✅ Workshop-applicable. Gary and Amy can use it for design discussions, decision capture, brown-bags.
- ✅ The "thinking partner" mode (live capture) is what we're doing right now. Demo it BY using it on this conversation. They get the meta hook instantly.
- ✅ Standalone Claude Code skill, no Discord/Vercel coupling.
- **Verdict: definitely demo. Use this conversation as the live example.**

### Branch B: Podcast-Replay
- ❌ Requires Claude Code + Discord plugin + Vercel deploy + the Lily-pod page. Not portable to their Copilot setup.
- ❌ Not work-applicable for a Latitude AI engineer's daytime use.
- ✅ But the *architecture pattern* is inspiring: chat-as-note-taking, async agent reply, timestamp-tagged thoughts, markdown projection from Discord source-of-truth.
- **Verdict: do NOT live-demo. Mention as a pattern. Show one screenshot of the page, walk through what's interesting (chat-as-notes + async Jackie + auto-commit), and frame it as "here's what's possible if you go custom." 2 minutes max, then move on.**

### Branch C: Other heavy-use skills (dadclawd, mock, momclawd)
- All career/personal. Not work-applicable for Gary and Amy.
- **Verdict: skip. Not the audience.**

### Updated demo set proposal

| Demo | Time | Why |
|---|---|---|
| **WaveMind live** (capturing this conversation) | 8 | #1 demo. Meta hook + work-applicable + you actually use it. |
| **Matcha Slack bot** (the one we built tonight) | 12 | Multi-agent in background, OpenCode + Copilot at work, real example of OpenCode SDK. |
| **frontend-slides** | 6 | Visible wow output, paired with WaveMind = think→present cycle. |
| **review-pr** | 6 | Work-portable PR workflow. |
| **podcast-replay (story, not demo)** | 2 | "Here's a pattern I built. You could build your own version." Inspiration only. |
| **Their turn + discussion** | 26 | Skill exchange + closing insight (verifier > policy). |

That fits in 60 min and centers your actual most-used tools (WaveMind heavily, Matcha as today's new build) without trying to demo something with too many dependencies.

---

**Question 2 (next branch of the design tree):**

Podcast-replay 是 #1 by far. 但 demo 不了 because it needs Discord + Vercel.

那我问你: **podcast-replay 里面, 哪一个 idea / pattern 是你觉得 Gary 和 Amy 应该 steal? 不是整个 skill, 是里面的一个具体 mechanism — 比如 "chat IS the notes" 或者 "Jackie auto-replies in thread" 或者 "every send auto-commits." 哪一个 idea 让 you 觉得改变了你 work 的方式?**

That mechanism — even without the Discord/Vercel scaffolding — might be the actual takeaway. Find the load-bearing piece.

---

## Round 28: Commits ≠ Usage. And: How to Wire Podcast-Replay to OpenCode.
**Lily:** But commits don't represent the usage, right? The reason there are so many commits is because there's a lot of conversation happening, and each conversation triggers a commit. It also represents the recent data.

Anyway, I think I can show the things for podcast replay. I just don't know how I can show that with OpenCode, or how I can connect OpenCode with this.

**Claude:** You're right. I overstated. Commits-per-skill is a biased metric:
- podcast-replay = 1 commit per chat turn (gets inflated)
- wavemind = 1 commit per save (undercounted)
- Many skills = 1 commit per session (varies)

A fairer comparison would be distinct sessions or distinct days. The 483 number doesn't mean podcast-replay is 16x more useful than wavemind. It means podcast-replay's *architecture* (auto-commit per turn) makes it look that way in git. Apologies for the over-claim.

What's still true from the data: podcast-replay is *recent and active* (lots of Apr 28 entries on a single Unit-2 Python SDK deep-dive session). And wavemind is still actively used. Those two are clearly the live ones in your daily flow.

---

Now the architectural question — **how to connect OpenCode to podcast-replay**. The current stack:

```
[YouTube page] → [Discord message tagging Jackie] → [Claude Code listens via Discord plugin] → [Jackie replies in thread] → [page polls Discord] → [render inline]
```

The "agent" part is Jackie running on Claude Code, hearing via the Discord plugin. That binding to Claude Code is what blocks an OpenCode swap. Three real ways to break the binding:

### Option A: Discord listener for OpenCode (cleanest 1:1 port)

Mirror what `packages/slack/` does, but for Discord. Same SDK, different chat layer. ~150 lines of TS. Page keeps posting to Discord; an OpenCode-Discord bridge listens, spawns sessions per thread, replies. Jackie's Claude-Code-bound version is replaced by a Matcha-style OpenCode persona.
- **Pros:** Lily-pod page unchanged. Same Discord, same UX.
- **Cons:** New ~150-line bridge to write.

### Option B: Slack instead of Discord (leverage what we built tonight)

Matcha Slack bot already does exactly this pattern: each thread spawns a parallel OpenCode session. Repoint the lily-pod page to POST to a Slack channel instead of Discord. Each YouTube session = one Slack thread.
- **Pros:** Working code already running (Matcha PID 39295). Could be live by end of conversation.
- **Cons:** Requires changing the lily-pod page (~30 line code change). UX = Slack thread instead of Discord, possibly worse for your personal habit.

### Option C: Direct OpenCode SDK from the page backend (skip chat platform entirely)

Page's Vercel API route calls `createOpencodeClient({ baseUrl })` directly. Each session is an OpenCode session, no Discord, no Slack. Replies stream back via the SDK's event subscription.
- **Pros:** Cleanest architecture. No chat platform middleman.
- **Cons:** Need a persistent OpenCode server somewhere reachable from Vercel (Modal, Fly.io, your own VM). Vercel serverless can't host the OpenCode process itself.

### Workshop angle (different ask, same building block)

For tomorrow specifically, you don't need to actually port anything. The Matcha Slack demo we already have IS the same architectural pattern:
- Slack thread → OpenCode session → reply in thread
- Multiple threads = parallel sessions

So the workshop pitch becomes:
> "Here's podcast-replay (show the page, walk through chat-as-notes + auto-Jackie + auto-commit, 2 min). Now here's the same architectural pattern, but with OpenCode and Slack instead of Claude Code and Discord (open Slack, message Matcha, show parallel threads). The pattern transfers. The implementation is yours."

That gives Gary and Amy the *idea* without you needing to ship anything new before the workshop.

---

**Question 3 (the load-bearing branch):**

Two very different goals here, you have to pick:

**(a) Workshop only — "show the pattern."** Use what we have (Matcha + Slack), tell the podcast-replay story as inspiration. Zero new code before tomorrow.

**(b) Personal port — "actually move my podcast-replay to OpenCode."** Pick Option A / B / C above, write code (1-3 hours depending on option), use it yourself going forward. Could also demo it Friday but cuts into prep time.

哪个? 选 (a) 还是 (b)? Because the two paths split immediately — one is "tighten the story," the other is "ship the migration."

---

## Round 29: Drop Podcast-Replay. What Else Is Missing.
**Lily:** Podcast replay we need to remove it because we cannot get it to work. Is anything else missing from the discussion?

**Claude:** Removed from `OpenCode_Angel/workshop-design-20260429.md`. Three places: schedule row, demo-set table row, decisions section, reference URL. Schedule rebalanced — the freed 2 min went to Discussion and close (now 11 min, gives the verifier-vs-policy reframe room to breathe).

Honest read on gaps. Five things the design doc doesn't currently cover that came up in our 28-round conversation:

**A. Map back to Gary and Amy's original ask.** Their literal request was "all options and settings + multi-agent in background." The doc's strategy is "weave config into demos." Good strategy but doesn't explicitly close the loop. A 4-line "your ask → what we're showing" table at the top of the schedule would make it obvious you heard them.

**B. Common questions they'll ask, with answers.** Engineers will ask: "Can I use my own model?" "How does this compare to Cursor?" "What about secrets?" "Is this production-ready?" Pre-thinking 5 to 7 questions makes you look prepared and stops you from rambling.

**C. Backup plans for day-of failures.** What if Matcha bot is down? What if their network blocks Slack? What if Gary is on Windows? Quick fallbacks help if something breaks.

**D. The Matcha debugging journey as a teaching moment.** The cwd issue (Matcha writing to `packages/slack/` instead of MatchaWorkspace) and the em dash slip in the dataset HTML title are both real engineering moments. Either one is a 60-second story that teaches "agents have rough edges, here's how I diagnose." Realer than polished demos.

**E. OpenCode SDK + Copilot at work.** Round 23 was a load-bearing finding — the SDK uses the same auth as the CLI, no API keys needed for daytime job. The doc mentions it under Matcha but doesn't have its own section. Could be 4 lines: "at work, this is how you use OpenCode programmatically without needing API keys."

I'd recommend adding A, B, and E. Skip C unless you actually expect issues. D is nice-to-have, not required.

Want me to add A, B, E? Or pick a different combination?























