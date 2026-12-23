---
type: breaking
---

AppShell takes `nav`, `workspaces`, `user`, `onWorkspaceChange`, `onAccount` and `onSignOut`, and has no menu for the ones you leave out. If you put your own links, workspaces and user at the top of `app-shell.tsx`, copy them out before you take the new file, because it brings our links back. Then pass them to AppShell, or as `shell` to a screen. The Members link goes to `/settings/members`.
