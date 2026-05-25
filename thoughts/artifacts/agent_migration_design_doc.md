# Migration Plan: Agent Computer to DigitalOcean
Ultra Plan: https://claude.ai/code/session_01WTnij8ZZkzDQZGWdmixYLA

## Context

Agent Computer is unstable (SSH API returning 409, agents go offline) and pricing shifted from $20/month flat to pay-as-you-go ($180-484/month for always-on). We're migrating 4 always-on Claude Code CLI agents + optional Jackie Voice service to a DigitalOcean Droplet. Lily's priorities: modern UX, stable, low maintenance, fast iteration. Not cheapest.

DigitalOcean fits because it has the closest "managed feel" to Agent Computer (dashboard, web console, monitoring) without the instability, at ~$58/month all-in.

## Architecture: Before and After

```
BEFORE (Agent Computer)                    AFTER (DigitalOcean Droplet)
================================          ================================
VM: jackie-chan                            Droplet: Ubuntu 24.04 (Basic 8GB)
User: node                                User: genius
SSH: proxy via agentcomputer.ai API       SSH: standard (key-based)
     + ephemeral certs (breaks)
Process mgmt: nohup + manual restart      Process mgmt: systemd (auto-restart + boot)
Watchdog: GH Actions -> API cert ->       Watchdog: GH Actions -> direct SSH ->
          pipe startup-all.sh                       systemctl status/restart
Monitoring: none                          Monitoring: DO built-in + journalctl

Paths: /home/node/GeniusTeam/            Paths: /home/genius/GeniusTeam/
       /home/node/worktrees-gt/                  /home/genius/worktrees-gt/
       /home/node/lily-memory/                   /home/genius/lily-memory/
```

## What Changes in the Repo (the PR)

The PR makes all the path and infra changes needed before the server is set up. Two categories of changes:

### 1. Path updates: `/home/node` to `/home/genius`

Complete inventory of files with hardcoded `/home/node` paths:

**Scripts (functional, must change):**
| File | Lines | Notes |
|------|-------|-------|
| `startup-all.sh` | L4, L6 | Replaced by systemd on DO; still update paths so it works as fallback |
| `watchdog.sh` | L3, L8, L80 | Replaced by systemd + GH Actions on DO; update paths for completeness |
| `genius-builder/launch-bg.sh` | L4, L12 | |
| `genius-growth/launch-bg.sh` | L4, L12 | |
| `genius-product/launch-bg.sh` | L4, L12 | |
| `genius-researcher/launch-bg.sh` | L4, L12 | |
| `scripts/setup-worktrees.sh` | L7, L8 | |
| `genius-product/voice-service/src/config.ts` | L33, L35, L37 | |
| `genius-product/voice-service/src/media-stream.ts` | L33, L124, L126 | |

**Documentation/CLAUDE.md (agent instructions, must change):**
| File | Count |
|------|-------|
| `CLAUDE.md` (root) | 10 occurrences |
| `genius-builder/CLAUDE.md` | 3 occurrences |
| `genius-growth/CLAUDE.md` | 3 occurrences |
| `genius-researcher/CLAUDE.md` | 2 occurrences |
| `shared/MEMORY.md` | 1 occurrence |
| `shared/reference_lily_memory_repo.md` | 4 occurrences |
| `shared/reference_researcher_memory_repo.md` | 1 occurrence |
| `shared/project_lily_career_priority.md` | 1 occurrence |
| `.github/workflows/career-checkin.yml` | L24 (2 occurrences in one line) |

**Low-priority (stale references in old docs/scratchpad, can update or skip):**
| File | Notes |
|------|-------|
| `scripts/voice/transcribe.py` | References `/home/node/SofaGenius/.venv`, likely stale |
| `scripts/voice/tts.py` | Same |
| `scripts/twitter-scraper/browser-fetch.js` | Agent Computer specific paths |
| `handoff/specs/*.md` | Historical specs, not functional |
| `genius-builder/scratchpad/agent_computer_docs.md` | Agent Computer docs, historical |
| `genius-product/voice-service/DESIGN.md` | Design doc, not functional |
| `genius-product/voice-service/.env.example` | Example file |
| `genius-product/conversations/*.md` | Historical conversation logs |

**Decision:** Update all functional files + CLAUDE.md files + career-checkin.yml. Skip handoff specs, scratchpads, and historical docs (they describe past state).

### 2. Watchdog workflow rewrite: `.github/workflows/agent-watchdog.yml`

Current flow (broken): GH Actions -> mint ephemeral SSH cert via Agent Computer API -> pipe startup-all.sh via cert-authenticated SSH

New flow: GH Actions -> direct SSH with stored key -> check `systemctl is-active` -> restart if needed

```yaml
# New watchdog (simplified)
name: Agent Watchdog
on:
  schedule:
    - cron: '*/30 * * * *'
  workflow_dispatch:

jobs:
  check-and-restart:
    runs-on: ubuntu-latest
    steps:
      - name: Install SSH key
        env:
          PRIVATE_KEY: ${{ secrets.VPS_SSH_KEY }}
        run: |
          mkdir -p ~/.ssh && chmod 700 ~/.ssh
          echo "$PRIVATE_KEY" > ~/.ssh/id_ed25519
          chmod 600 ~/.ssh/id_ed25519
          ssh-keyscan -H ${{ secrets.VPS_HOST }} >> ~/.ssh/known_hosts 2>/dev/null

      - name: Check and restart agents
        env:
          VPS_HOST: ${{ secrets.VPS_HOST }}
        run: |
          AGENTS="genius-builder genius-growth genius-researcher genius-product"
          STATUS=0
          for agent in $AGENTS; do
            state=$(ssh genius@${VPS_HOST} "systemctl is-active $agent 2>/dev/null || echo inactive")
            if [ "$state" != "active" ]; then
              echo "::warning::$agent is $state, restarting..."
              ssh genius@${VPS_HOST} "sudo systemctl restart $agent"
              STATUS=1
            else
              echo "$agent: active"
            fi
          done
          exit 0  # Don't fail the workflow, warnings are enough
      
      - name: Cleanup
        if: always()
        run: rm -f ~/.ssh/id_ed25519
```

