/*
 * The kit as text for coding agents. One place turns the catalog, the
 * registry and the files on disk into markdown, and three things serve it:
 * the MCP server (lib/mcp.ts), /llms.txt, and the .md page of each component,
 * block and screen.
 *
 * Server only. It reads components/ui, components/blocks,
 * components/screens, components/icons and the token file from disk, so the routes that call
 * it are listed under outputFileTracingIncludes in next.config.ts.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { BLOCKS, BLOCK_CATEGORIES, blocksIn, findBlock, type Block } from "@/lib/blocks";
import { CATEGORIES, COMPONENTS, DESIGN_PAGES, DOC_PAGES, byCategory, findComponent, type Category, type Item } from "@/lib/catalog";
import { componentDetails } from "@/lib/details";
import { ICONS, ICON_CATEGORIES, findIcon, iconExport, type IconCategory, type IconItem } from "@/lib/icons";
import { MCP_URL, REGISTRY_URL, SITE_URL } from "@/lib/site";
import { NOT_THEIRS, SCREENS, SCREEN_CATEGORIES, findScreen, screensIn, type Screen } from "@/lib/screens";
import registry from "@/registry.json";

export const RUNNERS = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
} as const;
export type Runner = keyof typeof RUNNERS;

const TOKEN_FILE = "registry/plain/tokens.css";

function read(file: string) {
  return readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), file), "utf8");
}

const fence = (lang: string, code: string) => "```" + lang + "\n" + code.trimEnd() + "\n```";
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
const cell = (text: string) => text.replaceAll("|", "\\|").replaceAll("\n", " ");
const categoryLabel = (id: Category) => CATEGORIES.find((c) => c.id === id)!.label;

/* ------------------------------------------------------------------ */
/* One component                                                        */
/* ------------------------------------------------------------------ */

export type ComponentInfo = {
  name: string;
  title: string;
  category: Category;
  description: string;
  /** The file the CLI writes. */
  file: string;
  /** npm packages the CLI installs. */
  packages: string[];
  /** Other Plain components it brings, by registry name. */
  parts: string[];
  /** The Plain icons it brings, by icon name. */
  icons: string[];
  url: string;
  markdown: string;
  registry: string;
};

/** What a registry item brings: npm packages, Plain components and Plain icons, by name. */
function brought(name: string) {
  const entry = registry.items.find((i) => i.name === name);
  const plain = (entry?.registryDependencies ?? []).filter((d) => d.startsWith("@plain/") && d !== "@plain/tokens").map((d) => d.slice(7));
  return {
    packages: entry?.dependencies ?? [],
    parts: plain.filter((d) => d !== "icon" && !d.startsWith("icon-")),
    icons: plain.filter((d) => d.startsWith("icon-")).map((d) => d.slice(5)),
  };
}

/** The icons a piece of code imports. The CLI does not see an example, so its icons are added by hand. */
export function iconsIn(code: string) {
  return [...new Set([...code.matchAll(/from "@\/components\/icons\/([a-z0-9-]+)"/g)].map((m) => m[1]).filter((n) => n !== "icon"))];
}

const iconItems = (names: string[]) => names.map((n) => `icon-${n}`);

export function componentInfo(item: Item): ComponentInfo {
  return {
    name: item.name,
    title: item.title,
    category: item.category,
    description: item.description,
    file: `components/ui/${item.name}.tsx`,
    ...brought(item.name),
    url: `${SITE_URL}/components/${item.name}`,
    markdown: `${SITE_URL}/components/${item.name}.md`,
    registry: REGISTRY_URL.replace("{name}", item.name),
  };
}

export function installCommand(names: string[], runner: Runner = "pnpm") {
  return `${RUNNERS[runner]} shadcn@latest add ${names.map((n) => `@plain/${n}`).join(" ")}`;
}

