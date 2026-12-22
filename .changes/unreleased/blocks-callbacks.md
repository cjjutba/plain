---
type: breaking
---

A control whose callback you leave out is not drawn, such as Remove without `onRemove`. A callback that saves may be async, and fails by throwing or by answering `{ error: "Say why" }`. The block then takes back only that change and says so. A create may answer the saved item, and its id is used. SetupChecklist finishes a step only when `onAction` answers `true`.
