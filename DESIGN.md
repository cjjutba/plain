# Plain design rules

Plain is a black and white UI kit for web apps. These rules were picked on the
preset page (`docs/reference/kit-presets.html`, preset "Blend"). Every value
lives in `registry/plain/tokens.css`. Use the token, never a raw hex.

## Colour

- The interface is black and white. Primary buttons use `ink` on `page`, and
  flip in dark mode.
- Colour means state. `ok` marks done, `warn` marks in progress, `danger`
  marks destructive actions. Label dots on pills are the only decorative
  colour.
- Each client app sets one accent with `data-brand`. The accent shows on focus
  rings, links, progress bars, switches, the selected row and charts. It never
  fills a button. With no `data-brand`, the accent is `ink`.

## Surfaces

- Sidebar and app background: `canvas`. Main content: `page`.
- In dark mode `line-soft` is the same grey as `surface`, so dividers inside
  a card use `line`.
- Cards, settings groups, menus and the composer use `surface` with a 1px
  `line` border and `shadow-card`. They are never filled grey.
- Pills, tabs, chips, label badges and tool buttons use `fill` with no border.
- Inputs use `field` with a 1px `line` border. Focus adds a 3px ring of the
  accent at 16% and tints the border toward the accent.
- Data rows are split by `line-soft`. Group headers carry no fill.

## Shape

- Buttons, tabs, chips and badges are pills (`rounded-pill`).
- Inputs, menus, nav items and small controls use `--radius` (10px).
- Cards use `rounded-card` (18px). The composer uses `rounded-composer` (26px).

## Type

- Instrument Sans for the interface. Base size is `--fs-ui` (`text-[length:var(--fs-ui)]` in Tailwind): 14px, or 13px
  in compact density.
- Geist Mono only for data: IDs, dates, times, file names and keyboard keys.
  Large numbers use Instrument Sans with tabular figures, not mono.
- Weights: 400 for text, 500 for labels and active items, 600 for headings.

## Sidebar

- The active item is a `nav-on` pill with `shadow-nav`. On a white sidebar
  (Floating shell) it falls back to `hover`.
- Inactive items use `ink` at 70%. Section labels use `ink-2`.
- The collapse button sits top right, beside the workspace switcher. Collapsed,
  the sidebar becomes a 64px icon rail: counts turn into badges, section labels
  into short dividers, and the Getting started card hides.
- Search shows a `⌘K` hint. Nav items show no shortcut numbers.

## Components

- Buttons: ink for the one main action on a view, `secondary` (grey) or
  `outline` for the rest, `ghost` inside toolbars and menus. `destructive` is
  an outline button with red text. A solid red button only appears inside the
  dialog that confirms a delete.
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
  sections. The selected segment is `nav-on` with `shadow-nav`, so it reads
  as raised in both modes. Never `page`, which looks pressed in dark.
- Checkboxes and switches fill with the accent when on.
- Badges: grey with a colour dot for labels, tinted for status.

## Density

- Comfortable: 32px controls, 42px rows, 34px nav items, 14px text. Use for chat, start pages
  and settings.
- Compact: 28px controls, 34px rows, 30px nav items, 13px text. Use for long lists and tables.
  Switch with `data-density="compact"` on any container.

## Shells

Four layouts share one sidebar and page: Flat (default, hairline split),
Inset (page on a rounded panel), Floating (sidebar as a card) and Island
(sidebar set into a grey panel).

## Modes

- Every token has a light and a dark value. Dark mode is the `dark` class.
- Put `dark`, `data-brand` and `data-density` on `<html>` when they apply to
  the whole app. Menus, selects, tooltips and dialogs render into `<body>`,
  so a wrapper further down does not reach them.

## The Plain site

The site (`app/(site)/`) is built from the kit and follows the same rules,
plus a few of its own:

- Dark first. The site opens dark, and the visitor's choice of mode, accent
  and density is saved (see `lib/look.ts`).
- Content sits in a 1200px frame with hairline side borders. Sections are
  split by a `line` rule with small plus marks where it meets the frame.
- Section headings are two-tone: the claim in `ink`, the detail after it in
  `ink-2`, in one sentence run.
- The only texture is the faint `grid-lines` backdrop behind page headers and
  the closing call to action. No gradients, glows or blurred blobs.
- Live components, not screenshots. Every preview on the site is the real
  component and responds to the mode, accent and density switches.
- Motion is a short fade up on the home hero, off under
  `prefers-reduced-motion`.
