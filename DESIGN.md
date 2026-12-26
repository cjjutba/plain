# Plain design rules

Plain is a white and black UI kit for web apps, with one accent. These rules were picked on the
preset page (`docs/reference/kit-presets.html`, preset "Blend"). Every value
lives in `registry/plain/tokens.css`. Use the token, never a raw hex.

They cover the components and the site. Some screens
have a look of their own, set at the top of the file, and there that look
wins over the rules on colour, shape and type below. The rules on focus,
errors, motion and contrast still hold. How to make one is in `AGENTS.md`.

## Colour

- The interface is white and black. Primary buttons use `ink` on `page`, and
  flip in dark mode.
- Colour means state. `ok` marks done, `warn` marks in progress, `danger`
  marks destructive actions. Label dots on pills are the only decorative
  colour. A normal state is grey: amber is for what needs attention.
- Each state colour has two values. `ok`, `warn` and `danger` are for dots,
  tints, bars and borders, at 3 to 1. `ok-ink`, `warn-ink` and `danger-ink`
  are for words and icons, at 4.5 to 1. White text sits on `danger-fill`.
- `ink-2` is for anything people read: times, counts, codes, hints, table
  headers. `ink-3` is for placeholders, decoration and icons.
- `tests/tokens.test.ts` holds these numbers in both modes.
- `brand` is the one accent, a blue. It marks what is selected, linked or in
  progress: focus outlines, links, switches, checkboxes, progress, the main line
  of a chart, the selected row, the open tab of the `line` look, today in a
  calendar and the unread dot. It never fills a button, and headings, cards and
  the sidebar stay grey. An app sets `--brand` for its own. There are no presets.
- Text in `brand` is 4.5 to 1 on every surface and on its own tint.

## Surfaces

- Sidebar and app background: `canvas`. Main content: `page`.
- In dark mode `line-soft` is the same grey as `surface`, so dividers inside
  a card use `line`.
- Cards, settings groups, menus and the composer use `surface` with a 1px
  `line` border and `shadow-card`. The composer's border is
  `line-strong`. They are never filled grey.
- Pills, tabs, chips, label badges and tool buttons use `fill` with no border.
- Inputs use `field` with a 1px `line-field` border. An empty checkbox, radio or
  switch uses `edge`, which is 3 to 1.
- An error turns the border `danger` with a soft ring. Focus is an outline, so
  a field with an error shows both.
- Data rows on the page are split by `line-soft`. Table uses `line`, because
  it often sits inside a card. Group headers carry no fill.

## Shape

- Buttons, tabs, chips and badges are pills (`rounded-full`).
- Inputs, menu items, nav items and small controls use `--radius` (10px). Menu
  panels use 14px.
- Cards use `rounded-(--card-radius)` (18px). The composer uses
  `rounded-(--composer-radius)` (26px). The short names `rounded-card`,
  `rounded-composer` and `rounded-pill` exist too, but `cn()` does not know
  them, so in `className` on a kit component they may lose.

## Type

- Instrument Sans for the interface. Base size is `--fs-ui` (`text-[length:var(--fs-ui)]` in Tailwind): 14px, or 13px
  in compact density.
- Geist Mono only for data: IDs, dates, times, file names and keyboard keys.
  Large numbers use Instrument Sans with tabular figures, not mono.
- Weights: 400 for text, 500 for labels and active items, 600 for headings. The large titles of the home page are 500, and none is over 60px.

## Focus

One mark for everything: a solid 2px outline in `focus`, which follows the
accent. An outline keeps to the corners, is never covered by a border or a
shadow, and stays in Windows high contrast.

- `focus-ring` on anything that takes focus. It sits 2px away.
- `focus-ring-inset` on fields, and on parts whose box is clipped.
- `focus-outline` and `focus-outline-inset` are the bare outline, for a box that
  draws it for what it holds: `has-[input:focus-visible]:focus-outline-inset`.
- A menu or list item shows `hover` instead, because the focus moves with the
  arrow keys and one row is always marked.

## Sidebar

- The active item is a `raised` pill with `shadow-raised`. On a white sidebar
  (Floating shell) it falls back to `hover`.
