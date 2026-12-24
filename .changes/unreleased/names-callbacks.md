---
type: breaking
---

On IssueDetailScreen, `onField` is now `onFieldChange` and `onTasks` is now `onTasksChange`. On EmailSignIn and EmailSignInScreen, `onEmail` is now `onSend`, so rename all three where you pass them.
