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

Plain is a white and black UI kit (tokens, components and screens)
shipped as a shadcn registry and built on Radix. This repo is the registry and the public site at https://plain.cjjutba.dev.

Read `DESIGN.md` before building or restyling anything. `README.md` has the
repo layout and commands. `docs/PRODUCT.md` says who Plain is for and what wins
when a task leaves you a choice.

## Where things live

- `registry/plain/tokens.css`: every colour, radius and density value.
- `app/globals.css`: all the styles, for `/view`. `app/site.css` is the same
  without the classes of the screens, for every other page. So
  draw a screen in a `/view` frame or as a picture, never straight on
  a page of the site.
- `components/ui/`: the components that ship. Each one is a `registry.json`
  item. `pnpm registry:build` writes `public/r/`, and `pnpm build` runs it
  first.
- `components/blocks/`: what several screens share, which is the sign in buttons and the logo. They
  ship with the screens and are not listed anywhere. There are no free blocks: the ones on
  `/blocks` are parts of the Pro products.
- `components/screens/`: the screens that ship, one file each, built from
  `components/ui/`. Their names end in `-screen`, so they never clash with
  a component. Each is a `registry:block` item in `registry.json`.
- `app/view/[name]/` shows a screen alone for the preview frames. `app/try/[name]/` is
  where people use one: that frame as large as the window, under a thin bar
  (`components/site/try-window.tsx`). "View preview" on the page of a product opens the live app in a
  new tab, at the address of that product (`components/site/preview-link.tsx`). Where Plain Pro doesn't run it opens
  `/try/<product>`, which has its pictures to click through (`components/site/product-window.tsx`).
- `components/site/product-video.tsx`: the video in the Preview tab of a product. `video` in
  `lib/showcase.ts` turns it on and says which files it needs.
- `lib/screens.ts`: every screen (category, description, usage, notes, props), with its own
  categories in `SCREEN_CATEGORIES`. The screens page, the sidebar, the search
  and the MCP server group them by it. The live demos are in `components/docs/screen-demos/` and link
  to each other through `/view/<name>`.
- `components/icons/`: the animated icons that ship, one file each. An icon is one
  list of shapes and a motion. `icon-frame.tsx` plays it, `icon-styles.tsx` paints it
  in every style, `icon-motion.ts` has the moves, and `icon.tsx` brings them together. `lib/icons.ts` lists them with the words people search
  for, `components/docs/icon-drawings.ts` maps each name to its drawing for
  `/icons`, and each is an `icon-<name>` item in `registry.json`. `icons` is
  the item with the files of all of them. Each icon has a page at `/icons/<name>`,
  built from the same list.
- `ICON_STYLES` in `lib/icons.ts`: the styles every icon is drawn in. The pickers,
  the pages, the SVG files and the MCP server read it. A new style is a line
  there, a value in `IconVariant` in `icon.tsx`, and a case in `icon-styles.tsx`.
- `lib/icon-svg.ts`: an icon as an SVG file, taken from its component.
- `lib/packs.ts`: on Cloudflare the files of eight icons are one, and so are those of eight parts of a product. The Worker
  takes the one asked for out of it.
  Link to an icon with `components/docs/icon-link.tsx`, so a list doesn't ask for every page ahead.
- `components/site/near.tsx`: loads a page when someone rests on a link to it, for every link of the
  site, so a link does nothing for that itself. A new part of the site with pages goes in its `PAGES`. The links
  of a long list also take `WHOLE_PAGES` from `lib/ahead.ts`.
- `components/docs/icon-outlines.ts`: the drawing of an icon as data. `/icons` sends
  every outline this way. The code of the icons loads when someone reaches for
  another style.
- `components/blocks/plain-mark.tsx`: the Plain logo, and the only place it is drawn. `PlainMark` takes the size and
  colour of the text around it, with the stone in `--brand`, `mono` makes it one colour and `PlainTile` puts it on a tile. The header, shared
  links and every screen use it, and it ships with the screens. `docs/LOGO.md` has the steps to change it.
- `components/site/kit-providers.tsx`: the tooltips and toasts around live
  parts. The layouts of the pages that show some use it. The list on `/icons`, the docs and
  the design system have none, so they stay lighter.
