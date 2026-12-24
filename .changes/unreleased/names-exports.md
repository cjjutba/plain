---
type: breaking
---

The types `Comment` from the issues screen and `BoardComment` from the board screen are both `IssueComment` now, so rename those imports. `Provider` is no longer exported from sign-in: import it from `@/components/blocks/provider-buttons`.
