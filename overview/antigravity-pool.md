## What you get

- **BB Server Relay (`CLOUD_CODE_URL`)** — tunnels all Antigravity API and SSE streaming requests from enrolled machines through your BB server (`/api/v1/plugins/antigravity-pool/http/relay`) so client laptops and worktree hosts do not need a local VPN.
- **Multi-account quota pool & failover** — add multiple Google accounts on the BB server from `Settings → Plugins → Antigravity` or via `bb antigravity account add` and `bb antigravity account login-complete --code-stdin`. The hub pins active sessions to keep prompt caches warm, shifts new sessions once Gemini or Claude 5h/weekly usage crosses `switchThresholdPercent`, and automatically fails over on HTTP `429`.
- **Embedded background-hold proxy** — holds `end_turn` while Antigravity background commands or subagents are still running, auto-retries mid-turn `401` expirations, and inlines local image attachments as base64.
- **Subagent & Claude project hooks** — configures `~/.gemini/config/hooks.json` so irreversible subagent commands prompt for approval in BB and project `.claude/settings.json` `PreToolUse` guards apply to Antigravity tools.
- **Native subscription usage & timeline dialect** — surfaces 5-hour and weekly quota windows in `Settings → Usage` and `bb settings usage`, and renders `run_command`, `edit_file`, `invoke_subagent`, `update_steps`, and `search_web` as native BB timeline items.

## Requirements

- [Google Antigravity CLI](https://antigravity.google/docs/getting-started) (`agy`) installed on the target host (signed in once via `agy acp --login`, plus optional extra accounts added to the server pool via `Settings → Plugins → Antigravity` or `bb antigravity account add`).
