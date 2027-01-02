# Where things live

What each file and folder of this repository does. Paths are from the root. When you add a
file that someone would have to search for, add its line here, not in `AGENTS.md`.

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
  (`components/site/try-window.tsx`). "View preview" on the page of a product opens its demo in a new tab, at the address of the
  product, on the page its card shows (`components/site/preview-link.tsx`, `startOf` in `lib/showcase.ts`). `/try/<product>` is for links
  from before that: it goes on to the same demo, and shows the linked pictures where Plain Pro isn't open (`components/site/product-window.tsx`).
- `components/site/product-motion.tsx`: how a product opens. Its card grows into the preview on the page of the product, and Back puts it into
  its card again, with the movement of the library (`item/grow.ts`). From product to product the next preview pushes the one before out. A still copy of the page before stays for that. `app-shell.tsx` loads it after the page. A card needs a link to
  the product in an `li` with `data-item-box` around its picture. `product-preview.tsx` is that preview,
  and `product-cover.ts` what they tell each other. The preview plays the film of the card, and the same video goes along both ways.
  No app runs on that page: "View preview" opens it, on the page the card shows (`startOf` in `lib/showcase.ts`).
- `components/site/product-install.tsx`: the install command under the preview and the main button beside "View preview". A free product shows the command to everyone, one of Pro only to someone who has Pro.
- `lib/films.ts`: which products have a film for their cards, and its files and stills. `components/site/product-film.ts` has the one video of
  each product, which moves from its card to its page and plays on. `film-of.tsx` is the place it stands in, and the button that pauses them all.
- `lib/card-films.ts`: which screens and blocks have a film for their card, from `content/pro/films.json`. `pnpm pro:films` writes that from
  Plain Pro, whose demos give the films. They play by themselves while their card is in the window, with the same `product-film.ts`. `late-films.tsx`
  loads it after a long list.
- `components/site/film-place.tsx`: the last picture of a film, which stands there after a reload until the film plays.
- `lib/screens.ts`: every screen (category, description, usage, notes, props), with its own
  categories in `SCREEN_CATEGORIES`. The screens page, the search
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
  It brings the code of every icon, and so do `lib/icon-shapes.ts` and
  `lib/icon-markdown.ts`. Never import one in a file that other pages use too, such as
  `lib/agent.ts` or `lib/library.ts`.
- `lib/drawing-svg.ts`: an icon as an SVG file from its drawing alone, for the Pro icons that were unlocked in
  the browser. `docs/ACCOUNTS.md` says how they get there.
- `lib/all-icons.ts`: every icon, the free ones of the kit and the ones of Plain Pro. `lib/icons.ts` has only the free ones, so a list, a count or a search of
  all icons reads this one. An icon of Pro is here by name and as pictures, never as lines, SVG or code. `pnpm pro:icons` writes
  `content/pro/icons.json` and the pictures from Plain Pro. `components/docs/pro-icon.tsx` shows one in the colour of the text.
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
  colour of the text around it, with the button in `--brand`, `mono` makes it one colour and `PlainTile` puts it on a tile. The header, shared
  links and every screen use it, and it ships with the screens. `docs/LOGO.md` has the steps to change it.
- `components/site/kit-providers.tsx`: the tooltips and toasts around live
  parts. The layouts of the pages that show some use it, and so does the one of the icons. The docs and
  the design system have none, so they stay lighter.
- `components/plain-icons/` and `app/(app)/(icons)/`: Plain Icons, at `/icons`. It is a page of the library like the
  others: a title, the row of `collection-bar.tsx` with the category, its own search (`lib/find.ts`), the style, the
  size and the sound, and a card for every icon that can be used (`wall.tsx`), which is the free ones, or all of them
  once they are unlocked (`unlock.ts`, `key-window.tsx`). Under the free ones a panel counts the Pro ones of the same
  kind or search over faded pictures (`full-set.tsx`), and a card sends the free ones by email (`send-icons.tsx`). A bar
  of one line at the bottom (`dock.tsx`) is for the one that was picked, with a menu for what is used less.
  `app.tsx` has the filters and the address. `/icons/<name>` is the same page
  with that icon picked, so there is no page of details. That page asks for the others at `/api/icons/all`
  (`lib/listed-icons.ts`). Of an icon of Pro the bar has a picture and the way to get Pro, never code. `lib/item-icon.ts`
  has what the bar asks for, at `/api/items/icon/<name>`. A press plays the sound of an icon, and the button in the header
  turns it off. `components/docs/icon-sound-names.ts` reads which sounds the kit supplies. The wall uses separate previews in `public/icon-sounds/` for the rest. They are
  written from the scores and recordings of Plain Pro, which stay there, so never edit one by hand.
