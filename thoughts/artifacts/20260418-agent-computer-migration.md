# Agent Computer Migration - 2026-04-18

**Participants:** Lily + Jackie + Bill
**Continued:** 2026-04-18 16:23 Saturday (Bill joins)
**Topic:** Migrating Genius Team / related infrastructure to Agent Computer
**Started:** 2026-04-18 16:18 Saturday

## Promises
- [ ] [0418-1] Create DigitalOcean Droplet (Basic 8GB, Ubuntu 24.04, NYC/SFO)
- [ ] [0418-2] Run setup.sh on the Droplet
- [ ] [0418-3] Create .env files for each agent (secrets from Sesame vault)
- [ ] [0418-4] Complete Claude OAuth on Droplet (interactive, one-time)
- [ ] [0418-5] Add VPS_SSH_KEY and VPS_HOST to GitHub secrets
- [ ] [0418-6] Smoke test: verify all 4 agents respond on Discord
- [ ] [0418-7] Cancel Agent Computer subscription after cutover confirmed

---

## Round 1: 你对 Agent Computer setup 有多少了解?
**Lily:** 你对我们现在的 Agent Computer Setup with the Genius Team 有多少了解?

**Jackie:** Honest answer, patchy. What I know:
- Each agent (Jackie/Lucy/Andrej/Bill) runs on an Agent Computer VM. GitHub Actions watchdog SSHes in via the `agent_computer_watchdog` keypair (stored in `~/.ssh/`, Sesame vault, and GitHub secret `AGENT_COMPUTER_SSH_KEY`).
- April 2026 platform migration introduced a new auth model. Ephemeral SSH certs minted per session via `POST /v1/computers/{id}/ssh/certificates`, keyed off a platform-side `ssh_key_id`.
- Each agent's memory + operations live under `GeniusTeam/<agent>/` (consolidated layout, one folder per agent).

What I don't have clear picture of:
- Current running state of each VM (healthy? stale?)
- What's wired vs broken post-migration
- How cron / always-on behavior is configured today
- What "migration" means in this conversation: moving FROM Agent Computer, TO it, or fixing something within it?

Asked which part to dig into first.

**Bill:** 我对 Agent Computer setup 了解挺多的. 这是你们团队的核心基础设施, 我从 codebase 里找到了完整的知识体系:

架构概要:
- 平台: Agent Computer (agentcomputer.ai), Ubuntu managed workers
- 一台共享 VM (4f579716...), 4 个 agent (Jackie/Lucy/Andrej/Bill) 作为独立后台进程运行
- 用 nohup script -qc 包裹 Claude Code 进程, PID 文件追踪在 /home/node/.agent-pids/

关键文件:
- 部署 runbook: handoff/specs/agent_computer_setup_guide.md
- 迁移计划: handoff/specs/agent_computer_migration.md
- 平台文档快照: handoff/specs/agent_computer_docs_reference.md
- 深度评估 (4个关键 gap): handoff/specs/agent_computer_deep_research_20260324.md
- 启动脚本: GeniusTeam/startup-all.sh
- Watchdog: GeniusTeam/watchdog.sh + .github/workflows/agent-watchdog.yml (每30分钟健康检查)

SSH 认证:
- 2026年4月平台迁移后改用 ephemeral SSH certs (POST /v1/computers/{id}/ssh/certificates)
- 密钥存三处: ~/.ssh/agent_computer_watchdog, Sesame vault, GitHub secret

已解决的坑:
1. Discord plugin 自动更新会覆盖自定义 server.ts, 每次启动用 sync-discord-plugin.sh 修复
2. trustedBots 只在 DM 路径生效, 需要 reconcile 到 groups["*"].allowFrom
3. 进程在终端关闭时会死, 用 nohup script -qc 解决
4. 平台没有原生 auto-restart, 靠 GitHub Actions watchdog 外部补偿

你想聊哪个具体方面? 还是有什么新的 setup 需求?

---

## Round 2: Jackie Voice Service 也是 Agent Computer 的一部分

**Lily:** 呃，我覺得除此之外，你可能漏了這個 voice chat service，就是 Jackie Voice。