**GitHub Secrets to update:**
- Add: `VPS_SSH_KEY` (SSH private key for genius@droplet), `VPS_HOST` (droplet IP)
- Keep: `AGENT_COMPUTER_SSH_KEY` (until cutover confirmed)
- Remove after cutover: `AGENT_COMPUTER_API_KEY`, `AGENT_COMPUTER_SSH_KEY_ID`

### 3. Forked Discord plugin (`lilyzhng/claude-plugins-official`)

The official `discord@claude-plugins-official` plugin does not support multi-agent setups. We maintain a fork at `github.com/lilyzhng/claude-plugins-official` with the following customizations:

| Feature | What it does | Why we need it |
|---------|-------------|----------------|
| `trustedBots` array in access.json | Allows bot messages through instead of filtering them out | Without this, agents ignore each other's messages (Discord.js bots filter `msg.author.bot` by default) |
| `groups["*"]` wildcard | Applies one policy to all channels instead of requiring per-channel config | We have many channels. Configuring each one individually is impractical. |
| `create_thread` tool | Creates a new Discord thread on a message | Agents need to create threads to keep channels clean (per CLAUDE.md rules) |
| `create_poll` / `end_poll` / `get_poll_results` tools | Discord poll support | Agents can run polls for decision-making |
| `thread_id` param on `reply` | Send messages inside existing threads | Required for multi-turn conversations in threads |
| `resolveMentions` in message content | Replaces `<@ID>` with `@username` in inbound messages | Agents see human-readable names instead of raw snowflake IDs |

**How it works:** The upstream plugin is installed normally (`/plugin install discord@claude-plugins-official`), then `scripts/sync-discord-plugin.sh` overwrites `server.ts` in the plugin cache with our fork's version. This runs as `ExecStartPre` in every agent's systemd service, so the fork is re-applied on every restart. The sync script also reconciles `trustedBots` into `groups["*"].allowFrom` to prevent the bot-to-bot communication bug (see Implementation Log).

**Maintenance:** When Anthropic updates the upstream plugin, we need to merge upstream changes into the fork. The sync script backs up the upstream `server.ts` as `server.ts.upstream.bak` for diffing.

### 4. New file: `setup.sh` (server bootstrap script)

Single script that automates Droplet setup. Lily's manual steps:
1. Create Droplet on DO dashboard (2 minutes)
2. SSH in as root, run `bash setup.sh` (installs everything, enables services)
3. SSH in as genius, run `claude` to complete OAuth (one-time, interactive)
4. `genius status` to verify all agents are running

The setup script handles:
- Create `genius` user with sudo + SSH keys
- Install system deps (git, curl, jq, build-essential, python3)
- Install Node.js 22 via nvm, Bun, Claude Code CLI
- Clone GeniusTeam and lily-memory repos
- Set up git worktrees per agent
- Install + sync Discord plugin
- Create systemd unit files for all 4 agents + optional voice/ngrok
- Enable unattended-upgrades

### 5. New files: systemd unit templates (created by setup.sh on server)

One service per agent. Example for genius-builder:

```ini
[Unit]
Description=Genius Builder (Claude Code Discord Agent)
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=genius
WorkingDirectory=/home/genius/GeniusTeam/genius-builder
EnvironmentFile=/home/genius/GeniusTeam/genius-builder/.env
ExecStartPre=/bin/bash /home/genius/GeniusTeam/scripts/sync-discord-plugin.sh
ExecStart=/bin/bash -c 'cd /home/genius/worktrees-gt/genius-builder/genius-builder 2>/dev/null || cd /home/genius/GeniusTeam/genius-builder; exec script -qc "claude --channels plugin:discord@claude-plugins-official --dangerously-skip-permissions" /dev/null'
Restart=on-failure
RestartSec=30
StartLimitIntervalSec=300
StartLimitBurst=5

[Install]
WantedBy=multi-user.target
```

Jackie's service is identical but WorkingDirectory/EnvironmentFile point to genius-product. Voice and ngrok are separate units.

### 6. New file: `scripts/reauth.sh` (replaces `computer claude-login`)

Run from Lily's laptop when Claude auth expires. Equivalent to `computer claude-login`:

```bash
#!/bin/bash
# Reauth Claude Code on the Droplet.
# Usage: bash scripts/reauth.sh [droplet-ip]
#
# 1. Runs Claude login locally (opens browser)
# 2. Copies the auth token to the Droplet
# 3. Restarts all agents to pick up fresh auth

VPS_HOST="${1:-$(cat ~/.genius-vps-host 2>/dev/null)}"
VPS_USER="genius"

if [ -z "$VPS_HOST" ]; then
  echo "Usage: bash scripts/reauth.sh <droplet-ip>"
  echo "Or save your IP: echo '1.2.3.4' > ~/.genius-vps-host"
  exit 1
fi

echo "Step 1: Authenticate Claude locally..."
claude login

echo "Step 2: Copying auth to ${VPS_USER}@${VPS_HOST}..."
scp ~/.claude.json "${VPS_USER}@${VPS_HOST}:~/.claude.json"
# Also copy credentials dir if it exists
rsync -a ~/.claude/credentials/ "${VPS_USER}@${VPS_HOST}:~/.claude/credentials/" 2>/dev/null || true

echo "Step 3: Restarting agents..."
ssh "${VPS_USER}@${VPS_HOST}" "sudo systemctl restart genius-builder genius-growth genius-researcher genius-product"

echo "Done. All agents restarted with fresh auth."
```

One command from the laptop, 10 seconds. Same UX as `computer claude-login` but works with any VPS.

### 7. New file: `scripts/genius.sh` (management CLI, replaces `computer` CLI)

Run from Lily's laptop. A thin wrapper around SSH + systemd that gives a clean interface:

```bash
#!/bin/bash
# Genius CLI — manage agents on the Droplet
# Install: ln -s $(pwd)/scripts/genius.sh /usr/local/bin/genius

VPS_HOST="${GENIUS_VPS_HOST:-$(cat ~/.genius-vps-host 2>/dev/null)}"
VPS_USER="genius"
SSH="ssh ${VPS_USER}@${VPS_HOST}"

# Agent nickname -> systemd service name
resolve() {
  case "$1" in
    jackie|product)    echo "genius-product" ;;
    bill|builder)      echo "genius-builder" ;;
    lucy|growth)       echo "genius-growth" ;;
    andrej|researcher) echo "genius-researcher" ;;
    all)               echo "genius-builder genius-growth genius-researcher genius-product" ;;
    *)                 echo "$1" ;;
  esac
}

case "$1" in
  status)
    $SSH "systemctl is-active genius-builder genius-growth genius-researcher genius-product 2>/dev/null | paste - - - - || true; echo '---'; systemctl list-units 'genius-*' --no-pager --no-legend"
    ;;
  restart)
    svc=$(resolve "${2:-all}")
    $SSH "sudo systemctl restart $svc && echo 'Restarted: $svc'"
    ;;
  logs)
    svc=$(resolve "${2:-all}")
    $SSH "journalctl -u $svc --since '30 minutes ago' --no-pager -n 50"
    ;;
  deploy)
    $SSH "cd ~/GeniusTeam && git pull && bash scripts/sync-discord-plugin.sh && sudo systemctl restart genius-builder genius-growth genius-researcher genius-product"
    ;;
  reauth)
    bash "$(dirname "$0")/reauth.sh" "$VPS_HOST"
    ;;
  ssh)
    exec $SSH
    ;;
  console)
    echo "Open: https://cloud.digitalocean.com/droplets"
    open "https://cloud.digitalocean.com/droplets" 2>/dev/null || xdg-open "https://cloud.digitalocean.com/droplets" 2>/dev/null
    ;;
  *)
    echo "Usage: genius <command> [agent]"
    echo ""
    echo "Commands:"
    echo "  status              Show all agent statuses"
    echo "  restart [agent]     Restart agent (jackie/bill/lucy/andrej/all)"
    echo "  logs [agent]        View recent logs"
    echo "  deploy              Pull latest code + restart all"
    echo "  reauth              Re-authenticate Claude (opens browser)"
    echo "  ssh                 SSH into the Droplet"
    echo "  console             Open DigitalOcean web console"
    ;;
esac
```

**Install on laptop:** `ln -s ~/GeniusTeam/scripts/genius.sh /usr/local/bin/genius`
**Set VPS IP:** `echo '1.2.3.4' > ~/.genius-vps-host`

Then: `genius status`, `genius restart jackie`, `genius logs bill`, `genius deploy`, `genius reauth`.

## Implementation Order

```mermaid
graph TD
    A[1. Create setup.sh] --> B[2. Create reauth.sh + genius.sh]
    B --> C[3. Path updates: /home/node -> /home/genius]
    C --> D[4. Rewrite agent-watchdog.yml]
    D --> E[5. Update career-checkin.yml paths]
    E --> F[6. Single PR with all changes]
```

All changes go in one PR because they're logically coupled: the path changes match the server setup.sh expects, and the watchdog rewrite targets the same new server.

### Step 1: Create new files

- `setup.sh` — Droplet bootstrap (user creation, deps, repos, worktrees, plugin sync, systemd units, unattended-upgrades)
- `scripts/reauth.sh` — Claude re-authentication from laptop
- `scripts/genius.sh` — Management CLI wrapper

### Step 2: Update all `/home/node` to `/home/genius` paths

Use `sed -i 's|/home/node|/home/genius|g'` on the 17 functional files listed above. `/home/node` is unambiguous, no false positives possible.

### Step 3: Rewrite `.github/workflows/agent-watchdog.yml`

Replace the entire file with the simplified SSH + systemctl version above. No more Agent Computer API calls, no ephemeral certs.

### Step 4: Update `.github/workflows/career-checkin.yml`

Change `/home/node/lily-memory` to `/home/genius/lily-memory` in the Discord message on line 24.

### Step 5: Open PR

## Verification

After the PR merges and the Droplet is provisioned:

1. **Server provisioned:** SSH into Droplet as genius, run `setup.sh`, complete Claude OAuth
2. **Agents respond:** @mention each agent on Discord, verify response within 60s
3. **Auto-restart works:** `sudo systemctl kill -s SIGKILL genius-builder`, verify it comes back within 30s
4. **Boot persistence:** `sudo reboot`, verify all 4 agents come back
5. **Watchdog works:** Trigger `agent-watchdog.yml` manually from GitHub Actions
6. **Git operations:** Ask an agent to `git pull` and verify it works
7. **Logs clean:** `journalctl -u genius-builder --since "10 minutes ago"` shows no errors
8. **Career check-in:** Trigger `career-checkin.yml` manually, verify Jackie responds

## Phase 2: Dashboard + Desktop + Browser (Post-Migration)

Not part of this PR. Can be added any time after Phase 1 is stable. Each sub-phase is independent.

### Phase 2a: Web Dashboard (Agent Status + Management)

A web interface on the Droplet that shows agent status, logs, and controls. Two approaches:

**Option A: Cockpit (zero-code, 5 minutes)**