- Inactive items use `ink` at 70%. Section labels use `ink-2`.
- The collapse button sits top right, beside the workspace switcher. Collapsed,
  the sidebar becomes a 64px icon rail: counts turn into dots, section labels
  into short dividers, and the Getting started card hides.
- Icons never move when it collapses. The right edge slides in and the labels
  fade. Nothing recentres and no row changes height.
- On the rail the collapse button merges into the workspace avatar. Hover or
  focus the avatar and it turns into the expand button.
- Rail tooltips open with no delay, because they are the labels. Everywhere
  else a tooltip waits 250ms.
- Search shows a `⌘K` hint. Nav items show no shortcut numbers.

## Components

- Buttons: ink for the one main action on a view, `secondary` (grey) or
  `outline` for the rest, `ghost` inside toolbars and menus. `destructive` is
  an outline button with red text. A solid red button only appears inside the
  dialog that confirms a delete.
- Button sizes: `xs` 24px, `sm` 28px, `default` 32px (follows density),
  `md` 36px, `lg` 40px, each with a matching icon size.
- Fields (input, textarea, select trigger) share one look from `fieldClasses`
  in `components/ui/input.tsx`.
- Popups (dropdown menu, select menu) share one panel from
  `menuPanelClasses`: `surface`, 1px `line` border, 14px corners,
  `shadow-pop`. Items are 32px with a `hover` highlight and icons in `ink-2`.
  Shortcuts are in mono.
- Tooltips are an ink chip with the shortcut in mono, no arrow.
- Dialogs are a card (18px, `surface`, `shadow-pop`) on the `overlay` tint.
  Actions sit bottom right, Cancel first. No grey footer band.
- Tabs come in three looks. `pill` (default) switches views above a list,
  `segmented` picks small settings and ranges, `line` splits a page into
  sections. The selected segment is `raised` with `shadow-raised`, so it reads
  as raised in both modes. Never `page`, which looks pressed in dark.
- Checkboxes and switches fill with the accent when on.
- Badges: grey with a colour dot for labels, tinted for status.

## Auth pages

- The form is 400px wide at most. Its inputs are 40px, the height of its
  buttons.
- The ink button is the form's own. Providers are always `outline`.
- A card sits on `canvas`. With no card (`bare`), the page is `page`.
- One password box with an eye, never a second box to confirm it, unless a
  screen with a look of its own has one.
- An error shows under the thing that caused it, and focus goes there.

## Density

- Comfortable: 32px controls, 42px rows, 34px nav items, 14px text. Use for chat, start pages
  and settings.
- Compact: 28px controls, 34px rows, 30px nav items, 13px text. Use for long lists and tables.
  Switch with `data-density="compact"` on any container.

## Icons

Plain has its own set in `components/icons`. Nothing in the kit or on the site
uses another one. Provider logos are the only exception.

- Slim and precise. The line is 1 on a 16 grid at every size, with round caps and
  joins. Lines lie on the half, so at 16px every edge falls on a whole pixel. A thicker
  line is only for a tick or an arrow under 16px.
- One set of measures. A square is 11 or 13 wide, a wide box 13 by 11, a full circle has
  a radius of 6.5. Circles are true circles. The drawing reaches from 1.5 to 14.5.
- Real proportions and real parts: the door of the house, the flap of the envelope, the
  wheels of the truck. One or two details an icon, and air around them. A corner starts to
  bend slowly, so it is soft and not round.
- The stone is the one part that carries the meaning, and the accent colour: the door,
  the clapper of the bell, the head of an arrow. Every icon marks one with `stone`.
- Things stand straight. A plane and a rocket may climb. A dot is there only where the
  thing has one, such as a keyhole. Never add a loose dot as decoration.
- Nothing overlaps. Parts that join are one clean line: where one runs into another it ends
  there and never sticks out on the far side. Parts that don't join leave at least 0.5 clear in
  every style. Both stay true while the icon moves, and `tests/icon-joints.test.ts` checks it.
- Two icons that say yes and no are one drawing: the bell and the eye that are off are the
  same bell and eye under a line.