- `app/(app)/(library)/landing-pages/` and `lib/landing-pages.ts`: `/landing-pages`, the websites that come with the products, one card each. They are
  read from the flow with the id `landing` of each product, so a new one shows up there, in the sidebar and on the page of its product with no page to edit.
- `app/(app)/(library)/gradients/` and `components/site/gradients/`: `/gradients`, a list like the others (`list.tsx`) whose cards open in the view
  of `components/site/item/`, as the kind `gradient`. That view shows `stage.tsx`, the large one with its bar, and `controls.tsx`, what can be
  set beside it. `editor.ts` holds what someone made of the open one, so those parts share it. `words.tsx` is the text to drag and to
  write in, and `picture.ts` saves it all as a PNG. `lib/gradients.ts` has the free looks, where words go and the code to copy, which the preview uses too.
  `KINDS` in it sorts the surfaces, and a new surface goes there. `drawnAt` keeps a card and its preview the same picture at any size, and `ready.ts` loads the view before a card grows into it, and `ready-parts.ts` keeps it.
  Of the ones of Pro it has only names, and what draws them never comes here: `pro-live.tsx` lays the live one from the demos of Plain Pro over its picture and tells it what is set. `public/pro/gradients/` has two pictures of each. `pnpm pro:gradients` writes both from Plain Pro, which has to run. Names after it take only those again.
- `app/(app)/`: every page but the home page, `/pro` and `/pricing`, in one app shell (`app-shell.tsx` in `components/site/`). It has the sidebar
  (`app-sidebar.tsx`, listing what `lib/app-nav.ts` says), the panel set beside it (`panel-frame.tsx`), and a bar with the toggle,
  the search, and at its end the account (`account/nav-account.tsx`): Join free, or the picture with its menu. That is `me-menu.tsx`, and on a phone a sheet from the bottom, `me-sheet.tsx`. Both list `me-rows.tsx`, which has only what is about the account. It is nowhere else, so it keeps one place. There is no footer: the legal pages are a line at the foot of the sidebar and of the phone menu
  (`legal-line.tsx`). The sidebar only goes to addresses, so what is on comes from the address. `lib/address.ts` tells it when a page rewrites what is after ? or #. What
  narrows a list is in the row on its page. `sidebar-toggle.tsx` in the bar slides it out and back, and `app-menu.tsx` is the same list
  on a small window.
- `components/site/item/`: how a thing of the library opens. `item-cards.tsx` goes around a list: a press on a card
  opens it over the list, at its own address, and Back, Escape and the arrow close it into its card. `grow.ts` is the
  movement. `item-view.tsx` is the one view, with `item-code.tsx` for its Code tab, which comes when it is asked for, with the preview, the on-demand Code tab in `item-code.tsx` and the docs, and `item-page.tsx` the same
  as a page, for a link or a reload. The bar at the top is away in both. What it shows comes from `lib/item-data.ts`, on `/api/items`.
  Everything in the library uses it but the icons, which have their wall and bar. One of Pro has a preview and how to get it, and no code. So don't build another dialog or page for one.
- `components/site/keep-place.ts`: brings a long list back to where it was after a reload. Every list that grows while someone
  scrolls uses it.
