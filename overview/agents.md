## What it is

A front desk for your long-running agents. Each agent owns one topic, such as a house, money or a product, and has one chat. You write or dictate there. The agent replies in a line, hands the work to background threads and posts each result back as a card with its tables, charts and files.

## Why

A topic you work on for weeks soon has a dozen BB threads, each with a huge context, and you no longer know which one to write in. With an agent, the chat is the only place you write to about that topic. Its context stays small, so it stays quick however long the topic lives.

## What you get

- Workers on any provider you have in BB: Claude Code, Codex, Grok, Gemini, Cursor and others. You can pick a model for each message.
- Routines: work an agent runs by itself on a schedule, once later, or when one of your threads fails. A run only reads and drafts; it waits for your yes before it sends anything.
- Memory for each agent: rules and preferences you state are kept as notes and apply to every later message.
- Agents that ask each other. A request from another agent never counts as your permission.
- Starred results and a Files tab for what the workers made.
- Ready-made agents: Floquet, a general assistant created on install; Manetes, a developer agent that improves this plugin; Scout, a researcher that answers with sources.
- Works at phone width, and from the terminal with `bb agents`.

## Costs and safety

- Every message and every worker is a normal BB thread, so it uses your provider's quota. Up to five workers run per agent at a time.
- Workers run in permission mode `auto`. Switch to `accept-edits` in the settings to approve each change.
- Shared memory is off unless you turn it on.
- Your data stays in plain files under `~/.bb/agents`.

## Source

https://github.com/denya/bb-plugin-agents
