---
type: breaking
---

Callbacks that answer an item (`onInvite`, `onAdd`, `onCreate`, `onRestore`, `onComment` and the like) take only the item, a part of it, `{ error }` or nothing, so wrap a handler that returns something else in braces. Callbacks that only save may answer anything, and there only a throw or `{ error }` counts as a failure. In the forms for signing in, plans and workspaces, answer nothing when it worked: a text is shown as the error.
