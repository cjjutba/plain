# Browser tests

`e2e/` opens the built site in the engines of Chrome, Safari and Firefox and uses
it the way a person would. GitHub runs it in three ways:

| When | What opens | Where |
| --- | --- | --- |
| A pull request | What the change reaches, and the flows | Chrome |
| A risky pull request | The same | All three |
| Every night on `main`, and a release | Every step of every screen | All three |

A change is risky when it touches signing in, the account or paying, a file under 12 or more
screens, or something on every page, such as the bar at the top, the tokens or a package. The
job "Build the site" prints which browsers it chose and why. `e2e/changed.ts` has the
rules. A bug that shows only in Safari's engine or Firefox can wait until the night to be found,
so fix what the night finds first. A change that no browser can show, such as one to the docs in
`docs/`, opens nothing.

For a pull request GitHub builds the site without every icon page, product part and share picture
made ahead (`PLAIN_QUICK_BUILD=1`, `lib/ahead.ts`). The server makes one when a test opens it. The Build
job of the CI workflow does the same. After the merge `main` makes them all, and so do the night and a release.

To run everything by hand, open **Actions, Browsers, Run workflow** on GitHub. Pick the branch,
or leave it on `main`.

```bash
pnpm build
pnpm test:browsers --project=chromium                       # what you changed, and the flows
pnpm test:browsers --project=chromium -g wave-auth-screen   # one screen, all the steps this run has
pnpm test:browsers --project=chromium flows                 # only the whole flows
pnpm test:browsers --last-failed --trace=on                 # what failed, recorded
```

It starts the build in `.next` by itself, on port 3210, and stops it again. It never
uses a server that is already running, so build again after a change.

| Setting | What it does |
| --- | --- |
| `E2E_STEPS=first` | Opens every page, and the first step of each screen |
| `E2E_STEPS=all` | Opens every step of every screen, at both sizes in both modes, as the night does |
| `E2E_BASE=<commit>` | What your change is compared with. `origin/main` by default |
| `E2E_PORT=3300` | Another port, when a second checkout is testing too |
| `E2E_URL=http://...` | Tests a site that is already up, and starts nothing |
| `E2E_CHROMIUM=<path>` | A Chromium that is already installed, when Playwright can't find its own |

A new screen or step is found by itself, from `lib/screens.ts`,
and the list of steps in its demo.

## Which browsers you have

In a cloud session Chromium is there: use `--project=chromium`. If Playwright says
it is missing, add `E2E_CHROMIUM=/opt/pw-browsers/chromium`. The other two can't be
downloaded there, but Playwright's own image has them. Start `dockerd` if Docker does
not answer, start the built site on port 3210, then:

```bash
docker run --rm --init --network host --ipc=host -v $PWD:$PWD -w $PWD \
  -e E2E_URL=http://localhost:3210 mcr.microsoft.com/playwright:v<version of @playwright/test>-noble \
  npx playwright test --project=webkit
```

On your own computer `pnpm exec playwright install` gets all three. GitHub runs the tests
in the same image, in the version of `@playwright/test` that is installed.

"WebKit" is Safari's engine on Linux. It finds most of what breaks in Safari, but it
is not Safari on a Mac or an iPhone. Say "Safari's engine" when you report it.

## What is covered

- **Opening** (`open.spec.ts`): the site's pages, blocks, screens and component pages
  that a change reaches, 1280 wide in light and 390 wide in dark. At night all of them, at
  both sizes in both modes. Each has to load without an error in the
  console or a missing file, show words, pictures and fonts, and not scroll sideways.
- **Accessibility** (also in `open.spec.ts`): an axe scan of each page while it is open on a
  desktop in Chromium. Then the page turns dark and its colours are scanned again. At
  night the whole scan runs in dark too. `KNOWN` in the file lists what we have not fixed.
- **Flows** (`flows.spec.ts`): sign up with a password and a wrong and a right code;
  a whole onboarding with Back and Forward, an address that is taken and an invite
  that fails; an icon picked from a list; an issue changed, deleted and brought back. Each by keyboard alone, with
  a mouse, and at the size of a phone. By keyboard, everything is reached with Tab
  or Shift and Tab, and has to show its focus.
- **The site** (`site.spec.ts`): the links at the top, the search and the
  list pages that follow it, copying a command and
  pasting it, the saved mode, and the menu on a phone.
- **Accounts** (`accounts.spec.ts`): signing in, the account and paying, with a small
  stand-in for the server.

Not covered: a real iPhone, Android or Mac, a screen reader, compact density, how a
page looks, and the flows inside the other screens.

## When it fails

Open the run on GitHub. The job's name says which browser. Its log has the error, and
under "What was on the page" the text of the page at that moment, which is as far as an
agent in a cloud session gets:
`gh api repos/cjjutba/plain/actions/jobs/<id>/logs`. At the bottom of the run's page
is a file with `first-run`, the pictures of what failed, and `test-results`, a
recording of a second run. Open a recording with
`pnpm exec playwright show-trace <trace.zip>`. The second run only records: it can't
turn the check green.

- Fix the page, not the test, unless the page is right.
- Never add a retry, a fixed wait or a skip to get it green. Wait for something that
  is on the page. `ready` and `settled` in `e2e/test.ts` do the usual waiting.
- A test that fails only sometimes found a race. Look at the recording first.

## Known bugs

None that the flows step around. `KNOWN` in `open.spec.ts` lists what the scan
found and we left as it is.
