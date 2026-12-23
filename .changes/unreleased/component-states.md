---
type: breaking
---

Page links that are disabled have no `href`. The ends of Carousel and DataTable paging use `aria-disabled`. A calm Alert is `role="status"`. The look of Toggle, ToggleGroup, Tabs, Switch, RadioGroup and Checkbox follows `aria-pressed`, `aria-selected` and `aria-checked`. If an override of yours on `data-state` has no effect any more, write it on those. DataTable names a row checkbox after its first column, puts `aria-label` on the table and not on the box around it, and keeps the row range beside the number selected.