/** The whole page for one component, as markdown. */
export function componentMarkdown(name: string, { source = true }: { source?: boolean } = {}) {
  const item = findComponent(name);
  if (!item) return null;
  const info = componentInfo(item);

  const facts = [
    `Registry name: \`@plain/${item.name}\``,
    `Category: ${categoryLabel(item.category)}`,
    `File: \`${info.file}\``,
    ...(item.primitive ? [`Built on: [${item.primitive.label}](${item.primitive.href})`] : []),
    `Page: ${info.url}`,
  ];

  const brings = [
    `The command writes \`${info.file}\` and the token file, \`styles/plain.css\`.`,
    ...(info.packages.length ? [`It installs ${info.packages.map((p) => `\`${p}\``).join(", ")}.`] : []),
    ...(info.parts.length ? [`It also brings ${info.parts.map((p) => `\`@plain/${p}\``).join(", ")}.`] : []),
    ...(info.icons.length ? [`The Plain icons it uses come along, in \`components/icons\`.`] : []),
    "The project needs the `@plain` registry in `components.json` first. The setup guide has the three steps.",
  ];

  const out = [
    `# ${item.title}`,
    item.description,
    list(facts),
    "## Install",
    fence("bash", installCommand([item.name])),
    brings.join(" "),
    "## Usage",
    fence("tsx", item.usage),
    ...(iconsIn(item.usage).length ? [`This example uses Plain icons of its own. Add them with \`${installCommand(iconItems(iconsIn(item.usage)))}\`.`] : []),
  ];

  if (item.props) {
    out.push(
      "## Props",
      ["| Prop | Type | Default | What it does |", "| --- | --- | --- | --- |", ...item.props.map(([p, t, d, w]) => `| \`${p}\` | \`${cell(t)}\` | ${d ? `\`${cell(d)}\`` : "none"} | ${cell(w)} |`)].join(
        "\n",
      ),
      item.primitive
        ? `Every part also takes the props of its [${item.primitive.label}](${item.primitive.href}) part.`
        : "Every part also takes the props of the element it renders.",
    );
  } else if (item.primitive) {
    out.push("## Props", `Plain adds no props of its own. Behaviour and props come from [${item.primitive.label}](${item.primitive.href}).`);
  }

  out.push("## When to use it", list(item.notes));

  const d = componentDetails(item.name);
  if (d) {
    const title = (n: string) => findComponent(n)?.title ?? n;
    if (d.avoid.length) out.push("## When not to use it", list(d.avoid.map((a) => (a.use ? `${a.text} Use ${title(a.use)} (\`@plain/${a.use}\`).` : a.text))));
    if (d.keyboard.length) out.push("## Keyboard", ["| Keys | What happens |", "| --- | --- |", ...d.keyboard.map(([k, a]) => `| ${cell(k)} | ${cell(a)} |`)].join("\n"));
    if (d.a11y.length) out.push("## Accessibility", list(d.a11y));
    if (d.motion.length) out.push("## Motion", list(d.motion));
    if (d.responsive.length) out.push("## On small screens", list(d.responsive));
    if (d.ai.length) out.push("## Rules for agents", list(d.ai));
    if (d.related.length) out.push("## Related", list(d.related.map((n) => `${title(n)}: \`@plain/${n}\`, ${SITE_URL}/components/${n}.md`)));
  }

  if (source) out.push("## Source", `This is the file the CLI copies into the repo, \`${info.file}\`.`, fence("tsx", read(info.file)));

  return out.join("\n\n") + "\n";
}

/* Packages every shadcn project already has. A prompt only names the rest. */
const COMMON = new Set(["radix-ui", "class-variance-authority"]);

const and = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);

/* Above this, a prompt in a URL gets cut off by some tools, so the link version leaves the example out. */
const LINK_LIMIT = 3500;

/**
 * What the "open in" buttons hand to a chat or an editor: what the component
 * is, how to install it, an example to start from, and the rules to keep.
 * `full` goes on the clipboard. `link` goes in the URL, and drops the example
 * when the URL would get too long.
 */
export function componentPrompt(item: Item) {
  const info = componentInfo(item);
  const parts = info.parts.map((p) => findComponent(p)?.title ?? p);
  const packages = info.packages.filter((p) => !COMMON.has(p));
  const brings = [
    ...(parts.length ? [`It also brings ${and(parts)}`] : []),
    ...(packages.length ? [`${parts.length ? "and" : "It"} installs ${and(packages)}`] : []),
  ].join(" ");

  const head = [
    `Add the "${item.title}" component from Plain to my React project.`,
    "",
    `What it is: ${item.description}`,
    "",
    "1. Install it with the shadcn CLI, from the project root:",
    `   ${installCommand([item.name], "npm")}`,
    `   This writes ${info.file} and Plain's tokens to styles/plain.css.${brings ? ` ${brings}.` : ""}`,
    `   If components.json has no "@plain" registry yet, add "@plain": "${REGISTRY_URL}" under "registries" first, and import styles/plain.css in the global stylesheet after shadcn's CSS. Setup: ${SITE_URL}/docs/installation`,
    "",
  ];
  const rules = [
    "",
    "3. Keep it in Plain's style. Use its token classes (bg-surface, text-ink-2, border-line, rounded-pill) instead of raw colours, keep one ink button per view, and add no gradients or emoji. It follows dark mode through the dark class on <html>.",
    "",
    `Docs: ${info.url}`,
    `Props and source as markdown: ${info.markdown}`,
    `Plain's MCP server has every component, if you can connect one: ${MCP_URL}`,
  ];
  const icons = iconsIn(item.usage);
  const example = [
    `2. Use it like this, then change the content to fit my app.${icons.length ? ` The example's icons are Plain's own. Add them with: ${installCommand(iconItems(icons), "npm")}` : ""}`,
    "",
    item.usage.replace(/^(?=.)/gm, "   "),
  ];

  const full = [...head, ...example, ...rules].join("\n");
  const short = [...head, `2. Take a usage example from ${info.markdown} and change the content to fit my app.`, ...rules].join("\n");
  return { full, link: encodeURIComponent(full).length <= LINK_LIMIT ? full : short };
}

