---
type: breaking
---

`issue` on IssueDetailScreen is now `defaultIssue`, and `settings` on SettingsGroup is now `defaultSettings`, because both parts keep their own copy, like the other `default` props. Rename them, also in the `groups` you pass to SettingsScreen.
