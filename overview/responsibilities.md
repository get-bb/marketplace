# Responsibilities

Find the BB threads that need you: failures, questions and unread results, including subthreads. Choose **Filter threads → Needs you** in the sidebar footer to work through them. Matching threads keep their parents, and the open thread stays visible; choose **All** to restore the full list.


*Synthetic example data in BB 0.47.1. The gallery shows marks and the child composer, followed by Compact warm theme in dark and light modes. Provider icons and the working spinner are BB’s own.*

Filter by **Recent**, **Working**, **Needs you**, **Quiet** or **Managers**. **Recent** shows threads active in the last 48 hours, topped up to at least 14 with the most recently active older threads. Both limits are configurable. Pinned threads and their descendants stay visible and do not count toward Recent. **Hide from Recent** hides a thread and its current descendants from Recent until each has a new run. Manager highlighting is optional and uses your own JSON file. **New child thread** opens BB’s composer under the selected thread with **Full Access** selected initially; it preserves any permission mode you choose before sending.

Collapsed parents also show counts of descendants working, waiting for you or failed. Zero counts stay hidden.

Turn on **Compact warm theme** in the plugin settings for warm light/dark colors, 26 px mouse rows, tighter nesting and guides for the selected or hovered path. Touch screens keep larger row targets. Row actions overlay titles instead of reserving space. The theme is off by default; turn it off to restore your selected BB theme while keeping the plugin's marks and filters.

Results count as seen when open in a visible, focused window. Responsibilities stores attention/seen timestamps in local SQLite without changing BB’s native read state. It can also supply unread-result columns to the optional [Subthread Columns](https://github.com/neoromantic/bb-plugin-subthread-columns) plugin.

Optionally, turn on **Nodes** to keep a tree of responsibilities and values as Markdown notes in a folder you choose, shown on the screen **«Узлы»** with a journal and what needs you. Agent threads get a `mgr` command and can subscribe to signals with `bb signals`; a collector checks the subscribed sources once a minute, and **Files** watches the folders you add on macOS. Nodes needs Bun and git; the collector needs Python 3.9 or later; Files needs the Xcode Command Line Tools. Everything Nodes adds is off until you turn it on.

In **Nodes → Responsibilities**, **Tree** shows branch guides and each thread’s last activity. **Activity** and **Changes** show each node once, grouped by the date of thread activity or changes to its card. The card’s **Activity** section shows both timestamps. Manually expanded branches stay open when you select a descendant.

Give a responsibility a rhythm on its card. With **Looks** enabled in Nodes settings, Responsibilities wakes one eligible node thread at a time when its look is due. **Looks** is off by default and works with the collector off. Open **«Ритмы»** to see each rhythm, past looks, upcoming dues and why a node is waiting. Sprouts are green and sleeping nodes are dimmed.

Requires BB 0.50.1 / SDK 0.6.157 or later, the standard sidebar and full plugin trust. Experimental APIs and sidebar integration may change. Install `git:https://github.com/neoromantic/bb-plugin-responsibilities.git@v0.11.1` in BB. No external service or management registry is required. Adds no telemetry; BB and your chosen provider have their own data handling and access requirements. [README](https://github.com/neoromantic/bb-plugin-responsibilities/blob/v0.11.1/README.md) · [Migration reference](https://github.com/neoromantic/bb-plugin-subthread-columns/blob/main/MIGRATION.md).