/* ------------------------------------------------------------------ */
/* One block or screen                                                  */
/* ------------------------------------------------------------------ */

/* A screen has everything a block has but the category, so both go through the same four functions. */
type Kind = "block" | "screen";
type Built = Pick<Block, "name" | "title" | "description" | "usage" | "notes" | "props"> & Pick<Screen, "source">;

function builtInfo(kind: Kind, item: Built) {
  return {
    name: item.name,
    title: item.title,
    description: item.description,
    /** The file the CLI writes. */
    file: `components/${kind}s/${item.name}.tsx`,
    ...brought(item.name),
    url: `${SITE_URL}/${kind}s/${item.name}`,
    markdown: `${SITE_URL}/${kind}s/${item.name}.md`,
  };
}

export const blockInfo = (block: Block) => ({ ...builtInfo("block", block), category: block.category });
export const screenInfo = (screen: Screen) => builtInfo("screen", screen);

/** The whole page for one block or screen, as markdown. */
function builtMarkdown(kind: Kind, item: Built, label: string, source: boolean) {
  const info = builtInfo(kind, item);
  const names = (parts: string[]) => parts.map((p) => `\`@plain/${p}\``).join(", ");
  const blocks = info.parts.filter((p) => findBlock(p));
  const components = info.parts.filter((p) => !findBlock(p));
  const brings = [
    ...(blocks.length ? [`the ${blocks.length === 1 ? "block" : "blocks"} ${names(blocks)}`] : []),
    ...(components.length ? [`the ${components.length === 1 ? "component" : "components"} ${names(components)}`] : []),
  ].join(", and ");
  const out = [
    `# ${item.title}`,
    item.description,
    list([`Registry name: \`@plain/${item.name}\``, `Kind: ${label}`, `File: \`${info.file}\``, `Page: ${info.url}`]),
    "## Install",
    fence("bash", installCommand([item.name])),
    `The command writes \`${info.file}\`, the token file \`styles/plain.css\`, and what it is built from: ${brings}.${info.icons.length ? " The Plain icons it uses come along, in `components/icons`." : ""} The project needs the \`@plain\` registry in \`components.json\` first.`,
    "## Usage",
    fence("tsx", item.usage),
    "## Props",
    ["| Prop | Type | Default | What it does |", "| --- | --- | --- | --- |", ...item.props.map(([p, t, d, w]) => `| \`${p}\` | \`${cell(t)}\` | ${d ? `\`${cell(d)}\`` : "none"} | ${cell(w)} |`)].join("\n"),
    "## Good to know",
    list(item.notes),
    ...(item.source ? ["## Studied from", `[${item.source.name}](${item.source.href}). ${item.source.text} ${NOT_THEIRS}`] : []),
  ];
  if (source) out.push("## Source", `This is the file the CLI copies into the repo, \`${info.file}\`. Change it to fit the app.`, fence("tsx", read(info.file)));
  return out.join("\n\n") + "\n";
}

export function blockMarkdown(name: string, { source = true }: { source?: boolean } = {}) {
  const block = findBlock(name);
  return block ? builtMarkdown("block", block, `block, ${BLOCK_CATEGORIES.find((c) => c.id === block.category)!.label}`, source) : null;
}

export function screenMarkdown(name: string, { source = true }: { source?: boolean } = {}) {
  const screen = findScreen(name);
  return screen ? builtMarkdown("screen", screen, `screen, a whole page, ${SCREEN_CATEGORIES.find((c) => c.id === screen.category)!.label}`, source) : null;
}

/** What the "open in" buttons hand over for a block or a screen. See componentPrompt. */
function builtPrompt(kind: Kind, item: Built) {
  const info = builtInfo(kind, item);
  const build = (example: string[]) =>
    [
      `Add the "${item.title}" ${kind} from Plain to my React project.`,
      "",
      `What it is: ${item.description}`,
      "",
      "1. Install it with the shadcn CLI, from the project root:",
      `   ${installCommand([item.name], "npm")}`,
      `   This writes ${info.file}, the Plain ${kind === "screen" ? "blocks and components" : "components"} it uses, and Plain's tokens to styles/plain.css.`,
      `   If components.json has no "@plain" registry yet, add "@plain": "${REGISTRY_URL}" under "registries" first, and import styles/plain.css in the global stylesheet after shadcn's CSS. Setup: ${SITE_URL}/docs/installation`,
      "",
      ...example,
      "",
      `3. Replace the sample data in the ${kind}'s file with mine and connect its callbacks. Keep Plain's token classes (bg-surface, text-ink-2, border-line) instead of raw colours.`,
      "",
      `Docs: ${info.url}`,
      `Props and source as markdown: ${info.markdown}`,
      `Plain's MCP server has every screen, block and component, if you can connect one: ${MCP_URL}`,
    ].join("\n");
  const full = build(["2. Use it like this:", "", item.usage.replace(/^(?=.)/gm, "   ")]);
  return { full, link: encodeURIComponent(full).length <= LINK_LIMIT ? full : build([`2. Take the usage example from ${info.markdown}.`]) };
}

export const blockPrompt = (block: Block) => builtPrompt("block", block);
export const screenPrompt = (screen: Screen) => builtPrompt("screen", screen);

export function screensMarkdown() {
  return (
    [
      "# Plain screens",
      "Whole pages, built from Plain blocks and components. Together they are one small app. Each one is a file the project owns, and installing it brings every block it uses. Call get_screen with a name for its props, usage and source.",
      ...SCREEN_CATEGORIES.map((c) => [`## ${c.label}`, c.text, list(screensIn(c.id).map((s) => `\`${s.name}\`: ${s.description}`))].join("\n\n")),
    ].join("\n\n") + "\n"
  );
}

export function blocksMarkdown() {
  return (
    [
      "# Plain blocks",
      "Parts of an app, built from Plain components. Each one is a file the project owns. Call get_block with a name for its props, usage and source.",
      ...BLOCK_CATEGORIES.map((c) => [`## ${c.label}`, c.text, list(blocksIn(c.id).map((b) => `\`${b.name}\`: ${b.description}`))].join("\n\n")),
    ].join("\n\n") + "\n"
  );
}

/* ------------------------------------------------------------------ */
/* Icons                                                                */
/* ------------------------------------------------------------------ */

export function iconInfo(icon: IconItem) {
  return {
    name: icon.name,
    title: icon.title,
    category: icon.category as IconCategory,
    component: iconExport(icon.name),
    item: `icon-${icon.name}`,
    file: `components/icons/${icon.name}.tsx`,
    url: `${SITE_URL}/icons#${icon.name}`,
  };
}

/** A list of icons, one line each. */
export function iconsMarkdown(icons: readonly IconItem[], title = "Plain icons") {
  return (
    [
      `# ${title}`,
      `${icons.length} ${icons.length === 1 ? "icon" : "icons"}, each in outline and solid, with motion. Install one with \`${installCommand(["icon-<name>"])}\`, or all of them with \`${installCommand(["icons"])}\`. Call get_icon with a name for its props and source.`,
      ...ICON_CATEGORIES.map((c) => ({ c, found: icons.filter((i) => i.category === c.id) }))
        .filter((g) => g.found.length)
        .map((g) => [`## ${g.c.label}`, list(g.found.map((i) => `\`${i.name}\`: \`${iconExport(i.name)}\`, ${i.title.toLowerCase()}`))].join("\n\n")),
    ].join("\n\n") + "\n"
  );
}

export function iconMarkdown(name: string, { source = true }: { source?: boolean } = {}) {
  const icon = findIcon(name);
  if (!icon) return null;
  const info = iconInfo(icon);
  const out = [
    `# ${icon.title} icon`,
    list([`Registry name: \`@plain/${info.item}\``, `Component: \`${info.component}\``, `File: \`${info.file}\``, `Page: ${info.url}`]),
    "## Install",
    fence("bash", installCommand([info.item])),
    `The command writes \`${info.file}\` and the frame every icon shares, \`components/icons/icon.tsx\`. It installs no packages.`,
    "## Usage",
    fence("tsx", `import { ${info.component} } from "@/components/icons/${icon.name}"\n\n<${info.component} />`),
    "## Props",
    list([
      '`variant`: `"outline"` or `"solid"`. Outline by default. Solid marks the selected item.',
      '`play`: `"hover"`, `"click"`, `"mount"` or `"none"`. Hover by default, which covers a pointer, a tap and keyboard focus. The whole button, link, menu item, option or tab around the icon sets it off. `data-icon-trigger` marks any other element as the trigger.',
      "`size`: a number or a CSS length, 16 by default. A size class such as `size-4` wins over it.",
      "`ref`: a handle with one method, `play()`.",
      "Everything else an svg takes. It is hidden from screen readers unless it has an `aria-label`.",
    ]),
  ];
  if (source) out.push("## Source", fence("tsx", read(info.file)));
  return out.join("\n\n") + "\n";
}

/* ------------------------------------------------------------------ */
/* Finding components                                                   */
/* ------------------------------------------------------------------ */

export function catalogMarkdown(category?: Category) {
  const groups = CATEGORIES.filter((c) => !category || c.id === category);
  const total = groups.reduce((n, c) => n + byCategory(c.id).length, 0);
  return (
    [
      category ? `# Plain components: ${categoryLabel(category)}` : "# Plain components",
      `${total} components. Install any of them with \`${installCommand(["<name>"], "npm")}\`. Call get_component with a name for its props, usage and source.`,
      ...groups.map((c) => [`## ${c.label}`, c.text, list(byCategory(c.id).map((i) => `\`${i.name}\`: ${i.description}`))].join("\n\n")),
    ].join("\n\n") + "\n"
  );
}

/* Names people use for things the kit calls something else. */
const ALIASES: Record<string, string[]> = {
  chat: ["composer"],
  prompt: ["composer", "textarea"],
  modal: ["dialog", "alert-dialog", "sheet"],
  popup: ["popover", "dialog", "hover-card"],
  confirm: ["alert-dialog"],
  dropdown: ["dropdown-menu", "select", "combobox"],
  menu: ["dropdown-menu", "context-menu", "menubar", "navigation-menu"],
  "right click": ["context-menu"],
  snackbar: ["toast"],
  notification: ["toast", "alert"],
  banner: ["alert"],
  typeahead: ["autocomplete", "combobox"],
  autosuggest: ["autocomplete", "combobox"],
  picker: ["select", "combobox", "date-picker"],
  datepicker: ["date-picker", "calendar"],
  date: ["date-picker", "calendar"],
  chip: ["badge", "tag-input"],
  tag: ["badge", "tag-input"],
  pill: ["badge", "tabs"],
  loader: ["spinner", "skeleton", "progress"],
  loading: ["spinner", "skeleton", "progress"],
  placeholder: ["skeleton", "empty-state"],
  otp: ["input-otp"],
  pin: ["input-otp"],
  "verification code": ["input-otp"],
  "segmented control": ["tabs", "toggle-group"],
  drawer: ["drawer", "sheet"],
  "side panel": ["sheet", "drawer"],
  "bottom sheet": ["drawer"],
  nav: ["sidebar", "navigation-menu", "breadcrumb", "tabs"],
  navbar: ["navigation-menu", "menubar"],
  grid: ["data-table", "table"],
  datagrid: ["data-table"],
  wizard: ["stepper"],
  steps: ["stepper"],
  upload: ["file-upload"],
  dropzone: ["file-upload"],
  "command palette": ["command"],
  cmdk: ["command"],
  splitter: ["resizable"],
  panes: ["resizable"],
  slideshow: ["carousel"],
  slider: ["slider", "carousel"],
  gauge: ["meter", "progress"],
  kpi: ["stat"],
  metric: ["stat"],
  activity: ["timeline"],
  feed: ["timeline"],
  "file tree": ["tree-view"],
  divider: ["separator"],
  shortcut: ["kbd"],
  hotkey: ["kbd"],
  "no results": ["empty-state"],
  textbox: ["input", "textarea"],
  "text field": ["input", "textarea"],
  "number input": ["number-field"],
  range: ["slider"],
  radio: ["radio-group"],
  snippet: ["code-block"],
  clipboard: ["copy-button"],
  hint: ["tooltip"],
  validation: ["form", "field"],
  error: ["field", "form", "alert"],
  expand: ["accordion", "collapsible"],
  faq: ["accordion"],
  profile: ["avatar"],
  search: ["search-field", "command", "combobox"],
  page: ["pagination"],
};

export type Hit = ComponentInfo & { score: number };

/** Ranks components against a few words. Names beat titles, titles beat descriptions. */
export function searchComponents(query: string, limit = 8): Hit[] {
  const q = query.toLowerCase().trim();
  const words = q.split(/[^a-z0-9]+/).filter((w) => w.length > 1);
  if (!q) return [];

  const boosted = new Map<string, number>();
  for (const [alias, names] of Object.entries(ALIASES)) {
    if (q.includes(alias)) names.forEach((n, at) => boosted.set(n, Math.max(boosted.get(n) ?? 0, 60 - at * 8)));
  }

  return COMPONENTS.map((item) => {
    const name = item.name.replaceAll("-", " ");
    const title = item.title.toLowerCase();
    const text = item.description.toLowerCase();
    const notes = item.notes.join(" ").toLowerCase();
    let score = boosted.get(item.name) ?? 0;
    if (q === item.name || q === name || q === title) score += 200;
    else if (name.includes(q) || title.includes(q)) score += 80;
    for (const w of words) {
      if (name.split(" ").includes(w) || title.split(" ").includes(w)) score += 40;
      else if (name.includes(w) || title.includes(w)) score += 20;
      if (text.includes(w)) score += 10;
      if (notes.includes(w)) score += 4;
      if (categoryLabel(item.category).toLowerCase().includes(w)) score += 3;
    }
    return { ...componentInfo(item), score };
  })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, limit);
}

