---
type: breaking
---

Blocks and screens no longer show sample people, bills, messages or names. Every data prop starts empty, and a few are required: `plans` on PlanPicker, `picker` on PlansScreen, `issue` on IssueDetailScreen and `title` on ApprovalCard. The samples the screens exported (`ISSUES`, `ISSUE`, `COMMENTS`, `TURNS`, `ITEMS`, `PLANS`, `USES`) are gone.