- `components/site/tips.tsx`, with what it does in `tips-run.ts`: the names of buttons that are only an icon, for the whole page. Give the button `data-tip` and an `aria-label`, never a `title`.
- `components/site/list-note.tsx`: what a list says when nothing fits or it did not load. `round.ts` gives a segmented switch of the kit the round ends of `Seg`.
- `components/site/component-list.tsx`: every component on `/components`, in three groups: Plain UI, Animated and From products. With no
  group picked it shows a few of each and a card for each product. `lib/component-groups.ts` names the groups, for the page, its search
  and the sidebar. What is picked is in the address, a group (`#plain-ui`), a category (`#forms`) or a product (`#ai-assistant-app`), beside
  `?show=` and `?q=`. Older links have `?type=animated`, which still works. `component-preview.tsx` is what
  stands on a card. The one in a card moves into the view and back, and is never drawn twice. `component-cards.tsx` has what is drawn for a
  card instead, where the demo shows only a button that opens something. Keep it in step with the demo.
- `components/site/list-heading.tsx`: the name over a group in a list, with its number, the logo of a product and a link to all of it.
  `use-columns.ts` says how many cards fit in a row, so the first rows are whole.
- `lib/use-small.ts`: whether the window is as narrow as a phone, for a part that is another one there.
- `lib/use-list-params.ts`: what the address asks of a list, also while something of the list is open over it.
  `useHeld` there keeps what someone saved as it was, until what is open is closed.
- `lib/list-item.ts`: what a card opens in place, by its address, for a list of more than one kind: the library and what someone saved. Whole products are not in it.
- `components/site/library-card.tsx`: a picture with its name under it, on the home page and on the pages with
  every screen or block.
- `components/site/list-page.tsx`: the page with every screen or block, and the page
  of one group (`/screens/auth`, `/blocks/ai-assistant-app`), which is a line in the menu of the first. 
  `library-list.tsx` is the list on them, 24 cards at a time, and keeps what it shows in the address (`?show=`, `?sort=` and `?q=`).
  `/blocks` has a row for each product instead (`block-rows.tsx`), until someone searches or sorts it by name.
  `lib/list-groups.ts` says what the groups
  hold. A group never has the name of a screen, because they share one
  address. A product's screens are only on its own page.
- `app/(site)/`, `app/(app)/` and `components/site/`: the marketing pages (home, pricing,
  the products and Pro) and the
  parts they share with the docs (nav, search, look switches).
- `content/pro/` and `public/pro/`: what the site says and shows about Plain Pro.
  `pnpm pro:sync` and `pnpm pro:pictures` write them from the private
  repository, so never edit them by hand. `content/pro/addresses.json` has where each screen is in its app. The animated components of Pro
  are in it too (`PRO_COMPONENTS`), and stand beside the free ones at `/components/<name>`. `lib/pro.ts` reads them, and every page,
  the search and the counts read that. A new screen or product in
  Plain Pro shows up with no page to edit, but a product needs its line in
  `lib/showcase.ts`. `content/pro/links/` says where the links on the pictures of a
  product are, so its preview can be clicked through.
- `lib/skills.ts`: the agent skills of Plain Pro, for `/skills`, the menu, the search and the counts, and what
  our test of them measured. Each opens at `/skills/<id>`. The skills are paid, so only their names and our own words about them are here.
  `components/site/skill-art.tsx` has two real pages of our test for each one, without the skills and with them, and `compare.tsx` the slider over two pictures.
- `components/site/frame.tsx`: how wide the site is. `WIDTH` is where it stops growing (1440px), `GUTTER` the same with the room at the sides,
  `COLUMN` the column in the middle for prices and text, and `PICTURES` the grid of whole pages, three in a row at most. Use
  these and never a width of your own on a page.
- `components/site/main-nav.tsx`: the links in the middle of the nav, and the panel the bar
  grows into. A new kind of thing is a line in `library-pages.tsx`, a drawing in
  `library-art.tsx` and its number in `lib/nav-counts.ts`. Those three run on the server,
  so they add no JavaScript. `phone-menu.tsx` shows the same. What shows beside the list is `library-preview.tsx`, with small
  pictures of the skills from `public/skill-pictures/`. It loads with the first hover.
- `components/site/github-link.tsx`: the way to the public code, an icon in the bar at the top and of the app shell, and a row in
  the phone menu. It has the GitHub mark too. A star count would go there.