/* ------------------------------------------------------------------ */
/* Guides                                                               */
/* ------------------------------------------------------------------ */

/** The registry entry a project adds once. */
export const REGISTRY_JSON = `{
  "registries": {
    "@plain": "${REGISTRY_URL}"
  }
}`;

export function setupMarkdown() {
  return (
    [
      "# Set up Plain in a project",
      "Plain is a black and white React UI kit. It ships as a shadcn registry, so the CLI copies each component into the repo as a file the project owns. There is no package to import from.",
      "## Before you start",
      list([
        "React 19",
        "Tailwind CSS v4",
        "shadcn, which means a `components.json` at the root. Run `npx shadcn@latest init` if there is none.",
      ]),
      "## 1. Add the registry",
      "Once per project, merge this into `components.json`. Keep every key that is already there.",
      fence("json", REGISTRY_JSON),
      "## 2. Add components",
      fence("bash", installCommand(["button", "dialog"], "npm")),
      "Each component brings the parts it depends on, the tokens included. Files land in `components/ui`, and the tokens in `styles/plain.css`. Use `pnpm dlx`, `yarn dlx` or `bunx --bun` in place of `npx` to match the project.",
      "## 3. Import the tokens",
      "In the global stylesheet, after shadcn's own CSS. Adjust the path if the stylesheet is not in `app/`.",
      fence("css", '@import "shadcn/tailwind.css";\n@import "../styles/plain.css";'),
      "## Providers",
      "Tooltips need a provider and toasts need a place to appear. Add both to the root layout when you install `tooltip` or `toast`.",
      fence(
        "tsx",
        `import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </body>
    </html>
  )
}`,
      ),
      "## Dark mode and density",
      list([
        'Dark mode is the `dark` class. Put it on `<html>`, because menus, selects, tooltips and dialogs render into `<body>` and a wrapper further down does not reach them.',
        '`data-density="compact"` takes controls to 28px, rows to 34px and text to 13px. Use it for long lists and tables.',
        "A `light` or `dark` class on any wrapper sets the mode for what is inside it.",
      ]),
      fence("tsx", '<html lang="en" className="dark" data-density="compact">'),
      "## Fonts",
      "Plain is drawn with Instrument Sans for the interface and Geist Mono for data. Set them as `--font-sans` and `--font-mono`. Any pair works, the kit only reads those two variables.",
      "## Updating",
      "The CLI copies each file once. Run the same `add` command again for a newer version. It asks before it overwrites a file.",
      "## Links",
      list([`Docs: ${SITE_URL}/docs/installation`, `Every component: ${SITE_URL}/components`, `MCP server: ${MCP_URL}`]),
    ].join("\n\n") + "\n"
  );
}