- An icon is drawn once, as a list of shapes from back to front, and `icon-styles.tsx`
  paints that list in every style. Never draw a style by hand. A shape is a `body` (closed,
  can be filled), a `line` or a `dot`, and says how it lies:
  - `cut`: a detail on a body. It is a hole in a body at full strength, and stands dark on
    one that steps back. `through` makes it a hole in every filled style. It comes right
    after its body in the list.
  - `over`: in front. It hides what is behind it in the line styles, and keeps a gap of
    0.9 in the filled ones.
  - `joined`: other lines run into it. They stop at its edge where their colour differs, so
    no colour shows on the wrong side. It comes after them in the list. A line that lies
    along a body that is `low` comes after that body, or tonal cuts it to half its thickness.
  - `fill`: the closed shape of a body whose line is open, such as a house under its roof.
  - `low`: it steps back in tonal, and stands behind the pane in glass.
  - `lined` and `filled`: only in the styles with lines, or only in the filled ones. The
    flap of an envelope is a line in one and a body of its own in the other.
- A style changes the paint and never the size. An icon has the same width, height, place
  and line thickness in all six, so it can change its style without a jump.
- Solid is a filled shape with the details cut out. An icon of lines looks as it does in outline.
  Holes are masks, so a see-through text colour stays even and a detail moves in solid the
  way it does in outline.
- Duotone is the outline over a tint, with a shaded side away from the light. Tonal has two
  tones: the `low` parts and the rest. So split a body into its real parts, the cover and
  the pages of a book, and never by a line that is not there. In glass the front is a
  frosted pane with a lit edge, a soft shade and a soft shadow under it, and what is behind
  it shows through out of focus. Accent is the
  outline with its stone in `--icon-accent`, or `--brand` when that is not set. In an icon
  of lines the stone stays dark and the rest steps back.
- Outline is the default. Solid marks the selected item. The others are for larger icons:
  one style for the whole page, never in a menu or a button. Every icon has every style
  in `ICON_STYLES`, so a style is never offered for only some of them.
- Each icon acts out its own job, once, and is at rest again after about a second. The
  main move is over in half of that. It starts at rest
  and ends at rest, so nothing jumps on the first frame. It plays when its
  control is hovered, tapped or focused with the keyboard. A play that has
  started always finishes.
- A motion is made of the moves in `icon-motion.ts`: `act`, `nudge`, `hop`, `swing`, `pop`
  and so on. A move is a few numbers: how far, the point it turns on, and the curve that takes
  it there and home. The curves have the weight in them: a wind-up before it goes, a little too
  far on the way home, a slow turn at the top of a jump. The frame works out one step for each
  1/60 of a second from the curve, so nothing starts, turns or stops hard. Use a move before
  you write frames by hand. Small dots that go in turn use `wave`, because a knock on a dot
  looks like jitter.
- Tell one small story, from what the thing does. The body leads and the stone follows: it
  starts 40 to 80ms later or goes a little further. So do parts that take turns. What something
  lands on gives with `settle`, and what hangs on another part is late with `trail`.
- A part can have a list of moves. The first carries the ones after it, the way an arm carries
  a hand. So a part that is joined to another gets the moves of that one, and then its own.
- A part that grows evenly keeps its line as thin as it was. A squash stays under a tenth.
- A joint stays where it is. What stands on something turns or grows from the point where it
  stands, and a line that holds two things together is never wiped away.
- A tick is drawn with `draw`, and does nothing else.
- A move is at least 1 on the grid, so it shows at 16px, and at most about 2.5.
- A part that turns ends where it looks the same as at the start, with its stone in the
  same place. So a cross makes half a turn and not a quarter, and a
  part that looks the same only one way up goes all the way round. `tests/icon-motion.test.ts` checks it.
- A line that is drawn has `draw`, and the browser measures it. The frame wipes it away from its
  start and draws it again, with no dot left behind. An icon that has just appeared
  is only drawn.
- Icon files are server components. `icon.tsx`, `icon-motion.ts` and
  `icon-styles.tsx` stay free of `"use client"`, or an icon can't call them there.
- `play="none"` for an icon that turns to show open or closed, for a separator
  and for a spinner. `play="mount"` for a tick that has just appeared.
- Nothing moves under `prefers-reduced-motion`.
- An icon in a menu or a sidebar plays when its row is pointed at. In a table,
  only the icon of the button under the pointer does.

