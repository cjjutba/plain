# Releasing Plain

A merge to `main` changes staging. Only a release changes plain.cjjutba.dev: the
site, the registry and the MCP server, small fixes included.

CJ starts a release with `/release` in Claude Code, or by telling an agent to
release. The agent follows
[.claude/skills/release/SKILL.md](../.claude/skills/release/SKILL.md), which has
every command. This page explains the parts.

## The parts

| Part | What it does |
| --- | --- |
| `.changes/unreleased/` | The notes for every change since the last release. [How to write one](../.changes/README.md) |
| `content/releases/<version>.md` | One file for each release: the changelog entry and the GitHub release |
| `scripts/release.ts` | Proposes the version, writes the release, and runs the checks below |
| `release-note.yml` | Checks the note and the version on every pull request |
| `release.yml` | Moves `production`, checks the live site, makes the tag and the GitHub release |
| `production` branch | What is live. Vercel deploys it |
| `production` environment | Where CJ approves the deploy on GitHub |

## The version

| Bump | When |
| --- | --- |
| Major | A breaking note. An item, an installed file or a token was removed or renamed |
| Minor | A new note. An item or a token was added, or a token has a new value |
| Patch | Everything else |

The script takes the highest one from the notes and from comparing `public/r/`
with the last tag. CJ can go higher, never lower. The number counts from the
last tag.

Before the first release there is no tag. `package.json` and `lib/site.ts` say
0.0.0, the site names no version, and only `new` notes are published.
`scripts/release.ts` has the number the first release gets.

## A release

1. `node scripts/release.ts plan` shows the notes, the changed items and the
   version. CJ confirms the version.
2. `write` makes the release on `release/<version>`: the release file, the version
   in `package.json` and `lib/site.ts`, and the used notes deleted.
3. CJ merges the pull request. Staging shows the release.
4. The Release workflow waits for CI on that commit, then for CJ's approval.
   Only CJ gives it, on GitHub. An agent runs with his login and never does.
5. It moves `production` to the commit. Vercel deploys it.
6. It waits until `/mcp` reports the version and the changed files in `/r` match
   the commit. Then it makes the tag `v<version>` and the GitHub release.

Until step 5 nothing is live. Until step 6 nothing is announced.

## When something goes wrong

- **A step failed.** Run the failed job again from the Actions page. Every step
  can run twice. Moving `production` to where it already is does nothing, and a
  published release is left alone.
- **CJ turns it down on staging.** Fix it on `main` with a note and prepare the
  release again. There is no tag, so the new one takes over the version, or a
  higher one if the fix needs it.
- **CJ decides not to release after all.** Before he approves, cancel the waiting
  run and revert the release commit on `release/<version>-withdraw`. The version
  and the notes are back as they were, and the next release takes them. The
  check allows this only while there is no tag and `production` does not have
  the release.
- **A note reached `main` just before the release was merged.** The workflow
  stops, because the release would ship a change it doesn't list. Prepare the
  release again.
- **The live site is broken.** Use Instant Rollback in Vercel, then ship a
  hotfix. After a rollback Vercel keeps new deployments off the domain until the
  rollback is undone there. Never move or delete a tag: people pin the registry
  to it.

## A hotfix

It branches from `production` as `hotfix/<version>` and goes back into
`production`. CJ's merge is the approval, and the workflow does step 6. If a
release already has the next patch number, waiting on `main` or in an open pull
request, the hotfix takes the one after it, and that release gets a new number
later. Then
`production` is merged into `main` through `hotfix/<version>-back`, with a merge
commit. Until that is done the next release is refused, so it can't drop the
fix.

## What the checks refuse

- A pull request that changes what people get and has no note, or a note that
  is not valid.
- A new version from any branch but `release/<version>` into `main` or
  `hotfix/<version>` into `production`, or from a fork. Only
  `release/<version>-withdraw` may take one back.
- A release with no release file, with notes left over, or with a smaller
  version than its changes need.
- `package.json`, `KIT_VERSION` and the newest release that are not the same
  version (`pnpm check:consistency`).
