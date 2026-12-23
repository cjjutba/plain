---
type: fixed
---

A height, a corner or a shadow in `className` now wins over the one of the component. Workarounds such as `h-9!` can go. A class that did nothing before can take effect now, such as `w-[600px]` on SheetContent, so look at the places where you pass one. For the card and composer corners write `rounded-(--card-radius)` and `rounded-(--composer-radius)`, and for a pill `rounded-full`.
