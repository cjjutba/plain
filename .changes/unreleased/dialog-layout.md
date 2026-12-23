---
type: breaking
---

DialogContent and AlertDialogContent are flex columns, centred with margins. `grid-rows-*` and `grid-cols-*` on them do nothing, so use the Body parts, or a grid inside. To place one near the top, write `top-[10%] mt-0` in place of `top-[10%] translate-y-0`. They and SheetContent, PopoverContent and HoverCardContent now scroll when they are taller than the window, so anything that hangs outside the box is cut off.