## Motion

Plain moves fast and lands soft. Motion shows what changed and where it came
from. It never decorates. Icons are the one part that moves on hover alone, and
they have their own rules above. Kit components animate with CSS only, from the
tokens in `tokens.css`.

- Durations: `--motion-fast` (120ms) for presses, hovers and closing,
  `--motion-base` (180ms) for menus, switches and tabs, `--motion-slow`
  (260ms) for dialogs and sheets.
- Easing: `ease-plain` (`--motion-out`) for almost everything. `ease-spring`
  (`--motion-spring`, about 4% overshoot) only for things the user pushes or
  flicks: a switch thumb, a press. Overlays never overshoot.
- Closing is faster than opening and moves less.
- Buttons shrink to `--motion-press` (0.97) in 120ms while held and spring
  back on release. Link buttons do not. Buttons keep `will-change: scale`,
  so Chrome draws the label on the same pixel grid at rest and pressed and
  the text never jumps.
- `ripple` on a button spreads a ring of the text colour from the press
  point, at 22% and fading over 800ms. Use it for a few large, standalone
  actions, not for every button in a toolbar.
- The switch thumb stretches 4px while held and springs across.
- Tabs share one indicator that slides to the active trigger, in all three
  looks. It is placed from `offsetLeft` and `offsetTop`, never `layoutId`.
- Menus and selects grow from 95% out of their trigger and close at 98%.
- Dialogs rise 8px and grow from 95% while the tint fades in.
- On the website, the preview of a flow or a part grows out of its card in 440ms and goes back into it in 320ms,
  while the page turns into plain `page` behind it. It is one picture that gets larger, so nothing
  is stretched. It can turn around halfway, and for less motion it only fades.
- The copy button trades its icon for a check that draws the way a hand
  does, down the short arm and up the long one. A text label rolls letter by
  letter into "Copied" and back: shared letters stay, the old ending rises
  and blurs out, the new one rises from below. Both directions roll upward.
  The button's width follows the word as it rolls.
- Checkboxes and radios press to `--motion-press-sm` (0.88). The tick draws
  like the copy check, the dash draws left to right, and the radio dot grows
  from the centre on the spring. Toggles press like buttons. The slider
  thumb grows to 115% while held.
- Single toggle groups slide one raised segment, like tabs. Multiple toggle
  groups fade each segment.
- Recipes, so things of one kind move alike:
  - Pop: menus, selects, popovers, hover cards and the Base UI lists grow
    from 95% over 180ms and close at 98% over 120ms. Base UI parts use
    `data-starting-style` and `data-ending-style` for the same values.
  - Tip: tooltips grow from 96% over 120ms. A second tooltip within the skip
    window opens with no animation.
  - Modal: dialog, alert dialog and command dialog rise 8px and grow from
    95% over 260ms, close in 120ms. The tint fades 260ms in, 180ms out.
  - Sheet: slides from its edge over 260ms, back over 180ms.
  - Disclose: accordion and collapsible open by height over 260ms and close
    over 180ms. The command list follows its results' height over 180ms.
  - Arrive: things added while you work pop from 90% on the spring (tags,
    OTP characters, the search clear button) or drop 4px and fade (files,
    tree rows under a branch you opened, field and form errors). Anything on
    the first paint stays still, and removals are instant.
  - Fill: progress, meter, stepper lines and the sidebar rail move over
    260ms with `ease-plain`.
- A card on the website that is a link stands still under the mouse: no zoom,
  lift, shadow or change of colour, and the arrow in it has `play="none"`. Only
  the cards of the icon list play their icon. The focus ring stays.
- Every hover colour change takes `--motion-fast`. The highlighted menu or
  list item changes at once, so the keyboard never waits.
- The calendar slides the weeks 24px toward the month you moved to and pops
  the selected day. The data table's sort arrow turns rather than swapping.
  Stat values roll digit by digit when they change. Avatar images fade in
  over the grey circle once loaded.
- Panels that use `animate-in` carry `transition-none`. Otherwise the
  duration also animates `transform-origin` and the panel drifts as it opens.
