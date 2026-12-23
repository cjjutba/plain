---
type: breaking
---

Blocks and screens no longer show sample people, bills, messages or names. Every data prop starts empty, and a few are required: `plans` on PlanPicker, `picker` on PlansScreen, `defaultIssue` on IssueDetailScreen and `title` on ApprovalCard. The samples that were exported are gone: `ISSUES`, `ISSUE`, `COMMENTS`, `TURNS` and `ITEMS` from the screens, and `PLANS` from the PlanPicker block. `defaultCards`, `defaultEvents`, `defaultItems`, `defaultKeys`, `defaultSteps` and the others like them were read once. Now new content in them replaces what shows.