- `components/site/bar-away.ts`: moves the bar at the top with the page, away on the way down and back on the way
  up, and `filter-row.tsx` follows it. The box around the bar in `nav.tsx` keeps it still beside a sidebar.
- `components/site/page-picture.tsx`: the picture of a whole page, from edge to edge, on
  the products page and for the flows and screens of a product. `PartPicture` in
  `pro-picture.tsx` is the one for a block or a component.
- `components/docs/pro-stage.tsx`: the pictures of a product, to click through. `components/docs/pro-open.ts` is the
  one place that decides between a picture and the real thing, which runs there by itself. It also knows the address
  of each product (`useOwnTab`), which it reads from Plain Pro. Every link to a live app uses that and opens a new tab.
- `components/site/live-frame.tsx`: every preview that runs, free or Pro. There is one frame for each of the two, and it stays: the next
  thing opens in it, and `live-frames.ts` says how the page and the frame talk. Mount it without a `key`, and call `warm` when someone
  rests on a card. No preview shows a picture first, and what is around it can wait for `onReady` or `data-ready`. A part of Pro stands on the ground of this site: `look-of.ts` sends the site's colours to the demos, and `room` in
  `content/pro/pictures.json` marks the pictures that are clear around the part.
- `lib/page-size.ts`: the window a picture of a screen is taken in. `item-frame.tsx` runs the screen in a window of that same size, made
  smaller to fit, so the card, its picture and the preview are one page at one scale. A part goes by `partScale` there. Keep them in step.
- `components/site/page-top.tsx`: `CollectionPage`, the top and the room of every page of the library. `collection-bar.tsx`
  is its row of filters, made of `filter-row.tsx`, `filter-menu.tsx` and, on a phone, `filter-button.tsx`. The library
  home uses `filter-row.tsx` on its own. `kinds` and `added` in `lib/showcase.ts` say where a product is listed.
- `lib/new.ts`: how many days a product is new. Its badge (`components/site/new-badge.tsx`) goes by it
  and goes away by itself, in the browser. A new product needs only its real `added` time.
- `components/site/piece-card.tsx`: a flow or a part on the page of a product. It opens like the rest of the library, and so do the blocks. Its name in the view starts with
  its product (`ai-assistant-app/composer`), and `/api/items/product/<product>` has all of one product. `lib/pro-live.ts` says where it runs. Product and block cards use pictures.
  On `/components` a Pro demo runs only while someone is on its card (`components/site/live-part.tsx`).
- `lib/library.ts`: everything there is, free and Pro, as one list. The
  search asks for it at `/api/library`, and for the drawings of the icons after that, at
  `/api/icon-shapes`.
- `components/site/search-look.ts`: the look of the search field above a list and in the bar, the same as the filters beside it.
- `components/site/search-scopes.ts`: what the search looks in at each place, its words, its groups and what it shows
  before anyone types. The website searches everything and the docs only the docs. A page can also hand the window a
  scope of its own, as the icons do. `lib/docs-search.ts` has every page
  and heading of the docs with what it says, at `/api/docs-search`.
- `components/site/search-dialog.tsx`: the window of every search. How it grows out of its button is in `app/search.css`, which loads with it. On a phone it fills the window, its button becomes the field, and the list behind doesn't follow the words. `lib/find.ts` ranks the list
  and reads typing mistakes, `lib/recent.ts` keeps what was opened and searched for last in the
  browser, and `lib/list-query.ts` lets the Screens and Blocks pages follow the words
  through `?q=`. The words, `/api/library` and the pictures load when it opens.
- `public/skills-edition.json`: the date of the newest skills. The skills someone bought read it once a week, to say when there are newer ones. Copy it from
  `skills/design-memory/edition.json` in Plain Pro when the skills change.
- `public/thumbs/`: the small pictures in the search. After new pictures in
  `public/shots/` or `public/pro/`, or a new component, run `pnpm search:pictures`
  with the site running. A name takes that one again.
