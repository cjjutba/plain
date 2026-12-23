---
type: breaking
---

Take the new `styles/plain.css` before any component, with `npx shadcn@latest add @plain/tokens`. Without its tokens the solid red button has no background, cards and dialogs have no corners, and focus marks go missing. The new copy overwrites the file, so first move values of your own, such as `--brand`, to your stylesheet, below the import.
