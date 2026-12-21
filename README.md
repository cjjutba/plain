# Plain

A black and white UI kit for web apps. Tokens and components built on Radix,
installed with the shadcn CLI, restyled from one CSS file.

Live at https://plain.cjjutba.dev.

## What's in it

- **Tokens.** One file, `registry/plain/tokens.css`, holds every colour (light
  and dark), radius, density size and the accent slot.
- **13 components.** Button, input, textarea, label, select, checkbox, switch,
  badge, avatar, tooltip, dropdown menu, dialog and tabs.
- **Four accents and two densities.** Pick them with `data-brand` and
  `data-density` on `<html>` or on any container.

Coming next: the app shell (one sidebar in four layouts, expanded or collapsed
to an icon rail), then list, settings, AI start and overview screens. Those
will be Plain Pro. Pro has no price or licence yet.

## Use it in a project

The project needs React, Tailwind v4 and shadcn set up. Add the registry to
`components.json` once:

```json
"registries": {
  "@plain": "https://plain.cjjutba.dev/r/{name}.json"
}
```

Then add pieces by name. Each one brings what it depends on, the tokens
included:

```bash
npx shadcn@latest add @plain/select @plain/dialog
```

The tokens land in `styles/plain.css`. Import them after shadcn's CSS:

```css
@import "shadcn/tailwind.css";
@import "../styles/plain.css";
```

Put `class="dark"` on `<html>` for dark mode. The full guide is at
https://plain.cjjutba.dev/docs.

## Work on the kit

```bash
pnpm install
pnpm dev             # http://localhost:3000
pnpm lint
pnpm build           # rebuilds public/r/, then the site
pnpm registry:build  # only public/r/
```

The site has six pages:

| Route | What it shows |
| --- | --- |
| `/` | Home: hero, live preview, component cards, the token file, install |
| `/components` | Every component card, filterable, with its install command |
| `/tokens` | Every token in light and dark, both densities, the accents |
| `/docs` | Install, usage, theming, token utilities, FAQ |
| `/pricing` | Free and Pro, the roadmap |
| `/gallery` | Every token and component state, for checking work |

The site starts in dark mode. The mode, accent and density you pick are saved
in localStorage under `plain-look`, so they hold across pages, reloads and
restarts. Press D to switch light and dark.

To test an install against your local registry, set
`NEXT_PUBLIC_SITE_URL=http://localhost:3000` and point the test project's
`components.json` at `http://localhost:3000/r/{name}.json`.

## Repo layout

```
registry/plain/tokens.css   the token file (ships as styles/plain.css)
components/ui/              the components (ship through the registry)
registry.json               registry items; pnpm registry:build writes public/r/
app/(site)/                 home, components, tokens, docs, pricing pages
app/gallery/                the gallery page
components/site/            parts the site pages share (nav, footer, cards, look)
components/gallery/         the gallery's sections
lib/look.ts                 the saved mode, accent and density
lib/site.ts                 the site URL and registry URL
DESIGN.md                   the visual rules
AGENTS.md                   rules for coding agents (CLAUDE.md points here)
docs/reference/             the preset page where the look was chosen
```

## Deploy

Vercel builds every push to `main` and serves it at plain.cjjutba.dev. The
DNS for cjjutba.dev is at Porkbun, with a CNAME for `plain` pointing at
Vercel.
