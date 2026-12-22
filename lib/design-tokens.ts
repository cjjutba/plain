/*
 * The values the design system pages show, in one place so the overview can
 * count them. They mirror registry/plain/tokens.css. Change both together.
 */

export type ColourToken = { name: string; token: string; light: string; dark: string; use: string; text?: boolean };

export const COLOUR_GROUPS: { id: string; title: string; text: string; tokens: ColourToken[] }[] = [
  {
    id: "surfaces",
    title: "Surfaces",
    text: "The sidebar sits on canvas and the main content on page. Cards, menus and dialogs use surface with a 1px line border. They are never filled grey.",
    tokens: [
      { name: "Canvas", token: "--canvas", light: "#f5f5f5", dark: "#0d0d0d", use: "Sidebar and app background" },
      { name: "Page", token: "--page", light: "#ffffff", dark: "#000000", use: "Main content" },
      { name: "Surface", token: "--surface", light: "#ffffff", dark: "#141414", use: "Cards, menus, dialogs" },
      { name: "Fill", token: "--fill", light: "#f2f2f2", dark: "#161616", use: "Pills, tabs, chips, tool buttons" },
      { name: "Field", token: "--field", light: "#ffffff", dark: "#0a0a0a", use: "Inputs" },
      { name: "Hover", token: "--hover", light: "#f0f0f0", dark: "#1a1a1a", use: "Row and item hover" },
      { name: "Nav on", token: "--nav-on", light: "#ffffff", dark: "#262626", use: "Active nav item and segment" },
    ],
  },
  {
    id: "lines",
    title: "Lines",
    text: "In dark mode line-soft is the same grey as surface, so dividers inside a card use line.",
    tokens: [
      { name: "Line", token: "--line", light: "#e8e8e8", dark: "#222222", use: "Card and field borders" },
      { name: "Line soft", token: "--line-soft", light: "#f0f0f0", dark: "#141414", use: "Between data rows" },
      { name: "Line strong", token: "--line-strong", light: "#e2e2e2", dark: "#2a2a2a", use: "Composer edge" },
    ],
  },
  {
    id: "text",
    title: "Text",
    text: "Three steps of ink. The main button is ink on page, and flips in dark mode.",
    tokens: [
      { name: "Ink", token: "--ink", light: "#0a0a0a", dark: "#ffffff", use: "Text and the main button", text: true },
      { name: "Ink 2", token: "--ink-2", light: "#6e6e6e", dark: "#9a9a9a", use: "Secondary text", text: true },
      { name: "Ink 3", token: "--ink-3", light: "#8a8a8a", dark: "#6b6b6b", use: "Placeholders and meta", text: true },
    ],
  },
  {
    id: "accent",
    title: "Accent",
    text: "The one slot for a colour of your own. It is ink until you set it, so the kit stays black and white.",
    tokens: [
      { name: "Brand", token: "--brand", light: "#0a0a0a", dark: "#ffffff", use: "Focus rings, the selected day, links" },
      { name: "Brand ink", token: "--brand-ink", light: "#ffffff", dark: "#000000", use: "Text on the accent" },
    ],
  },
  {
    id: "state",
    title: "State",
    text: "The only colours in the interface, and each one means something.",
    tokens: [
      { name: "Ok", token: "--ok", light: "#1f9d55", dark: "#3ccf7d", use: "Done, paid, success", text: true },
      { name: "Warn", token: "--warn", light: "#d99a1e", dark: "#e5ad3a", use: "In progress, pending", text: true },
      { name: "Danger", token: "--danger", light: "#e5484d", dark: "#ff6166", use: "Destructive and errors", text: true },
      { name: "Switch off", token: "--switch-off", light: "#dcdcdc", dark: "#333333", use: "Switch track when off" },
    ],
  },
];

export const FONTS = [
  { name: "Instrument Sans", token: "font-sans", sample: "Aa", mono: false, use: "The interface: labels, text, headings and large numbers" },
  { name: "Geist Mono", token: "font-mono", sample: "01", mono: true, use: "Data only: IDs, dates, times, file names and keyboard keys" },
];