- `components/docs/built-page.tsx`: the page with the live preview of a free screen.
- `components/site/library-card.tsx`: a picture with its name under it, on the home page and on the pages with
  every screen or block. There a free picture has "Try it" on it (`components/site/try-link.tsx`),
  which opens it live. Put it on every new list of free pictures. The home page has
  none: its pictures are quiet, and the page of a screen opens it live.
- `components/site/list-page.tsx`: the page with every screen or block, and the page
  of one group (`/screens/auth`, `/blocks/ai-assistant-app`), which is a line in the menu of the first. They have no sidebar.
  `library-list.tsx` is the list on them, 24 cards at a time, and keeps what it shows in the address (`?tab=`, `?show=`, `?sort=` and `?q=`).
  `lib/list-groups.ts` says what the groups
  hold. A group never has the name of a screen, because they share one
  address. A product's screens are only on its own page.
- `app/(site)/` and `components/site/`: the marketing pages (home, pricing,
  the products and Pro) and the
  parts they share with the docs (nav, footer, search, look switches).
  `footer-mark.ts` places the dots of the mark in the footer, and `footer-art.tsx` loads it near the end of a page.
  `hero-water.ts` places the ones behind the headline of the home page, and `hero-dots.tsx`
  loads it after the page. `dot-rings.ts` draws the rings of both, and what a drawing of
  dots needs besides its dots is in `dot-canvas.ts`.
- `content/pro/` and `public/pro/`: what the site says and shows about Plain Pro.
  `pnpm pro:sync` and `pnpm pro:pictures` write them from the private
  repository, so never edit them by hand. `content/pro/addresses.json` has where each screen is in its app. `lib/pro.ts` reads them, and every page,
  the sidebar, the search and the counts read that. A new screen or product in
  Plain Pro shows up with no page to edit, but a product needs its line in
  `lib/showcase.ts`. `content/pro/links/` says where the links on the pictures of a
  product are, so its preview can be clicked through.
- `lib/skills.ts`: the agent skills of Plain Pro, for `/skills`, the menu, the search and the counts, and what
  our test of them measured. The skills are paid, so only their names and our own words about them are here.
  `components/site/skill-art.tsx` has a picture for each one, and `compare.tsx` the slider over two pictures.
- `components/site/frame.tsx`: how wide the site is. `WIDTH` is where it stops growing, `GUTTER` the same with the room at the sides,
  `COLUMN` the column in the middle for prices and text, and `PICTURES` the grid of whole pages. Use
  these and never a width of your own on a page.
- `components/site/main-nav.tsx`: the links in the middle of the nav, and the panel the bar
  grows into. A new kind of thing is a line in `library-pages.tsx`, a drawing in
  `library-art.tsx` and its number in `lib/nav-counts.ts`. Those three run on the server,
  so they add no JavaScript. `phone-menu.tsx` shows the same.
- `components/site/bar-away.ts`: moves the bar at the top with the page, away on the way down and back on the way
  up, and `filter-row.tsx` follows it. The box around the bar in `nav.tsx` keeps it still beside a sidebar.
- `components/site/page-picture.tsx`: the picture of a whole page, from edge to edge, on
  the products page and for the flows and screens of a product. `PartPicture` in
  `pro-picture.tsx` is the one for a block or a component.
- `components/docs/pro-stage.tsx`: the preview of anything in Pro. `pro-open.ts` is the
  one place that decides between a picture and the real thing, which runs there by itself. It also knows the address
  of each product (`useOwnTab`), which it reads from Plain Pro. Every link to a live app uses that and opens a new tab.
- `components/site/page-top.tsx`, `filter-row.tsx`, `filter-menu.tsx` and `unlock-pro.tsx`: the top of a page that lists
  things, the row over its pictures with tabs, a menu for either end of that row, and the button to the prices. With
  `stays` the row stays under the bar while the list scrolls. On a phone the row is one line, and
  `filter-button.tsx` has what is at its right end, behind one button. `product-list.tsx` puts them to work on the products
  page, and `library-list.tsx` on the screens and blocks. `kinds` and `added` in `lib/showcase.ts` say where a product is listed.
- `lib/new.ts`: how many days a product is new. Its badge (`components/site/new-badge.tsx`), the New tab and the
  "Newest" sort go by it and go away by themselves, in the browser. A new product needs only its real `added` time.
