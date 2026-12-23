---
type: breaking
---

Plain's `--radius` now wins over the one `shadcn init` writes, so a plain `:root { --radius }` of yours no longer does. Write it as `:root:root { --radius: 6px }` below the import. Cards and dialogs read `--card-radius` in place of `--radius-card`, the composer reads `--composer-radius` in place of `--radius-composer`, and pills are always round, so `--radius-pill` changes only the `rounded-pill` class. The classes also set `color-scheme`, so scrollbars and time pickers follow the mode.
