# Contributing to Plain

Thanks for helping. Plain is a white and black UI kit for web apps: tokens,
components, blocks and screens built on Radix and shipped as a shadcn
registry. This repo is both the registry and the site at
https://plain.cjjutba.dev, including the MCP server at `/mcp`.

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
To report a security problem, follow [SECURITY.md](SECURITY.md) instead of
opening an issue.

## Before you start

- For a bug, a request for a component, block or screen, or a problem with
  the MCP server, open an issue with the matching template first. For a
  larger change, wait until we agree on the shape in the issue, so your work
  is not wasted.
- Small fixes (typos, broken links, an obvious bug) can go straight to a
  pull request.

## Set up

You need Node 24 (the version CI uses) and pnpm. The pnpm version is pinned in
`packageManager` in `package.json`; `corepack enable` picks it up.

```bash
git clone https://github.com/cjjutba/plain.git
cd plain
pnpm install
pnpm dev   # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs the site locally |
| `pnpm lint` | ESLint. After the first run it only reads the files you changed |
| `pnpm typecheck` | `next typegen`, then `tsc` |
| `pnpm check:consistency` | Checks that registry.json, `public/r/`, the catalog, blocks, screens, demos, details, examples, icons and design tokens agree, and that the version matches the changelog |
| `pnpm test` | Tests for the MCP server, the tokens, the site, the components and the release script (vitest) |
| `pnpm registry:build` | Rebuilds `public/r/` from `registry.json` |
| `pnpm build` | Runs `registry:build`, then builds the site |
| `pnpm check:size` | Checks how much JavaScript each page downloads, after a build. [docs/TARGETS.md](docs/TARGETS.md) has the limits |
| `pnpm test:browsers` | Opens the build in the engines of Chrome, Safari and Firefox and walks the main flows. [docs/BROWSER-TESTS.md](docs/BROWSER-TESTS.md) has the options |
| `pnpm test:install` | Installs Plain into a fresh Next app, the way a user would, and builds it |
| `pnpm check` | All of the above in order: lint, typecheck, check:consistency, test, build, check:size. Not `test:install`, which takes minutes and runs in CI |

Run `pnpm check` before you open a pull request. CI runs the same steps on
every pull request and fails if the build changes a committed file. The usual
cause is a stale `public/r/`: run `pnpm registry:build` and commit
`public/r/` with your change.

A change to an MCP tool's arguments or output changes its snapshot in
`tests/mcp.test.ts`. Check that the change is meant, then run
`pnpm test -u` and commit the new snapshot.

## Read these first

- [DESIGN.md](DESIGN.md) has the visual rules. Read it before you build or
  restyle anything.
- [AGENTS.md](AGENTS.md) has the full rules for this repo: where every list
  lives, what each new piece needs and the checks before a change is done. It
  is written for coding agents, and it is the same list people follow. If this
  file and AGENTS.md disagree, AGENTS.md wins.
- [docs/PRODUCT.md](docs/PRODUCT.md) says who Plain is for and what matters
  most, and [docs/THREAT-MODEL.md](docs/THREAT-MODEL.md) what we protect.
- [README.md](README.md) has the repo layout and the site's routes.

## Adding things

This is a summary. AGENTS.md has the details, and `pnpm check:consistency`
fails if you miss a place.

- **A component** goes in `components/ui/` and imports `cn` from
  `@/lib/utils`. Add it to `registry.json` with the Plain parts it needs
  under `registryDependencies` as `@plain/<name>`, then run
  `pnpm registry:build`. Add an entry in `lib/catalog.ts`, a demo in
  `components/docs/demos/`, a guide in `lib/details/` and two to
  four examples in `components/docs/examples/`.
- **A block** is one file in `components/blocks/`, built only from
  `components/ui/`. It needs a `registry:block` item in `registry.json`
  listing every Plain part it imports, an entry in `lib/blocks.ts` and a
  demo in `components/docs/block-demos/`. Its sample data goes in
  `components/docs/samples/`, and it calls back on every change so an app
  can save it.
- **A screen** is one file in `components/screens/`, named `<name>-screen`
  and built from blocks. It needs an item in `registry.json`, an entry in
  `lib/screens.ts` and a demo in `components/docs/screen-demos/`.
  Never name another company's product as its reference.
- **An icon** is Plain's own drawing, never from an icon package. Draw it on a
  16 grid with a 1.5 line, in every style of `ICON_STYLES`, with a motion of at most 600ms that
  starts and ends at rest (DESIGN.md has the rules). Add it in four places: a file
  in `components/icons/`, `lib/icons.ts`,
  `components/docs/icon-drawings.ts` and an `icon-<name>` item in
  `registry.json`. Anything that uses an icon lists `@plain/icon-<name>`
  under `registryDependencies`.

A few rules that catch people out:

- Use tokens through Tailwind (`bg-fill`, `text-ink-2`, `border-line`),
  never raw hex values.
- Plain ships white and black with one accent, `--brand`. Don't add colour presets.
- Radix is the primitive library. Use Base UI only for a part Radix does not
  have. Don't add a library before checking that CSS or Radix cannot do it.
- Kit components animate with CSS only.
- Never copy code from paid kits. MIT sources like shadcn may be adapted.
- Prose on the site and in the docs uses plain words and sentence case, with
  no em or en dashes.

## Add a change note

If your change reaches people who use Plain (the site, the registry or the MCP
server), add a small file in `.changes/unreleased/`:

```md
---
type: fixed
---

[Select](/components/select) keeps its focus ring when the menu closes.
```

The type is `breaking`, `new`, `improved`, `fixed` or `internal`.
[.changes/README.md](.changes/README.md) says which to use. The next release
puts it in the changelog. Don't change the version: only a release does.
[docs/RELEASING.md](docs/RELEASING.md) explains how one is made.

## Check it in the browser

Every component works in light, dark and both densities. Before you open a
pull request, look at each page you changed in dark (the default), light,
compact and at phone width. Press D to switch light and dark. The Comfortable
and Compact switch on `/design-system/typography` sets the density. Both are
saved, so they hold across pages.

## Branches and pull requests

Every change goes through a reviewed pull request into `main`. Nobody pushes
to `main` directly. `main` is staging: a merge does not change
plain.cjjutba.dev. Your change goes live with the next release, which moves
the `production` branch to the released commit.

1. Fork the repo, or create a branch if you have write access. Name it for
   the change, such as `fix-select-focus` or `add-rating-block`.
2. Keep each pull request to one change. Write the title in sentence case,
   saying what it does, such as "Add a rating block".
3. Run `pnpm check` and do the browser check above.
4. Open the pull request and fill in the template. Link the issue it closes.
5. CI must pass and a maintainer must approve before it is merged. Pull
   requests are squash merged.

A branch gets a preview deployment, so reviewers can see the change running.
Branches that start with `claude/` hold unfinished work and get none.

## License

Plain is MIT licensed. By contributing you agree that your contribution is
licensed under the [MIT License](LICENSE).