- `components/site/product-pieces.tsx` and `product-dialog.tsx`: a card on the page of a
  product opens its flow or part in a dialog as large as the window. The card is still a link to its own page.
  `product-morph.ts` grows the preview out of its card and back. The dialog has no X and no switches: it has a
  back arrow, a bookmark, View preview and the arrows to the next one.
- `lib/library.ts`: everything there is, free and Pro, as one list. The
  search asks for it at `/api/library`.
- `components/site/search-dialog.tsx`: the site search. `lib/find.ts` ranks the list
  and reads typing mistakes, `lib/recent.ts` keeps what was opened and searched for last in the
  browser, and `lib/list-query.ts` lets the Screens and Blocks pages follow the words
  through `?q=`. The words, `/api/library` and the pictures load when it opens.
- `public/thumbs/`: the small pictures in the search. After new pictures in
  `public/shots/` or `public/pro/`, or a new component, run `pnpm search:pictures`
  with the site running. A name takes that one again.
- `lib/product-logos.ts`: the logo of each product, a mark on a tile in the colours of its app. `components/site/product-icon.tsx`
  and `logo-tile.tsx` draw it. Draw a new one from what the product does, readable at 20px and in one colour, and like no known logo.
- `lib/showcase.ts`: the line and the cover of each product. Its first lines
  say how to add a product. `ORDER` in it has the order and the pictures of the products page, and
  "More products" on the page of a product. A product that is not there comes last.
- `lib/pricing.ts`: what Pro costs, once and yearly, and whether it is on sale. CJ
  decides both. `components/site/pricing.tsx` has the price cards and the table, and
  `components/site/inside.tsx` the cards on the pricing page that people can use.
- `app/(site)/page.tsx`: two pages at one address. A visitor gets the landing page, and
  someone who is signed in gets the library as the whole page. Both are in the HTML.
  `MEMBER_SCRIPT` in `lib/member-script.ts` sets `data-member` on `<html>` before the first paint, and
  the `member:` and `visitor:` classes show the right one. The library has no login: every page of it is open.
- `components/site/library-home.tsx` and `library-grid.tsx`: that library, with its names, tabs and
  pictures. `lib/latest.ts` has the order
  of "Latest" and what the other tabs show, and `BY_DATE` is for the New tab of the screens page. Add a new set of
  screens to both. The page carries the first
  cards, and `lib/cards.ts` cuts the rest into small files that `lib/use-cards.ts` asks for.
- `components/site/home-film.tsx`: the film under the headline of the landing page, with a small copy for phones. Its
  files are in `public/home/`, filmed from the products in the private repository by `kit/scripts/product-video/home.ts`.
- `components/site/more-on-scroll.tsx`: the end of a list that grows while someone scrolls. Use it for every such list.
- `components/site/home-*.tsx`: the rest of the landing page, from the top: what turns over in the headline
  (`home-swap`), a search that types itself over a row of screens (`home-search`, and `lib/finds-script.ts` so a reload goes on where it was), a tile for each
  kind of thing (`home-kinds`, `home-parts`), the line and the talk for an agent (`home-agent`) and the
  fan at the end (`home-fan`). Each tile moves in a way of its own: `home-deck` for the products, `home-icons`, `home-parts`, and
  the `move` of `home-swap` for the others. What they show is picked in `app/(site)/page.tsx`. They show pictures: the
  ones of Pro are in `public/pro/`, and the ones of the free screens in `public/shots/`,
  read with `lib/shots.ts`. `seen.ts` stops what moves when nobody looks, and for less motion.
- `public/shots/`: pictures of the free screens. The home page and the
  overviews show these, never a live frame: each frame is a whole page to load. After a change to how one looks, or a new one, run
  `pnpm screen:pictures <name>` with the site running (`pnpm dev` is enough).
- `app/(docs)/` and `components/docs/`: the docs (`/docs`), the design system
  (`/design-system`) and the component pages. Screens and blocks are in `app/(site)/`, with no sidebar. The icons are in
  `app/(icons)/` and the parts of a product in `app/(product)/`, because every page
  carries the lists its sidebar gets and those get only their own. Full width, with a
  sidebar on the left that lists the section you are in (`sidebar.tsx`) and
  shows the picture of a flow or a screen of a product when it is pointed at (`peek.tsx`). Its filter
  uses `ALIASES` from `lib/kit-search.ts`. Its groups fold, and
  `lib/folds.ts` keeps what someone folded. The name of a group opens the
  group and the arrow folds it. The icons
  have a shorter list of their own (`icon-nav.tsx`). No
  page has a breadcrumb. Component pages have "On
  this page" on the right, with Preview first and links to the markdown and
  the top under it. Docs and design system pages have no "On this page", and
  their column is centred.