- Drawer keeps Vaul's own slide and drag physics.
- Under `prefers-reduced-motion` nothing scales, travels or overshoots, and
  presses stop shrinking. Things fade, and the indicators jump.

## Shells

Four layouts share one sidebar and page: Flat (default, hairline split),
Inset (page on a rounded panel), Floating (sidebar as a card) and Island
(sidebar set into a grey panel).

## Modes

- Every token has a light and a dark value. Dark mode is the `dark` class.
- Put `dark` and `data-density` on `<html>` when they apply to
  the whole app. Menus, selects, tooltips and dialogs render into `<body>`,
  so a wrapper further down does not reach them.

## The Plain site

The site (`app/(site)/` and `app/(docs)/`) is built from the kit and follows
the same rules, plus a few of its own:

- Dark first. The site opens dark, and the visitor's choice of mode and
  density is saved (see `lib/look.ts`).
- The bar, the lists, the home page, the docs and the footer run across the whole window, with a small
  gutter at the sides (`GUTTER` in `components/site/frame.tsx`), up to 1800px (`WIDTH`). A larger window,
  or one that is zoomed out, has empty sides and the page in the middle. At 1800px (`3xl`) a list has
  one more in a row. Only backgrounds, lines and the moving row of screens go on to the edges.
  What is read or compared stays in a 1200px column in the middle (`COLUMN`): prices, Pro,
  the account and the talk with an agent. Docs prose keeps its own width.
  The preview of a product keeps a steady size, in the middle of a quiet card that runs from side to
  side like the title and the tabs. The picture never lies alone in the middle under a title at the side.
- Marketing pages have no rails, rules or grid behind
  them. Sections are set apart by space alone. The only borders on a
  marketing page belong to cards and controls.
- Docs, design system and component pages are full width: the nav on top, a
  264px sidebar on `canvas`, and the content. A press on the name of a group folds it, and it stays folded. There is no breadcrumb.
  Component pages add "On this page" from 1280px up. Docs and design system
  pages have none and centre the column. Design system pages list tokens as rows: a small picture of the value, its
  name and class, what it is for, and the value. A component page has six sections: preview, install, how to use it,
  examples, options and accessibility. When to use it and when not to sit under how
  to use it. Keyboard, screen readers, motion and small screens sit under
  accessibility. The source is folded under install. Related components and the
  markdown are small links at the end. The rules for AI are only in the markdown
  and the MCP server. The addresses of older sections still open the right place. Each example is a card with a title, one line, the live
  example on `page`, and its code folded under a Code button. Keys sit in
  `Kbd` chips, with arrows as icons. Prose stays within 760px. Below 1024px the sidebar moves into the menu
  sheet, under the page links, with 40px rows. Here the bar and the sidebar keep their hairlines.
- The sidebar lists only the section you are in: Components, Icons, a
  product, or Docs with Design system. The nav moves between sections. Groups are
  A to Z inside and fold with a press on their name, which is remembered, and a group's label stays at the top while its list
  scrolls, with its count on the right. Rows are 28px, 26px in compact. What is from Pro comes after what is
  free, and each row of it has the badge on the right. No row icons, tree lines or other badges.
- The field at the top of the sidebar filters that section, and `/` goes to it.
  It also knows the names people use elsewhere ("modal" finds Dialog), and
  shows the word that matched on the right. Enter opens the first result. With
  no result it hands the words to the search, which covers the whole site.
- The icons page shows and searches every icon itself, so its sidebar has no field
  and lists only the categories, with the one in sight marked. On the page of an
  icon its own category is open. Below 1024px the categories are one row above
  the icons.
- The search is a pill that grows out of the one in the bar, with the results in a
  panel under it. Pictures stand three in a row and two on a phone, icons are small,
  docs are lines. A filter for each kind has its count. On the Screens and Blocks
  pages the veil is light and the page follows the words; anywhere else the page
  behind stays as it is, under a blur.
- Resting the pointer on a flow or a screen of a product in the sidebar shows its picture
  beside the list, after 350ms. It is hidden from screen
  readers, and never on touch, on the phone or when the
  visitor saves data. Leaving, scrolling and Escape close it.
