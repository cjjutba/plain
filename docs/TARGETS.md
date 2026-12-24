# Targets

A number gives work a finish line. To use one, hand an agent the goal and the
command: "Get `/icons` under its goal in docs/TARGETS.md. Keep measuring until you
hit it."

| What | Now | Limit | Goal | Measure it |
| --- | --- | --- | --- | --- |
| JavaScript a page downloads first, gzipped | Up to 343 KB, by group | 200 to 365 KB, by group | 200 KB on every page | `pnpm build && pnpm check:size` |
| Styles a page of the site waits for, gzipped | 30 to 32 KB | 42 KB | Stay under it | The same command |
| CI on a pull request, 90th percentile | About 5.5 minutes | None | Under 5 minutes | The run times on GitHub |

"Now" was measured on 24 December 2026. CI is the last 60 green runs on pull requests,
and it is a little above its goal.

- **What counts** is every script the built page asks for at once, with the code of
  a demo on it. Moving code behind `next/dynamic` doesn't lower the number if the
  page still loads it straight away.
- **The limit** is a check. `pnpm check:size` fails above it, in CI too. The
  limits are in `scripts/check-size.ts`.
- **The goal** is where we are going. Nothing fails if a page is above it.
- **Styles** are held apart from the scripts, because nothing shows until they are here.
  `app/site.css` leaves out the classes of the screens and the blocks, which only
  `/view` draws. That took them from 143 KB to 31 KB.
- `/icons` is held at the goal. The other limits are 20 to 35 KB above their
  largest page while the pages of the site still change. When that settles, measure
  again and set each limit about 10 KB above its largest page.
- When a page gets smaller, lower its limit in the same pull request.
- Raise a limit only when what the page gained is worth it, and say why in the
  pull request.
- Never reach a goal by removing something people use, or by loading it later so
  that the page jumps or a control does nothing at first.