/* Short enough to paste into AGENTS.md, CLAUDE.md or an editor's rules file. */
export const RULES_SNIPPET = `## UI rules (Plain)

- Use the components in components/ui before writing a new one. Look them up with the Plain MCP server (${MCP_URL}).
- Use token classes (bg-surface, text-ink-2, border-line, rounded-pill). Never a raw hex value.
- No gradients, glow or emoji in the interface.
- Icons are Plain's own (@plain/icon-<name>, in components/icons). No other icon package.
- Colour means state: ok is done, warn is in progress, danger is destructive.
- One ink button per view. The rest are secondary, outline or ghost.
- Buttons, tabs, chips and badges are pills. Cards have 18px corners.
- Mono (font-mono) only for IDs, dates, times, file names and keys.
- Interface text size is text-[length:var(--fs-ui)].`;

export function rulesMarkdown() {
  return (
    [
      "# Plain design rules",
      "Follow these when you build a screen with Plain or style anything by hand. They are what makes a screen look like the kit and not like a generated page.",
      "## Do not",
      list([
        "No gradients, glows, blurred blobs or background textures.",
        "No emoji in the interface. Use a Plain icon or nothing.",
        "No second icon set. Plain has its own, `@plain/icon-<name>`. Do not install lucide-react or another icon package beside it.",
        "No raw hex, rgb or oklch values. Every colour and size is a token class.",
        "No colour for decoration. A second solid button, a coloured heading or a tinted card is wrong.",
        "No new component when `components/ui` has one that fits. Compose first.",
      ]),
      "## Colour",
      list([
        "The interface is black and white. The main button is `bg-ink text-page`, which flips in dark mode.",
        "Colour means state. `text-ok` is done, `text-warn` is in progress, `text-danger` is destructive.",
        "Label dots on badges are the only decorative colour.",
        "`brand` is one optional accent, ink by default. It marks focus rings, links, switches, checkboxes, progress and the selected row. It never fills a button.",
      ]),
      "## Surfaces",
      list([
        "App background and sidebar: `bg-canvas`. Main content: `bg-page`.",
        "Cards, settings groups, menus and dialogs: `bg-surface border border-line shadow-card`. Never a grey fill.",
        "Pills, tabs, chips and tool buttons: `bg-fill`, no border.",
        "Inputs: `bg-field border border-line`.",
        "Rows on the page are split by `border-line-soft`. Inside a card, use `border-line`.",
        "Borders come before shadows. Dark mode has almost no shadow.",
      ]),
      "## Shape",
      list([
        "Things you press are pills: buttons, tabs, chips, badges (`rounded-pill`).",
        "Inputs, menus and nav items: `rounded-lg` (10px).",
        "Cards and dialogs: `rounded-card` (18px).",
      ]),
      "## Type",
      list([
        "One interface size: `text-[length:var(--fs-ui)]`, 14px or 13px when compact. Weight and grey carry the hierarchy, not size.",
        "Text is `text-ink`, secondary text `text-ink-2`, placeholders and meta `text-ink-3`.",
        "Weights: 400 for text, 500 for labels and active items, 600 for headings.",
        "`font-mono` only for data: IDs, dates, times, file names and keyboard keys. Large numbers use the sans font with `tabular-nums`.",
        "Sentence case everywhere. No title case, no exclamation marks.",
      ]),
      "## Buttons",
      list([
        "One ink button (`variant=\"default\"`) per view, for the main action.",
        "`secondary` or `outline` for the rest, `ghost` inside toolbars and menus.",
        "`destructive` is an outline button with red text. A solid red button only appears in the dialog that confirms a delete.",
        "Dialog actions sit bottom right, Cancel first.",
      ]),
      "## Sizes and density",
      list([
        "Use `h-control` for buttons and inputs, `h-row` for list and table rows, `h-nav` for sidebar items. They follow the density.",
        "Comfortable is the default: 32px controls, 42px rows. Use it for settings, chat and start pages.",
        'Compact (`data-density="compact"`) is 28px controls and 34px rows. Use it for long lists and tables.',
        "Spacing is a 4px grid.",
      ]),
      "## Modes",
      list([
        "Every token has a light and a dark value, so a screen built from tokens works in both.",
        "Dark mode is the `dark` class on `<html>`. Menus and dialogs render into `<body>` and follow it.",
      ]),
      "## Motion",
      list([
        "Things fade and settle in under a third of a second. Nothing bounces, nothing loops.",
        "Kit components animate with CSS only. Respect `prefers-reduced-motion`.",
      ]),
      "## Icons",
      list([
        'Import each one from its own file: `import { BellIcon } from "@/components/icons/bell"`. Install it with `@plain/icon-bell`.',
        "Outline everywhere. `variant=\"solid\"` marks the selected item, such as the page you are on or a starred row.",
        "An icon plays once when its control is hovered or focused. Leave that on for buttons, links and menu items.",
        "Set `play=\"none\"` on an icon that turns to show open or closed, on a separator, and on a spinner. Set `play=\"mount\"` on a tick that has just appeared.",
        "16px by default, 14px in small controls, 12px inside a key. The icon takes the text colour.",
      ]),
      "## Accessibility",
      list([
        "Every control you can reach with Tab shows a focus ring. Never remove an outline without a `focus-visible:` ring in its place.",
        "An icon-only button needs an `aria-label`.",
        "Radix and Base UI handle focus traps and keyboard behaviour in overlays, menus and tabs. Do not rebuild them.",
      ]),
      "## Paste into AGENTS.md",
      "A short form of these rules, for the project's own rules file.",
      fence("md", RULES_SNIPPET),
      `Full design system: ${SITE_URL}/design-system`,
    ].join("\n\n") + "\n"
  );
}

