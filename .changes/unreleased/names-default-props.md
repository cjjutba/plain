---
type: breaking
---

`settings` on SettingsGroup is now `defaultSettings`, because the block keeps its own copy, like the other `default` props. Rename it, also in the `groups` you pass to SettingsScreen.
