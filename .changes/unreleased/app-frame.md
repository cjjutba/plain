---
type: breaking
---

AppShell takes `user`, `workspaces`, `nav`, `onWorkspaceChange`, `onAccount` and `onSignOut`, and has no menu for the ones you leave out. If you put your own links, workspaces and user at the top of `app-shell.tsx`, move them to these props before you take the new file, or pass them as `shell` to a screen. Taking it without them brings back our links and leaves no account menu and no Sign out. AppFrame is new and keeps the sidebar in a layout while the pages change. Every app screen takes `shell`, and inside an AppFrame it draws only its page. The shell marks the section a page is in and has a skip link. The Members link goes to `/settings/members`.