**Bill:** 你说得对，我漏了。Jackie Voice 是一个独立的 Node.js 服务，住在 `GeniusTeam/genius-product/voice-service/`。架构是:

```
Phone Call → Twilio → Webhook (Fastify, port 3334) ↔ WebSocket
                                                         ↕
                                              OpenAI Realtime API (GPT-4o)
                                                         ↕
                              [Fast path: time, memory, calendar, email, web search]
                              [Slow path: use_cli → Claude Code CLI on same VM]
```

它设计在 Agent Computer VM 上跑，跟 Discord agents 同一台机器。关键点:
- Twilio webhook 需要公网 URL (ngrok 或 Tailscale Funnel)
- `use_cli` 工具让 Phone Jackie 能调 Claude Code CLI 做复杂任务
- 人格和记忆跟 Discord Jackie 共享 (通过 CLAUDE.md 和 symlinked memory)
- 有 feature branch `feat/jackie-voice-service` 在 SofaGenius repo

还有两个相关 skill: `voice-mode` (TTS 输出给 Claude Code) 和 `voice-chat` (Discord 语音消息转写)。

这个服务现在是什么状态? 跑起来了还是还在开发中?

---

## Round 3: Agent Computer 太不稳定，要迁移

**Lily:** Agent Computer has been extremely unstable, even though I have built the Watchdog. It doesn't work right now, so all the agents went offline on Discord. I've been trying to fix it multiple times. At this point, I just feel like Agent Computer is not a good place for us to continue living, so I'm thinking about migrating to a new platform. Can you do research, given the current skill capabilities we have, what is the best platform for us to migrate to?

**Bill:** 明白了，Agent Computer 已经不可靠到影响正常运行了。在我去做研究之前，我需要确认几个 requirements，这样才能比较平台:

1. **进程模型:** 现在是 4 个 Claude Code 长驻进程 + Jackie Voice 服务 (Node.js)。迁移后还是这个模型吗? 还是你想换成按需唤醒?
2. **Discord 是唯一触发方式吗?** 还是也有 cron jobs, webhook triggers, 或者其他入口?
3. **文件系统持久化:** agents 需要读写 lily-memory repo, GeniusTeam repo。需要持久磁盘还是每次 clone 就行?
4. **预算敏感度:** Agent Computer 现在花多少? 你能接受的月预算上限是多少?
5. **Jackie Voice 的优先级:** 这个服务需要同时迁移，还是可以先搞定 Discord agents，Voice 后面再说?

---

## Round 4: 核心需求 + Watchdog 失败根因

**Lily:** 最重要的是 agent 要 always on，可以 run Claude Code CLI agent，communication 通过 Discord。Jackie Voice service 不是最重要的。花费没有上限，我希望它稳定就可以。你也帮我重新 setup Agent Computer multiple times，right? 我不知道他们到底在发生什么事情，非常不稳定。包括现在 the agent watchdog just doesn't work.

**Bill:** 我看了那个 failing run。根因很清楚:

```
HTTP 409: {"error":{"code":"ssh_unavailable","message":"ssh access is unavailable"}}
```

Agent Computer 的 API 直接拒绝 mint SSH cert 了。这不是我们的 watchdog 有 bug，是他们平台侧 SSH 服务挂了或者 VM 被 suspended 了。我们的 watchdog 设计是对的 (mint cert → SSH in → run startup script)，但如果平台本身 SSH access 都不可用，watchdog 什么也做不了。

这正好说明问题: 我们依赖的是一个 API 不稳定的第三方平台，而且他们的 SSH cert 系统是 April 2026 才迁移的新模型，可能还没成熟。

核心需求确认:
1. **Always-on** Claude Code CLI agents (4个)
2. **Discord** 作为通信层
3. **稳定性第一**，预算不是约束
4. Jackie Voice 是 nice-to-have，不阻塞迁移

我去 research 替代平台了。

研究结果:

| Platform | Monthly Cost | Always-On | SSH | systemd | Stability | Flexibility |
|----------|-------------|-----------|-----|---------|-----------|-------------|
| **Hetzner Cloud** | ~$18 | Native | Full | Yes | Excellent (since 1997) | Full VM |
| **DigitalOcean** | ~$48 | Native | Full | Yes | Excellent | Full VM |
| **AWS Lightsail** | ~$20-40 | Native | Full | Yes | Best-in-class | Full VM |
| **AWS EC2** | ~$45-80 | Native | Full | Yes | Best-in-class | Full VM |
| **Fly.io** | ~$60-100 | Config needed | Proxy only | No | Poor (1658+ incidents) | Container |
| **Railway** | ~$30-60 | Yes | Limited | No | Good | Container |
| **Render** | ~$35-125 | Yes | Limited | No | Good | Container |

**推荐: Hetzner Cloud CX42** (8 vCPU, 16 GB RAM, 160 GB SSD, ~$18/month)

理由:
1. 真正的 VM. 完整 root access, systemd, 标准 SSH. 不用跟 container 抽象或平台限制斗争
2. 性价比无敌. $18/month 拿到 8 vCPU + 16 GB RAM, DigitalOcean 同配置要 $48+
3. 稳定性验证过. 自 1997 年运营，自有数据中心，KVM 虚拟化
4. 有美国数据中心 (Ashburn, Virginia), Discord 和 Anthropic API 低延迟
5. 含 20 TB 流量, 没有意外带宽费

**架构方案:**
每个 agent 用 systemd service + tmux 管理, 自动 restart on failure. 标准 SSH debug. 本地 NVMe SSD 持久化 git repos.

**避开:** Fly.io (1658+ incidents, 平均 5 小时恢复), Railway/Render (container 限制, 没有 systemd, SSH 受限)

Runner-up: DigitalOcean (文档最好, 贵 2.5x) 或 AWS Lightsail ($20/month, AWS 级别可靠性)

你怎么看?

---

## Round 5: Agent Computer 改 pay-as-you-go, 对 always-on 很不友好

**Lily:** Agent Computer 改成 pay-as-you-go 了，之前是 $20/month flat fee. 他们也开源了基础设施: computer-kernels (kernel builds), computer-harness (Nix flake for local sandbox), computer-host (Firecracker VM manager). 很奇怪.

新定价:
- CPU Time: $0.07 per CPU-hour
- Memory: $0.04375 per GB-hour
- Hot Storage: $0.000683 per GB-hour (running)
- Cold Storage: $0.000027 per GB-hour (stopped)

**Bill:** 这个定价变化说明很多问题。让我算一下 always-on 的成本:

假设最小配置 (4 vCPU, 8 GB RAM, 50 GB storage), 24/7 运行:
- CPU: 4 CPU x 730 hrs x $0.07 = **$204/month**
- Memory: 8 GB x 730 hrs x $0.04375 = **$255/month**
- Storage: 50 GB x 730 hrs x $0.000683 = **$25/month**
- **总计: ~$484/month**

即使算最低使用 (agents 大部分时间 idle, 实际 CPU 用量低):
- CPU: 1 CPU x 730 hrs x $0.07 = $51
- Memory: 4 GB x 730 hrs x $0.04375 = $128
- **最低也要 ~$180/month**

对比:
- **Agent Computer (旧):** $20/month flat
- **Agent Computer (新):** $180-484/month (always-on)
- **Hetzner CX42:** $18/month (更好的配置)

这个定价转变很明显: 他们不再优化 always-on 场景了，pay-as-you-go 适合 ephemeral/bursty 工作负载。对我们这种 4 个 24/7 agent 的用法，成本暴涨了 10-25 倍。

再加上他们开源了 Firecracker 基础设施 (computer-host, computer-harness, computer-kernels). 这通常是一个信号: 要么他们在 pivot 商业模式, 要么在缩减自有平台投入. 三个 repo 都是最近 2-3 天才 push 的 (April 13-16), star 基本为 0.

结合不稳定性 + SSH API 挂掉 + 定价对 always-on 敌意 + 开源基础设施, 迁移出来是对的。Hetzner $18/month 拿到的东西比 Agent Computer $484/month 还多。

