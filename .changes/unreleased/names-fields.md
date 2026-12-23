---
type: breaking
---

In the items of NotificationPanel and ActivityFeed, `body` is now `text`. In the cards of Board and the tasks of OverviewScreen, `due` is now `dueLabel`, so rename both in the data you pass. `due` on a project stays an ISO date.
