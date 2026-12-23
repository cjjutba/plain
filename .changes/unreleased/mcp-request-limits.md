---
type: improved
pr: 10
---

The MCP server turns away batches of requests and bodies over 64 KB, and answers a request to listen for changes at once instead of holding it open.