- `lib/product-logos.ts`: the logo of each product, a mark on a tile in the colours of its app. `components/site/product-icon.tsx`
  and `logo-tile.tsx` draw it. Draw a new one from what the product does, readable at 20px and in one colour, and like no known logo.
- `lib/showcase.ts`: the line and the cover of each product. Its first lines
  say how to add a product. `ORDER` in it has the order and the pictures of the products page, and
  the other products at the end of the page of one. A product that is not there comes last.
- `lib/sale.ts`: takes the sale of `SALE` in `lib/pricing.ts` off by itself when it ends, before the first paint and on an
  open page. `lib/sale-shown.ts` is what the browser asks. `components/site/sale.tsx` shows one thing during a sale and another after it. Never write the price of a sale without it.
- `lib/pricing.ts`: what Pro costs, once and yearly, and whether it is on sale. The maintainer
  decides both. `components/site/landing/price.tsx` has the price cards, on the landing page and on `/pricing`, with the
  buttons (`Get`) of `components/site/pricing.tsx`.
- `components/site/sales/` and `app/sales.css`: the parts of `/pro` and `/pricing`, which stand in `app/(site)/` with the bar and the
  closing section (`landing/finale.tsx`) and footer of the landing page. `desk.tsx` is the desktop with its wallpaper and dock, `apps.tsx` the window on it with every app and its screens, `try-first.tsx` the same desktop with an icon for each live app, `what-if.tsx` the hard cases, `shelf.tsx` the
  single screens, `also.tsx` the rest of Pro, `backend.tsx` what someone connects, `compare.tsx` free next
  to Pro, with a switch that takes Pro away, and `questions.tsx` the questions. Every number in them is counted from the lists. What they show is picked in the two `page.tsx`.
- `components/site/use-home.ts`: the address of the home page, which is `/library` for someone who is signed in. The logo of every bar takes it, and `home-link.tsx` is a link there. Never link to `/` by hand.
- `app/(site)/page.tsx`: the landing page. Someone who is signed in has the library for a home page, at `/library` in the app
  shell. `MEMBER_SCRIPT` in `lib/member-script.ts` sets `data-member` on `<html>` before the first paint and sends them there,
  and `components/site/member-home.tsx` for a link inside the site. Nothing leads them to the landing page: `docs/ACCOUNTS.md` has the rule. The library has no login: every page of it is open.
- `app/(app)/library/`, `components/site/library-page.tsx` (also behind the window at `/signin`), `library-grid.tsx`, `member-library.tsx` and `library-home.tsx`: that library, with its tabs and
  pictures. The last one has the columns of names that the window on the landing page shows. `lib/latest.ts` has the order
  of "Latest" and what the other tabs show. Add a new set of
  screens there. The page carries the first
  cards, and `lib/cards.ts` cuts the rest into small files that `lib/use-cards.ts` asks for.
- `components/site/offer-banner.tsx`: the sale of Pro, above the header of the landing page, Pro and Pricing. In the app shell it is
  a card in the sidebar and in the menu of a small window (`offer-card.tsx`). What both call it and where they lead is in `lib/offer.ts`.
  `offer-close.tsx` closes both at once and the browser remembers that.
- `components/site/more-on-scroll.tsx`: the end of a list that grows while someone scrolls. Use it for every such list.
- `components/site/more/`: "More like this", the list that the page of a product, a screen or a block goes on with. `more-list.tsx` is the list, and `more-later.tsx`
  brings it when someone gets near. `lib/more.ts` gives the points and the order, in the browser, with the weights at its top. `lib/taste.ts` adds what someone saved and opened last, and keeps what each list went by while the tab is open. `lib/more-data.ts` says what each
  thing is about, which is the file at `/api/more`. In a view over a list a card opens in that same view (`pass` in `item/item-cards.tsx`), and each is a step for Back.
- `lib/steps-script.ts`: in `<head>`, so it hears the first press on Back. It loads a page again where the history has something from before a reload, which Next
  would show under the wrong address. `components/site/item/steps.ts` is what that something holds, and `components/site/keep-place.ts` uses it too.