- Screens and Blocks have no sidebar. They open like the products page: a title that says what is there, one
  line that counts it and one button. Under it is a row with a menu of the groups on the left, each a page of its own, and the tabs All
  and New beside it. Free, Pro and the order are on the right. A second press on Free or Pro shows both again. The row stays
  under the bar while the pictures scroll, and on a phone only its left part does. Then come the pictures, 24 at a time while someone scrolls, with only the name under each, and no box, heading or
  text between them.
- A card on the components page has the component in it, ready to use. The rest
  of the card is one link to the component's page.
- A list shows screens and blocks as pictures, taken from the real thing, so it stays quick.
  A free one has a small "Try it" button in the corner of its picture, always visible, which the home page leaves out. It
  opens it live in the whole window (`/try/<name>`). The rest of the card opens
  its page. A live frame is a whole page to load, so it is only on the
  screen's own page.
- A screen preview is a window of its own (`/view/<name>`), laid out at 1280,
  768 or 390px and scaled down to fit, so its breakpoints are real. A screen
  page is wider than a component page and has no "On this page".
- The bar above a component preview: Preview and Code, then the Claude,
  ChatGPT, Grok Build, Gemini and v0 logos in their own colours as ghost icon
  buttons, MCP, Copy, a menu with the rest, and the sun and moon pair.
  Below 768px the marks, MCP and Copy fold into the menu.
- The nav holds Library, Pro, Pricing and Docs in one bar in the middle, with the logo
  on the left and search, the sun and moon pair and Get started on the right. The bar and
  those controls are `surface` with a 1px `line` and a thin light edge on top. The
  highlight is `fill`: it glides to the link that is pointed at and back to the page you are on.
- Library opens the bar itself. It grows into the panel as one shape in `--motion-slow` and
  back in `--motion-base`, on the curve the icons move on, with the same 22px corners, and it can turn around halfway. The links stay where
  they are and nothing is scaled, so no letter moves or blurs. The panel has five small
  drawings, the same app from far to near, each with a name and a number. A drawing has one
  thing in the accent. It moves for as long as its tile is pointed at, in rounds as long as
  a swing of the icons, with their curve, that start and end at rest. It opens by pointing at it, with a
  press or with the down arrow. What is beside the bar fades when the panel needs its room.
- The bar moves with the page, pixel for pixel, like the bar of an app on a phone: away on the
  way down and back on the way up. It never leaves by itself. Left half way it goes to the nearest side in
  `--motion-slow` once the page is still and no finger is down, and near the top of the page
  always back. What rests under it moves with it. It stays while something in it is open, while the
  keyboard is in it, and on every page with a sidebar on screen: the two are one frame there.
  With less motion asked for, the last bit changes at once.
- The menu on a phone grows out of its button in the same way, and its close button lies
  where that button was.
- The footer rests at the bottom of the window when a page is short. Behind its
  links is the mark, drawn with the same small dots as the water behind the headline: its body in `ink`,
  its stone in `brand`, and slow rings in its own shape that run out from it
  (`components/site/footer-mark.ts`). It answers the mouse like the water, and shows on a phone too. It fades out above
  the last row, which has the copyright and the legal links.
- Behind the headline of the home page is water made of small round dots, in `ink`
  (`components/site/hero-water.ts`). Slow rings run out from the words. The mouse lifts
  the dots around it in `brand` and leaves small rings, and so does a tap. The dots fade
  out before every word, button and picture. They are for computers: a touch screen or a window under 1024px has none. This and the footer are the only drawings of
  this kind on the site.
- Section headings are in `ink`. On the Pro page they are two-tone: the claim in
  `ink`, the detail after it in `ink-2`, in one sentence run.
- No textures but the ones in the footer and behind the headline of the home page. A component preview sits on plain `page`, so nothing competes
  with the component. No gradients, glows, grids, dots or blurred blobs.
- Live components, not mock-ups. The cards on the components page and the preview
  on every page of something free are the real thing, and respond to the mode and
  density switches. No mock app windows. A whole app only shows up as one of the
  screens the kit ships.
- Plain Pro is the exception: it shows as pictures, because a live preview would
  send its code to everyone. A picture is AVIF, follows the site's mode or keeps
  the mode of a screen with its own look, and is never touched up. On a phone it is
  the page at phone width.