- `lib/design-tokens.ts`: the values the design system pages list, and the
  counts on its overview cards. Keep it in step with `tokens.css`. The pages
  draw them with `TokenList` and `TokenRow` from `components/docs/tokens.tsx`.
  Their sections are in `components/docs/design/`, a file per topic, and a page
  puts together the topics that belong with each other.
- `lib/catalog.ts`: every component (category, description, usage, props),
  the docs pages (`DOC_PAGES`) and the design system pages (`DESIGN_PAGES`).
  The sidebar, the search, the component pages and every count on the site
  read it.
- `components/docs/demos/`: one live demo per component, a file each, with a
  default export. `index.tsx` lists them by name and loads each one on its own,
  so a page never downloads the others. `screen-demos/` works
  the same way.
- `lib/details/`: the longer guide on each component page (when not to use
  it, examples, keyboard, accessibility, motion, small screens, notes for
  AI, related), keyed by name, split by category. The `.md` pages and the
  MCP server print the same data. Write it from the component's source and
  its primitive, never from memory.
- `components/docs/examples/<name>.tsx`: the live examples. Each one is an
  exported function with no props, listed by its name in the component's
  `examples` in `lib/details/`. `lib/examples.ts` cuts the function and the
  imports it uses out of the file for the code view, so an example ends at
  the first `}` in column 0 and keeps the data it shows inside it.
- `lib/highlight.ts`: syntax highlighting for code blocks, coloured by tokens.
- `app/api/source/[name]/`: the file of a free screen, highlighted. The Code tab and Copy on
  the page of a screen get it from there (`components/docs/source.ts`), so the page never carries it.
- `lib/look.ts`: the saved mode and density. System is saved as a choice, and `mode` is what shows. `LOOK_SCRIPT` in it runs
  in `<head>` before first paint; keep it in step with `parseLook`.
- `lib/site.ts`: the site URL, used for the registry URL, the MCP URL and
  metadata. On staging it is the short staging address, and on any other Vercel
  preview the preview's own branch URL, so never
  write plain.cjjutba.dev by hand in a page, a tool or a markdown answer.
- `lib/mcp.ts` and `app/mcp/route.server.ts`: the MCP server at `/mcp`. Tool names
  and descriptions are in `lib/mcp-tools.ts`, client setup in
  `lib/mcp-clients.ts`, and the markdown every tool returns in
  `lib/agent.ts`. `/llms.txt` and `/components/<name>.md` use the same
  module.
- `scripts/cloudflare.ts`, `cloudflare-worker.ts` and `wrangler.jsonc`: the site as files
  for Cloudflare. `docs/CLOUDFLARE.md` explains it. A route that runs on a server is
  named `route.server.ts`, and a new one, a redirect with a pattern or a header has
  to be added to the script too.
- `lib/accounts.ts`, `app/(site)/(account)/` and `components/site/account/`: the pages to sign in, for the
  account and after paying. They are off on the live site, and what they ask is answered by a server that is
  not here. Read `docs/ACCOUNTS.md` before a change. Signing in uses the sign in buttons of the screens.
- `lib/install.ts`: the install steps, and the file names Plain shares with
  shadcn. `lib/registry.ts`: what each registry item writes and brings.
  `lib/whole-screen.ts`: the site gives a screen with all its parts in one file, so an
  install doesn't ask for them one by one. `public/r/` keeps them apart.
  `lib/kit-search.ts`: the search behind the MCP server, with its aliases.
  `lib/og.tsx`: the picture a shared link shows.
- `components/docs/example.tsx`: loads the examples of one component. Add a line
  for each new component. It and the three demo `index.tsx` files stay client
  components, or a page would download every demo.
- `.changes/unreleased/`: a note for each change since the last release, and
  `content/releases/`: a file for each release. `lib/releases.ts` reads both for
  the changelog page.