export const WEIGHTS = [
  { weight: "400", name: "Regular", token: "font-normal", use: "Text" },
  { weight: "500", name: "Medium", token: "font-medium", use: "Labels, buttons and active items" },
  { weight: "600", name: "Semibold", token: "font-semibold", use: "Headings and large numbers" },
];

export const SPACING = [
  { token: "gap-0.5", px: 2, use: "Between items in a menu or a sidebar" },
  { token: "p-1", px: 4, use: "Inside a menu panel, around its items" },
  { token: "gap-1.5", px: 6, use: "A label and its field. An icon and its text in a small control" },
  { token: "gap-2", px: 8, use: "Buttons in a row. An icon and its text" },
  { token: "gap-3", px: 12, use: "Cards in a tight grid" },
  { token: "gap-5", px: 20, use: "Fields in a form. The parts of a card" },
  { token: "p-5", px: 20, use: "Inside a card" },
  { token: "p-6", px: 24, use: "Inside a dialog, a sheet or a drawer" },
];

export const DENSITY = [
  { name: "Control", token: "--control", cls: "h-control", comfortable: "32px", compact: "28px", use: "Buttons, inputs, selects" },
  { name: "Row", token: "--row", cls: "h-row", comfortable: "42px", compact: "34px", use: "List and table rows" },
  { name: "Nav", token: "--nav", cls: "h-nav", comfortable: "34px", compact: "30px", use: "Sidebar items" },
  { name: "Interface text", token: "--fs-ui", cls: "text-[length:var(--fs-ui)]", comfortable: "14px", compact: "13px", use: "Every component" },
];

export const RADII = [
  { name: "Small", cls: "rounded-lg", value: "10px", use: "Inputs, menu items, sidebar items" },
  { name: "Panel", cls: "rounded-xl", value: "14px", use: "Menus, popovers, small panels" },
  { name: "Card", cls: "rounded-card", value: "18px", use: "Cards, dialogs, alerts" },
  { name: "Composer", cls: "rounded-composer", value: "26px", use: "The chat composer" },
  { name: "Pill", cls: "rounded-pill", value: "9999px", use: "Buttons, tabs, chips, badges" },
];

export const SHADOWS = [
  { name: "Card", cls: "shadow-card", token: "--elev-card", dark: "none", use: "Cards, outline buttons, anything resting on the page" },
  { name: "Nav", cls: "shadow-nav", token: "--elev-nav", dark: "none", use: "The active item in a sidebar or a segmented control" },
  { name: "Float", cls: "shadow-float", token: "--elev-float", dark: "none", use: "The composer and other parts a little above the page" },
  { name: "Pop", cls: "shadow-pop", token: "--elev-pop", dark: "a deep black", use: "Menus, popovers, dialogs, toasts" },
];

export const DURATIONS = [
  { name: "Fast", token: "--motion-fast", cls: "duration-(--motion-fast)", ms: 120, use: "Press, hover and anything closing" },
  { name: "Base", token: "--motion-base", cls: "duration-(--motion-base)", ms: 180, use: "Menus, switches and tabs" },
  { name: "Slow", token: "--motion-slow", cls: "duration-(--motion-slow)", ms: 260, use: "Dialogs and sheets" },
];

export const EASINGS = [
  { name: "Out", token: "--motion-out", cls: "ease-plain", curve: "M2 30 C 8 4, 14 2, 30 2", value: "cubic-bezier(0.22, 1, 0.36, 1)", use: "The default. Quick to start, soft to land" },
  { name: "In and out", token: "--motion-in-out", cls: "ease-(--motion-in-out)", curve: "M2 30 C 22 30, 10 2, 30 2", value: "cubic-bezier(0.65, 0, 0.35, 1)", use: "Something that moves from one place to another" },
  { name: "Spring", token: "--motion-spring", cls: "ease-spring", curve: "M2 30 C 8 2, 14 -2, 20 1 S 26 2, 30 2", value: "linear(), about 4% over", use: "Only what you push or flick: a switch thumb, a pressed button" },
];

