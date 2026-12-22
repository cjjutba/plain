---
type: added
---

AppFrame keeps the sidebar in a layout while the pages change. AppShell takes `user`, `workspaces`, `nav`, `onWorkspaceChange`, `onAccount` and `onSignOut`, marks the section a page is in, and has a skip link. Every app screen takes `shell`, and inside an AppFrame it draws only its page. The Members link goes to `/settings/members`.
