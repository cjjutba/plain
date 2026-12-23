---
type: breaking
---

The auth forms head themselves with an h1 and the other blocks with an h2, Board columns and the approval card included. Check a page that has its own h1, and any test or style that looks for `data-slot="card-title"` in a block. `heading={false}` on AuthLayout leaves the h1 to a form inside it.
