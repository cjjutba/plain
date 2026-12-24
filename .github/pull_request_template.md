## What this changes

<!-- What it does and why. Link the issue it closes, such as "Closes #12". -->

## Checklist

- [ ] `pnpm check` passes (lint, typecheck, check:consistency, test, build, check:size)
- [ ] `public/r/` is rebuilt with `pnpm registry:build` and committed, if the registry changed
- [ ] A note in `.changes/unreleased/` says what changed for people who use Plain (see `.changes/README.md`), and the version is untouched
- [ ] A new component, block, screen or icon is in every place AGENTS.md lists for it
- [ ] Colours, radii and sizes come from tokens, with no raw hex values
- [ ] I looked at the changed pages in dark, light, compact and at phone width
- [ ] For an MCP server change: I called `tools/list` and each tool I touched with a client, and any snapshot change in `tests/mcp.test.ts` is meant
- [ ] Prose is plain words in sentence case, with no em or en dashes

## Screenshots

<!-- For a visual change: before and after, in dark and light. -->