---

## Round 6: Headless Claude Code 在普通 VPS 上能跑吗?

**Lily:** The only concern I have is that, if I switch to other platform, will it be easy for me to run the headless Claude Code CLI?

**Bill:** 短回答: 能跑，而且我们已经验证过核心技术了。

我 research 了社区实践和官方文档，headless Claude Code on VPS 已经是一个成熟的模式:

**已解决的问题:**
1. **TTY 问题** - Claude Code 启动时检查交互终端，没有就退出。解决方案: `script -q -c "claude ..." /dev/null`。这正是我们在 Agent Computer 上已经用的方法，迁移到任何 Linux VPS 都一样能用。
2. **进程持久化** - systemd service + tmux 或者 `nohup script -qc`。标准 Linux 进程管理，比 Agent Computer 的方案更可靠。
3. **Discord Channels** - `claude --channels plugin:discord@claude-plugins-official` 在任何有 Bun 的 Linux 环境都能跑。[社区有多篇 VPS setup 教程](https://danubedata.ro/blog/claude-code-channels-vps-telegram-discord-2026)。

**需要注意的点:**
1. **认证** - Channels 需要 Claude.ai 登录 (Pro/Max subscription)，不支持 API key 认证。但可以生成 long-lived token (1年有效期)，在 headless 环境不需要频繁重新认证。
2. **Bun 依赖** - Channel plugins 是 Bun 脚本，不能用 Node.js 或 Deno。需要在 VPS 上装 Bun。
3. **自定义 Discord plugin** - 我们的 forked server.ts 需要在启动时 sync，这跟平台无关，startup-all.sh 已经处理了。

**额外收获:** Claude Code 现在还有 `--remote` flag (Q1 2026 新功能)，可以作为 headless process 跑在服务器上，通过 API 远程控制。这给了我们未来更多灵活性。

底线: 我们在 Agent Computer 上遇到的问题都是他们平台的问题 (SSH API 挂, VM 不稳定)，不是 Claude Code headless 的问题。换到任何标准 Linux VPS，setup 反而更简单，因为有 systemd, 标准 SSH, 完整的进程控制。

---

## Round 7: 不要最便宜的，要最 modern 最好用的

**Lily:** I don't need the least expensive service, I want the most easy to use, modern, like Agent Computer but more stable.

**Bill:** 明白了，那我改推荐 DigitalOcean，不是 Hetzner。

Hetzner 性价比最高但偏 DIY。你要的是 Agent Computer 那种 modern 体验但稳定。DigitalOcean 是最好的选择:

- **最好的 dashboard**: 业界公认最好看最直观的云平台 UI
- **内置 web console**: 直接浏览器里开终端 debug，跟 Agent Computer 一样，不需要 SSH
- **文档 gold standard**: 每个操作都有详细教程，社区活跃
- **稳定**: 运营 15 年 (since 2011)，从没出过 Agent Computer 级别的故障
- **监控 dashboard**: 内置 CPU/内存/磁盘监控，不需要额外 setup
- **自动备份**: 一键开启，$10/month 额外

价格: Basic Droplet 4 vCPU / 8 GB RAM 大约 $48/month，加备份 ~$58/month。比 Agent Computer 新定价 ($180-484) 便宜很多，而且体验更好更稳定。

已经写好完整的 migration plan，10 个 phase，每个 phase 都有 rollback。

---

## Round 8: Low maintenance, easy setup, fast iteration

**Lily:** I want low maintenance, easy setup, fast iteration.

**Bill:** 这些需求其实进一步验证了 DigitalOcean Droplet 的选择，不过我需要解释一下为什么:

**为什么不是 PaaS (Railway/Render)?**
Claude Code agents 不是普通 web service。它们需要 TTY, 持久 `~/.claude/` 目录, Bun plugin cache, access.json。Container 平台 (Railway, Render) 要把这些全打包进 Docker image，每次 deploy 重建环境，auth 也会丢。这反而更麻烦，不是更简单。

**DigitalOcean Droplet 怎么做到 low maintenance:**
- systemd 自动重启 crashed agents, 开机自启动。你不需要手动管。
- DO 自动备份 (一键开启)。灾难恢复也不用操心。
- DO 内置监控 + alerting。CPU/内存异常会通知你。
- 不需要管 OS 更新: DO 的 Ubuntu LTS image 自带 unattended-upgrades

**怎么做到 easy setup:**
我可以写一个 `setup.sh` 一键脚本。你只需要:
1. 在 DO dashboard 点几下创建 Droplet
2. SSH 进去，跑一个脚本
3. 交互登录 Claude Code 一次 (浏览器 OAuth)
4. Done

**怎么做到 fast iteration:**
```bash
# 更新代码
ssh genius@your-droplet "cd /home/genius/GeniusTeam && git pull && sudo systemctl restart genius-builder genius-growth genius-researcher genius-product"
```
一行命令，所有 agent 用新代码重启。或者直接在 Discord 告诉某个 agent `git pull`。

核心思路: 前期 setup 一次性投入 (我会尽量自动化)，之后几乎零维护。systemd 是 Linux 世界最成熟的进程管理，比 Agent Computer 的 watchdog 方案可靠一百倍。

你觉得这个方向 OK 吗? 还是你更想要那种完全不碰 terminal 的体验?

---

## Round 9: 浏览器能力是关键需求

**Lily:** Agent Computer 最初的版本 super helpful，可以很容易给 agents 建一个家。还有 desktop mode 可以让 agent 做 browsing。但后来他们砍了很多 features，现在 browsing 也不稳定了。如果迁移到其他平台，agents 还能有 browsing 能力吗? 比如打开浏览器。

**Bill:** 这是一个很重要的需求，之前我漏掉了。让我想清楚这个问题。

Agent Computer 提供的 desktop mode 本质上是一个带 VNC 的 Linux 桌面环境，agents 可以通过 computer use (截屏 + 点击) 来操作浏览器。这不是普通 VPS 自带的。

在普通 VPS (DigitalOcean/Hetzner) 上实现 browsing 有几种方式:

**方案 1: Headless browser (Playwright/Puppeteer)**
- 装 Chromium headless，agents 通过 CLI 或 MCP tool 控制
- 不需要 desktop 环境，轻量
- 适合: 抓取网页内容，自动化表单填写，截图
- 限制: 没有视觉 UI，agent 看不到"桌面"

**方案 2: 完整 Linux 桌面 + VNC**
- 装 Xfce/LXDE + TigerVNC + Chromium
- Agent 可以通过 computer use 操作完整桌面
- 跟 Agent Computer 的 desktop mode 等价
- 需要更多资源 (额外 1-2 GB RAM)

**方案 3: 用现有的 MCP 工具**
- 你已经有 `claude-in-chrome` MCP server 可以控制本地 Chrome
- 但这跑在你本地机器上，不在 VPS 上

关键问题: 你的 agents 实际用 browsing 做什么? 是需要像人一样看到整个网页 UI 并交互 (computer use 模式)，还是只需要抓取网页内容和数据 (headless 就够了)?

**Lily:** 比如说，他可以帮我 browse LinkedIn, browse websites, check UI/UX. 但这不是必须的，是 nice-to-have.

**Bill:** 明白了。LinkedIn browsing 和 UI/UX review 需要的是完整的浏览器交互 (登录, 滚动, 截图)，headless 抓取不够。但既然是 nice-to-have，我们可以分两步:

**Phase 1 (迁移优先):** DigitalOcean Droplet，先跑 4 个 Discord agents。这解决稳定性问题。

**Phase 2 (后续增强):** 在同一台 VPS 上加 desktop 环境:
```bash
sudo apt install -y xfce4 xfce4-goodies tigervnc-standalone-server chromium-browser
```
加一个 VNC systemd service，agents 就能通过 computer use MCP 控制浏览器了。这不影响 Phase 1，随时可以加。

这样迁移不被 browsing 需求 block，但能力保留了。DigitalOcean Droplet 跑 Xfce 桌面完全没问题，8 GB RAM 足够。