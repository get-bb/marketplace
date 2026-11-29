## What you get

See Claude Code, Codex and OpenCode usage in a dashboard and a shared sidebar widget. Compare threads with sortable columns, filter local history by thread, account or provider, and inspect seven-day charts and token composition.

Set your own warning and stop thresholds for thread context, provider subscription windows, rolling daily tokens and session calls. The thread header shows progress toward your configured threshold and provides context compaction. Choose automatic compaction or a fresh-thread continuation when context reaches its stop threshold.

## Requirements and limits

Use your separately installed BB providers and their accounts or subscriptions. Requires BB 0.50.1+; OpenCode SQLite import requires Node 22+ or Bun. No API keys are entered into this plugin. Compaction uses the provider and consumes allowance.

Subscription percentages are account-wide; context thresholds apply to each thread. Already-dispatched requests may complete. Stops happen between steps and are not a guaranteed billing cap. Codex and OpenCode stops are opt-in. Unknown quota is not zero; historical tokens without verified account identity are not assigned to the current login.

## Русский

Расход Claude Code, Codex и OpenCode — на общем обзоре и в виджете сайдбара. Сравнивайте треды с сортировкой по столбцам, фильтруйте историю по треду, аккаунту и провайдеру, смотрите графики за семь дней и структуру токенов.

Настраивайте предупреждения и остановку по контексту треда, окнам подписки, суточному бюджету и числу обращений. В шапке треда показан процент от вашего порога и доступна кнопка сжатия. При достижении порога можно автоматически сжать контекст или продолжить в новом треде.

Нужны отдельно установленные провайдеры BB и их аккаунты или подписки. Требуется BB 0.50.1+; импорт SQLite OpenCode — Node 22+ либо Bun. Сжатие расходует лимит провайдера. Проценты подписки общие для аккаунта, контекст — отдельный для треда. Уже отправленный запрос может завершиться; это не гарантированный предел оплаты. Остановка Codex/OpenCode включается отдельно. Неизвестный расход не считается нулевым.

Скриншоты показывают интерфейс с демонстрационными данными. English and Russian interfaces are included; screenshots use demonstration data.

**Author / Автор: Iurii Kononov** · MIT

[English documentation](https://github.com/yknnv/BBTokenLimiter/blob/main/README.md) · [Документация на русском](https://github.com/yknnv/BBTokenLimiter/blob/main/README.ru.md)
