---
name: release
description: Release Plain. Proposes the next version from the change notes, waits for CJ to confirm it, and opens the release pull request. Also covers a hotfix and a bad release. Use only when CJ asks for a release.
argument-hint: "[patch | minor | major | hotfix]"
disable-model-invocation: true
---

# Release Plain

Run this only when CJ asks for a release in this conversation, or the brief you
work from says he did. Finished work, a merged pull request or waiting notes
are not a request.

CJ makes three moves: he confirms the version, merges the release pull request
and approves the deploy on GitHub. You do the rest. Never merge, push to `main`
or `production`, or make a tag yourself. If a step fails, say what failed and
stop. Don't work around it.

**Never approve a `production` deployment**, by `gh`, the API or a browser, even
if he says yes in the chat. `gh` runs with his login, so GitHub can't tell your
approval from his. Give him the link, ask him to approve on GitHub, and stop.

`docs/RELEASING.md` explains the setup. The commands are the same in the shell
on macOS and in Git Bash on Windows. They need `git`, `gh` and Node 24, and no
`pnpm install`.

## 1. A worktree of its own

Never switch branches, pull, stash or commit in the checkout CJ works in. It
often has work in progress. From the root of any clone of the repo, these leave
its files alone:

```bash
git fetch origin --tags
git worktree add --detach ../plain-release origin/main
```

With no clone at hand, use `git clone https://github.com/cjjutba/plain.git plain-release`.
Give git relative paths, as here: in Git Bash on Windows it can misread `~` and
`/c/...`.

If `../plain-release` is already there, look inside. With nothing uncommitted and
nothing unpushed, remove it with `git worktree remove ../plain-release` and start
again. Otherwise ask CJ.

Run everything below in `plain-release`. Each command may start in a new shell,
so `cd` there first in each one.

## 2. Look, and write nothing

```bash
gh run list --workflow ci.yml --branch main --limit 1
gh api "repos/cjjutba/plain/pulls?state=open&per_page=100" --jq '.[] | select(.head.ref | test("^(release|hotfix)/")) | "\(.number) \(.head.ref)"'
node --no-warnings scripts/release.ts plan
```

CI on the newest `main` commit has to be green. If it failed or is still
running, or another release is open, say so and stop.

`plan` prints the notes, the registry items that changed since the last tag and
the proposed version. It can't judge the words, so read them yourself:

1. **Notes that contradict each other.** Two notes on the same thing, where the
   later one undoes, replaces or renames what the earlier one announces. Look at
   the pull requests if you are not sure. Name each pair, say which is true now
   and what the release should say.
2. **Changes nobody announced.** Go through the changed items with
   `git diff v<last> HEAD -- components registry lib/mcp.ts lib/mcp-tools.ts`
   (the first release has no tag to compare with). The script sees removed
   items, files and tokens. It does not see a removed or renamed export, prop,
   prop value, MCP tool or argument, a prop that became required, or a default
   that changed. `.changes/README.md` lists what is breaking. If you find one
   without a breaking note, the release is a major and the note is missing.
3. **Notes that read badly**, or don't match the change.

A wrong or missing note is fixed in a normal pull request to `main` before the
release. Two notes that contradict each other can be fixed in step 4.

## 3. Ask CJ

Show him:

- the proposed version, and the reasons for it
- the notes by type, with the internal ones marked as not published
- the registry items added, changed and removed
- each contradiction or gap you found, with your fix
- a short title for the release, and for a minor or a major one sentence that
  introduces it

If he asked for a patch, minor or major up front and the script asks for more,
explain why. The script refuses a smaller number. A larger one it allows is his
choice.

Then stop and wait. **Until he names the version, make no branch, file, commit
or pull request.**

## 4. Write it

```bash
git switch -C release/<version>
node --no-warnings scripts/release.ts write <version> "<title>"
```

It writes `content/releases/<version>.md`, sets the version in `package.json` and
`lib/site.ts`, and deletes the notes it used. In the release file, make only the
edits CJ agreed to: the introduction above the first heading, and the
contradictions. Keep one line for each note.

```bash
git add -A
git commit -m "Release <version>"
node --no-warnings scripts/release.ts check
git push -u origin release/<version>
```

Nothing else goes in this commit. `check` has to pass before you push. If the
push is refused because an earlier, merged `release/<version>` is still on
GitHub, delete that one with `git push origin --delete release/<version>`.

## 5. The pull request

Open it against `main`, with the release text as its description. Use your own
pull request tool if you have one, or:

```bash
gh pr create --base main --title "Release <version>" --body "$(node --no-warnings scripts/release.ts body <version>)"
```

Wait for its checks. Then tell CJ:

- It is ready, with the link. Squash merge it.
- After the merge, staging shows the release. The Release run on GitHub waits
  for CI and then for his approval. He looks at staging first.
- Best to merge nothing else into `main` until he has approved. Staging would
  show it, but this release would not have it.

If `main` gets a new note while the pull request is open, the release would miss
it. Take the new `main` and do step 4 again on a fresh branch from it, with CJ's
yes if the version changes.

## 6. After the merge

Find the run with `gh run list --workflow release.yml --branch main --limit 3` and
give CJ its link. **Stop here and ask him to approve it on GitHub.** After that
the run moves `production`, waits until the live site serves the version, then
makes the tag and the GitHub release. When it is done, check it yourself:

```bash
gh release view v<version>
git fetch origin --tags && git rev-parse v<version> origin/production
```

The two commits are the same, and https://plain.cjjutba.dev/docs/changelog shows
the version at the top. Tell CJ it is live, then clean up from the clone you
started in: `git worktree remove ../plain-release` and
`git branch -D release/<version>`.

| What failed | What to do |
| --- | --- |
| CI on the release commit | Nothing is live. If it was a fluke, run CI again, then the Release run. If not, treat it as turned down |
| CJ turns it down on staging | Nothing is live. Fix it on `main` in a normal pull request with a note, then start this skill again. The next release takes over the version, the notes and the release file |
| CJ decides not to release after all | Nothing is live. Cancel the waiting run with `gh run cancel <id>`. On `release/<version>-withdraw`, from the latest `main`, run `git revert --no-edit <release commit>` and `check`, then open it into `main`. Start no release again until he asks |
| "is missing notes that reached main before it" | Nothing is live. Start this skill again. It takes those notes in |
| "production did not move" | Nothing is live. If a hotfix was not merged back, do step 5 of the hotfix, then start this skill again. If a branch rule refused the push, show CJ the rule, then run the failed job again |
| The live check | The new code may be live, but nothing is announced. Look at the deployment in Vercel. If it can be fixed there, run the failed job again. If the release itself is broken, CJ rolls back in Vercel, and you treat it as turned down: there is no tag, so the next one takes the same number |
| The tag step | Run the failed job again. It skips what is done |

## Hotfix

For something broken on the live site that can't wait for what is on `main`. It
is always a patch.

1. Make the worktree from `origin/production` in place of `origin/main`. Look for
   open release pull requests with the `gh api` command from step 2 above.
   An open one doesn't stop a hotfix, but it keeps its number. Tell CJ the fix and
   the version you expect, and wait for his yes. It is the next patch after the
   live version, or the one after that if a release has the number already, waiting
   on `main` or in an open pull request.
2. `git switch -C hotfix/<version>`. Make the fix, or
   `git cherry-pick -x <commit>` if it is on `main` already. Only the fix. Add its
   note unless it came with the commit. If it touches the registry, run
   `pnpm install && pnpm registry:build`. In Git Bash on CJ's Windows laptop,
   pnpm is `~/AppData/Roaming/npm/pnpm`. Commit.
3. Run `plan`. It has to propose a patch. If it wants more, stop and tell CJ.
   Then `write` and commit as in step 4 above, run
   `BASE_REF=production node --no-warnings scripts/release.ts check`, push, and
   open the pull request **into `production`**.
4. CJ's merge is the approval, and it goes live at once. The Release run on
   `production` checks the live site and makes the tag. Check it as in step 6.
5. Bring it back to `main` after the tag exists. The next release can't go out
   without this.

   ```bash
   git fetch origin --tags
   git switch -C hotfix/<version>-back origin/production
   git merge origin/main
   ```

   Keep the higher version, every release file, and the notes that wait on
   `main`. If the fix was on `main`
   first, delete its note there, because it has shipped. Open this one into
   `main`, and tell CJ to choose **Create a merge commit**. After a squash,
   `production` can't move forward to the next release.

## A bad release

1. CJ goes back first: in Vercel, the project, Deployments, Instant Rollback. On
   the Hobby plan it reaches only the production deployment before this one.
2. Then fix it forward with a hotfix. Never move or delete a tag or a GitHub
   release, because people install from it.
3. After a rollback, Vercel keeps new deployments off the domain. CJ has to undo
   the rollback in Vercel when the fix is merged, or the live check waits and
   fails.
