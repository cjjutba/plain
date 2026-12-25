---
name: land
description: "Bring a finished branch of Plain up to date with main, sort out its conflicts, merge its pull request when the checks are green, and clean up. Use only when CJ asks to merge or land a branch or pull request."
argument-hint: "[branch or pull request]"
---

# Land a branch

Only when CJ asks to merge or land it. Finished work or a green pull request is not
a request. Land one branch at a time, because each merge changes `main` for the
next.

## 1. Look first

```bash
git fetch origin
git worktree list
gh api "repos/cjjutba/plain/pulls?state=open&per_page=100" --jq '.[] | "\(.number) \(.head.ref) \(.title)"'
gh run list --workflow release.yml --branch main --limit 1
```

- Use `gh api` as written here. A cloud session refuses `gh pr`.
- Work in the worktree that has the branch. If it has uncommitted changes you didn't
  make, stop and ask. Another agent may be working there.
- `release/`, `hotfix/` and `-back` branches belong to the `release` skill. Don't
  land them here.
- If a release pull request is open or its run waits for approval, tell CJ before
  you merge. Staging would show your change, but that release would not have it.

## 2. Bring in main

```bash
git merge origin/main
```

Merge, don't rebase. The pull request is squashed at the end anyway. To see the
conflicts before you start, run
`git merge-tree --write-tree --name-only HEAD origin/main`.

| File in conflict | What to do |
| --- | --- |
| `public/r/` | Don't edit it. `git checkout origin/main -- public/r`, and build it again below |
| `pnpm-lock.yaml` | Fix `package.json` first. Then `git checkout origin/main -- pnpm-lock.yaml` and `pnpm install` |
| `registry.json` | Keep the items of both sides. If both changed one item, join its lists. The `icons` item lists every icon |
| `lib/screens.ts`, `lib/blocks.ts`, `lib/catalog.ts`, `lib/icons.ts`, `components/docs/icon-drawings.ts`, the demo `index.tsx` files | Keep the entries of both sides, in the order of the file |
| The same new icon on both sides | Keep the one in `main`, in `components/icons/` and in all its lists. Take it out of your change note. Then look at it where your branch uses it. If yours shows something else, give yours another name. The consistency check finds one that is listed twice |
| The same line of code on both sides | Read why `main` changed it, with `git log -p origin/main -- <file>`. Keep both meanings. If they can't both be true, ask CJ |

Git doesn't see everything. If `main` renamed or removed something your branch uses,
or changed a rule in `AGENTS.md`, your branch has to follow.

```bash
grep -rln '^<<<<<<< ' --exclude-dir=node_modules --exclude-dir=.next .
pnpm registry:build && pnpm check:consistency
git diff --stat origin/main
```

The first command must find nothing. If the consistency check names a file in
`public/r/` with no item, delete that file. The last one must show only what this
branch is for.

## 3. Verify and push

If the branch was verified before, don't verify all of it again. Run the first four
checks of step 2 of the `verify` skill, and open what a conflict or `main` changed
in the parts your branch uses. GitHub builds the merge and tests it in a browser.
If the branch was never verified, or a conflict was large, run the whole skill.
Then commit the merge and push. Never force push.

If there is no pull request, open one with the template in
`.github/pull_request_template.md`.

## 4. Merge

Look at the checks and the review threads. Every check has to pass, the ones that
are not required too, and every thread has to be answered. A comment from a review
bot is a claim to check, not an order.

If checks are still running, wait only if your tools wake you when they finish. In
a cloud session, `subscribe_pr_activity` does, so call it and end your turn. If
nothing can wake you, say which ones are left and stop. Never sit in a loop, and
never `sleep`. This lists what has not passed:

```bash
gh api "repos/cjjutba/plain/commits/$(git rev-parse HEAD)/check-runs?per_page=100" --jq '.check_runs[] | select(.conclusion != "success" and .conclusion != "skipped") | "\(.name): \(.conclusion // .status)"'
```

If a check fails, read only the log of that job and fix it here. If it also fails on
`main`, tell CJ.

If `main` moved while the checks ran, merge it in again only when GitHub says there
is a conflict, or when `main` changed a file or part this branch uses. Each push
starts every check again.

Then squash merge the commit you verified:

```bash
gh api -X PUT repos/cjjutba/plain/pulls/<number>/merge -f merge_method=squash -f sha="$(git rev-parse HEAD)"
```

If GitHub refuses, say what it said. Don't change a branch rule or use admin rights
to get past it.

## 5. Clean up

1. In CJ's own checkout, run `git pull --ff-only`, but only if it is on `main` and
   has no changes. Say so if you skipped it. If `pnpm-lock.yaml` changed, tell him
   to run `pnpm install`.
2. Remove this branch's worktree, if all of these are true: the pull request says
   merged, its last commit is the last commit of the local branch, and
   `git status --short` is empty.

   ```bash
   gh api repos/cjjutba/plain/pulls/<number> --jq '{merged, head: .head.sha}'
   git rev-parse <branch>
   git worktree remove <path>
   git branch -D <branch>
   ```

   Git needs `-D` after a squash. If `git worktree remove` refuses, look at why.
   Don't use `--force`.
3. If the branch had a preview, delete that branch too:
   `git push origin --delete preview/<topic>`. Its commit is in the pull request.
   A cloud session may not delete a branch on GitHub. If it is refused, tell CJ its name.
4. Leave every other worktree alone. Some belong to an app such as Capy or T3 Code,
   which manages its own, and some have work in progress. If you see some whose pull
   request is merged, list them for CJ.

Tell CJ what was merged, which conflicts you settled and how, and which open
branches now conflict with `main`.
