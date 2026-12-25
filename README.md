# Plain

A white and black UI kit for web apps, with one accent colour. Tokens and components built on Radix,
installed with the shadcn CLI, restyled with a few CSS variables.

Live at https://plain.cjjutba.dev. Open source under the MIT license, and
contributions are welcome: see [Contributing](#contributing).

## What's in it

- **Tokens.** One file, `registry/plain/tokens.css`, holds every colour (light
  and dark), radius and density size, plus `--brand`, the accent, blue
  until you set your own.
- **71 components.** Actions: button, button group, copy button, toggle, toggle
  group, kbd. Forms: field, input, textarea, label, select, checkbox, radio
  group, switch, slider, number field, input OTP, input group, search field,
  combobox, autocomplete, tag input, composer, calendar, date picker, file
  upload, form. Overlays: dialog, alert dialog, sheet, drawer, popover, hover
  card, dropdown menu, context menu, tooltip, command menu, toast. Navigation:
  tabs, breadcrumb, pagination, navigation menu, menubar, stepper, sidebar.
  Data and layout: badge, avatar, card, alert, accordion, collapsible, code
  block, log view, diff view, code editor, JSON tree, data grid, skeleton,
  separator, scroll area, table, data table, spinner, progress, meter, empty
  state, stat, timeline, tree view, carousel, resizable.
- **Blocks.** Parts of an app built from the components: app shell, page
  header, detail panel, notification panel, provider buttons, verify code,
  settings group, team members, billing, plan picker, API keys, danger
  zone, create workspace, setup checklist, issue table, activity feed,
  comments, board, event calendar, analytics, chat composer, chat thread,
  agent steps and approval card. Free, and installed the same way.
- **Screens.** Whole pages. Built from the blocks: overview, issue list, issue
  page, board, calendar, inbox, projects, settings, plans, AI start, AI chat,
  a short onboarding, and one for not found, error and no access. With a look
  of their own: ten sign in and sign up flows, fifteen onboarding flows and
  sixteen workspace screens (issues, boards, projects, a calendar, documents,
  a CRM, team chat, mail, support, files, analytics, tables, orders and a home
  page). Free too. Installing one brings every part it uses.
- **1223 icons.** Drawn for Plain in six styles, and they move when they are
  used. Install one with `@plain/icon-<name>`, or all of them with `@plain/icons`.
- **Two densities.** `data-density="compact"` on `<html>` or any container.
- **An MCP server.** `https://plain.cjjutba.dev/mcp` gives a coding agent
  every component, block, screen and icon: search, props, usage, source and
  the install command. No key. There is also `/llms.txt`, and each page as
  markdown, for example `/components/<name>.md` and `/screens/<name>.md`.

Radix handles focus and keyboard behaviour. Base UI sits under the four
parts Radix does not have: combobox, autocomplete, number field and meter.
A few components bring one small library each: `input-otp`,
`react-day-picker`, `vaul`, `react-resizable-panels`, `cmdk` and `sonner`.
The data table and the carousel have none.

Plain Pro is the paid part: a whole AI assistant app and more sets of
screens, paid once or yearly. It is not on sale yet. The site shows it with pictures. Its
code is in a private repository, and never in this one.

## Use it in a project

The project needs React 19, Tailwind v4 and shadcn set up.

**Already using shadcn components? Commit first.** Plain replaces files with the
same name: 49 of its components, Button, Dialog and Select among them, share one
with shadcn. Sidebar, Form and Carousel have a different API, and twelve others,
Field, Popover and Combobox among them, leave out parts that shadcn's files
export. The CLI asks about each file. `--dry-run` lists what a command would write, and `--diff` shows
the changes. [The names and the differences](https://plain.cjjutba.dev/docs/installation#existing).

1. Add the registry, once per project:

   ```bash
   npx shadcn@latest registry add "@plain=https://plain.cjjutba.dev/r/{name}.json"
   ```

2. Add pieces by name. Each one brings what it depends on, the tokens included:

   ```bash
   npx shadcn@latest add @plain/select @plain/dialog
   ```

3. Import the tokens in your global stylesheet, after the other imports. The CLI
   writes them to `styles/plain.css`, beside `package.json`:

   ```css
   @import "tailwindcss";
   @import "tw-animate-css";
   @import "shadcn/tailwind.css";
   @import "../styles/plain.css"; /* "../../styles/plain.css" from src/app */
   ```

4. Set the fonts. The registry installs none. The site uses Instrument Sans and
   Geist Mono, and [the docs](https://plain.cjjutba.dev/docs/installation#install) have the lines for Next.js.

To change a colour, the radius or the accent, write your own value below that
import and leave `styles/plain.css` alone, so you can take a newer one later:

```css
:root,
.light {
  --brand: #7a35e0;
}
.dark {
  --brand: #b18cff;
}
:root:root {
  --radius: 6px; /* twice, to win over the one shadcn init writes */
}
```

`npx shadcn@latest add @plain/button --diff` shows what an update would change.
Take the new `styles/plain.css` first (`add @plain/tokens`): every component
needs the tokens in it.

Each release has a git tag. To stay on one, use
`https://raw.githubusercontent.com/cjjutba/plain/v<version>/public/r/{name}.json`
as the registry URL.

Put `class="dark"` on `<html>` for dark mode. The full guide is at
https://plain.cjjutba.dev/docs.

To let a coding agent find and install any part of the kit, connect the MCP server.
For Claude Code:

```bash
claude mcp add --transport http plain https://plain.cjjutba.dev/mcp
```

https://plain.cjjutba.dev/docs/mcp has the setup for Grok Build (formerly
Cursor), VS Code, Codex, Devin Desktop, Gemini CLI, Claude and ChatGPT.

## Work on the kit

You need Node 24 and pnpm (the version is pinned in `packageManager`).

```bash
git clone https://github.com/cjjutba/plain.git
cd plain
pnpm install
pnpm dev             # http://localhost:3000
pnpm lint
pnpm typecheck       # route types, then tsc
pnpm check:consistency  # registry, catalog, demos, details, icons and tokens agree
pnpm test            # the MCP server, the tokens, the site and the components (vitest)
pnpm build           # rebuilds public/r/, then the site
pnpm registry:build  # only public/r/
pnpm check:size      # JavaScript each page downloads, after a build
pnpm check           # all of the above, the same as CI
pnpm test:browsers   # opens the build in Chrome, Safari and Firefox's engines (docs/BROWSER-TESTS.md)
pnpm test:install    # installs Plain into a fresh Next app and builds it
```

GitHub Actions runs `pnpm check`'s steps on every pull request and push to
`main` or `production`, and fails if the build changes a committed file
(such as a stale `public/r/`). A second job runs `pnpm test:install`: it scaffolds a fresh
Next app, serves the freshly built `public/r/` on 127.0.0.1, adds a few items on
their own to see that each brings what it imports, then adds every item and
checks the files, the npm dependencies, the imports, a typecheck and a production
build with the tokens wired in. `--quick` stops before the typecheck, which is
what the nightly install run does on Windows. Add `--keep` or `--dir <path>` to
look at the app afterwards.

The site's pages:

| Route | What it shows |
| --- | --- |
| `/` | Home: what Plain is, screens from the kit and from Pro, how to install it, and the price |
| `/components` | Every component on a card you can use it in, grouped by category |
| `/components/<name>` | One component: preview, code, open in an AI tool, install command, usage, props, source |
| `/components/<name>.md` | The same page as markdown, for agents |
| `/blocks` | Every block as a picture, grouped by category, with a link to try it |
| `/blocks/<name>` | One block at desktop, tablet and phone width, with code, install command, usage and props. Also at `/blocks/<name>.md` |
| `/screens` | Every screen by category, as a picture, with a link to try it |
| `/screens/<name>` | One screen, laid out like a block page. Also at `/screens/<name>.md` |
| `/icons` | Every icon by category, with search and style, size and trigger switches |
| `/icons/<name>` | One icon in every style and size, with its install command, usage, SVG files, props, where Plain uses it and its source. The same as markdown at `/icons/<name>.md` |
| `/try/<name>` | One free block or screen to use, in the whole window |
| `/view/<name>` | One block or screen alone, for the preview frames |
| `/mcp` | The MCP server (Streamable HTTP, stateless, read only) |
| any other address | A 404 page with the main sections |
| `/llms.txt` | The index for language models |
| `/docs` | Introduction, then installation, theming, dark mode, accessibility, AI agents, the MCP server, FAQ and changelog |
| `/design-system` | The rules and the tokens: colour, typography, spacing and density, radius, shadows, motion, icons, focus and layers |
| `/products` | The products as cards, three in a row |
| `/products/<name>` | One product: a preview that can be clicked through, and a tab each for the flows, the screens, the blocks and the components. `#screens` opens a tab. A card opens in a dialog, and every part also has a page under it |
| `/pricing` | What is free, what Pro costs and what is in it |
| `/pro` | What Plain Pro is: a tour of the app, the sets and the price |

### Plain Pro on the site

The names, descriptions and search words of everything in Plain Pro come from
its own lists. Nothing about it is typed into a page here.

```bash
pnpm pro:sync       # read the lists of ../plain-pro into content/pro
pnpm pro:pictures   # take the missing pictures, with Plain Pro on port 3001
pnpm dev:pro        # this site on port 3000 and Plain Pro on 3001, together
```

`pnpm search:pictures` then makes the small copies the search shows.

With `pnpm dev:pro` the Pro pages show the real screens in place of pictures.
Set `PLAIN_PRO_DIR` when Plain Pro is in another folder. The public site always
shows pictures, because a live preview would send the code to every visitor.

React Grab loads in development only, from the installed package
(`components/site/grab.tsx`).
Hold ⌘C over an element to copy its component and file for a coding agent.

The site starts in dark mode. The mode and density you pick are saved
in localStorage under `plain-look`, so they hold across pages, reloads and
restarts. Press D to switch light and dark, and ⌘K (Ctrl K) to search.

To test an install against your local registry, set
`NEXT_PUBLIC_SITE_URL=http://localhost:3000` and point the test project's
`components.json` at `http://localhost:3000/r/{name}.json`.

## Repo layout

```
registry/plain/tokens.css   the token file (ships as styles/plain.css)
components/ui/              the components (ship through the registry)
components/blocks/          the blocks (ship through the registry)
components/screens/         the screens (ship through the registry)
components/icons/           the animated icons that ship, one file each
registry.json               registry items; pnpm registry:build writes public/r/
app/(site)/                 home, products, pricing and Pro
app/(docs)/                 the docs, the design system and the component pages
app/(product)/              the parts of each product, with a sidebar of their own
components/site/            parts the pages share (nav, footer, search, look)
components/docs/            the docs shell, the sidebar and the live demos, one file each
lib/catalog.ts              every component, the docs pages, the design system pages
lib/blocks.ts               every block
lib/screens.ts              every screen
lib/icons.ts                every icon
lib/pro.ts                  what is in Plain Pro, read from content/pro
lib/library.ts              everything free and Pro as one list, for the products page and the search
lib/find.ts                 how the site search ranks that list, and reads typing mistakes
lib/pricing.ts              what Pro costs, and whether it is on sale
lib/details/                the longer guide for each component, by category
components/docs/examples/   the live examples on each component page
lib/examples.ts             cuts one example's code out of its file
lib/highlight.ts            syntax highlighting for code blocks
lib/look.ts                 the saved mode and density
lib/install.ts              the install steps, and the names Plain shares with shadcn
lib/registry.ts             what each registry item writes and brings
lib/kit-search.ts           the search the MCP server uses, over the whole kit
lib/og.tsx                  the picture a shared link shows
lib/site.ts                 the site URL, registry URL and MCP URL
lib/agent.ts                the kit as markdown, for the MCP server, llms.txt and the .md pages
lib/mcp.ts                  the MCP server: tools, resources and the prompt
lib/mcp-tools.ts            tool names and descriptions, shared by the server and the docs
lib/mcp-clients.ts          setup for each MCP client, shared by the docs and the dialog
app/mcp/route.server.ts            serves the MCP server at /mcp
app/sitemap.ts, robots.ts    the sitemap and robots.txt, from the catalog
content/pro/, public/pro/   names, texts and pictures of Plain Pro (written by scripts, never by hand)
content/releases/           one file for each release, from the first one on
.changes/unreleased/        a note for each change since the last release
scripts/                    the checks, the Pro commands, the install test and the release script
tests/                      the vitest tests
e2e/                        the browser tests
.claude/skills/             the steps for work that comes back often, for coding agents
proxy.ts                    a real 404 for an unknown component, block or screen name
DESIGN.md                   the visual rules
AGENTS.md                   rules for coding agents (CLAUDE.md points here)
docs/PRODUCT.md             who it is for and what matters most
docs/THREAT-MODEL.md        what we protect and what we accept
docs/TARGETS.md             the numbers we work towards
docs/BROWSER-TESTS.md       the browser tests: how to run them and what they cover
docs/RELEASING.md           how a release works
REVIEW.md                   what a code review looks for
docs/reference/             the preset page where the look was chosen
```

## Deploy

`main` is staging and `production` is live. Every change goes through a
reviewed pull request into `main`, and Vercel builds each merge at
plain-kit-staging.vercel.app, which is private. The site, the registry and the
MCP server at plain.cjjutba.dev change only on a release, which moves the
`production` branch to the released commit.

`vercel.json` turns previews off for `claude/` branches, which hold unfinished
work, because Vercel's free plan allows 100 deployments a day. Every other branch
gets a preview URL too. A finished `claude/` branch gets one when its commit is
pushed to `preview/<topic>`. A preview shows its own URL in the
install commands, the markdown pages, `/llms.txt` and the MCP answers
(`lib/site.ts`), and its `robots.txt` disallows everything.

The DNS for cjjutba.dev is at Porkbun, with a CNAME for `plain` pointing at
Vercel.

The site can also be built for Cloudflare, where every page is a file. That copy is a
test until the domain moves: `docs/CLOUDFLARE.md`.

## Contributing

Bug reports, requests and pull requests are welcome.

- [CONTRIBUTING.md](CONTRIBUTING.md): setup, the checks, how to add a
  component, block, screen or icon, and the pull request flow.
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md): the Contributor Covenant 2.1.
- [SECURITY.md](SECURITY.md): report security problems privately, not in an
  issue.
- [Issues](https://github.com/cjjutba/plain/issues/new/choose): bug reports,
  component, block and screen requests, and MCP server problems.

## License

The kit, the site and the MCP server are MIT licensed. See [LICENSE](LICENSE).
Pro is separate and has no licence yet. Fonts and logos from other projects
keep their own terms: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
