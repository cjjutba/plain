---
type: fixed
---

A Dialog, Sheet or Popover that is not modal no longer takes the focus back from the field you pressed. A dialog opened from a menu row, from another dialog or with an `autoFocus` field in it gives the focus back when it closes. Combobox and Autocomplete also work inside a Popover, and `portal-container.tsx` now comes with it.
