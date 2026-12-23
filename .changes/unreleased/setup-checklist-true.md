---
type: breaking
pr: 16
---

SetupChecklist finishes a step only when `onAction` answers `true`. Before, any answer but `false` finished it, so return `true` from your handler.
