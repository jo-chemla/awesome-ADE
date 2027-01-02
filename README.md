# ADE Comparison Table

A comparison of agentic development environments. The daily section is an **activity-only GitHub leaderboard**; the feature matrix is static and foldable.

**[Live site →](https://jo-chemla.github.io/awesome-ADE/)**

**Table implementation:** Adapted from the [shadcn/ui Data Table](https://ui.shadcn.com/docs/components/data-table), powered by [TanStack Table](https://tanstack.com/table) v9 and modified for this project as a fully client-side implementation. Filters cover category, platforms, a log-scale stars range, last push and license; clicking a row opens a detail panel. A chart below the table shows each tool's GitHub stars over time, on a log or linear scale (`?scale=linear`), following the same filters; its data comes from [GitHub's star history endpoint](https://docs.github.com/rest/activity/starring) through the daily stats job. Filter and panel ideas follow [openstatus data-table-filters](https://data-table.openstatus.dev). Filters and expanded column groups are kept in the URL with [nuqs](https://nuqs.dev), so any view can be shared, e.g. `?os=windows,android&minStars=15000&expand=platform`.

Great resources:
- [andyrewlee/awesome-agent-orchestrators](https://github.com/andyrewlee/awesome-agent-orchestrators)
- [Picrew/awesome-agent-harness](https://github.com/Picrew/awesome-agent-harness)
- [Free cloud sandboxes for running an ADE remotely](#free-cloud-sandboxes-for-running-an-ade-remotely), with a link to the Sandbox bench benchmark

## GitHub activity leaderboard

The leaderboard is regenerated daily from the GitHub API and keeps historical snapshots in [`stats/stats-history.json`](./stats/stats-history.json). It includes only tools with a public GitHub repository.

<!-- DAILY_TABLE:START -->
## GitHub activity leaderboard — 2027-01-02

Ranked by GitHub stars. Activity fields are fetched daily from the GitHub API.

| # | Tool | ★ Stars | Contributors ≥20 | Contributors ≥100 | Last push |
| ---: | --- | ---: | ---: | ---: | --- |
| 1 | [Hermes Desktop](https://github.com/NousResearch/hermes-agent) | 278,930 | 182 | 41 | today |
| 2 | [OpenCode](https://github.com/anomalyco/opencode) | 238,838 | 44 | 26 | today |
| 3 | [Orca](https://github.com/stablyai/orca) | 230,802 | 73 | 31 | today |
| 4 | [t3 code](https://github.com/pingdotgg/t3code) | 120,946 | 65 | 19 | today |
| 5 | [Warp](https://github.com/warpdotdev/warp) | 66,482 | 29 | 5 | today |
| 6 | [Multica](https://github.com/multica-ai/multica) | 62,691 | 21 | 8 | today |
| 7 | [goose](https://github.com/aaif-goose/goose) | 58,465 | 45 | 14 | yesterday |
| 8 | [AionUi](https://github.com/iOfficeAI/AionUi) | 35,108 | 24 | 10 | 2026-11-05 |
| 9 | [Paseo](https://github.com/getpaseo/paseo) | 29,595 | 8 | 3 | today |
| 10 | [Happy](https://github.com/slopus/happy) | 25,272 | 9 | 5 | today |
| 11 | [Paradev (formerly Superset)](https://github.com/ParadevAI/Paradev) | 17,802 | 9 | 4 | today |
| 12 | [Orchestrator.inc (formerly Agent Orchestrator)](https://github.com/OrchestratorInc/agent-orchestrator) | 16,413 | 37 | 15 | today |
| 13 | [Claude Code UI (CloudCLI)](https://github.com/siteboon/claudecodeui) | 15,194 | 2 | 2 | 3d ago |
| 14 | [OpenChamber](https://github.com/openchamber/openchamber) | 14,220 | 31 | 8 | today |
| 15 | [bb](https://github.com/get-bb/bb) | 7,309 | 11 | 6 | today |
| 16 | [Emdash](https://github.com/generalaction/emdash) | 6,432 | 21 | 6 | 2d ago |
| 17 | [Orkas](https://github.com/Orkas-AI/Orkas) | 5,611 | 8 | 4 | yesterday |
| 18 | [MonoCode](https://github.com/hardbeat920/monocode) | 4,610 | 5 | 1 | today |
| 19 | [Herdr app](https://github.com/herdrdev/herdr-app) | 4,524 | 1 | 1 | yesterday |
| 20 | [Ovis](https://github.com/devswha/ovis) | 2,529 | 7 | 1 | today |
| 21 | [Herdr UI (herdr-gpui)](https://github.com/penso/herdr-gpui) | 2,524 | 13 | 2 | today |
| 22 | [Synara](https://github.com/Emanuele-web04/synara) | 2,501 | 18 | 8 | 3d ago |
| 23 | [Xum (formerly Mux)](https://github.com/coder/xum) | 2,096 | 10 | 5 | today |
| 24 | [pi-gui](https://github.com/minghinmatthewlam/pi-gui) | 1,571 | 3 | 1 | 2026-11-02 |
| 25 | [Jean](https://github.com/coollabsio/jean) | 1,498 | 3 | 1 | today |
| 26 | [Orbital](https://github.com/zqiren/Orbital) | 1,341 | 2 | 2 | 2d ago |
| 27 | [49Agents](https://github.com/alpbahadur/49Agents) | 593 | 3 | 1 | 8d ago |
| 28 | [Pi Desktop](https://github.com/FaqFirebase/pi-desktop) | 521 | 6 | 1 | 3d ago |
| 29 | [CodeAlta](https://github.com/CodeAlta/CodeAlta) | 437 | 5 | 1 | 3d ago |
| 30 | [ADE](https://github.com/arul28/ADE) | 156 | 3 | 1 | today |

[Raw daily JSON](./stats/daily.json) · [Full stats history](./stats/stats-history.json)
<!-- DAILY_TABLE:END -->

<details>
<summary><strong>Feature matrix</strong></summary>

The feature matrix is static and maintained through the individual files in [`content/tools/`](./content/tools).

| Tool | Category | Platforms | Parallel agents | Isolation | Local / cloud | Mobile control |
| --- | --- | --- | --- | --- | --- | --- |
| [49Agents](https://github.com/alpbahadur/49Agents) | Visual canvas | W ✓ · L ✓ · M ✓ | Visualizes multiple agent instances on one infinite zoomable 2D canvas | Not explicitly documented as git-worktree-based | Both — self-host on one machine or a Tailscale cluster, hosted app coming soon | No |
| [ADE](https://github.com/arul28/ADE) | CLI orchestrator | W β · L β · M ✓ · I ✓ | Isolated git worktrees per agent is the core design | Explicitly isolated git worktrees | Both — 'ADE Brain' installs on any machine, controlled via web/desktop/terminal/mobile clients | iOS explicitly confirmed (worktrees/agents/PRs sync to iOS); Android unconfirmed |
| [AionUi](https://github.com/iOfficeAI/AionUi) | Agent workspace | W ✓ · L ✓ · M ✓ | Parallel sessions with independent context; Leader/Teammate multi-agent mode delegates subtasks via a built-in Team MCP server, external agents (Claude Code, Codex, Gemini CLI) join through ACP | Not git-worktree-based; sessions run in independent contexts on the host | Local desktop app, or WebUI server mode on a LAN/VPS | WebUI from a phone browser plus Telegram/Lark/DingTalk/WeChat bots |
| [bb](https://github.com/get-bb/bb) | CLI orchestrator | W β · L β · M ✓ | Multiple concurrent agent threads, delegation across providers (Claude, OpenAI, Cursor, etc.) | Each thread keeps its own independent execution context | Local-first, plus remote-machine access | No |
| [Claude Code UI (CloudCLI)](https://github.com/siteboon/claudecodeui) | Terminal + cloud IDE | W ✓ · L ✓ · M ✓ · A ✓ · I ✓ | Runs Claude Code, Cursor CLI, Codex, Gemini CLI, and OpenCode side by side; each team member gets an isolated container | Per-user/session isolated container (hosted) or local process (self-hosted) | Both — self-host the AGPL-3.0 core, or use the hosted cloudcli.ai service | Full mobile PWA — chat, terminal, file explorer, and git from a phone |
| [CodeAlta](https://github.com/CodeAlta/CodeAlta) | Agent workspace | W ✓ · L ✓ · M ✓ | Parent and child sessions side by side in panes; its own agent loop drives API models or wraps Claude Code, Codex, Copilot, Mistral Vibe and ACP agents (Antigravity) on their subscriptions; workflows hand steps to sub-agents | Git worktree and branch per session, movable between worktrees; optional OS container sandbox (Microsoft MXC) per session, provider or project | Local, or distributed across your own machines (Fleet); no hosted cloud of its own | Mobile web view to follow, search, answer, steer and start sessions and answer permission requests, over your own Tailscale tailnet or a Microsoft Dev Tunnel |
| [Emdash](https://github.com/generalaction/emdash) | Agent multiplexer | W ✓ · L ✓ · M ✓ | Multiple coding agents in parallel, each in its own Git worktree | Dedicated git worktree and branch per task | Both — local projects and remote machines | No dedicated native mobile app stated |
| [goose](https://github.com/aaif-goose/goose) | Agent workspace | W ✓ · L ✓ · M ✓ | Multiple sessions, with subagents for delegated work; runs its own agent on any LLM or wraps Claude Code, Codex, Amp, Cursor Agent and Pi through ACP providers on their existing subscriptions | Not git-worktree-per-task; the Desktop directory switcher can point a session at an existing git worktree | Local desktop app and CLI | No — mobile access via tunnel was removed from current Desktop builds |
| [Happy](https://github.com/slopus/happy) | CLI orchestrator | W ✓ · L ✓ · M ✓ · A ✓ · I ✓ | Multi-provider harness (Claude, Codex, Grok) with subagent delegation on any provider; multiple sessions per project | Not explicitly documented as git-worktree-based | Local: agents run on your own hardware; an end-to-end encrypted relay syncs sessions to your phone | Native iOS (App Store) + Android (Google Play) apps, E2E encrypted |
| [Herdr app](https://github.com/herdrdev/herdr-app) | Agent multiplexer | W ✓ · L ✓ · M ✓ | Spaces > tabs > panes of terminals and agents; agents sidebar shows Working/Blocked/Done/Idle across spaces, including workers spawned by other agents | Not git-worktree-based; terminals live in herdr-core and survive closing, updating or crashing the app | Local app driving a local herdr-core, plus remote cores on SSH machines | No |
| [Herdr UI (herdr-gpui)](https://github.com/penso/herdr-gpui) | Agent multiplexer | W ✓ · L ✓ · M ✓ | One sidebar for workspaces, worktrees and every agent with its daemon status dot (idle, working, waiting on you); tabs and splits painted natively from the daemon's terminal cells | Git worktrees managed from the sidebar: new worktree, fan out, checkpoints, delete checkout | Local client for your own herdr daemon, plus saved SSH hosts | No |
| [Hermes Desktop](https://github.com/NousResearch/hermes-agent) | Agent workspace | W ✓ · L ✓ · M ✓ | Multiple sessions per project; the agent spawns isolated subagents for parallel workstreams, each with its own provider, model and limits (Settings → Model → Subagents) | The projects sidebar creates git worktrees or converts branches into them, and each session lists the checkouts its subagents worked in | Both: a local agent, or the desktop app connected to a Hermes gateway on a VPS, GPU box or serverless backend | No native mobile app; the messaging gateway lets you talk to it from Telegram, Discord, Slack, WhatsApp or Signal on a phone |
| [Jean](https://github.com/coollabsio/jean) | CLI orchestrator | W ✓ · L ✓ · M ✓ | Runs Claude Code, Codex, Cursor CLI, and OpenCode as pluggable agent backends | Native git worktree per chat session | Local desktop app, with a built-in headless server (browser-accessible) mode | No |
| [MonoCode](https://github.com/hardbeat920/monocode) | CLI orchestrator | W ✓ · L ✓ · M ✓ · A β · I β | Each tab is an agent session, split panes side by side; /operator lets an agent open sessions and manage worktrees; experimental cross-project Monos agents with memory and scheduled tasks | Separate git worktree per parallel task | Local desktop app; experimental remote hosts over SSH | Companion iOS/Android app (built from source) paired over QUIC with the desktop: read transcripts, send messages, start sessions, view changes |
| [Multica](https://github.com/multica-ai/multica) | Agent workspace | W ✓ · L ✓ · M ✓ · I β | Agents are assigned issues on a shared board and work them concurrently; drives 31 installed agent CLIs (Claude Code, Codex, OpenCode, Cursor Agent, Copilot CLI, Pi, Amp, Droid, more), different agents can use different CLIs | Not explicitly documented as git-worktree-based | Both — agents always run on your own machines via a local daemon; the board lives on Multica Cloud (free tier) or on a fully self-hosted server (Docker Compose or Helm: Postgres + Go backend + web app) | iPhone/iPad app (build from source) shows the same workspace; no Android app, the web app works from a phone browser |
| [OpenChamber](https://github.com/openchamber/openchamber) | Agent workspace | W ✓ · L ✓ · M ✓ · A ✓ · I ✓ | Multi-run supports up to five models, optionally with separate worktrees | Optional per-run git worktrees | Both — local workstation/server and remote access | Native iOS/Android plus Web/PWA for steering sessions, reviewing changes, and terminal access |
| [OpenCode](https://github.com/anomalyco/opencode) | Agent workspace | W ✓ · L ✓ · M ✓ · A ✓ · I ✓ | Multiple sessions per project; primary agents (build, plan) delegate to subagents (general, explore, custom); runs its own agent or wraps the Claude Code CLI via the Claude Agent provider | Desktop app can start a new session in the main checkout, an existing worktree, or a freshly created git worktree + branch | Local, with a headless server mode | Official iPhone (App Store) and Android (Google Play) apps to start, steer and approve sessions from your phone; the web UI also works in a phone browser |
| [Orbital](https://github.com/zqiren/Orbital) | Agent workspace | W ✓ · M ✓ | Runs the CLI agents already installed and signed in (Claude Code, Codex, Cursor, Antigravity, Kimi Code, MiniMax Code, Pi, more) plus its own agent; switch agent mid-conversation, agents hand tasks to each other, and a Workbench routes any task to a project and agent | Not git-worktree-based; OS-level sandbox instead (separate low-privilege Windows account, macOS Seatbelt) | Local: everything runs on your machine, project memory is plain files in the project folder | Mobile browser view: project dashboard, chat, approve agent actions, browse and upload files; push notifications through the optional relay |
| [Orca](https://github.com/stablyai/orca) | CLI orchestrator | W ✓ · L ✓ · M ✓ · A ✓ · I ✓ | 30+ simultaneous CLI agents, session forking | Native git worktree per task | Both — local, remote/self-hosted servers, experimental cloud VM sandboxes | iOS (App Store/TestFlight) + Android (APK) |
| [Orchestrator.inc (formerly Agent Orchestrator)](https://github.com/OrchestratorInc/agent-orchestrator) | CLI orchestrator | W ✓ · L ✓ · M ✓ · A ✓ · I ✓ | Fleet of worker agents (30+ supported harnesses — Claude Code, Codex, Cursor, OpenCode, Copilot, Aider, Goose, Devin, more), coordinated by a main orchestrator agent | Each worker agent spawned into its own git worktree | Both: local desktop (code, worktrees and agents on your machine) or AO Cloud where everything lives in the cloud | Native iPhone (App Store) + Android (Play Store) apps to control agents running on your desktop, answer their questions from your phone |
| [Paseo](https://github.com/getpaseo/paseo) | CLI orchestrator | W ✓ · L ✓ · M ✓ · A ✓ · I ✓ | Core purpose — agents across multiple devices | Git worktree per agent run | Both — daemon on laptop, home server, or VPS/VM; clients everywhere | Native iOS + Android with desktop feature parity |
| [Pi Desktop](https://github.com/FaqFirebase/pi-desktop) | Agent workspace | W β · L β · M β | Multiple workspaces in project tabs; each live session runs its own agent process and keeps working in the background, with Mission Control and sidebar activity dots across projects | New Task can run in an isolated git worktree; multi-repo linked tasks give each repository a new worktree, all on one new branch | Local desktop app driving the pi or omp CLI installed on the machine | No |
| [pi-gui](https://github.com/minghinmatthewlam/pi-gui) | CLI orchestrator | L ✓ · M ✓ | Multi-workspace sessions — independent session history per project folder | Not explicitly documented as git-worktree-based | Local desktop app (Electron) | No |
| [Paradev (formerly Superset)](https://github.com/ParadevAI/Paradev) | CLI orchestrator | L β · M ✓ · A β · I ✓ | Designed for 10-100+ simultaneous agents | Isolated git worktree per agent/task | Both — local + 'Remote Workspaces' via a relay proxy | iPhone and iPad app on the App Store (Pro plan); Android app in beta (per user), with official Android support still in a draft PR |
| [Synara](https://github.com/Emanuele-web04/synara) | Agent workspace | W ✓ · L ✓ · M ✓ | Parallel threads per project across Codex, Claude Code, Cursor, Antigravity, Grok Build, Factory Droid, OpenCode, Pi and Devin; handoff of a thread to another provider with context | Local checkout or isolated managed git worktree per thread | Local-first desktop app; optional server + web mode | No |
| [t3 code](https://github.com/pingdotgg/t3code) | CLI orchestrator | W ✓ · L ✓ · M ✓ · A ✓ · I ✓ | Multi-agent orchestration (Agent + Workflow tools), no fixed cap stated | Git worktree isolation | Local execution, remote control-plane | Native iOS + Android |
| [Warp](https://github.com/warpdotdev/warp) | Terminal + cloud IDE | W ✓ · L ✓ · M ✓ | Native multi-agent + "Oz" cloud orchestration for hundreds in parallel | Git worktree per agent, detected automatically with a Code Review panel each; Oz cloud runs use Docker sandboxes | Both — local terminal + Oz cloud orchestration platform | No |
| [Xum (formerly Mux)](https://github.com/coder/xum) | Agent multiplexer | W ✓ · L ✓ · M ✓ | Multiple AI coding agents in parallel, with multi-model support | Local directories, git worktrees, or remote SSH workspaces | Both — local execution and remote compute over SSH | Responsive browser UI in server mode |

</details>

## Free cloud sandboxes for running an ADE remotely

> For speed, reliability and price per task, see **[Sandbox bench](https://aisandboxbench.com/)**, an independent benchmark of these providers ([source](https://github.com/opencoredev/sandbox-bench)). This section covers only what it leaves out: what you can run without paying.

An ADE can run on a remote machine and be driven from a laptop or phone. The tables list what each cloud sandbox provider gives away, read from the provider's own pricing page on 2026-12-31. Offers change often, so follow the source link before relying on a number. Hours are worked out from list prices. The same data is on the [live site](https://jo-chemla.github.io/awesome-ADE/?page=sandboxes), with a column for what happens to the disk between sessions, and lives in [`content/sandboxes.json`](./content/sandboxes.json).

### Renews every month

| Provider | Free offer | Card needed | Machine | How long it lasts | Notes |
|---|---|---|---|---|---|
| [Freestyle](https://www.freestyle.sh/) ([source](https://www.freestyle.sh/docs/vms/pricing-and-limits)) | 200 vCPU-hours, 400 GiB-hours of memory and 50 GB of transfer every month | No | Up to 4 vCPU / 8 GiB / 32 GB disk | About 50 h a month at 4 vCPU / 8 GiB, 100 h at 2 vCPU / 4 GiB | Hard stop when the allowance runs out. Tested: pauses after the idle time set on the VM and wakes on a request in about 2 s, but an open T3 Code connection keeps it awake. HTTPS name and SSH included. Free keeps the disk and processes across a pause; a VM is deleted after 30 days continuously paused. [T3 Code setup guide](https://www.freestyle.sh/docs/guides/run-t3-code-in-a-sandbox). |
| [instabox](https://instabox.sh/) ([source](https://instabox.sh/pricing)) | One machine, free | On file, not charged | 4 vCPU / 8 GiB / 20 GiB disk | Sessions of 2 to 8 hours, then a cooldown | An open client connection counts as use and keeps the machine awake. HTTPS ports and SSH included. [T3 Code setup guide](https://github.com/InsForge/instaADE). |
| [Gaara](https://gaara.sh/) ([source](https://docs.gaara.sh/auto-stop/)) | Two machines, 5 running hours a day in total | On file, not charged | 2 vCPU / 4 GB / 20 GB disk each | About 150 h a month, 5 h a day, reset at 00:00 UTC | Hard stop when the day's hours run out. Pauses after 5 idle minutes, and idle means low processor use, so a server that only waits for visitors does not keep it awake. A secret link wakes it; a fully public port needs one past payment. Prepaid cards are refused. A pause keeps files, memory and programs. No machine lives forever: one made in the dashboard or CLI can be extended up to 30 days from creation, one made through the API or MCP is deleted after 7 days. A snapshot (5 on Free) recreates the disk on a new machine.. Checked 2027-01-01. |
| [GitHub Codespaces](https://github.com/features/codespaces) ([source](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces)) | 120 core-hours and 15 GB-months of storage every month | No | 2 cores on the free quota's usual machine; larger ones use the hours faster | About 60 h a month on a 2-core machine | Usage is blocked at the quota when no payment method is on file. Stops after 30 idle minutes by default (5 to 240). Nothing found that wakes it on a request, so it has to be started by hand. Disk kept while stopped; deleted after 30 days stopped and unused. Checked 2027-01-01. |
| [Uno](https://uno.place/) ([source](https://uno.place/pricing/)) | 50 cloud hours every month, up to 10 Instant VMs | Not stated | Not stated for Free | 50 h a month | No overage on Free: at the limit you are asked to upgrade. Without a kept disk it does not suit a long-lived ADE server. No. Persistent VMs start at the $5 a month plan. Checked 2027-01-01. |
| [Modal](https://modal.com/) ([source](https://modal.com/pricing)) | $30 of credit every month | No | Any size | About 63 h a month of a 4 vCPU / 8 GiB sandbox | Built for short jobs, not a long-lived machine. An open tunnel connection counts as activity. |
| [Upstash Box](https://upstash.com/docs/box/overall/how-it-works) ([source](https://upstash.com/pricing/box)) | 5 hours of active CPU time every month, storage free | Not stated | 2 vCPU / 4 GB / 10 GB disk | Counts CPU actually used, not time the box is open | Always-on boxes need a paid plan ($8 a month). A paused box wakes on a request to its public address and reruns its init command. [T3 Code setup guide](https://upstash.com/docs/box/guides/t3-code-setup). |
| [Archil](https://archil.com/) ([source](https://archil.com/pricing)) | 1 vCPU-hour and 2 GiB-hours every month | No | 1 vCPU / 2 GiB | 1 hour a month, in 30-minute sessions | Too small for a development machine. Outbound traffic is limited to an allowlist. |
| [Oracle Cloud Always Free](https://www.oracle.com/cloud/free/) ([source](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)) | 1,500 OCPU-hours and 9,000 GB-hours of Arm compute every month, plus 200 GB of block storage | On file, not charged | 2 OCPU / 12 GB (Ampere A1, Arm) | Always on | A classic VM, not a sandbox: no idle pause to manage and no hourly cap. Home region only, and creating the VM often fails with "Out of host capacity" for days. Needs an Arm build of the ADE. Persistence: disk kept. An instance may be reclaimed when its CPU, network and memory all stay under 20% for 7 days. Checked 2027-01-02. |
| [Lightning AI Studio](https://lightning.ai/) ([source](https://lightning.ai/pricing)) | One free CPU Studio at a time | No (phone number required) | 4 CPU / 16 GB | Runs around the clock, but must be restarted every 4 hours | The 4-hour restart stops the server each time. Whether SSH and public ports work on Free was not confirmed, and the terms were not checked for long-running servers. Persistence: yes, persistent storage is included on Free. Checked 2027-01-02. |
| [Northflank](https://northflank.com/) ([source](https://northflank.com/pricing)) | Up to $20 of resources every month, across 2 services, 2 jobs and 1 database | On file, not charged | 4 vCPU / 8 GB is the smallest 8 GB plan; whether Free can pick it was not confirmed | About 150 h a month at 4 vCPU / 8 GB | A container service with a public HTTPS address, not a VM. The page does not say whether use past $20 is blocked or billed. Persistence: volumes included; always on, no sleeping. Checked 2027-01-02. |
| [Offbox](https://offbox.sh/) ([source](https://offbox.sh/pricing)) | $5 of usage every month | No | Up to 2 vCPU / 8 GB, 3 machines at once | About 62 h a month at 2 vCPU / 8 GB | Billed by the second while awake, nothing while asleep. A share link opens a running port to anyone. SSH and waking on an incoming web request are not stated. Persistence: an idle machine sleeps with its programs in memory and wakes in about a second on the next command. Checked 2027-01-02. |
| [Sailboxes (Sail Research)](https://sailresearch.com/sailboxes) ([source](https://sailresearch.com/pricing)) | $5 of credit every month once a payment method is attached | Yes | Not stated per plan | About 53 h a month at 2 vCPU / 8 GiB, before disk | Public ports and SSH are not stated. Persistence: memory and processes survive a pause. Unlimited runtime. Checked 2027-01-02. |

### One-time credit

| Provider | Free offer | Card needed | Machine | How long it lasts | Notes |
|---|---|---|---|---|---|
| [Daytona](https://www.daytona.com/) ([source](https://www.daytona.com/pricing)) | $200: $100 on verifying an email, $100 on adding a card | For the second $100 | Up to 4 vCPU / 8 GiB | About 600 h at 4 vCPU / 8 GiB | Sessions last 24 hours at most. |
| [E2B](https://e2b.dev/) ([source](https://e2b.dev/pricing)) | $100 of usage credit | No (some accounts are asked for a $5 card payment) | Up to 8 vCPU / 8 GiB | About 300 h at 4 vCPU / 8 GiB | A session runs for 1 hour at most on the free plan; pausing and resuming restarts the hour. |
| [Luxor (formerly Tenki)](https://luxor.ai/) ([source](https://luxor.ai/docs/account/free-credits)) | $100 of credit on adding a payment method | Yes; prepaid cards do not qualify | Not stated | About 300 h at 4 vCPU / 8 GiB | Sessions default to 30 minutes and extend to 24 hours. |
| [Microsandbox](https://microsandbox.dev/) ([source](https://microsandbox.dev/pricing)) | $10 of credit | Not stated | 2 vCPU / 1 GiB | 1-hour sessions | Also open source under Apache 2.0, free to run on your own machine. |
| [Agent 37](https://www.agent37.com/) ([source](https://www.agent37.com/pricing)) | $5 of credit | Yes | Any size | About 390 h at 4 vCPU / 8 GB | The cheapest listed rate: $0.013 an hour for 4 vCPU / 8 GB. A silent WebSocket does not keep it awake. |
| [boxd](https://boxd.sh/) ([source](https://boxd.sh/pricing/)) | €5 of credit, €25 more on adding a payment method | No, for the first €5 | 2 vCPU / 8 GiB / 100 GiB disk, up to 2 machines | About 160 h at the typical rate of €0.03 an hour, 28 h at the capped rate | HTTPS name with WebSocket support and SSH included. |
| [Tesser](https://tesser.sh/) ([source](https://tesser.sh/pricing)) | $5 of credit | No | Up to 2 vCPU / 8 GB | About 62 h at 2 vCPU / 8 GB | No public address on the free plan, so a hosted server is reachable over SSH only. |
| [Buddy](https://buddy.works/) ([source](https://buddy.works/pricing)) | $5 of credit in a 14-day trial | Yes | Not stated | About 29 h at 4 vCPU / 8 GB, within the 14 days | After the trial the plan is €99 a month. |
| [Hopx](https://hopx.ai/) ([source](https://hopx.ai/pricing)) | $200 of credit | No | Not stated for the free plan; docs give up to 64 cores / 64 GB depending on plan | About 870 h at 2 vCPU / 8 GB | Public address on any port. What happens at zero balance and the free plan's size cap are not stated. Persistence: pause keeps full state; a sandbox with a timeout is destroyed when it expires, so set none. Checked 2027-01-02. On 2027-01-02 the sign-up address (console.hopx.ai) did not resolve, so new accounts could not be created. |
| [Blaxel](https://blaxel.ai/) ([source](https://blaxel.ai/pricing)) | Up to $200 of credit | Not stated | Not stated for the free tier | About 600 active hours at 8 GB; standby is free apart from storage | Goes to standby about 15 s after the last connection and wakes on a request in under 25 ms. An open WebSocket with data flowing keeps it active. Persistence: standby keeps files and running processes. Checked 2027-01-02. |
| [Gravix Layer](https://gravixlayer.ai/) ([source](https://gravixlayer.ai/pricing)) | $250 of credit | No | Not stated for the free credit | About 1,500 h at 2 vCPU / 8 GB | Private preview: sign-up is an early-access request. Session length, public address and SSH are not stated. Persistence: not stated. Checked 2027-01-02. |
| [Prized](https://prized.dev/) ([source](https://prized.dev/pricing.md)) | $30 of credit | No | 2 vCPU / 8 GB / 150 GB disk box | About 440 awake hours at 2 vCPU / 8 GB, before storage | On free credit alone a box pauses after 30 minutes idle. HTTPS address with WebSockets, and SSH. Persistence: disk persists. A sleeping box costs less and wakes on an API call. Checked 2027-01-02. |
| [Sendblue sandboxes](https://docs.sendblue.com/sandboxes) ([source](https://docs.sendblue.com/sandboxes)) | $100 of credit, once per mobile phone number | No (mobile number required) | 2 vCPU / 8 GiB / 16 GB disk, one at a time | About 300 awake hours | Commands are capped at 120 s. Public address and SSH are not stated. Persistence: no. Sleeps after 10 minutes without API calls and wakes on a fresh filesystem. Checked 2027-01-02. |
| [InstaVM](https://instavm.io/) ([source](https://instavm.io/pricing)) | $50 of credit | On file, not charged | Not stated for the free credit; 5 VMs at once | About 217 h at 2 vCPU / 8 GB | SSH and sharing of any running port. Session length is not stated. Persistence: volumes persist (10 GB included); VM state is destroyed when the session ends. Checked 2027-01-02. |
| [Runta](https://runta.com/) ([source](https://runta.com/pricing/)) | $50 trial balance | No | Not stated per machine; 32 vCPU / 64 GiB in total | About 217 h at 2 vCPU / 8 GB | Public address and SSH are not stated. Persistence: automatic suspend and resume; a paused machine keeps memory and disk. Checked 2027-01-02. |
| [task.cloud](https://task.cloud/) ([source](https://task.cloud/pricing.html)) | 20 hours of the default machine | No | 4 vCPU / 8 GB / 50 GB disk | 20 h | HTTPS address per port, and SSH. Then $0.03 per active hour. Persistence: pauses after 5 idle minutes, keeping memory and disk; HTTP, SSH or an API call wakes it. Checked 2027-01-02. |
| [Google Cloud free trial](https://cloud.google.com/free) ([source](https://docs.cloud.google.com/free/docs/free-cloud-features)) | $300 of credit over 90 days | On file, not charged | Any CPU machine | Up to 90 days | Hard stop, no automatic billing. The always-free e2-micro is too small for an ADE. Persistence: resources stop at the end of the trial and are deleted 30 days later unless you upgrade. Checked 2027-01-02. |
| [AWS Free plan](https://aws.amazon.com/free/) ([source](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-free-tier-usage.html)) | $100 of credit at sign-up plus up to $100 earned, for 6 months | Not stated | m7i-flex.large (2 vCPU / 8 GiB) | About 6 to 12 weeks always on at 2 vCPU / 8 GiB, from third-party prices | Hard stop, no charges on the Free plan. Persistence: the account closes when the credit or the 6 months end; content is kept 90 days. Checked 2027-01-02. |
| [Microsoft Azure free account](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) ([source](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account)) | $200 of credit for 30 days | On file, not charged | Not stated | Up to 30 days | No billing unless you move to pay-as-you-go. Students get $100 a year with no card through Azure for Students. Persistence: account and services are disabled when the credit ends. Checked 2027-01-02. |
| [Oracle Cloud free trial](https://www.oracle.com/cloud/free/) ([source](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm)) | $300 of credit for up to 30 days | On file, not charged | Any eligible shape | Up to 30 days | No automatic billing. Shrink the VM to the Always Free size before the trial ends to keep it. Persistence: paid resources are reclaimed at the end unless you upgrade. Checked 2027-01-02. |
| [Civo](https://www.civo.com/) ([source](https://www.civo.com/pricing)) | $250 of credit for the first month | Not stated | 4 vCPU / 8 GB (Standard Large) | About 1 month always on | What happens when the credit ends is not stated. Persistence: not stated. Checked 2027-01-02. |
| [OVHcloud Public Cloud](https://www.ovhcloud.com/en/public-cloud/) ([source](https://www.ovhcloud.com/en/public-cloud/)) | $200 of credit, valid 1 month, first project only | Yes | Not stated | Up to 1 month | Billing after the credit is not stated. Persistence: not stated. Checked 2027-01-02. |
| [Akamai Cloud (Linode)](https://www.akamai.com/cloud) ([source](https://www.akamai.com/lp/free-credit-100)) | $100 of credit | On file, not charged | Not stated | Not stated | Standard rates apply to use beyond the credit. Persistence: not stated. Checked 2027-01-02. |
| [Kamatera](https://www.kamatera.com/) ([source](https://www.kamatera.com/free-trial/)) | 30-day trial of one server worth up to $100 | Yes | Any configuration worth up to $100 | About 30 days | Billing after the trial is not stated. Persistence: not stated. Checked 2027-01-02. |

### Trial only, or no free tier

| Provider | Free offer | Card needed | Machine | How long it lasts | Notes |
|---|---|---|---|---|---|
| [Superserve](https://superserve.ai/) ([source](https://superserve.ai/pricing)) | A short trial of one sandbox, size not stated | No, for the trial | Not stated | Not stated | Paid plans start at $20 a month, including $20 of usage. |
| [Maritime](https://maritime.sh/) ([source](https://maritime.sh/pricing)) | 7-day trial with up to $20 of usage | Yes | Not stated | 7 days | Then $20 a month. |
| [boat.dev](https://boat.dev/) ([source](https://boat.dev/)) | 7-day trial with 25 hours | Yes | 4 vCPU / 8 GB | 25 h | Then $20 a month. |
| [Beam](https://www.beam.cloud/) ([source](https://www.beam.cloud/pricing)) | None | — | — | — | Plans start at $20 a month, including $20 of usage. |
| [Baseten](https://www.baseten.co/) ([source](https://docs.baseten.co/organization/billing)) | Starting credits for new workspaces, amount not stated | Not stated | Not stated | Not stated | Its docs say there is no free tier or permanent free plan. |
| [exe.dev](https://exe.dev/) ([source](https://exe.dev/pricing)) | 7-day trial of the Personal plan | Not charged until the trial ends | 4 vCPU / 8 GB is the $35 a month tier; the trial's size is not stated | Up to 7 days | Reached over SSH. A subscription is needed after the trial. Persistence: not stated. Checked 2027-01-02. |

## How the data works

- **Static feature fields** — name, website/repo links, license, platform support, and feature descriptions — live in `content/tools/`, one `.mdx` file per tool.
- **Free sandbox tiers** live in `content/sandboxes.json`, one entry per provider, and are edited by hand.
- **Daily activity fields** — GitHub stars, contributors ≥20 commits, contributors ≥100 commits, and last-push date — are fetched by the scheduled GitHub Action and stored in `stats/daily.json` and `stats/stats-history.json`.
- Tools without a public GitHub repository are excluded from the leaderboard and activity JSON.
- **Social preview image** — the daily job screenshots the stars chart and replaces `stars-chart.png` on the [`og-image` release](https://github.com/jo-chemla/awesome-ADE/releases/tag/og-image). Deploy copies that file into the site as its `og:image`.

## Contributing a tool

Add a new tool by adding one file, `content/tools/<key>.mdx`:

```mdx
---
key: my-tool
name: "My Tool"
category: "CLI orchestrator"
website: "https://example.com"
github: "https://github.com/org/repo"
license: "MIT, open source"
platform:
  windows: full
  linux: full
  macos: full
  android: none
  ios: none
parallel: "One line on how it handles concurrent agents"
isolation: "One line on its worktree/sandbox model"
locality: "One line: local, cloud, or both"
remote: "One line on remote/SSH support"
mobileCtl: "One line on mobile app support, or "No""
androidThreads: # optional, issues or PRs about an Android companion app
  "Issue or PR title": "https://github.com/org/repo/issues/1"
---

Optional free-form note shown in the row's detail panel.
```

Open a PR — no code changes needed for a new row. To correct an existing entry, edit its file directly.

## Local development

```sh
pnpm install
pnpm dev
```

## Deploying your own copy

1. Push this repo to GitHub.
2. In **Settings → Pages**, set **Source** to "GitHub Actions".
3. Push to `main` — [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) builds the Vite app and deploys `dist/` to GitHub Pages automatically.

The daily GitHub Action uses the repository's `GITHUB_TOKEN`, commits the stats, and starts a deploy, so the site makes no GitHub API calls from visitors' browsers.
