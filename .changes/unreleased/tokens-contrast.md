---
type: breaking
---

Take the new `styles/plain.css` before any component (`add @plain/tokens`). Every component needs the tokens in it. On an older copy the solid red button has no background, cards and dialogs have no corners, and focus marks go missing. If you put values of your own in that file, such as `--brand`, move them to your stylesheet first, because the new copy overwrites them. Text and state colours are darker in light mode and lighter in dark, so everything people read is 4.5 to 1. `ok-ink`, `warn-ink`, `danger-ink` and `danger-fill` are new, for words, icons and the solid red button. `ok`, `warn` and `danger` stay for dots, tints and borders. If you set your own `--ok`, `--warn` or `--danger`, set the new ones too, or text and the red button keep Plain's colours.
