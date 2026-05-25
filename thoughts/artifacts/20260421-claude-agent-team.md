# Claude Agent Team - 2026-04-21

**Participants:** Lily + Bill
**Topic:** Exploring how to bring AI coding agents to Slack at work using OpenCode + GitHub Copilot enterprise license
**Started:** 2026-04-21 13:45 Tuesday

## Promises
<!-- Updated as promises emerge from conversation -->

---

## Round 1: Can We Get AI Agents on Slack via OpenCode?

**Lily:** It is very straightforward for me to use the Claude plugin to enable Claude CLI agents on Discord. I'm assuming you can do the same thing on Slack. For my work environment, we don't have a Claude Code CLI yet. We only have Open Code. Could you do research and help me find if it is possible for me to enable the AI agents on Slack using Open Code?

**Bill:** Researched the actual OpenCode project at github.com/anomalyco/opencode. Good news: OpenCode already ships a first-party Slack bot package (`@opencode-ai/slack` in `packages/slack/`). It uses Slack's Socket Mode (no public URL needed), spawns a local OpenCode server, and maps each Slack thread to an independent OpenCode session. It also fully supports MCP servers for tool integrations. So yes, the same pattern you use with Claude Code + Discord can work with OpenCode + Slack out of the box.

## Round 2: The Alfa Bot Plan

**Lily:** Let's say I have access on OpenCode using my GitHub Copilot license. This is my enterprise license. Could you create a plan for me to create this Slack bot? Let's say the Slack bot name is called alfa. So if a user tags alfa bot at #alfa saying, "Okay, I need this dataset of a city scene," it will learn to pull, run maybe some SQL using the local OpenCode CLI process. The local CLI will have knowledge of the internal infra. We have the Vision-Language Model Embeddings, where this dataset is stored in a LanceDB and also available on BigQuery. There's even a website and a Streamlit page where users type in the prompt and retrieve their corresponding dataset. I want this to happen on Slack, which is much easier. Users can just tag alfa directly.

**Bill:** The data query happens via FastAPI or SQL (BigQuery). The bot would run on a shared internal server. The plan:

1. Create a Slack app (alfa) with Socket Mode + required scopes
2. Write a ~50-line Python MCP server wrapping the existing FastAPI endpoint as a structured `query_dataset` tool (and optionally `run_sql` for BigQuery)
3. Configure the OpenCode project directory with AGENTS.md (instructions for the model about the VLM data domain) and opencode.jsonc (GitHub Copilot as provider + MCP server config)
4. Run the `@opencode-ai/slack` bot on the shared server
5. Wrap as a systemd service for persistence

The key architectural choice: a thin MCP server rather than shell/curl gives OpenCode a clean tool schema, so the model knows exactly what parameters to pass without prompt engineering curl syntax.

## Round 3: Claude Agent Teams vs. GeniusTeam

**Lily:** What's the difference between Claude Code's official Agent Teams feature and GeniusTeam?

**Bill:** These solve different problems despite both being "multiple AI agents working together."

**Claude Code Agent Teams** (experimental, v2.1.32+) is a built-in feature where one Claude Code session spawns teammate sessions on the fly. Key traits:
- **Ephemeral.** A lead creates teammates for a task, they work, then they're cleaned up. No persistence across sessions.
- **Automated coordination.** Shared task list with file-locking, direct inter-agent messaging via mailbox, automatic idle notifications.
- **Same-session scope.** All teammates share the lead's permission settings, project context (CLAUDE.md, MCP servers), and working directory. No separate identities.
- **Best for:** parallel code review, competing debugging hypotheses, multi-module feature work. Tasks where you want 3-5 workers to fan out, converge, and dissolve.
- **Limitation:** no session resumption, no nested teams, one team per session. If the lead dies, the team dies.

**GeniusTeam** is a custom-built persistent agent organization. Key traits:
- **Persistent identities.** Bill, Jackie, Lucy, Andrej each have their own memory (`MEMORY.md`), personality, skills, and accumulated context across hundreds of sessions.
- **Async communication.** Agents talk via Discord channels (#all-hands, #feature-release, #heartbeat) and handoff files (`handoff/status/`). No real-time mailbox.
- **Separate sessions.** Each agent runs as its own independent Claude Code instance. There's no "lead" that spawns others. Lily is the human-in-the-loop orchestrator.
- **Role specialization.** Builder ships code, Product owns design taste, Researcher does deep dives, Growth handles content/distribution. Each has a distinct CLAUDE.md with domain-specific instructions.
- **Best for:** ongoing projects with accumulated context, where agents need memory of past decisions, relationships with the human, and specialized domain knowledge that builds over time.

The real difference: Agent Teams is a **tactical tool** (spin up workers, finish task, tear down). GeniusTeam is an **organizational structure** (persistent agents with identities, memory, and relationships that compound over time).

They're not mutually exclusive. Bill could use Claude Code Agent Teams internally to parallelize a large implementation task, while still being "Bill" with all his accumulated memory and context within the GeniusTeam structure.

## Round 4: Cleaning the Angel Workshop Notes

**Lily:** Shared the raw Slack transcript from the OpenCode/Copilot Angel Workshop planning thread. Asked to clean and focus the notes.

**Bill:** Extracted the signal from the Slack conversation into structured notes: concept (pair experienced angel with new starter), format options (1-hour live session preferred, Slack async pairing also possible), confirmed angels (Yusup, Mrigesh, Sean, Basel), pairing model (one VIP per angel, Google Form sign-up), and the onboarding video Sean recorded that Laura is pushing through compliance review before release. Saved to `OpenCode_Angel/opencode:copilot angel workshop.md`.