/* How each kind of thing comes and goes. Open and close are in ms. */
export const OVERLAY_TIMES = [
  { name: "Pop", open: 180, close: 120, how: "Grows from 95% out of its trigger, closes at 98%", use: "Menus, selects, popovers, hover cards, combobox lists" },
  { name: "Tip", open: 120, close: 120, how: "Grows from 96% after the wait. The next one opens at once", use: "Tooltips" },
  { name: "Modal", open: 260, close: 120, how: "Rises 8px and grows from 95% while the tint fades in", use: "Dialogs, alert dialogs, the command dialog" },
  { name: "Sheet", open: 260, close: 180, how: "Slides from its edge", use: "Sheets" },
  { name: "Disclose", open: 260, close: 180, how: "Opens by height", use: "Accordions, collapsibles" },
  { name: "Arrive", open: 180, close: 0, how: "Pops from 90% on the spring, or drops 4px and fades. Leaves at once", use: "Tags, typed OTP characters, files, tree rows, form errors" },
  { name: "Slide", open: 180, close: 180, how: "One indicator slides to the picked item", use: "Tabs, single toggle groups" },
  { name: "Fill", open: 260, close: 260, how: "Moves the fill to the new value", use: "Progress, meter, stepper lines, the sidebar rail" },
];

export const ICON_SIZES = [
  { cls: "size-4", px: 16, use: "The default. Buttons, menu items, inputs, sidebar items" },
  { cls: "size-3.5", px: 14, use: "Small buttons, badges, chevrons, the arrow at the end of a link" },
  { cls: "size-3", px: 12, use: "Inside a key, and the check on a finished step" },
];

export const FOCUS_KINDS = [
  { on: "Buttons, toggles, checkboxes", look: "A 3px ring in the accent at 25 percent", cls: "focus-visible:ring-3 focus-visible:ring-brand/25", sample: "rounded-pill ring-3 ring-brand/25" },
  { on: "Fields", look: "The border leans to the accent, with a 3px ring at 16 percent", cls: "focus-visible:ring-3 focus-visible:ring-brand/16", sample: "rounded-md border-ink-3 ring-3 ring-brand/16" },
  { on: "Items in a menu or a list", look: "The hover background, with no ring", cls: "focus:bg-hover", sample: "rounded-md bg-hover" },
  { on: "Small targets inside a control", look: "A 2px solid ring in the accent", cls: "focus-visible:ring-2 focus-visible:ring-brand", sample: "rounded-sm ring-2 ring-brand" },
  { on: "Destructive buttons", look: "The same ring in red", cls: "focus-visible:ring-danger/25", sample: "rounded-pill ring-3 ring-danger/25" },
];

export const SURFACES = [
  { name: "Canvas", cls: "bg-canvas", light: "#f5f5f5", dark: "#0d0d0d", use: "The sidebar and the app background" },
  { name: "Page", cls: "bg-page", light: "#ffffff", dark: "#000000", use: "The main content" },
  { name: "Surface", cls: "bg-surface", light: "#ffffff", dark: "#141414", use: "Cards, menus, dialogs" },
  { name: "Overlay", cls: "bg-overlay", light: "rgb(0 0 0 / 0.24)", dark: "rgb(0 0 0 / 0.6)", use: "The dim behind a dialog, a sheet or a drawer" },
];

export const Z_LAYERS = [
  { value: "z-10", name: "Inside a component", use: "A focused button in a group, the grip on a resize handle, the dot on a timeline" },
  { value: "z-40", name: "Your sticky parts", use: "Headers and sidebars. Keep them at 40 or below" },
  { value: "z-50", name: "Overlays", use: "Dialogs, sheets, drawers, popovers, menus, tooltips and their dim" },
];

/** How many values each page shows, for the overview cards. */
export const TOKEN_COUNTS: Record<string, number> = {
  "/design-system/colour": COLOUR_GROUPS.reduce((n, g) => n + g.tokens.length, 0),
  "/design-system/typography": FONTS.length + WEIGHTS.length + 1,
  "/design-system/spacing": SPACING.length + DENSITY.length,
  "/design-system/radius": RADII.length,
  "/design-system/shadows": SHADOWS.length,
  "/design-system/motion": DURATIONS.length + EASINGS.length,
  "/design-system/iconography": ICON_SIZES.length,
  "/design-system/focus": FOCUS_KINDS.length,
  "/design-system/layers": SURFACES.length + Z_LAYERS.length,
};