- One card on the site is filled with the accent: the one-time price of Pro. It wears
  the `light` class, so its blue is the deep one in both modes, and its words, its
  button and its focus outline are white. No other card or button gets this.
- Everything that comes with Pro has the Pro badge beside its name: the word "Pro" in a
  soft blue pill with a thin bright edge and a little glow, and no icon. It goes on titles,
  headings and pictures. Where it repeats, in the sidebar, the search, cards and lists of
  names, it is a smaller pill (`small`) with no glow. Each item has its own, also on a page
  that is all Pro, so nobody has to look up to know. Only the names at the top of the signed
  in home have it once, beside the title of their column. Nothing has a "Free" badge.
- Products come before parts. The products page starts with a whole product, and on
  the landing page they are the film and the first
  tile. The products page shows products only: one full picture of a
  page each, with no box around it and only its name and the Pro badge under it. Its title says what they are, with one line that counts them and one button to the prices. Above the pictures is the row the library home has too (`components/site/filter-row.tsx`): a menu for the kind of app and the tabs All and New on the left, and a menu for the order on the right. Three stand in a
  row on a computer or a tablet, four from 1800px and two on a phone, all the same size. A product's own page has no
  sidebar: the name, one line and one button, lined up on the left, then tabs with the preview
  first. The preview stands at a steady size on a card from side to side, with its controls under it and its other
  pages as a row of small pictures. A block or a component stands on its own background colour, so
  there is no box inside a box. The pages of its parts have the sidebar. A set of Pro screens is a
  group on the screens page, like the free groups.
- Light and dark show side by side where the page is about modes. A `light`
  or `dark` class on a wrapper sets the mode for everything inside it.
- Someone who is signed in opens the library in place of the landing page: five
  columns of small grey names under their titles, which a phone leaves to its menu, tabs, and pictures three in a row with only their name under them. At the
  end a row of skeletons and "Loading more" stand for half a second, and then twelve more are there. After
  240 it waits for a press, so the footer can be reached. It has no search field of its own, because the search is in the bar above. Under the headline a visitor sees a film instead: four
  products of Pro in use, 15 seconds, no sound, going round. A phone has the same one, in a smaller file. The first picture of the film is part of the page, and the film starts from it once the page has loaded. Nothing is written on it, so it has no Pro badge.
- Motion does six jobs. On the landing page the film under the headline plays while it is in the window, and a row of screens moves from left to right all the
  time, about 45px a second. A search over it types something else every 4 seconds in a random order, after it deletes the last words a letter at a time, and with the first
  letter the row begins to fade, in 0.7 seconds, into what it finds. The end of the title over it turns with that letter to what an app needs then: the old words lift away and the new ones rise a letter at a time, never blurred. A reload goes on where it was. The rings behind the headline move slower. In the headline the icon and the small screen change in place. Each tile under it has a move of its own: products glide by, a screen rises over the last one, a block fades into the next, components use themselves, and icons play one at a time. No edge or background ever wipes across something. It has
  no button to stop it: it always plays. The search waits while the mouse or the keyboard is on the row, the row while the keyboard is, and nothing moves where nobody sees it or for less motion.
  The video of a product is longer, so a press anywhere on it pauses it. While it plays its icon shows only under the mouse, for the keyboard and for a moment after a press. The talk with an agent plays once. A section fades up 16px the first time it scrolls
  into view, and the fan at the end of the home page opens the same way, once. The highlight glides between the nav links, and the bar grows into its panel.
  An animated icon moves when its control is used. Overlays keep the kit's own
  open and close. The drawing in the footer is still. Its dots turn into characters near the
  mouse, and back in a second and a half. Nothing bounces, and nothing else moves on a loop.
- The home page ends like it starts: one short column in the middle. Over it is a fan of
  five free screens, which opens once when it comes into view.
- A link in "On this page" scrolls to its section, and the line beside the
  current section slides to it. Under `prefers-reduced-motion` both jump.
- Under `prefers-reduced-motion` the pill jumps instead of sliding, and
  sections only fade. Everything on the landing page and the footer stand still. With JavaScript off, every section is
  visible from the start.
