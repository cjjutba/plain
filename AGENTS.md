<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Plain

Plain is a black and white UI kit (tokens, components, later blocks and
screens) shipped as a shadcn registry and built on Radix. This repo is the
registry, the gallery and the public site at https://plain.cjjutba.dev.

Read `DESIGN.md` before building or restyling anything. `README.md` has the
repo layout and commands.

## Where things live

- `registry/plain/tokens.css`: every colour, radius and density value.
- `components/ui/`: the components that ship. Each one is a `registry.json`
  item. `pnpm registry:build` writes `public/r/`, and `pnpm build` runs it
  first.
- `app/(site)/` and `components/site/`: the site pages and their shared parts.
- `app/gallery/` and `components/gallery/`: the gallery, every state of every
  token and component.
- `lib/look.ts`: the saved mode, accent and density. `LOOK_SCRIPT` in it runs
  in `<head>` before first paint; keep it in step with `parseLook`.
- `lib/site.ts`: the site URL, used for the registry URL and metadata.
- `docs/reference/kit-presets.html`: the preset page where the look was chosen.

## Rules

- Use tokens through Tailwind (`bg-fill`, `text-ink-2`, `rounded-pill`,
  `border-line`, `h-control`, `shadow-pop`), never raw hex values. The only
  exceptions are accent swatches and the deliberately bad "generated" card in
  `components/site/compare.tsx`.
- Write the interface font size as `text-[length:var(--fs-ui)]`. A named size
  like `text-ui` looks like a colour to `cn()`, which then drops the real text
  colour.
- Components import `cn` from `@/lib/utils`. Add every new one to
  `registry.json`, with the Plain parts it needs under `registryDependencies`
  as `@plain/<name>`, then run `pnpm registry:build`.
- Build a component only when a block or screen needs it.
- Every component works in light, dark, both densities and with or without an
  accent. Check it in `/gallery` in each before calling it done.
- Switches that change the look call `useLook()` from
  `components/site/look.tsx`. Don't keep mode, accent or density in local
  state.
- Never copy code from paid kits (Kobra, uiarc Pro, transitions.dev Pro,
  libraries.dev Pro). MIT sources like shadcn may be adapted.
- Pro has no price or licence yet. Don't add one to the site.
- Prose on the site and in docs: plain words, sentence case, no em or en
  dashes.

## Before calling work done

```bash
pnpm lint
npx tsc --noEmit -p .
pnpm build
```

Then look at the changed pages in the browser in dark (the default), light,
with an accent, in compact and at phone width.

## Deploy

`main` is on GitHub (private) and Vercel deploys every push to it, at
plain.cjjutba.dev. Branches get preview URLs.
