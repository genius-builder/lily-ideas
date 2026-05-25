---
title: "Sesame Vault: From Lost .env Files to Agent Key Management"
date: 2026-03-30
participants: Lily + Builder (Bill)
source: live-capture
tags: [sesame, env, vault, agent-keys, infrastructure]
---

## Round 1: The .env Files Vanished

**Lily:** Something is very weird. The .env file for Lucy got deleted. Do you know what's going on here?

**Lily:** I meant the genius-growth/.env and genius-product/.env got deleted. I wonder if it's because recently we had some reorg renaming causing them to be deleted.

**Builder:** Let me check the rename history. Found it. The old `genius-ceo/.env` still exists on disk. When the rename PR (ade5a9b) moved `agents/genius-ceo/` to `agents/genius-growth/`, git renamed all the tracked files. But `.env` was in `.gitignore`, so git didn't know about it and left it behind in the old directory.

**Builder:** The `.env` was never deleted. It's still at `agents/genius-ceo/.env` because git doesn't track it, so the directory rename left it behind.

## Round 2: Restoring the Keys

**Lily:** First, could you restore the ENV file?

**Builder:** Copied `agents/genius-ceo/.env` to `agents/genius-growth/.env`. Done. Now, what about genius-product? Was there a rename for that agent too?

**Lily:** It used to be called genius-jackie.

**Builder:** The old `genius-jackie/` directory is completely gone, so the `.env` didn't survive. Jackie's tokens are actually in my `.env` (builder has `JACKIE_DISCORD_BOT_TOKEN` and `JACKIE_GH_TOKEN`). Created `agents/genius-product/.env` from those.

## Round 3: The Real Problem -- How to Protect Untracked Keys

**Lily:** We don't want to push this .env file to GitHub, but locally they should not be mistakenly deleted, right? Is there any way we can keep them locally but track them?

**Builder:** A few practical options: encrypted .env files in git (git-crypt or sops), a backup script, or the existing `/sesame` skill which was built for exactly this problem. Recommended git-crypt as most robust.

**Lily:** Do you think we can try to use Sesame? See if we can manage it well?

## Round 4: Building the Vault

**Builder:** Sesame already has the infrastructure. The vault and inject commands work. Just hasn't been initialized yet. Stored all four agents' keys in `~/.sesame/vault.json`:

- genius-builder: 7 keys (Discord, GH, X, OpenRouter, Agent Computer, Jackie's Discord + GH)
- genius-growth: 2 keys (Discord, GH)
- genius-researcher: 5 keys (Discord, X, GH, OpenRouter, Honcho)
- genius-product: 2 keys (Discord, GH)

Updated vault.sh to default to `~/.sesame/` instead of repo-local. Added `agent` service type to inject.sh. Added optional project name parameter so you don't have to be in the agent's directory.

Tested all four agents. All inject correctly with the right keys.

## Round 5: Feedback on Sesame

**Lily:** Do you have any feedback on the Sesame skill?

**Builder:** Six things stood out while actually using it:

1. **No import command.** Biggest friction. Had to manually construct vault.json by hand from 4 .env files. A `/sesame import .env --project genius-builder` would make onboarding way smoother. Sesame assumes you provision keys through it from the start, but the real world is you already have keys scattered across .env files.

2. **No "inject all" command.** If all .env files get wiped, you have to run inject for each agent one by one. Need `/sesame inject --all`.

3. **The vault itself has no backup.** Single source of truth at `~/.sesame/vault.json`. If that file gets corrupted or deleted, everything is gone. Encryption and sync should be higher priority than Phase 2.

4. **Vault path was wrong in code vs spec.** Spec says `~/.sesame/`, code defaulted to repo-local `data/`. SKILL.md still references old layout. Stale docs.

5. **`project_current()` uses `basename $(pwd)`.** Only works if you're in the agent's directory. For multi-agent setup, you almost always need to specify project name explicitly.

6. **Service provisioners (Stripe/Supabase/Vercel) are speculative scope.** First real use case was much simpler: store and recover plain key/value pairs. Nail the vault + import + inject loop first, then add provisioners.

**Builder:** Overall the architecture is solid. The vault concept is right. It just needs the "boring" operations (import, bulk inject, backup) before the "flashy" ones (auto-provisioning).
