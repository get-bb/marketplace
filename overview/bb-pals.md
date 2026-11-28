# Pals

Pals adds persistent, named AI assistants to BB. Instead of starting from scratch in disposable chats, each Pal keeps its own hidden root conversation, standard operating procedure (SOP), curated memory, scheduled routines, and inbox.

## Today Command Center

Open **Pals** to land on **Today**, a calm operational overview with two instant layouts:

- **Studio** — large wave-banner Pal cards, adaptive status strip that stays quiet until an L3 approval, tripwire, or urgent item appears, upcoming routines, and 24-hour work results.
- **Pulse** — a dense console with tabular counters, a team table, and a horizontal routine schedule timeline.

## Persistent Context Everywhere

- **Fixed Pals thread tab** — inspect and chat with your Pals from any regular BB thread, or hand off a message or thread with context.
- **Native `@Pals` mention provider** — mention any active Pal in any BB composer to attach its live SOP, active memory, and open inbox item titles.
- **Curated memory and SOP** — manage up to 32 memory blocks per Pal (3,000 UTF-16 memory budget, 8,192 combined with SOP) with explicit `clearContext` session freshness tracking.
- **Assistant Constructor and templates** — create or adapt Pals from six built-in templates or your own reusable templates, guided by the model advisor.

## SQLite Routines and Controlled Autonomy (L0–L3)

- **Routines and GitHub watchers** — schedule recurring rituals or release/PR watchers (`bb pals watch run`), preview alerts with dry-run, and receive desktop/mobile push notifications.
- **Bounded L0–L3 autonomy** — L0 observes, L1 proposes, L2 runs bounded diagnostics in an isolated `git-worktree` via two-stage claim and `worktree-guard` tripwire protection, and L3 requires explicit `action-approval` for scoped Git and PR actions.
- **Emergency Pause and Decision Journal** — stop autonomous launches and pause managed routines without ever blocking manual user chats, with full decision history in `/decisions`.

## Requirements and Notes

- Requires BB 0.50.1+ and `@get-bb/plugin-sdk` 0.6.157+.
- GitHub watchers and PR actions use the `gh` CLI.
- Bilingual English and Russian UI. Choose `Auto | EN | RU` in Settings. Auto uses Russian for Russian locales and defaults to English for other locales.
- Source and changelog: [GitHub](https://github.com/serjdrej/bb-pals).
