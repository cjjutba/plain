---
type: new
pr: 16
---

The screens can save one change at a time. `onCreate` and `onUpdate` are on the issues, board, projects and calendar screens, `onDelete` and `onRestore` on issues and calendar, `onMove` on the board, and `onRead` and `onArchive` on the inbox. IssueTable takes `onUpdate`, `onDelete` and `onRestore`. Pass these, or `onChange` for the whole list, because without either the controls are not drawn.