/* ------------------------------------------------------------------ */
/* Tokens                                                               */
/* ------------------------------------------------------------------ */

type Decl = { name: string; value: string; note: string };

function block(css: string, selector: string): Decl[] {
  const at = css.indexOf(`${selector} {`);
  if (at < 0) return [];
  const body = css.slice(css.indexOf("{", at) + 1, css.indexOf("\n}", at));
  return [...body.matchAll(/^\s*(--[\w-]+):\s*([^;]+);(?:\s*\/\*\s*(.*?)\s*\*\/)?/gm)].map((m) => ({ name: m[1], value: m[2].trim(), note: m[3] ?? "" }));
}

/* What each colour token is used through. */
const CLASSES: Record<string, string> = {
  "--canvas": "bg-canvas",
  "--page": "bg-page",
  "--surface": "bg-surface",
  "--fill": "bg-fill",
  "--field": "bg-field",
  "--hover": "bg-hover",
  "--nav-on": "bg-nav-on",
  "--elev-nav": "shadow-nav",
  "--line": "border-line",
  "--line-soft": "border-line-soft",
  "--line-strong": "border-line-strong",
  "--ink": "text-ink, bg-ink",
  "--ink-2": "text-ink-2",
  "--ink-3": "text-ink-3",
  "--ok": "text-ok, bg-ok",
  "--warn": "text-warn, bg-warn",
  "--danger": "text-danger, bg-danger",
  "--switch-off": "bg-switch-off",
  "--brand": "text-brand, bg-brand, ring-brand",
  "--brand-ink": "text-brand-ink",
  "--elev-card": "shadow-card",
  "--elev-float": "shadow-float",
  "--elev-pop": "shadow-pop",
  "--overlay": "bg-overlay",
  "--radius": "rounded-lg",
  "--control": "h-control",
  "--row": "h-row",
  "--nav": "h-nav",
  "--fs-ui": "text-[length:var(--fs-ui)]",
};