- `components/site/landing/`: the landing page, from the top. `too-slow.ts` tells when no graphics card draws its lights, which then stand still, `when-near.ts` starts a light and `rest-away.tsx` rests what is out of the window. `hero.tsx` with the beam (`beam.ts`) that falls from Join free onto a
  library that uses itself (`library-window.tsx`). On a phone there is only its light at both ends, and the window goes from one whole app to the next. Then
  come `start.tsx` with a card for each kind of thing (`start-live.tsx` has what moves on them),
  `does.tsx`, `machine.tsx` with its screens, `zero.tsx` with the glass (`prism.ts`), `pro-cards.tsx`, `price.tsx`, `finale.tsx` and
  `landing-footer.tsx`. `look.ts` has the sizes and classes they share, also with Pro and Pricing, and `app/landing.css` and `app/landing-machine.css` what classes can't say well. Pro and Pricing load the first one too, so what only the landing page needs goes in the second.
  What they show is picked in `app/(site)/page.tsx`, in pictures: the ones of Pro are in `public/pro/`, and the ones of the free screens in
  `public/shots/`, read with `lib/shots.ts`. `components/site/seen.ts` stops what moves when nobody looks, and for less motion.
- `components/site/home-*.tsx`: parts of it that are older: what turns over in the headline (`home-title`, `home-swap`), a search that types itself over a
  row of screens (`home-search`, and `lib/finds-script.ts` so a reload goes on where it was), the talk with an agent (`home-agent`) and the questions
  (`home-questions`). Their facts have to be the ones of the pricing, refunds and license pages.
- `public/shots/`: pictures of the free screens. The home page and the
  overviews show these, never a live frame: each frame is a whole page to load. After a change to how one looks, or a new one, run
  `pnpm screen:pictures <name>` with the site running (`pnpm dev` is enough).
- `app/(forms)/`: the free forms app at `/parley`, one of its parts at `/parts/<name>` and the demo of a component at `/demo/<name>`. The pages of the app are copies from
  the kit, renamed `page.local.tsx` and `layout.local.tsx`. Only the normal build takes files with that ending, so
  `pnpm dev` and the tests have them and Cloudflare does not: there the app runs in Plain Pro's demos. `app/forms.css` has its classes.
- `app/(app)/(docs)/` and `components/docs/`: the docs (`/docs`) and the design system (`/design-system`), in the app shell.
  The sidebar lists their pages from `navIndex`'s lists in `lib/pages.ts`. A wide window has the sections of the page beside
  it (`on-this-page.tsx`).
- `eslint.design.mjs`: the rules of `DESIGN.md` that `pnpm lint` checks, and what each leaves out. `scripts/kit-files.mjs`
  lists the files of the kit, for it and for `pnpm kit:sync`.
- `lib/design-tokens.ts`: the values the design system pages list, and the
  counts on its overview cards. Keep it in step with `tokens.css`. The pages
  draw them with `TokenList` and `TokenRow` from `components/docs/tokens.tsx`.
  What they say is in `lib/docs/design.ts`.
- `lib/docs/`: what every page under `/docs` and `/design-system` says, as data with no React in it. `components/docs/blocks.tsx`
  draws it and `lib/docs-markdown.ts` prints it, for each page's `.md` address, `/llms-full.txt` and the `get_docs` tool.
  Write a page's words there and never in its `page.tsx`, which only hands over what runs in it (`demos`).
- `lib/catalog.ts`: every component (category, description, usage, props). The
  search, the component pages and every count on the site read it.
- `lib/pages.ts`: the docs pages (`DOC_PAGES`), the design system pages (`DESIGN_PAGES`) and what
  the sidebar lists (`navIndex`).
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
- `lib/light-mode.ts`: `LIGHT_MODE`, the one switch for light mode on the website. While it is `false` every page is dark and nothing offers light. The previews have their own switch. `lib/site-look.ts` puts it over the look of the kit, so read and set the look from there.
- `lib/look.ts`: the saved mode and density. People pick light or dark. System can still be saved from before, and `mode` is what shows. `LOOK_SCRIPT` in it runs
  in `<head>` before first paint; keep it in step with `parseLook`.