- `docs/THREAT-MODEL.md`: what we protect and what we accept. Read it before a
  change to `/mcp`, a workflow or a script, and before you harden anything.
- `e2e/` and `playwright.config.ts`: the browser tests. `docs/BROWSER-TESTS.md`
  says how to run them, what they cover and what to do when one fails.
- `docs/TARGETS.md`: the numbers we work towards, and how to measure them.
- `REVIEW.md`: what a code review here looks for.
- `docs/reference/kit-presets.html`: the preset page where the look was chosen.

## Rules

- Use tokens through Tailwind (`bg-fill`, `text-ink-2`, `rounded-full`,
  `border-line`, `h-control`, `shadow-pop`), never raw hex values. The two
  exceptions are the provider logos, and the `look` at the top of a screen that
  has its own.
- The components and the site are white and black with one blue
  accent, `--brand`. `DESIGN.md` says where it goes. The main button stays ink.
  An app sets `--brand` for a colour of its own. There is no `data-brand`, and
  don't add colour presets back.
- The MCP server is read only and stateless. A new tool goes in
  `lib/mcp-tools.ts` (the docs page lists it from there) and in `lib/mcp.ts`.
  Anything a tool reads from disk must be listed for `/mcp` under
  `outputFileTracingIncludes` in `next.config.ts`.
- Icons are Plain's own. Never add `lucide-react` or another icon package, not
  even for one icon. If one is missing, draw it: a 16 grid, a line of 1, real
  proportions with one `stone`, and a motion from `icon-motion.ts` that takes less
  than a second. The styles come by themselves. `DESIGN.md` has the rules. Then add it to the
  four places above.
- A component or screen that uses an icon lists `@plain/icon-<name>`
  under `registryDependencies`.
- Provider logos (Claude, ChatGPT, Grok Build and so on) live in
  `components/site/brand-icons.tsx` in their own colours. A logo whose real
  colour is black uses `currentColor`, so it turns white in dark mode.
- The prompt the "open in" buttons hand over is `componentPrompt` in
  `lib/agent.ts`. Keep it in Plain's words and pointing at Plain's URLs.
- In `components/ui`, `components/blocks` and `components/screens` write the
  sizes, corners and shadows in the form a class merger knows:
  `h-(--control)`, `min-h-(--row)`, `rounded-full`, `rounded-(--card-radius)`,
  `shadow-(--elev-card)`. `cn("h-control", "h-9")` keeps both and the wrong one
  wins, so a `className` on the component would do nothing.
  `pnpm check:consistency` fails on the short names there. They are fine in an
  app and on the site.
- Focus is `focus-ring` or `focus-ring-inset`, never a ring utility.
- A component that takes `ref`, `onClick`, `onKeyDown` or another handler it
  also needs itself merges the two: the caller's runs first, and the
  component's own only if the event was not prevented. A button inside a
  component has `type="button"`.
- Built-in words (Close, Clear, Remove) are props with English defaults.
- Write the interface font size as `text-[length:var(--fs-ui)]`. A named size
  like `text-ui` looks like a colour to `cn()`, which then drops the real text
  colour.
- Components import `cn` from `@/lib/utils`. Add every new one to
  `registry.json`, npm packages with a range such as `cmdk@^1`, with the Plain parts it needs under `registryDependencies`
  as `@plain/<name>`, then run `pnpm registry:build`.
- A new component also needs an entry in `lib/catalog.ts` and a demo in
  `components/docs/demos/`. Its page, its sidebar link, its search result
  and the counts come from those two. Then give it a guide in `lib/details/`
  and two to four examples in `components/docs/examples/`.
- Don't add a block in Plain's own look. New parts come from real products.
- Every callback that saves something may be async and is awaited. It fails by
  throwing or by answering `{ error: "Say why" }`, which `attempt` in
  `lib/block-utils.ts` reads. Any other answer means it worked, so its type is
  `SaveAnswer`. On failure the screen puts back what it showed and says so. A
  create may answer the saved item, so the server's id is used. A control whose
  callback is missing is not drawn.
- `lib/block-utils.ts` also has the shared link handler, initials, money, dates
  and ids. Use it instead of copying them.
