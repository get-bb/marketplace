## Work through the threads waiting on you

Open **Now** in the Triage sidebar to see which thread needs a decision. In a thread with a numbered question, **Your next move** shows the answers. Click one to send it. **Next in Now** takes you straight to the next thread waiting in the same workspace. Once there are no more, the composer says **You’re all caught up.**

Start in **All** to use this across projects. With **Settings → Appearance → Thread list** on **Automatic**, installing Your Move selects the Triage sidebar. You can select a thread list there yourself.

Previously published as **JB Flow**. The install command is `bb plugin install jb-flow`, and existing workspaces and settings carry over.

## Other ways to catch up

- **Catch up** shows unread threads one at a time with their live conversation. Reply, keep an update unread or snooze it until later.
- **Workspaces** group projects, threads and tools. The command palette searches threads, messages and pull requests within the selected workspace.
- **Focus and due dates** keep a time-sensitive thread in Now. The agent can call `set_thread_due` or use `snooze_thread` for a reminder.
- **PR and CI watches** let an agent call `wait_for_ci` and finish its turn. When checks finish or a review arrives, the thread gets an update.

## Requirements and settings

Requires BB 0.49 or later with Plugin SDK 0.6.132 or later. Triage and replies work with your existing BB projects. GitHub features require a github.com repository and a signed-in GitHub CLI.

Settings let you switch the restyle, workspace navigation, keyboard shortcuts and agent status reports on or off. The optional workspace conductor and auto-continue after a usage limit use agent quota when enabled. Both start off.

[Full documentation](https://github.com/Johannes-Berggren/bb-plugin-jb-flow)