- `lib/addresses.ts`: the docs and the icons can have addresses of their own, the same site under another name. No copy
  sets one. Write a link that is read elsewhere with `addressOf`, never with `SITE_URL`.
- `lib/keys.ts`: outlines the focus only while someone goes by keyboard.
- `components/site/opened.ts`: counts a thing of the library once it was looked at for a second. A new kind of item page uses it.
- `lib/note.ts`, `lib/measure.ts` and `components/site/measure.tsx`: count visits, the steps to buying and errors, without a cookie.
  `docs/MEASURING.md` says what is sent and what never is. Off without a key in the build.
- `lib/site.ts`: the site URL, used for the registry URL, the MCP URL and
  metadata. On staging it is the staging address, and on a Vercel
  preview the preview's own branch URL, so never
  write plainui.dev by hand in a page, a tool or a markdown answer.
- `lib/mcp.ts` and `app/mcp/route.server.ts`: the MCP server at `/mcp`. Tool names
  and descriptions are in `lib/mcp-tools.ts`, client setup in
  `lib/mcp-clients.ts`, and the markdown every tool returns in
  `lib/agent.ts`. `/llms.txt` and `/components/<name>.md` use the same
  module.
- `app/(app)/notify/`: where the buttons of Pro lead on the live site while Pro is not on sale (`NOTIFY` in `lib/accounts.ts`). On sale, only `/notify/leave` is left. `lib/email-list.ts` puts the
  email on a list that the live site keeps by itself, and `/notify/leave` takes it off.
- `scripts/cloudflare.ts`, `cloudflare-worker.ts` and `wrangler.jsonc`: the site as files
  for Cloudflare. `docs/CLOUDFLARE.md` explains it. A route that runs on a server is
  named `route.server.ts`, and a new one, a redirect with a pattern or a header has
  to be added to the script too.
- `lib/accounts.ts`, `app/(app)/(account)/` and `components/site/account/`: the pages to sign in, for the
  account and after paying. They are off on the live site, and what they ask is answered by a server that is
  not here. Read `docs/ACCOUNTS.md` before a change. Signing in uses the sign in buttons of the screens.
- `scripts/registry-build.ts`: writes `public/r/`, and says why `shadcn build` alone is not enough. It comes from the kit.
- `lib/install.ts`: the install steps, and the file names Plain shares with
  shadcn. `lib/registry.ts`: what each registry item writes and brings.
  `lib/whole-screen.ts`: the site gives a screen with all its parts in one file, so an
  install doesn't ask for them one by one. `public/r/` keeps them apart.
  `lib/kit-search.ts`: the search behind the MCP server, with its aliases.
  `lib/og.tsx`: the picture a shared link shows. A page without its own has the one of `app/opengraph-image.tsx`, whose words
  are the ones at the top of the home page, so change them together. `lib/og-shot.ts` puts real screens of the apps in it and
  in the picture of each product.
- `components/docs/example.tsx`: loads the examples of one component. Add a line
  for each new component. It and the three demo `index.tsx` files stay client
  components, or a page would download every demo.
- `.changes/unreleased/`: a note for each change since the last release, and
  `content/releases/`: a file for each release. `lib/releases.ts` reads both for
  the changelog page. `lib/docs/changelog.ts` sorts them into large news, rows of the library and lines, and
  `components/docs/changelog.tsx` draws that. Staging shows the waiting notes as the next release, without a number.
- `docs/THREAT-MODEL.md`: what we protect and what we accept. Read it before a
  change to `/mcp`, a workflow or a script, and before you harden anything.
- `e2e/` and `playwright.config.ts`: the browser tests. `docs/BROWSER-TESTS.md`
  says how to run them, what they cover and what to do when one fails.
- `.github/`, at the root of the repository: the checks and the publishing, for the kit and the website. `scripts/ci-plan.ts` says which half
  a change reaches, and `scripts/release-tested.ts` stops publishing unless the complete browser test passed on the same files.
- `docs/TARGETS.md`: the numbers we work towards, and how to measure them.
- `REVIEW.md`: what a code review here looks for.