export function tokensMarkdown({ css = false }: { css?: boolean } = {}) {
  const file = read(TOKEN_FILE);
  const light = block(file, ":root,\n.light");
  const dark = new Map(block(file, ".dark").map((d) => [d.name, d.value]));
  const sizes = block(file, ":root");
  const compact = new Map(block(file, '[data-density="compact"]').map((d) => [d.name, d.value]));

  const out = [
    "# Plain tokens",
    "Every colour, size and radius in Plain is a CSS variable in one file, `styles/plain.css`. Components read them through the Tailwind classes below and hold no raw value. Change a variable and every component follows.",
    "## Colour and depth",
    [
      "| Variable | Light | Dark | Tailwind | Used for |",
      "| --- | --- | --- | --- | --- |",
      ...light.map((d) => `| \`${d.name}\` | \`${cell(d.value)}\` | \`${cell(dark.get(d.name) ?? d.value)}\` | ${CLASSES[d.name] ? `\`${CLASSES[d.name]}\`` : ""} | ${cell(d.note)} |`),
    ].join("\n"),
    "## Size",
    [
      "| Variable | Comfortable | Compact | Tailwind | Used for |",
      "| --- | --- | --- | --- | --- |",
      ...sizes.map((d) => `| \`${d.name}\` | \`${d.value}\` | \`${compact.get(d.name) ?? d.value}\` | ${CLASSES[d.name] ? `\`${CLASSES[d.name]}\`` : ""} | ${cell(d.note)} |`),
    ].join("\n"),
    "## Fixed shapes",
    list(["`rounded-pill`: buttons, tabs, chips and badges.", "`rounded-card`: 18px, cards and dialogs.", "`rounded-composer`: 26px, the chat composer."]),
    "## Switches",
    list([
      "`dark` class: dark values. `light` class: light values inside a dark page.",
      '`data-density="compact"`: the compact sizes, on `<html>` or any container.',
      "`--brand`: the accent. Ink by default. Set it under `:root` and give `.dark` a brighter value.",
    ]),
    "## shadcn names",
    "The file also maps Plain tokens onto the variables shadcn uses (`--background`, `--primary`, `--border`, `--ring` and the rest), so shadcn components already in the project pick up the same look.",
  ];

  if (css) out.push("## The file", fence("css", file));
  else out.push("Call get_tokens with `include_css: true` for the whole file.");

  return out.join("\n\n") + "\n";
}

/* ------------------------------------------------------------------ */
/* llms.txt                                                             */
/* ------------------------------------------------------------------ */

export function llmsText() {
  return (
    [
      "# Plain",
      "> Plain is a black and white React UI kit: one token file and a set of components built on Radix, with Base UI for the four parts Radix does not have. It ships as a shadcn registry, so the CLI copies each component into your repo as a file you own.",
      [
        `- Install: add \`"@plain": "${REGISTRY_URL}"\` under \`registries\` in components.json, then run \`${installCommand(["button"], "npm")}\`.`,
        `- MCP server: ${MCP_URL} (Streamable HTTP, no key). It can search the components, list the blocks and the screens, return the props, usage and source of any of them, find an icon, and give the install command.`,
        `- Every component page is also plain markdown at ${SITE_URL}/components/<name>.md, every block page at ${SITE_URL}/blocks/<name>.md, and every screen page at ${SITE_URL}/screens/<name>.md.`,
        `- Each registry item is JSON at ${REGISTRY_URL.replace("{name}", "<name>")}.`,
      ].join("\n"),
      "## Docs",
      list(DOC_PAGES.map((p) => `[${p.title}](${SITE_URL}${p.href}): ${p.text}`)),
      "## Design system",
      list(DESIGN_PAGES.map((p) => `[${p.title}](${SITE_URL}${p.href}): ${p.text}`)),
      ...CATEGORIES.map((c) => [`## Components: ${c.label}`, list(byCategory(c.id).map((i) => `[${i.title}](${SITE_URL}/components/${i.name}.md): ${i.description}`))].join("\n\n")),
      "## Blocks",
      list(BLOCKS.map((b) => `[${b.title}](${SITE_URL}/blocks/${b.name}.md): ${b.description}`)),
      "## Screens",
      list(SCREENS.map((s) => `[${s.title}](${SITE_URL}/screens/${s.name}.md): ${s.description}`)),
      "## Icons",
      `[Icons](${SITE_URL}/icons): ${ICONS.length} animated icons in outline and solid. Install one with \`@plain/icon-<name>\` or all of them with \`@plain/icons\`, and import it from \`@/components/icons/<name>\`.`,
      list(ICON_CATEGORIES.map((c) => `${c.label}: ${ICONS.filter((i) => i.category === c.id).map((i) => i.name).join(", ")}`)),
    ].join("\n\n") + "\n"
  );
}

export function isCategory(value: string): value is Category {
  return CATEGORIES.some((c) => c.id === value);
}

export { COMPONENTS, findComponent };