[Cockpit](https://cockpit-project.org/) is a mature, Red Hat-maintained web console for Linux servers. Pre-built for exactly this.

```bash
sudo apt install -y cockpit
sudo systemctl enable --now cockpit.socket
```

Access at `https://droplet-ip:9090`. Gives you:
- All systemd services with start/stop/restart buttons (your 4 agents show up automatically)
- journalctl log viewer (filterable by service)
- CPU, RAM, disk metrics graphs
- Browser terminal (like Agent Computer's web terminal)
- User management

Secure by default (HTTPS, PAM auth). No code to write or maintain.

**Option B: Custom Genius Dashboard (more work, tailored UX)**

A lightweight web app (Bun + Hono or similar) that shows:
- Agent cards with name, nickname, avatar, status (green/red), uptime
- Recent logs per agent
- Restart/deploy buttons
- Discord activity feed (last message per agent)

This gives the Agent Computer "feel" but requires building and maintaining a small web app (~200-300 lines). Could be a fun project for Bill.

**Recommendation:** Start with Cockpit (5 minutes, zero maintenance). If the UX isn't enough, build the custom dashboard later on top of the same systemd data.

### Phase 2b: Desktop + Browser (Agent Browsing)

Enables agents to browse LinkedIn, review UI/UX, interact with web apps through computer use (screenshot + click).

**Setup (on the same Droplet, ~30 minutes):**

```bash
# Desktop environment + browser
sudo apt install -y xfce4 xfce4-goodies tigervnc-standalone-server chromium-browser

# noVNC for browser-based VNC access (no VNC client needed)
sudo apt install -y novnc websockify
```

**Components:**
1. **Xfce desktop** — lightweight Linux desktop environment (~200 MB RAM)
2. **TigerVNC** — VNC server, runs as systemd service
3. **noVNC** — browser-based VNC client. Access the desktop at `https://droplet-ip:6080/vnc.html`. No software to install on your laptop.
4. **Chromium** — browser for agents to use

**systemd services (created by a setup script):**

```ini
# /etc/systemd/system/genius-vnc.service
[Unit]
Description=VNC Server for Agent Browsing
After=network.target

[Service]
Type=simple
User=genius
ExecStart=/usr/bin/vncserver :1 -geometry 1280x800 -depth 24 -localhost no -fg
ExecStop=/usr/bin/vncserver -kill :1
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

```ini
# /etc/systemd/system/genius-novnc.service
[Unit]
Description=noVNC Web Client
After=genius-vnc.service

[Service]
Type=simple
ExecStart=/usr/bin/websockify --web /usr/share/novnc 6080 localhost:5901
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

**How agents use the browser:**
- Claude Code's computer use MCP tool connects to the VNC display
- Agent takes screenshots, identifies UI elements, clicks/types
- Same mechanism as Agent Computer's desktop mode, just self-hosted

**`genius` CLI additions:**
```bash
genius vnc       # Open noVNC in browser: https://droplet-ip:6080/vnc.html
genius desktop   # Alias for vnc
```

**Resource usage:** Xfce + Chromium + VNC adds ~1-2 GB RAM. The 8 GB Droplet has plenty of headroom (4 agents use ~2-3 GB total).

### Phase 2c: Voice Chat (Jackie's Phone Calls)

Jackie's voice service (Twilio + OpenAI Realtime API) is already set up in Phase 1 via systemd services (`genius-product-voice.service` + `genius-product-ngrok.service`). This section covers what happens under the hood and how to manage it.

**How it works on DO (identical to Agent Computer):**

```
Lily's phone ←→ Twilio ←→ ngrok HTTPS tunnel ←→ localhost:3334 (voice service on Droplet)
                                                       ↓
                                                OpenAI Realtime API (WebSocket)
                                                       ↓
                                                Voice Jackie (responds, saves transcripts)
```

The voice service (`genius-product/voice-service/`) doesn't depend on Agent Computer at all. It needs:
1. A Node.js process serving port 3334 (systemd handles this)
2. A public HTTPS URL for Twilio webhooks (ngrok provides this, also systemd-managed)
3. Env vars: `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`, `OPENAI_API_KEY`, `NGROK_AUTH_TOKEN`, `PUBLIC_URL`

All of these are already in Jackie's `.env` and the systemd services from Phase 1. No additional setup needed.

**`genius` CLI voice commands:**
```bash
genius voice status    # Check if voice service + ngrok are running
genius voice restart   # Restart voice service
genius voice logs      # View voice service logs
```

### Phase 2d: HTTPS Port Publishing (Optional)

If agents need to serve web apps over HTTPS beyond the voice service:

**Option A: ngrok (already in use for voice service)**
- `genius publish 3334` creates ngrok tunnel, shows HTTPS URL
- Fast, zero config, but costs money for custom domains

**Option B: Caddy reverse proxy (free, self-hosted)**
- Point a domain at the Droplet (e.g., `genius.lilyzhng.dev`)
- Caddy auto-provisions Let's Encrypt certs
- `genius.lilyzhng.dev/voice` -> localhost:3334
- Free, permanent, but requires a domain

### Phase 2 Summary

| Feature | Effort | Equivalent to |
|---------|--------|---------------|
| Cockpit dashboard | 5 min setup | Agent Computer dashboard |
| Custom dashboard | 2-4 hours to build | Agent Computer dashboard (prettier) |
| VNC + noVNC | 30 min setup | `computer open --vnc` |
| Agent browsing | VNC + MCP config | Agent Computer desktop mode |
| Voice chat | Already in Phase 1 | Same architecture, just self-hosted |
| HTTPS publishing | 15 min (ngrok/Caddy) | `computer ports publish` |

All additive. None requires changing Phase 1 setup.

## Phase 3: Open-Source "Agent Team" Framework

Turn the Genius Team setup into a reusable framework that anyone can use to deploy their own always-on Claude Code agent team on any VPS. This is the productized version of what you've built.

### Vision

```
Today (bespoke):                    Phase 3 (framework):
========================           ========================
Hand-written CLAUDE.md              team.yaml config
Hardcoded paths in bash             agent-team CLI generates everything
Manual setup per agent              `agent-team deploy` does it all
One-off systemd files               Auto-generated from config
Your specific Discord setup         Any Discord server, any agents
```

### Core Abstraction: `team.yaml`

Everything about a team is declared in one config file:

```yaml
# team.yaml — defines your agent team
team:
  name: genius
  description: "Lily's AI team — 4 Claude Code agents coordinating via Discord"

server:
  user: genius
  home: /home/genius
  provider: digitalocean  # informational, setup works on any Ubuntu VPS

agents:
  - id: genius-builder
    nickname: Bill
    role: builder
    description: "Implementation agent. Ships working code."
    git_user: genius-builder
    git_email: lilyzen.ml@gmail.com
    discord_bot_token_env: BUILDER_BOT_TOKEN
    worktree: true
    claude_md: genius-builder/CLAUDE.md  # path to agent's instructions

  - id: genius-growth
    nickname: Lucy
    role: growth
    description: "Content + tribe building."
    git_user: genius-growth
    git_email: lilyzhng.ai+genius-lucy@gmail.com
    discord_bot_token_env: GROWTH_BOT_TOKEN
    worktree: true
    claude_md: genius-growth/CLAUDE.md

  - id: genius-researcher
    nickname: Andrej
    role: researcher
    description: "Deep research and data analysis."
    git_user: genius-researcher
    git_email: lilyzhng.ai+genius-andrej@gmail.com
    discord_bot_token_env: RESEARCHER_BOT_TOKEN
    worktree: true
    claude_md: genius-researcher/CLAUDE.md

  - id: genius-product
    nickname: Jackie
    role: product
    description: "Product lead, career guardian angel."
    git_user: genius-product
    git_email: lilyzhng.ai+genius-jackie@gmail.com
    discord_bot_token_env: PRODUCT_BOT_TOKEN
    worktree: true
    claude_md: genius-product/CLAUDE.md
    services:
      - name: voice
        command: "node dist/index.js"
        working_dir: voice-service
        port: 3334
      - name: ngrok
        command: "ngrok http 3334 --domain=$NGROK_DOMAIN"
        depends_on: voice

discord:
  plugin: "discord@claude-plugins-official"
  fork_sync_script: scripts/sync-discord-plugin.sh
  shared_access_json: true  # all agents share one access.json

repos:
  - url: git@github.com:lilyzhng/GeniusTeam.git
    path: ~/GeniusTeam
    main: true  # this is the team repo
  - url: git@github.com:lilyzhng/lily-memory.git
    path: ~/lily-memory
    deploy_key: ~/.ssh/vault_deploy_key

monitoring:
  watchdog:
    enabled: true
    interval_minutes: 30
  dashboard:
    enabled: true
    type: cockpit  # or "custom"
```

### CLI: `agent-team`

A single CLI tool that reads `team.yaml` and manages the full lifecycle:

```bash
# Initial setup (run on a fresh VPS)
agent-team init                    # Interactive: create team.yaml from prompts
agent-team deploy                  # Full server setup from team.yaml
agent-team deploy --agent builder  # Deploy/redeploy one agent

# Day-to-day management (run from laptop)
agent-team status                  # Show all agents' status
agent-team restart [agent]         # Restart agent by nickname or id
agent-team logs [agent]            # View recent logs
agent-team deploy-code             # git pull + restart all
agent-team reauth                  # Browser OAuth + push token to server

# Team management
agent-team add-agent               # Interactive: add a new agent to team.yaml + deploy
agent-team remove-agent <name>     # Remove agent (stop service, clean up)
agent-team scale                   # Show resource usage, suggest VPS size

# Features (Phase 2 features as CLI commands)
agent-team dashboard               # Open web dashboard
agent-team vnc                     # Open browser-based VNC desktop
agent-team publish <port>          # Publish port over HTTPS
```

### Architecture

```
agent-team CLI (runs on laptop OR server)
    │
    ├── team.yaml (declarative config)
    │
    ├── generators/
    │   ├── systemd.ts      → generates .service files from team.yaml
    │   ├── setup.ts        → generates setup.sh from team.yaml
    │   ├── watchdog.ts     → generates GitHub Actions workflow
    │   ├── claude-md.ts    → generates/updates path references in CLAUDE.md
    │   └── worktrees.ts    → generates worktree setup script
    │
    ├── commands/
    │   ├── init.ts         → interactive team.yaml creation
    │   ├── deploy.ts       → full server provisioning
    │   ├── status.ts       → agent health checks
    │   ├── restart.ts      → service management
    │   ├── logs.ts         → journalctl wrapper
    │   ├── reauth.ts       → Claude OAuth + token transfer
    │   └── add-agent.ts    → add agent to running team
    │
    └── templates/
        ├── systemd.service.hbs   → systemd unit template
        ├── launch-bg.sh.hbs      → launch script template
        ├── setup.sh.hbs          → server setup template
        └── watchdog.yml.hbs      → GitHub Actions template
```

### What Gets Generated

From `team.yaml`, `agent-team deploy` generates:

| Generated File | Source |
|---|---|
| `/etc/systemd/system/<agent>.service` (per agent) | `team.yaml` agents + systemd template |
| `<agent>/launch-bg.sh` (per agent) | `team.yaml` agents + launch template |
| `scripts/setup-worktrees.sh` | `team.yaml` agents + repos |
| `.github/workflows/agent-watchdog.yml` | `team.yaml` monitoring config |
| Path references in all CLAUDE.md files | `team.yaml` server.home |

### Implementation Plan for Phase 3

**Phase 3a: Extract config from current setup (~1 day)**
- Write `team.yaml` for the current Genius Team setup
- Refactor `setup.sh` to read from `team.yaml` instead of hardcoded values
- Verify: `agent-team deploy` produces identical setup to current `setup.sh`

**Phase 3b: Build the CLI (~2-3 days)**
- Build with Bun (already a dependency)
- Implement core commands: `init`, `deploy`, `status`, `restart`, `logs`, `reauth`
- Publish to npm: `npm install -g agent-team` (or `bunx agent-team`)

**Phase 3c: Templates + Init wizard (~1-2 days)**
- `agent-team init` walks through creating a team:
  - "What's your team name?"
  - "How many agents?"
  - "Agent 1 name/role?"
  - "Discord bot token for agent 1?"
  - Generates team.yaml + starter CLAUDE.md files
- GitHub template repo: `github.com/lilyzhng/agent-team-template`

**Phase 3d: Documentation + Launch (~1 day)**
- README with quickstart: "Deploy your own Claude Code agent team in 5 minutes"
- Blog post / Twitter thread showing the setup
- Lucy (Genius Growth) handles distribution

### What Makes This Different from Agent Computer

| | Agent Computer | agent-team |
|---|---|---|
| Infrastructure | Their Firecracker VMs | Your VPS (DO, Hetzner, AWS, anything) |
| Pricing | $180-484/month | $48-58/month (your VPS cost) |
| Vendor lock-in | Yes (their API, their platform) | No (standard Linux + systemd) |
| Open source | Partially (they're open-sourcing infra) | Fully open source |
| Agent runtime | Rivet/sandbox-agent (proprietary) | Claude Code CLI + systemd (standard) |
| Dashboard | Proprietary | Cockpit (open source) or custom |
| CLI | `computer` (proprietary) | `agent-team` (open source) |
| Multi-agent support | Multiple VMs | Config-driven, any number |
| Community | Small startup | Open source community |

### Target Audience

1. **Indie hackers** who want an AI team (researcher + builder + growth) for their project
2. **Small companies** who want always-on Claude Code agents for CI, monitoring, customer support
3. **AI researchers** who want multiple agents collaborating on experiments
4. **Anyone leaving Agent Computer** (they're pivoting, users will need alternatives)

### Naming Ideas

- `agent-team` — clear, descriptive
- `claude-team` — ties to Claude ecosystem (might have trademark issues)
- `hive` — short, memorable, "hive mind" metaphor
- `colony` — similar vibe
- `crew` — simple, like "AI crew"

## Implementation Log (2026-04-18)

Migration executed in one session. Key learnings and gotchas captured below.

### Provisioning Issues

1. **apt lock on fresh Droplet.** Ubuntu 24.04 runs `unattended-upgrades` on first boot, which holds the dpkg lock. `setup.sh` failed twice with `Could not get lock /var/lib/apt/lists/lock`. Fix: wait for the lock to release with `fuser` before running `apt-get`.

2. **Private repo clone fails over HTTPS in headless mode.** `git clone https://github.com/...` prompts for credentials, which fails non-interactively. Fix: generate an SSH key on the Droplet (`ssh-keygen -t ed25519`), add it to GitHub via `gh ssh-key add`, then clone via SSH (`git@github.com:...`).

3. **SSH connection refused on fresh Droplet.** Droplet boots but SSH takes 10-15 seconds to become available. Fix: retry with a delay.

### Discord Plugin: Bot-to-Bot Communication Bug

**Symptom:** Agents respond when Lily tags them, but ignore messages from other agents (e.g., Jackie tags Bill, Bill never sees it).

**Root cause:** The forked Discord plugin has two separate access control layers:
- `trustedBots` array (line 983): checked when `msg.author.bot` is true. If the sender's bot ID is in this list, the message passes the bot filter.
- `groups["*"].allowFrom` array (line 296, inside the `gate()` function): checked for channel messages. If the sender ID is not in this list, the message is dropped.

Jackie's bot ID (`1477895765698547844`) was in `trustedBots` but **not** in `groups["*"].allowFrom`. So her messages passed the bot filter but got silently dropped by the channel gate. The other three bots happened to be in both lists already.

**Fix (immediate):** Ran jq to merge `trustedBots` into both `allowFrom` and `groups["*"].allowFrom` in `access.json` on the Droplet.

**Fix (permanent):** Added a reconciliation step to `scripts/sync-discord-plugin.sh` that merges `trustedBots` into `allowFrom` lists on every agent startup. This matches the logic that already existed in `startup-all.sh` but wasn't part of the systemd flow.

### Voice Service (Jackie Voice)

The voice service (`genius-product/voice-service/`) runs as two systemd services:
- `genius-product-voice.service`: Node.js server on port 3334
- `genius-product-ngrok.service`: ngrok tunnel for Twilio webhooks

Both are enabled and running on the Droplet. The voice service paths were updated from `/home/node` to `/home/genius` in `config.ts` and `media-stream.ts` as part of the path migration.

**Required env vars in Jackie's `.env`:**

| Var | Source | Notes |
|-----|--------|-------|
| `TWILIO_ACCOUNT_SID` | Twilio dashboard | Was in Builder's .env, copied to Jackie's |
| `TWILIO_AUTH_TOKEN` | Twilio dashboard | Same |
| `TWILIO_PHONE_NUMBER` | Twilio dashboard | Same |
| `LILY_PHONE_NUMBER` | Lily's personal number | Same |
| `OPENAI_API_KEY` | OpenAI | Already in Jackie's .env |
| `NGROK_AUTH_TOKEN` | ngrok dashboard | Was in Builder's .env, copied to Jackie's |
| `PORT` | Self-set | `3334` |
| `PUBLIC_URL` | ngrok tunnel URL | Changes on every ngrok restart (free tier) |
| `CALL_API_SECRET` | Self-set | Bearer token protecting the outbound call API. Defaults to empty string if not set. |

**Gotchas encountered:**

1. **systemd doesn't load nvm.** The voice service `ExecStart` used `node dist/index.js` but systemd doesn't source `.bashrc`/nvm. Fix: use the full path `/home/genius/.nvm/versions/node/v22.22.2/bin/node dist/index.js`.

2. **Missing newline in .env.** When appending keys with `echo ... >> .env`, the last line of the existing file had no trailing newline, so the first appended key got concatenated onto the previous line (e.g., `...QA4CTWILIO_ACCOUNT_SID=...`). Fix: `sed` to insert the newline. Always ensure `.env` files end with a newline.

3. **ngrok free tier URL changes on restart.** The `PUBLIC_URL` in `.env` becomes stale after any ngrok restart. The Twilio webhook URL also needs updating in the Twilio console. To avoid this, reserve a static ngrok domain ($5/month) or switch to Caddy with a real domain.

4. **Voice service needed `npm install` + `npm run build`.** The `dist/` folder doesn't exist in the repo (gitignored). Must build on the Droplet after cloning.

5. **Env vars were scattered across agents.** The Twilio/ngrok keys were in Builder's `.env`, not Jackie's. The Sesame vault didn't have them either. When setting up voice, had to grep across all `.env` files to find them.

### Phase 2: Dashboard + Desktop (Implementation)

**Phase 2a: Cockpit (web dashboard)**

Installed via `sudo apt-get install -y cockpit && sudo systemctl enable --now cockpit.socket`. Available at `https://143.198.176.124:9090`. Login with the `genius` user credentials. Shows all systemd services (agents, VNC, voice), journalctl logs, CPU/RAM/disk metrics, and a browser terminal.

**Phase 2b: VNC + noVNC (agent desktop + browsing)**

Installed: xfce4, xfce4-goodies, tigervnc-standalone-server, chromium-browser, novnc, websockify, dbus-x11.

Two systemd services:
- `genius-vnc.service`: TigerVNC server on display :1 (port 5901), 1280x800, Xfce desktop
- `genius-novnc.service`: websockify bridge exposing VNC at `http://143.198.176.124:6080/vnc.html`

**Gotcha: "Unable to connect to settings server" dialog.** On first Xfce launch over VNC, `xfce4-settings-daemon` fails because dbus isn't running. Fix: install `dbus-x11` package and add `eval "$(dbus-launch --sh-syntax)"` to `~/.vnc/xstartup` before `startxfce4`.

VNC password: set via `vncpasswd -f` (separate from the system user password).

**`genius` CLI additions:**
- `genius dashboard` opens Cockpit (port 9090)
- `genius vnc` / `genius desktop` opens noVNC (port 6080)

### Claude Auth

Claude Code on the Droplet uses browser OAuth (Claude Max subscription), not API keys. Auth flow:
1. SSH into Droplet as `genius`
2. Run `claude`, follow the URL to authenticate in browser
3. Auth token stored at `~/.claude.json` and `~/.claude/credentials/`

When auth expires, run `genius reauth` from laptop. This runs `claude login` locally, copies the token via scp, and restarts all agents.

Important settings pre-configured by setup.sh:
- `skipDangerousModePermissionPrompt: true` in `~/.claude/settings.json`
- `hasTrustDialogAccepted: true` for each agent directory in `~/.claude.json`

### Final State

| Component | Status |
|-----------|--------|
| Droplet (`genius-team`, 143.198.176.124, nyc1) | Running |
| genius-builder | Active (systemd) |
| genius-growth | Active (systemd) |
| genius-researcher | Active (systemd) |
| genius-product | Active (systemd) |
| Discord plugin (forked, patched) | Connected, bot-to-bot working |
| access.json | Deployed, trustedBots reconciled |
| GitHub secrets (VPS_SSH_KEY, VPS_HOST) | Set |
| Watchdog workflow | Passing (manual trigger verified) |
| `genius` CLI | Installed locally, working |
| Cockpit dashboard (port 9090) | Active, login: genius |
| noVNC desktop (port 6080) | Active, Xfce + Chromium |
| Voice service (port 3334) | Active |
| ngrok tunnel | Active (free tier, URL changes on restart) |

### GitHub Secrets

| Secret | Value | Notes |
|--------|-------|-------|
| `VPS_SSH_KEY` | Private key from `~/.ssh/agent_computer_watchdog` | Same key, reused from Agent Computer |
| `VPS_HOST` | `143.198.176.124` | Droplet IP |
| `AGENT_COMPUTER_SSH_KEY` | (legacy) | Can be removed after confirming cutover |
| `AGENT_COMPUTER_API_KEY` | (legacy) | Can be removed |

### Phase 2a (continued): Custom Status Dashboard (port 8080)

Built a custom agent status dashboard as a Bun server at `http://143.198.176.124:8080`, running as `genius-dashboard.service`. This replaced Cockpit as the primary agent monitoring UI (Cockpit still runs on port 9090 for system-level ops).

**Design iterations (key learnings about Lily's UI preferences):**
1. Editorial cream with serif fonts, per-agent colors, emoji avatars. Rejected: "too much space", "why this green thing."
2. 2x2 dark grid with 4 agent colors, emojis, "LIVE" pills, pastel cards. Rejected: "most AI slop scene I have ever seen. Too many emojis. Too many colors."
3. Monospace dark theme with colored GIT/DISC text badges. Rejected: "too many colors."
4. Final: monospace, light theme (#FAFAFA), single column, monochrome GitHub/Discord SVG icons, green "operational" text. Accepted.

**Design principles that emerged:** No emojis. No multiple accent colors. Monospace font. Light background. Monochrome icons. Minimal styling. Let data speak. Show status as text ("operational") not decorative elements (colored dots).

**Technical implementation:**
- Bun server with inline HTML/CSS (single file, ~500 lines)
- systemd health checks every 5 minutes, stored to `data/health/history.json`
- 30-day uptime bars per agent (color-coded: green/orange/red/gray)
- Per-agent metrics: uptime duration, last active, memory usage
- Discord activity: fetches all guild text channels + active threads via Bot API, refreshes every 2 minutes
- Git activity: reads from worktrees at `/home/genius/worktrees-gt/{agent-id}`
- Merged activity feed (Discord + git), sorted by time, top 3 per agent
- Auto-refresh every 60 seconds via meta tag

**Discord channel monitoring:**
- Initially hardcoded 4 channels. Missed activity in other channels and threads.
- Changed to dynamically fetch all guild text channels on startup via `/guilds/{guild_id}/channels` API.
- Added thread monitoring via `/guilds/{guild_id}/threads/active` API (parallel fetch, limited to 10 threads, 10 messages each).
- This caught Jackie's career check-in which was posted in a #daily-digest thread.
- Thread fetching had to be parallel (Promise.all) to avoid blocking startup.

**Bot user ID mappings (discovered via `/users/@me` API):**
| Agent | Bot User ID |
|-------|-------------|
| genius-builder (Bill) | 1484381532201156658 |
| genius-growth (Lucy) | 1484459231624302673 |
| genius-researcher (Andrej) | 1485446312798457866 |
| genius-product (Jackie) | 1477895765698547844 |

SofaGenius Discord Guild ID: `1484384941641957460`

### Observer Pattern: Lucy Compiles Dashboard Status

**Problem:** Raw Discord messages shown on the dashboard were too verbose (heartbeat responses, auto-save messages, full paragraphs). Dashboard truncated at 120 chars but still noisy.

**Solution:** Lucy (genius-growth) acts as the observer agent. During her existing hourly heartbeat check, she compiles concise activity summaries for all 4 agents and writes to `~/GeniusTeam/data/compiled-status.json`.

**Why not other approaches:**
- Smarter text parsing in the dashboard: treats symptom, not cause. Raw messages will always be verbose.
- Teaching agents to write shorter heartbeats: hardcoding conciseness constraints on agents, fragile.
- LLM API summarizer: adds cost, latency, external dependency.
- New 5th observer agent: extra Claude Max seat cost, unnecessary infrastructure.
- Lucy is the natural fit because she already observes the whole team for daily summaries. This is a small extension of her existing workflow, not a new responsibility.

**Implementation:**
1. Added step 5 to Lucy's "On Heartbeat" section in `genius-growth/CLAUDE.md`
2. Lucy writes JSON with `{"text": "...", "source": "git"|"discord"}` per activity entry
3. Dashboard reads the file, uses compiled status if fresh (<2 hours), falls back to raw messages
4. git/discord source icons preserved (user rejected a version without icons)

**Compiled status format:**
```json
{
  "compiled_at": 1713484200000,
  "agents": {
    "genius-builder": [
      {"text": "Shipped thread monitoring for dashboard", "source": "git"},
      {"text": "Fixed parallel fetch bug", "source": "git"}
    ]
  }
}
```

**Connection to Nightcap:** This is the lightweight, continuous version of the Nightcap concept (nightly deep compile at 10pm PT). Same observer pattern, different granularity. Lucy compiles status every heartbeat (hourly) for the dashboard, and could do a deeper daily digest at night.

**Verified end-to-end:** Messaged Lucy on Discord, she read her updated CLAUDE.md, compiled the status, wrote the JSON file, dashboard picked it up and displayed concise activity lines with git/discord icons.

### Dashboard Files

| File | Location | Purpose |
|------|----------|---------|
| `agent-team/src/dashboard/server.ts` | Repo | Dashboard source |
| `/etc/systemd/system/genius-dashboard.service` | Droplet | systemd unit |
| `/home/genius/GeniusTeam/data/health/history.json` | Droplet | 30-day uptime history |
| `/home/genius/GeniusTeam/data/compiled-status.json` | Droplet | Lucy's compiled activity (written during heartbeat) |

`genius` CLI additions:
- `genius health` opens `http://{VPS_HOST}:8080`
- `genius dashboard` opens Cockpit at `https://{VPS_HOST}:9090`

## Rollback

- Before cutover: delete the Droplet, revert the PR, agents are still on Agent Computer
- After cutover: `git revert` the watchdog change, re-run `startup-all.sh` on Agent Computer if SSH recovers

## Cost

| Item | Monthly |
|------|---------|
| DO Droplet (Basic 4GB, 2 vCPU) | $24 |
| Automated backups | $5 |
| **Total** | **~$29** |

Down from ~$58/month on the first Droplet (s-4vcpu-8gb), and from $180-484/month on Agent Computer's new pricing.

## Downsizing Migration (2026-04-18)

Migrated from `genius-team` (s-4vcpu-8gb, $48+$10 backups = $58/month) to `genius-team-v2` (s-2vcpu-4gb, $24+$5 backups = ~$29/month). The original Droplet was massively over-provisioned: 2.2GB of 7.8GB RAM used (28%), 7.1GB of 154GB disk used (0.5%).

**New Droplet:** `genius-team-v2` at `159.223.130.34` (nyc1, s-2vcpu-4gb)

**Migration method:** rsync from old to new (faster than re-running setup.sh).

1. Created new Droplet via `doctl compute droplet create`
2. Created `genius` user with sudo + SSH keys
3. `rsync -az` from old `/home/genius/` to new (7031 files, excludes .cache and node_modules)
4. Reinstalled Node 22 via nvm (npm/node symlinks broke because rsync excluded node_modules)
5. Reinstalled Bun (excluded during rsync)
6. Installed Claude Code CLI via npm
7. Copied systemd service files via tar relay (old -> local -> new)
8. Created `/etc/genius-team/shared.env` for PATH
9. Stopped agents on old Droplet, started on new with 15s delays
10. Updated GitHub secret `VPS_HOST` to new IP
11. Updated `~/.genius-vps-host` for genius CLI
12. Destroyed old Droplet

**Gotchas:**

1. **rsync excludes break symlinks.** Excluding `node_modules` meant npm, claude, and other globally installed packages had broken symlinks (they point to `../lib/node_modules/...` which didn't exist). Fix: `nvm uninstall 22 && nvm install 22` to get a clean node installation, then `npm install -g @anthropic-ai/claude-code`.

2. **nvm not in PATH for non-login SSH.** `ssh user@host 'npm --version'` fails because nvm is sourced in `.bashrc` which isn't loaded for non-login, non-interactive shells. Fix: use full paths (`$HOME/.nvm/versions/node/v22.22.2/bin/node`) or `export PATH=...` prefix.

3. **Vercel dashboard (genius-agents.vercel.app) returned 502 after migration.** The Vercel deployment had a serverless `/api/status` function that proxied to the old Droplet IP. No env vars were used, so the IP was baked into the deployment. Fix: created `api/status.js` serverless function pointing to new IP + `public/index.html` static frontend, redeployed with `vercel --prod`.

4. **Claude auth transferred cleanly.** `.claude.json` and `.claude/` directory rsync'd without issues. No re-authentication needed.

5. **apt lock on fresh Droplet (again).** Same issue as the first migration. Ubuntu 24.04 runs `unattended-upgrades` on first boot. Fix: wait for the lock with `while fuser /var/lib/dpkg/lock-frontend; do sleep 5; done`.

**Resource usage on new Droplet (post-migration):**
- RAM: 1.4GB of 3.8GB (37%), healthy headroom
- All 4 agents + dashboard service: active
- Disk: <1GB used of 80GB

**Files updated:**
- `shared_memory/projects/project_digitalocean_migration.md`: new IP and plan
- `~/.genius-vps-host`: new IP
- GitHub secret `VPS_HOST`: new IP
- `agent-team/api/status.js`: new serverless proxy to new IP
- `agent-team/public/index.html`: static dashboard frontend
- `agent-team/vercel.json`: Vercel build config

6. **Voice service not started after migration.** Only 4 agent services + dashboard were enabled/started during the downsizing migration. `genius-product-voice.service` and `genius-product-ngrok.service` were copied but never enabled. Additional issues on the new Droplet: no `.env` in voice-service/ (gitignored, wasn't committed), ngrok binary not installed, and node_modules not installed (also gitignored). Fix: installed ngrok v3 from Equinox, created voice-service `.env` from agent-level env vars (added `CALL_API_SECRET`), ran `npm install`, then `systemctl enable && start` both services. Also added `CALL_API_SECRET` to Jackie's agent `.env` so she can trigger outbound calls. The ngrok paid subdomain (`multidigitate-emmaline-heteronomously.ngrok-free.dev`) remained the same, so no Twilio webhook URL update was needed.