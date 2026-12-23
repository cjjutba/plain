---
type: breaking
---

AppShell takes `user`, `workspaces`, `nav`, `onWorkspaceChange`, `onAccount` and `onSignOut`, and has no menu for the ones you leave out. If you put your own links, workspaces and user at the top of `app-shell.tsx`, move them to these props before you take the new file, or pass them as `shell` to a screen. Without them our links come back, and there is no account menu and no Sign out. The Members link goes to `/settings/members`.
