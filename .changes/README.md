# Change notes

A pull request that changes what people get adds a note: one small file in
`.changes/unreleased/`, written by whoever makes the change, in the same pull
request. A release turns the waiting notes into
`content/releases/<version>.md`, which is the changelog entry and the GitHub
release.

Never change the version yourself. Only a release does that.

## Before the first release

Nobody has an earlier version, so a note can't say what broke, got better or was
fixed since then. Until the first release:

- Something people can use, such as a screen, a block or an icon, gets a `new`
  note. Say what it is, not how it changed.
- Anything else, a rename or a fix included, gets an `internal` note. If a `new`
  note is no longer true, edit it too.
- Don't name a version.

Only `new` notes are published in the first release.

## The file

Name it after the change, such as `.changes/unreleased/select-focus-ring.md`:

```md
---
type: fixed
---

[Select](/components/select) keeps its focus ring when the menu closes.
```

| `type` | When | Next version |
| --- | --- | --- |
| `breaking` | Someone who installs the item again has to change their code. Say what to change | major |
| `new` | A new component, block, screen, icon, optional prop, variant, token or MCP tool, or a new value for a token | minor |
| `improved` | Something that was there works or reads better | patch |
| `fixed` | Something broken works now | patch |
| `internal` | Nobody using Plain would notice. Not published | patch |

These are breaking:

- An item, export, prop, prop value, token, MCP tool, tool argument or field in
  a tool's answer is removed or renamed, or an optional prop becomes required.
- An item installs its file at another path.
- A callback passes something new that existing handlers don't cover.
- A default changes what the user sees or does.
- A shared part changes so that older copies of other items stop working.
- A higher React or Tailwind major is needed, or a primitive is swapped and
  its props change.
- The `/r`, `/mcp` or `.md` addresses change.

These are not: a refactor with the same props and look, a new npm package that
the CLI installs, or a stricter type that only rejects code that never worked.

## Writing it

- Say what the reader notices, not what the code does. One or two sentences,
  one change in each file. Ten renames are ten notes, so each is easy to find.
- Plain words, sentence case, a period at the end, no en or em dashes.
- `` `code` `` and `[links](/components/button)` work. Nothing else does.
- Leave the pull request number out. The release takes it from the commit. Only
  a note written later, for a change that already merged, says `pr: 12` under
  `type`.
- If your change undoes or replaces one that is still waiting, edit or delete
  that note instead of adding a second one that contradicts it.

## What checks it

The Release note check fails when a pull request changes `app/`,
`components/`, `lib/`, `public/`, `registry/`, `registry.json`,
`next.config.ts` or `proxy.ts` without touching a note, and when a note is not
valid. Run it on your commits with `node scripts/release.ts check`.

[docs/RELEASING.md](../docs/RELEASING.md) has the release itself.