- A new screen is a file in `components/screens/`, an item in `registry.json`
  listing every component it imports, an entry in `lib/screens.ts`
  and a demo in `screen-demos/`. Build it from the components. It never ships
  sample people, bills or messages: data props start empty and the samples live in
  `components/docs/samples/`. Call back on every change so an app can save it.
- A new screen looks like a real product: its steps, layout, sizes, spacing,
  colours, corners and type. Never average several looks into one.
- Never name a reference in this repo: no company or product that a screen was
  measured on, in code, comments, descriptions, docs, notes, tests, branch
  names, commits or pull requests. The references and the measurements live in
  the project's private files, under `references/`. `pnpm check:consistency`
  fails on the usual phrases, but it can't know every name. Names of tools
  Plain works with, sign in providers, and licence notices stay.
- Such a screen covers the whole flow, with its errors, waits and last step,
  not only the first page. One install brings all of it.
- Never ship the product's brand: no name, logo, illustration, photo,
  marketing copy or font that is not free. The brand on it is Plain, so its demo passes
  `PlainMark` as the logo and never a shape of its own. The
  registry name says what it looks like (`pill-auth-screen`).
- Its look is a list of Plain's tokens set again on the screen's outer
  element, light and dark, with `data-density` on that element so the derived
  tokens follow. Parts from the kit then take the look with no change. A font
  comes from an `@fontsource-variable` package, imported in the screen's file
  and listed under `dependencies`, so it never touches the app's own font.
  Set `mode` in `lib/screens.ts` to the mode its preview starts in.
- Every component and screen in this repository is free. Every block on the site is a part of a Pro product. Don't put one
  behind Pro.
- Never put anything from Plain Pro here but its names, descriptions, search
  words, pictures, addresses and where the links on a picture lead: no source, props, usage, registry file or compiled code, on
  any branch. This repository is public. `tests/pro.test.ts` checks the files.
- Everything from Pro has `ProBadge` wherever it is listed or shown, `small` where it repeats: each row
  of the sidebar and the search, each card and each name in a list, also when the whole list is Pro. Only the
  names at the top of the signed in home have it once, beside the title of their column. The title of the products page has none: its line says that the code comes with Pro. The pictures of the search on the landing page have none either, as CJ asked. What is free has no badge and no
  "Free" label. Only the filter on Screens says Free. A list that is all Pro, such as Blocks, has no filter.
- A Pro preview runs the real app for every visitor, from a site of its own that is built in Plain Pro.
  Where that is not set (`NEXT_PUBLIC_PRO_URL`) or closed, it is a picture. Screens that belong
  to no product are always pictures online. No text explains which one it is.
- A new docs or design system page is a folder under `app/(docs)/` plus one
  line in `DOC_PAGES` or `DESIGN_PAGES`. Its title, sidebar link, search
  result and previous and next links come from that line.
- Marketing pages have no frame lines, section rules or background textures.
  Don't add a border that is not part of a card or a control.
- A card that is a link has no hover effect: no zoom, lift, shadow or colour. Its arrow
  has `play="none"`. Icon cards still play their icon.
- Don't move a highlight between items with `layoutId`. Inside the sticky bar
  it re-measures on scroll and jumps. Place it from `offsetLeft`, as
  `useSpot` in `components/site/main-nav.tsx` does.
- Radix is the primitive library. Use Base UI (`@base-ui/react`) only for a
  part Radix does not have: combobox, autocomplete, number field, meter.
  Don't add another library for a component before checking that CSS or
  Radix cannot do it. The carousel is CSS scroll snap, the board and the
  event calendar drag with pointer events, and the data table has
  no table library.
- Client components never import from `lib/catalog.ts`. A layout or page
  calls `navIndex()` and passes the result down as props, so the long usage
  strings stay on the server.
- The nav is on every page, so what it opens (search, phone menu, tooltips)
  loads through `useOnDemand` in `components/site/on-demand.ts`. Don't import
  `motion.tsx`, `section.tsx`, a dialog or a tooltip in the nav or in `frame.tsx`.
- Site motion goes through `components/site/motion.tsx` (`motion/react`).
  Put `Calm` from it around a part that moves by itself. The layout has none, so a page without such a part stays lighter.
  Kit components animate with CSS only, so they install without it.
- A route with a dynamic segment reads `params` inside `<Suspense>`, and so
  does any client part that calls `usePathname`. See
  `app/(docs)/components/[name]/page.tsx` and `components/site/nav.tsx`.
