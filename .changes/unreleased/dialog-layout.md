---
type: breaking
---

DialogContent and AlertDialogContent are flex columns, centred with margins. Replace `grid-rows-*` with the Body parts, and `grid-cols-2` with `grid grid-cols-2`. To move one, free the opposite edge: `top-[10%] bottom-auto` in place of `top-[10%] translate-y-0`, and `left-0 right-auto` in place of `left-0 translate-x-0`. They and SheetContent, PopoverContent and HoverCardContent now scroll when they are taller than the window, so anything that hangs outside the box is cut off.
