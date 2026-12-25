---
name: verify
description: "Check a change to Plain by running the built site and trying to break it. Use after every change to this repo, before you say it is done, commit it or open a pull request. The files you changed decide which steps to run."
user-invocable: true
---

# Verify a change

Run everything from the root of the checkout you changed. If you changed no
files, there is nothing to verify. A release has its own checks in the `release`
skill.

## 1. Pick the steps

Look at `git status --short` and `git diff --stat origin/main`, then find the row.
If more than one fits, do them all.

| What changed | Steps |
| --- | --- |
| Only `.md` files nothing imports, or `.claude/` | Read it again. Check that each path, command and link in it exists. Then step 6 |
| Only `tests/`, `e2e/`, `scripts/` or `.github/` | 2, and run the script or the tests you changed. Then 5 and 6 |
| `components/`, `registry/`, `app/`, `content/`, `lib/`, `public/`, config or packages | 2, 3, 4, 5, 6 |
| `lib/mcp*.ts`, `lib/agent.ts`, `lib/kit-search.ts`, `app/mcp/` or what a tool prints | 2, 3, the MCP part of 4, 5, 6 |

## 2. Check and build

These are the parts of `pnpm check`. The first four don't depend on each other,
so run them at the same time:

```bash
logs=$(mktemp -d)
for part in lint typecheck check:consistency test; do
  (pnpm "$part" > "$logs/$part.log" 2>&1; echo "$part: exit $?") &
done
wait
echo "$logs"
```

Then the build, because it rewrites `public/r/`, which the consistency check reads.
This one makes only a few pages of each long list ahead, and the server makes the others
when you open them. GitHub makes them all once the change is on `main`. It still takes a minute or two, so run it as
a background command of your tool and read the diff while it runs:

```bash
logs=$(mktemp -d)
PLAIN_QUICK_BUILD=1 pnpm build > "$logs/build.log" 2>&1; echo "build: exit $?"
echo "$logs"
git status --short
```

GitHub checks the page sizes too. Run `pnpm check:size` here only when your change can
make a page heavier. A change that adds many pages needs a `pnpm build` without
`PLAIN_QUICK_BUILD` first, because only that one counts the files on Cloudflare.

Every part has to exit 0. If one doesn't, read its log, fix it and run only that
part again. If `public/r/` changed, those files belong to your change. A changed MCP
snapshot has to be meant before you run `pnpm test -u`.

**While you are still fixing,** run only what the fix can break: `pnpm lint` and
`pnpm typecheck` take seconds after their first run, and
`pnpm exec vitest run --changed origin/main` runs the tests that import what you
changed. A test that reads a file from disk is not found that way. So when nothing
is left to fix, run all of this step once more if the code changed since the last
full pass.

**Waiting.** Never wait with `sleep`. It waits too long, or not long enough. Start
a long command as a background command of your tool, which tells you when it ends.
If your tool has none, run it in the foreground with a long timeout. Run one build
or browser test at a time, because two at once make both slow and tests time out.

## 3. Start the build

Use a free port. Other worktrees often have a server up, and you would be testing
their code.

```bash
port=3100; while lsof -iTCP:$port -sTCP:LISTEN >/dev/null; do port=$((port+1)); done
nohup pnpm exec next start -p $port > /tmp/plain-verify-$port.log 2>&1 &
echo $port
```

A new shell forgets `$port`, so write the number it printed in the commands below.

## 4. Try to break it

**Browser tests.** Run the ones for what you changed, on a server of their own:

```bash
pnpm test:browsers --project=chromium -g wave-auth-screen > /tmp/plain-browsers.log 2>&1; echo "exit $?"; tail -20 /tmp/plain-browsers.log
```

Change the name to what you changed, or use the name of a test. Without `-g` it opens
all that your change reaches, which GitHub does for you: Chrome for each pull request,
Safari's engine and Firefox too when the change is risky, and everything at night. So
don't run all of it here. Read GitHub's result once, and only the log of what failed.
`docs/BROWSER-TESTS.md` has the options, what counts as risky, and what to do when one
fails. If you changed a flow the tests walk, or fixed a bug they could have caught, change
`e2e/` with it.

Open what you changed: `/components/<name>`, `/screens/<name>`,
`/icons/<name>`, or the page itself. `/view/<name>` shows a screen alone. If
you changed a shared part, a token or an icon, open two or three things that use
it as well.

**Looks.** Dark is the default. See it in light, in compact and at 390px wide too.
Set the look in the page, then reload:

```js
localStorage.setItem("plain-look", JSON.stringify({ mode: "light", density: "compact" }))
```

At 390px, `document.documentElement.scrollWidth` must not be more than
`innerWidth`. Take screenshots and look at them. Read the browser console for
errors and hydration warnings.

**Use.** Do the ones that fit your change:

- No data, one item, hundreds of items, and a very long name with no spaces.
- Only the keyboard: Tab, arrows, Enter. The focus ring shows, and focus goes
  back to the trigger when a popup closes.
- Escape halfway, a click outside, a double click on submit, the same action twice.
- A callback that is slow, one that throws, and one that answers
  `{ error: "Say why" }`. The block puts back what it showed and says so. With no
  callback, the control is not drawn.
- A `className` such as `h-9` on the component wins.
- Inside a dialog, and with reduced motion on.

The demos can't show every case. For the others, change a demo for a moment under
`pnpm dev`, and put it back after.

**Install.** If you changed an item in `registry.json`, its files or its
dependencies, run `pnpm test:install --quick --dir "$(mktemp -d)"`. CI runs the
full one.

**MCP.** Call the list, each tool you touched, and each of those with a name that
doesn't exist:

```bash
curl -s localhost:$port/mcp -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_component","arguments":{"name":"button"}}}'
```

`tools/list` is the method for the list, with no `params`. Open the `.md` page of
what you changed too, such as `/components/button.md`.

**Large changes.** For a new screen, or a change to tokens or a part that many
others use, use a workflow to find edge cases: one agent each for looks, keyboard
and focus, and failing callbacks. For anything smaller, do it yourself.

Fix what you find. After each fix, run the part of step 4 that failed, on a new
build, and the quick checks of step 2.

## 5. Review it

Skip this if you changed only `.md` files or `.claude/`. Otherwise run the
`code-review` skill at `medium` on your branch, once, when the checks pass and
before you open the pull request. It follows `REVIEW.md`. If your agent has no such
skill, read the whole diff against `REVIEW.md` yourself.

Check each finding against the code. Fix the real ones together, then run step 2
in full once and the part of step 4 they touch. Don't review again unless a fix
was large.

## 6. Finish

- Stop your server: `lsof -tiTCP:$port -sTCP:LISTEN | xargs kill`. Put back any
  demo you changed to test.
- If people who use Plain will notice the change, it has a note in
  `.changes/unreleased/`.
- Push once, now that it is checked. A `claude/` branch gets no preview from
  Vercel. If the pull request is ready and a page looks different, give it one
  preview, as Deploy in `AGENTS.md` says.
- Say what you ran and what it showed: the result of each check and the review, the pages and
  looks you opened, what you tried and what you fixed. If it didn't build or
  start, give the error. If you skipped a step, say which and why.
