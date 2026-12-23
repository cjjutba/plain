---
type: breaking
---

On NotificationPanel, `onOpenItem` is now `onNavigate` and gets the `href` of the item, not the item. Write `onNavigate={(href) => router.push(href)}`, also in the `notifications` you pass to OverviewScreen.