- Every component works in light, dark and both densities. Check its page
  under `/components` in each before calling it done.
- Switches that change the look call `useLook()` from
  `components/site/look.tsx`. Don't keep mode or density in local
  state.
- Never copy code from paid kits (Kobra, uiarc Pro, transitions.dev Pro,
  libraries.dev Pro). MIT sources like shadcn may be adapted.
- The site shows real apps only. Don't add a made-up app, customer or quote.
- The products in Pro are the ones in `lib/showcase.ts`. Only a finished one is
  added. The sets are screens, not products, so don't count them as products or
  promise a server with them.
- The price of Pro is in `lib/pricing.ts`. It has no licence or date yet, so
  the site must not name any. `app/(site)/(legal)/` has the privacy, terms and refunds
  pages. They say only what CJ decided and what the checkout really does. Where accounts are off, as on the live site, nothing may look
  like a checkout.
- Prose on the site and in docs: plain words, sentence case, no em or en
  dashes.
- Keep the site short. A title has at most six words, and one sentence of at most
  twelve goes under it, or nothing. A section heading is one short sentence. A
  card with a preview shows only its name. A longer `description` is for agents and
  search engines, so give it a `summary` for the page.
  `pnpm check:consistency` counts the words of that line.

## Skills

The steps for work that comes back often are in `.claude/skills/<name>/SKILL.md`.
Read the one that fits before you start.

- `new-screen`: make a screen, from studying a product to the pull request.
- `kit-review`: look for bugs in parts that already ship.
- `verify`: check your own change. Run it every time.
- `land`: merge a branch and clean up, only when CJ asks.
- `release`: release Plain, only when CJ asks.

## Change notes and releases

- A change to what people get (the site, the registry or the MCP server) adds a
  note in `.changes/unreleased/`, in the same pull request.
  `.changes/README.md` has the types and what counts as breaking. A required
  check fails without one.
- If your change undoes one whose note is still waiting, edit or delete that
  note.
- There is no release yet, so the version is 0.0.0. Don't name a version, past or
  coming, on the site, in the docs, in a note or in a pull request.
- Never change the version in `package.json` or `lib/site.ts`, or add a file to
  `content/releases/`. Only a release does.
- Start a release only when CJ asks for one. Then follow
  `.claude/skills/release/SKILL.md`. `docs/RELEASING.md` explains it.
- Never approve a `production` deployment on GitHub, not even when CJ says yes
  in a chat. `gh` runs with his login, so GitHub can't tell your approval from
  his. Stop and ask him to approve it there.

## Before calling work done

Every time you change a file in this repo, run the `verify` skill
(`.claude/skills/verify/SKILL.md`) before you say the work is done, commit it or
open a pull request. Don't wait to be asked. It picks the steps from what you
changed. It runs the same checks as `pnpm check`, but lint, typecheck,
consistency and tests at the same time, and leaves the full build and the page sizes to
GitHub, so don't run `pnpm check` as well.

CI runs the same steps and fails if the build changes a committed file, so commit
`public/r/` after `pnpm registry:build`. Never make a browser test pass with a retry,
a fixed wait or a skip.

## Deploy

`main` is staging and `production` is live at plain.cjjutba.dev. Every change
goes through a reviewed pull request into `main`, which Vercel builds at a
private preview URL. Production changes only on a release, site and docs fixes
included: the release moves the `production` branch to the released commit.
Never push to `production` yourself.

Vercel's free plan allows 100 deployments a day, and every project of the
account shares them. So `vercel.json` turns previews off for `claude/` branches,
and a push there costs nothing. A branch with any other name still gets a
preview for each push. While you work:

- Name a branch for unfinished work `claude/<topic>`.
- Don't use a preview to check your work. Run the built site yourself, as the
  `verify` skill says.
- Commit as often as you like, but push finished steps, not every small fix.
- When the pull request is ready for CJ and it changes what a page shows, give
  that commit one preview:
  `git push origin HEAD:refs/heads/preview/<topic>`. The link appears in the
  pull request's checks. Push there again only when CJ needs to see a newer
  version. No other work goes on a `preview/` branch.
- Don't use Vercel's ignored build step for this. A build it skips still counts.
