/*
 * The kit as text for coding agents. One place turns the catalog, the
 * registry and the files on disk into markdown, and three things serve it:
 * the MCP server (lib/mcp.ts), /llms.txt, and the .md page of each component,
 * screen and icon.
 *
 * Server only. It reads components/ui, components/blocks,
 * components/screens, components/icons and the token file from disk, so the routes that call
 * it are listed under outputFileTracingIncludes in next.config.ts.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { CATEGORIES, byCategory, findComponent, type Category, type Item, type Prop } from "@/lib/catalog";
import { DENSITY, DURATIONS, EASINGS, SHADOWS } from "@/lib/design-tokens";
import { componentDetails } from "@/lib/details";
import { PRO_ICONS, isPro, type AnyIcon, type FreeIcon } from "@/lib/all-icons";
import { ICONS, ICON_CATEGORIES, ICON_STYLES, iconExport, iconStyles, iconUsage, type IconCategory } from "@/lib/icons";
import { ON_SALE } from "@/lib/pricing";
import { PRO_GRADIENTS, PRO_SURFACES } from "@/lib/gradients";
import { FREE_APPS, PAID_PRODUCTS, PRO_COMPONENTS, PRO_SETS, type ProPiece, type ProProduct } from "@/lib/pro";
import { DOCS_ORIGIN, ICONS_ORIGIN } from "@/lib/addresses";
import { MCP_URL, REGISTRY_URL, SITE_URL } from "@/lib/site";
import { SCREENS, SCREEN_CATEGORIES, findScreen, screensIn, type Screen } from "@/lib/screens";
import { SKILLS } from "@/lib/skills";
import { DIFFERENT_API, FONTS_CSS, FONTS_TSX, MISSING_PARTS, MISSING_PROPS, OVERWRITE_FOR_AGENTS, REGISTRY_ADD, REGISTRY_ENTRY, RUNNERS, SHARED_WITH_SHADCN, TOKEN_IMPORT, TOKEN_PATHS, type Runner } from "@/lib/install";
import { DESIGN_PAGES, DOC_PAGES } from "@/lib/pages";
import { filesOf, findItem, kindOf, packageName, packagesOf, partsOf, sourcesOf } from "@/lib/registry";

const TOKEN_FILE = "registry/plain/tokens.css";

export function read(file: string) {
  return readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), file), "utf8");
}

export const fence = (lang: string, code: string) => "```" + lang + "\n" + code.trimEnd() + "\n```";
export const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");
const cell = (text: string) => text.replaceAll("|", "\\|").replaceAll("\n", " ");
export const propsTable = (props: Prop[]) =>
  ["| Prop | Type | Default | What it does |", "| --- | --- | --- | --- |", ...props.map(([p, t, d, w]) => `| \`${p}\` | \`${cell(t)}\` | ${d ? `\`${cell(d)}\`` : "none"} | ${cell(w)} |`)].join("\n");
const categoryLabel = (id: Category) => CATEGORIES.find((c) => c.id === id)!.label;

/* ------------------------------------------------------------------ */
/* One component                                                        */
/* ------------------------------------------------------------------ */

/** What a registry item writes and brings. */
function brought(name: string) {
  const plain = partsOf(name);
  const of = (kind: string) => plain.filter((d) => kindOf(d) === kind);
  return {
    /** Every file of this item the CLI writes. Button is two. */
    files: filesOf(name),
    /** npm packages the CLI installs, by name. */
    packages: packagesOf(name).map(packageName),
    /** The same with the range it asks for, such as radix-ui@^1. */
    ranges: packagesOf(name),
    /** Other Plain parts it brings, by registry name. */
    parts: plain.filter((d) => ["component", "block", "screen"].includes(kindOf(d)!)),
    /** The Plain icons it brings, by icon name. */
    icons: of("icon").filter((d) => d !== "icon").map((d) => d.slice("icon-".length)),
    /** The shared helpers it brings, by registry name. They land in lib. */
    helpers: of("helper"),
  };
}

const code = (names: string[]) => names.map((n) => `\`${n}\``).join(", ");

/* What an agent has to know before the command, on every page that prints one. */
const beforeInstall = () =>
  [
    `The project needs the \`@plain-ui\` registry in \`components.json\`. Add it once with \`${RUNNERS.npm} shadcn@latest ${REGISTRY_ADD}\`, then import \`styles/plain.css\` last in the global stylesheet. All the steps: ${DOCS_ORIGIN}/docs/installation`,
    OVERWRITE_FOR_AGENTS,
  ].join("\n\n");

/** The source of every file an item writes. */
const sources = (name: string, note: string) => {
  const files = filesOf(name);
  /* Show the sound control. The player and the scores are long lists, and the recordings are encoded audio. */
  const audio = (path: string) => ["components/icons/icon-player.ts", "components/icons/icon-scores.ts"].includes(path) || path.startsWith("components/icons/sounds/");
  return sourcesOf(name).flatMap((path, n) => audio(path) ? [] : [`${n ? "It comes with" : "This is"} \`${files[n]}\`${n ? "." : `, ${note}`}`, fence(path.endsWith(".css") ? "css" : "tsx", read(path))]);
};

/* About 10,000 tokens. Some agents cut a longer answer, and all of them pay for it. */
export const SOURCE_LIMIT = 40_000;

/** Whether a page has the source: always, never, or only when it is short enough to read in one answer. */
type WithSource = { source?: boolean | "short" };

/** The source at the end of a page. One that is too long is swapped for the ways to get it. */
function sourceSection(info: { name: string; files: string[]; markdown: string }, source: boolean | "short", note: string) {
  if (!source) return [];
  const parts = sources(info.name, note);
  const size = parts.join("").length;
  if (source === true || size <= SOURCE_LIMIT) return ["## Source", ...parts];
  return [
    "## Source",
    `Left out, because it is ${Math.round(size / 1000)} KB. The install command above writes it to ${code(info.files)}, where you can search it and open only the part you need. To read it without installing, call this tool again with \`include_source: true\`, or fetch ${info.markdown}.`,
  ];
}

/** The icons a piece of code imports. The CLI does not see an example, so its icons are added by hand. */
export function iconsIn(code: string) {
  return [...new Set([...code.matchAll(/from "@\/components\/icons\/([a-z0-9-]+)"/g)].map((m) => m[1]).filter((n) => n !== "icon"))];
}

const iconItems = (names: string[]) => names.map((n) => `icon-${n}`);

export function componentInfo(item: Item) {
  return {
    name: item.name,
    title: item.title,
    category: item.category,
    description: item.description,
    file: `components/ui/${item.name}.tsx`,
    ...brought(item.name),
    url: `${SITE_URL}/components/${item.name}`,
    markdown: `${SITE_URL}/components/${item.name}.md`,
  };
}

export type ComponentInfo = ReturnType<typeof componentInfo>;

/* npx unless told otherwise, the same in every answer. The CLI installs packages with whatever the project uses. */
export function installCommand(names: string[], runner: Runner = "npm") {
  return `${RUNNERS[runner]} shadcn@latest add ${names.map((n) => `@plain-ui/${n}`).join(" ")}`;
}

/** The whole page for one component, as markdown. */
export function componentMarkdown(name: string, { source = true }: WithSource = {}) {
  const item = findComponent(name);
  if (!item) return null;
  const info = componentInfo(item);

  const facts = [
    `Registry name: \`@plain-ui/${item.name}\``,
    `Category: ${categoryLabel(item.category)}`,
    `${info.files.length > 1 ? "Files" : "File"}: ${code(info.files)}`,
    ...(item.primitive ? [`Built on: [${item.primitive.label}](${item.primitive.href})`] : []),
    `Page: ${info.url}`,
  ];

  const brings = [
    `The command writes ${code(info.files)} and the token file, \`styles/plain.css\`.`,
    ...(info.ranges.length ? [`It installs ${code(info.ranges)}.`] : []),
    ...(info.parts.length ? [`It also brings ${info.parts.map((p) => `\`@plain-ui/${p}\``).join(", ")}.`] : []),
    ...(info.icons.length ? [`The Plain icons it uses come along, in \`components/icons\`.`] : []),
  ];

  const out = [
    `# ${item.title}`,
    item.description,
    list(facts),
    "## Install",
    fence("bash", installCommand([item.name])),
    brings.join(" "),
    beforeInstall(),
    "## Usage",
    fence("tsx", item.usage),
    ...(iconsIn(item.usage).length ? [`This example uses Plain icons of its own. Add them with \`${installCommand(iconItems(iconsIn(item.usage)))}\`.`] : []),
  ];

  if (item.props) {
    out.push(
      "## Props",
      propsTable(item.props),
      item.primitive
        ? `Every part also takes the props of its [${item.primitive.label}](${item.primitive.href}) part.`
        : "Every part also takes the props of the element it renders.",
    );
  } else if (item.primitive) {
    out.push("## Props", `Plain adds no props of its own. Behaviour and props come from [${item.primitive.label}](${item.primitive.href}).`);
  }

  if (item.styling) out.push("## Styling", list(item.styling));

  out.push("## When to use it", list(item.notes));

  const d = componentDetails(item.name);
  if (d) {
    const title = (n: string) => findComponent(n)?.title ?? n;
    if (d.avoid.length) out.push("## When not to use it", list(d.avoid.map((a) => (a.use ? `${a.text} Use ${title(a.use)} (\`@plain-ui/${a.use}\`).` : a.text))));
    if (d.keyboard.length) out.push("## Keyboard", ["| Keys | What happens |", "| --- | --- |", ...d.keyboard.map(([k, a]) => `| ${cell(k)} | ${cell(a)} |`)].join("\n"));
    if (d.a11y.length) out.push("## Accessibility", list(d.a11y));
    if (d.motion.length) out.push("## Motion", list(d.motion));
    if (d.responsive.length) out.push("## On small screens", list(d.responsive));
    if (d.ai.length) out.push("## Rules for agents", list(d.ai));
    if (d.related.length) out.push("## Related", list(d.related.map((n) => `${title(n)}: \`@plain-ui/${n}\`, ${SITE_URL}/components/${n}.md`)));
  }

  out.push(...sourceSection(info, source, "the file the CLI copies into the repo."));

  return out.join("\n\n") + "\n";
}

/* Packages every shadcn project already has. A prompt only names the rest. */
const COMMON = new Set(["radix-ui", "class-variance-authority"]);

const and = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);

/* The parts of the install a prompt can't leave out. */
const promptSetup = () => [
  `   If components.json has no "@plain-ui" registry yet, run this first: ${RUNNERS.npm} shadcn@latest ${REGISTRY_ADD}`,
  `   Then import styles/plain.css in the global stylesheet, after every other import. Setup: ${DOCS_ORIGIN}/docs/installation`,
  "   Plain replaces files with the same name in components/ui. Run the command with --dry-run first. If it would overwrite any, show me the change (--diff) and ask before you add --overwrite. With no terminal the CLI stops at its first question and leaves files out, so check that they all landed.",
];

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
    `Add the "${item.title}" component from Plain UI to my React project.`,
    "",
    `What it is: ${item.description}`,
    "",
    "1. Install it with the shadcn CLI, from the project root:",
    `   ${installCommand([item.name])}`,
    `   This writes ${and(info.files)}, and Plain's tokens to styles/plain.css.${brings ? ` ${brings}.` : ""}`,
    ...promptSetup(),
    "",
  ];
  const rules = [
    "",
    `3. Keep it in Plain's style. Use its token classes (bg-surface, text-ink-2, border-line, rounded-full) instead of raw colours, keep one ink button per view, and add no ${item.name === "gradient" ? "other gradients" : "gradients"} or emoji. It follows dark mode through the dark class on <html>.`,
    "",
    `Docs: ${info.url}`,
    `Props and source as markdown: ${info.markdown}`,
    `Plain's MCP server has every component, if you can connect one: ${MCP_URL}`,
  ];
  const icons = iconsIn(item.usage);
  const example = [
    `2. Use it like this, then change the content to fit my app.${icons.length ? ` The example's icons are Plain's own. Add them with: ${installCommand(iconItems(icons))}` : ""}`,
    "",
    item.usage.replace(/^(?=.)/gm, "   "),
  ];

  const full = [...head, ...example, ...rules].join("\n");
  const short = [...head, `2. Take a usage example from ${info.markdown} and change the content to fit my app.`, ...rules].join("\n");
  return { full, link: encodeURIComponent(full).length <= LINK_LIMIT ? full : short };
}

/* ------------------------------------------------------------------ */
/* One screen                                                           */
/* ------------------------------------------------------------------ */

export function screenInfo(item: Screen) {
  return {
    name: item.name,
    title: item.title,
    description: item.description,
    /** The file the CLI writes. */
    file: `components/screens/${item.name}.tsx`,
    ...brought(item.name),
    url: `${SITE_URL}/screens/${item.name}`,
    markdown: `${SITE_URL}/screens/${item.name}.md`,
  };
}

/** The whole page for one screen, as markdown. */
export function screenMarkdown(name: string, { source = true }: WithSource = {}) {
  const item = findScreen(name);
  if (!item) return null;
  const info = screenInfo(item);
  const label = `screen, a whole page, ${SCREEN_CATEGORIES.find((c) => c.id === item.category)!.label}`;
  const names = (parts: string[]) => parts.map((p) => `\`@plain-ui/${p}\``).join(", ");
  const blocks = info.parts.filter((p) => kindOf(p) === "block");
  const components = info.parts.filter((p) => kindOf(p) === "component");
  const brings = [
    ...(blocks.length ? [`the ${blocks.length === 1 ? "block" : "blocks"} ${names(blocks)}`] : []),
    ...(components.length ? [`the ${components.length === 1 ? "component" : "components"} ${names(components)}`] : []),
    ...(info.helpers.length ? [`the shared ${info.helpers.length === 1 ? "helper" : "helpers"} ${names(info.helpers)} in \`lib\``] : []),
  ].join(", and ");
  const out = [
    `# ${item.title}`,
    item.description,
    list([`Registry name: \`@plain-ui/${item.name}\``, `Kind: ${label}`, `File: \`${info.file}\``, `Page: ${info.url}`]),
    "## Install",
    fence("bash", installCommand([item.name])),
    `The command writes \`${info.file}\`, the token file \`styles/plain.css\`, and what it is built from: ${brings}.${info.icons.length ? " The Plain icons it uses come along, in `components/icons`." : ""}`,
    beforeInstall(),
    "## Usage",
    fence("tsx", item.usage),
    "## Props",
    propsTable(item.props),
    "## Good to know",
    list(item.notes),
  ];
  out.push(...sourceSection(info, source, "the file the CLI copies into the repo. Change it to fit the app."));
  return out.join("\n\n") + "\n";
}

/** What the "open in" buttons hand over for a part or a flow of a free whole app. See componentPrompt. */
export function partPrompt(product: ProProduct, piece: ProPiece, names: string[]) {
  const full = [
    `Add "${piece.title}" from the ${product.title} of Plain UI to my React project.`,
    "",
    `What it is: ${piece.description}`,
    "",
    "1. Install it with the shadcn CLI, from the project root:",
    `   ${installCommand(names)}`,
    "   This writes its files, the Plain components it uses, and Plain's tokens to styles/plain.css.",
    ...promptSetup(),
    "",
    "2. Read the props in the files it wrote. Pass my own data in and connect the callbacks. Keep Plain's token classes (bg-surface, text-ink-2, border-line) instead of raw colours.",
    "",
    `The whole app, for Next.js: ${installCommand([`${product.name}-app`])}`,
    `See it: ${SITE_URL}/products/${product.slug}/${piece.slug}`,
  ].join("\n");
  return { full, link: full };
}

/** What the "open in" buttons hand over for a screen. See componentPrompt. */
export function screenPrompt(item: Screen) {
  const info = screenInfo(item);
  const build = (example: string[]) =>
    [
      `Add the "${item.title}" screen from Plain UI to my React project.`,
      "",
      `What it is: ${item.description}`,
      "",
      "1. Install it with the shadcn CLI, from the project root:",
      `   ${installCommand([item.name])}`,
      `   This writes ${info.file}, the Plain components it uses, and Plain's tokens to styles/plain.css.`,
      ...promptSetup(),
      "",
      ...example,
      "",
      `3. Pass my own data in as props and connect its callbacks. It ships with no sample data, and a control whose callback is missing is not drawn. Keep Plain's token classes (bg-surface, text-ink-2, border-line) instead of raw colours.`,
      "",
      `Docs: ${info.url}`,
      `Props and source as markdown: ${info.markdown}`,
      `Plain's MCP server has every screen and component, if you can connect one: ${MCP_URL}`,
    ].join("\n");
  const full = build(["2. Use it like this:", "", item.usage.replace(/^(?=.)/gm, "   ")]);
  return { full, link: encodeURIComponent(full).length <= LINK_LIMIT ? full : build([`2. Take the usage example from ${info.markdown}.`]) };
}

export function screensMarkdown() {
  return (
    [
      "# Plain UI screens",
      "Whole pages and whole flows, built from Plain components. Each has a look of its own, in light and dark. Each one is a file the project owns, and installing it brings every part it uses. Call get_screen with a name for its props and usage.",
      ...SCREEN_CATEGORIES.map((c) => [`## ${c.label}`, c.text, list(screensIn(c.id).map((s) => `\`${s.name}\`: ${s.description}`))].join("\n\n")),
    ].join("\n\n") + "\n"
  );
}

/** What the screens share: a helper from lib, or a part in components/blocks such as the sign in buttons. */
export function helperMarkdown(name: string, { source = true }: { source?: boolean } = {}) {
  const item = findItem(name);
  if (!item || !["helper", "block"].includes(kindOf(name)!)) return null;
  const out = [
    `# ${item.title}`,
    item.description,
    list([`Registry name: \`@plain-ui/${name}\``, name === "sounds" ? "Files: \`components/icons/icon-sounds.tsx\`, \`components/icons/icon-player.ts\`, \`components/icons/icon-scores.ts\` and the recordings they share in \`components/icons/sounds/\`." : `File: ${code(filesOf(name))}`]),
    name === "sounds" ? `Put \`<IconSounds />\` in the layout once. How to turn it on: ${DOCS_ORIGIN}/docs/icons#sound` : "The screens that use it bring it along. To add it on its own:",
    fence("bash", installCommand([name])),
  ];
  if (source) out.push("## Source", ...sources(name, "the file the CLI copies into the repo."));
  return out.join("\n\n") + "\n";
}

/* ------------------------------------------------------------------ */
/* Icons                                                                */
/* ------------------------------------------------------------------ */

export function iconInfo(icon: FreeIcon) {
  return {
    name: icon.name,
    title: icon.title,
    category: icon.category as IconCategory,
    component: iconExport(icon.name),
    item: `icon-${icon.name}`,
    file: `components/icons/${icon.name}.tsx`,
    /** What it does when it plays. */
    motion: findItem(`icon-${icon.name}`)!.description,
    url: `${ICONS_ORIGIN}/icons/${icon.name}`,
    markdown: `${ICONS_ORIGIN}/icons/${icon.name}.md`,
  };
}

/** What an agent has to know about something it can find here and not install. */
export const IN_PRO = `It is paid and comes with Plain Pro${ON_SALE ? "" : ", which is not on sale yet"}, so this server has no source, SVG or install command for it: ${SITE_URL}/pro`;

/** A list of icons, one line each. The ones of Plain Pro come last, by name only. */
export function iconsMarkdown(found: readonly AnyIcon[], title = "Plain UI icons") {
  const icons = found.filter((icon) => !isPro(icon));
  const paid = found.filter(isPro);
  return (
    [
      `# ${title}`,
      `${icons.length} free ${icons.length === 1 ? "icon" : "icons"}, each in ${iconStyles()}, with motion. Install one with \`${installCommand(["icon-<name>"])}\`, or all of them with \`${installCommand(["icons"])}\`. Call get_icon with a name for its props and source.`,
      ...ICON_CATEGORIES.map((c) => ({ c, found: icons.filter((i) => i.category === c.id) }))
        .filter((g) => g.found.length)
        .map((g) => [`## ${g.c.label}`, list(g.found.map((i) => `\`${i.name}\`: \`${iconExport(i.name)}\`, ${i.title.toLowerCase()}`))].join("\n\n")),
      ...(paid.length ? [`## In Plain Pro\n\n${paid.length} more, paid. They can't be installed from here. Use a free icon, unless the project has Plain Pro.\n\n${list(ICON_CATEGORIES.map((c) => ({ c, names: paid.filter((i) => i.category === c.id).map((i) => i.name) })).filter((g) => g.names.length).map((g) => `${g.c.label}: ${g.names.join(", ")}`))}`] : []),
    ].join("\n\n") + "\n"
  );
}

/** The props every icon takes: name, type, default, what it does. */
export const ICON_PROPS: [string, string, string, string][] = [
  ["variant", ICON_STYLES.map((s) => `"${s.id}"`).join(" | "), `"${ICON_STYLES[0].id}"`, ICON_STYLES.map((s) => `${s.label}: ${s.text[0].toLowerCase()}${s.text.slice(1)}`).join(" ")],
  ["play", '"hover" | "click" | "mount" | "none"', '"hover"', "When it moves. Hover covers a pointer, a tap and keyboard focus."],
  ["size", "number | string", "16", "The width and height. A size class wins over it."],
  ["ref", "Ref<IconHandle>", "", "The svg element, with a play() method that runs the motion."],
  ["className, aria-label", "SVG props", "", "Everything an svg takes. Without a label, screen readers skip the icon."],
];

/** What the "open in" buttons hand over for an icon. It is short, so the link carries all of it. */
export function iconPrompt(icon: FreeIcon) {
  const info = iconInfo(icon);
  return [
    `Add the "${icon.title}" icon from Plain UI to my React project.`,
    "",
    `What it is: an animated icon, in ${iconStyles()}. ${info.motion}`,
    "",
    "1. Install it with the shadcn CLI, from the project root:",
    `   ${installCommand([info.item])}`,
    `   This writes ${info.file} and the files every icon shares. It installs no packages.`,
    `   If components.json has no "@plain-ui" registry yet, run this first: ${RUNNERS.npm} shadcn@latest ${REGISTRY_ADD}`,
    "",
    "2. Use it like this:",
    "",
    iconUsage(icon.name).replace(/^(?=.)/gm, "   "),
    "",
    `3. ${ICON_STYLES.map((s) => `variant="${s.id}" is ${s.text[0].toLowerCase()}${s.text.slice(1, -1)}`).join(", ")}. It takes the text colour around it and is 16px unless size says otherwise. Give an icon-only button an aria-label. Don't add another icon package.`,
    "",
    `Docs: ${info.url}`,
    `Props, SVG and source as markdown: ${info.markdown}`,
    `Plain's MCP server has every free icon, if you can connect one: ${MCP_URL}`,
  ].join("\n");
}

/* ------------------------------------------------------------------ */
/* The list of components                                               */
/* ------------------------------------------------------------------ */

export function catalogMarkdown(category?: Category) {
  const groups = CATEGORIES.filter((c) => !category || c.id === category);
  const total = groups.reduce((n, c) => n + byCategory(c.id).length, 0);
  return (
    [
      category ? `# Plain UI components: ${categoryLabel(category)}` : "# Plain UI components",
      `${total} components. Install any of them with \`${installCommand(["<name>"])}\`. Call get_component with a name for its props, usage and source.`,
      ...groups.map((c) => [`## ${c.label}`, c.text, list(byCategory(c.id).map((i) => `\`${i.name}\`: ${i.description}`))].join("\n\n")),
    ].join("\n\n") + "\n"
  );
}

/* ------------------------------------------------------------------ */
/* Guides                                                               */
/* ------------------------------------------------------------------ */

/** Your own values, with selectors that win over the token file. */
const OVERRIDES = `:root,
.light {
  --brand: #2563eb;
}

.dark {
  --brand: #5b8cff; /* a value set only under :root holds in dark mode too */
}

/* twice, because shadcn init writes a --radius of its own */
:root:root {
  --radius: 6px;
}`;

export function setupMarkdown() {
  return (
    [
      "# Set up Plain UI in a project",
      "Plain UI is a white and black React UI kit with one accent colour. It ships as a shadcn registry, so the CLI copies each component into the repo as a file the project owns. There is no package to import from.",
      "## Before you start",
      list([
        "React 19",
        "Tailwind CSS v4",
        "shadcn, which means a `components.json` at the root. Run `npx shadcn@latest init` if there is none.",
      ]),
      "## 1. Add the registry",
      "Once per project, from the folder that holds `components.json`.",
      fence("bash", `${RUNNERS.npm} shadcn@latest ${REGISTRY_ADD}`),
      "Or by hand: put this entry in `components.json`, inside the outer braces, and keep every key that is already there.",
      fence("json", REGISTRY_ENTRY),
      "## 2. Add components",
      "In a project that already has shadcn components, make sure the work is committed, then look before you write:",
      fence("bash", `${installCommand(["button", "dialog"])} --dry-run`),
      `Plain replaces files with the same name. These ${SHARED_WITH_SHADCN.length} share one with shadcn: ${SHARED_WITH_SHADCN.join(", ")}. These work another way:`,
      list(DIFFERENT_API.map((c) => `\`${c.name}\`: ${c.text}`)),
      "Most of the others take the same props. Some of shadcn's props and values are missing:",
      list(MISSING_PROPS.map((p) => `\`${p.part}\`: no ${p.props}`)),
      "Some files also leave out parts that shadcn's file exports. Code that imports one of these stops compiling after an overwrite, shadcn's own blocks included, so search the project for them first and typecheck afterwards:",
      list(Object.entries(MISSING_PARTS).map(([name, parts]) => `\`${name}\`: ${code(parts)}`)),
      "Then add them:",
      fence("bash", installCommand(["button", "dialog"])),
      list([
        "Each component brings the parts it depends on, the tokens included. Files land in `components/ui`, and the tokens in `styles/plain.css`. Use `pnpm dlx`, `yarn dlx` or `bunx --bun` in place of `npx` to match the project.",
        OVERWRITE_FOR_AGENTS,
        "In a monorepo from shadcn, run this inside the ui package, so the components and their icons land together.",
      ]),
      "## 3. Import the tokens",
      "In the global stylesheet, after every other import. The first three lines are what `shadcn init` writes. Add any that is missing, with the packages `tw-animate-css` and `shadcn`.",
      fence("css", TOKEN_IMPORT),
      `The path depends on where the stylesheet is: ${TOKEN_PATHS.map(([from, path]) => `\`${path}\` from \`${from}\``).join(", ")}. Without this import the components have no colours and no sizes.`,
      "## 4. Set the fonts",
      "Plain is drawn with Instrument Sans for the interface and Geist Mono for data. Components install neither. A screen with a font of its own installs it with the screen. Any pair works: the kit reads `--font-sans` and `--font-mono`. In Next.js, in the root layout:",
      fence("tsx", FONTS_TSX),
      "And in the global stylesheet:",
      fence("css", FONTS_CSS),
      "## Change the look",
      "Write your own values in the global stylesheet, below the import. Leave `styles/plain.css` as it is, because every `add` brings the newest copy.",
      fence("css", OVERRIDES),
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
      "## Updating",
      "The CLI copies each file once. Run the same `add` command with `--diff` to see what a newer version changes. It writes nothing. Then run it without `--diff`. Take the new `styles/plain.css` first (`add @plain-ui/tokens`), because every component needs the tokens in it. On an older copy, a solid red button has no background and cards have no corners. If the project has its own values in that file, move them to the global stylesheet before you overwrite it.",
      "## Links",
      list([`Docs: ${DOCS_ORIGIN}/docs/installation`, `Every component: ${SITE_URL}/components`, `MCP server: ${MCP_URL}`]),
    ].join("\n\n") + "\n"
  );
}

/* Short enough to paste into AGENTS.md, CLAUDE.md or an editor's rules file. */
export const RULES_SNIPPET = `## UI rules (Plain UI)

- Use the components in components/ui before writing a new one. Look them up with the Plain MCP server (${MCP_URL}).
- Use token classes (bg-surface, text-ink-2, border-line, rounded-full). Never a raw hex value.
- No gradients, glow or emoji on components. A background may use the Gradient component.
- Icons are Plain's own (@plain-ui/icon-<name>, in components/icons). No other icon package.
- Colour means state: ok is done, warn needs attention, danger is destructive. As text use text-ok-ink, text-warn-ink and text-danger-ink.
- Text people read is text-ink or text-ink-2. text-ink-3 is for placeholders and decoration.
- Focus is focus-ring, or focus-ring-inset where the box is clipped. Never a ring utility, never outline-none alone.
- Set your own token values in the global stylesheet, below the import of styles/plain.css. Do not edit that file.
- One ink button per view. The rest are secondary, outline or ghost.
- Buttons, tabs, chips and badges are pills (rounded-full). Cards have 18px corners (rounded-(--card-radius)).
- Mono (font-mono) only for IDs, dates, times, file names and keys.
- Interface text size is text-[length:var(--fs-ui)].`;

export function rulesMarkdown() {
  return (
    [
      "# Plain UI design rules",
      "Follow these when you build a screen with Plain or style anything by hand. They are what makes a screen look like the kit and not like a generated page.",
      "## Do not",
      list([
        "No gradients, glows, blurred blobs or background textures on components. A background of a page may be the Gradient component, and nothing else.",
        "No emoji in the interface. Use a Plain icon or nothing.",
        "No second icon set. Plain has its own, `@plain-ui/icon-<name>`. Do not install lucide-react or another icon package beside it.",
        "No raw hex, rgb or oklch values. Every colour and size is a token class.",
        "No colour for decoration. A second solid button, a coloured heading or a tinted card is wrong.",
        "No new component when `components/ui` has one that fits. Compose first.",
      ]),
      "## Colour",
      list([
        "The interface is white and black. The main button is `bg-ink text-page`, which flips in dark mode.",
        "Colour means state. `ok` is done, `warn` needs attention, `danger` is destructive or wrong. A normal state is grey.",
        "Each state has two values. `bg-ok`, `bg-warn`, `bg-danger` and `border-danger` are for dots, tints, bars and borders. `text-ok-ink`, `text-warn-ink` and `text-danger-ink` are for words and icons, and pass 4.5 to 1.",
        "`bg-danger-fill` with white text is the solid red button.",
        "Label dots on badges are the only decorative colour.",
        "`brand` is the one accent, blue until the project sets its own. It marks the focus outline, links, switches, checkboxes, progress, the selected row, the open tab and today. It never fills a button.",
      ]),
      "## Surfaces",
      list([
        "App background and sidebar: `bg-canvas`. Main content: `bg-page`.",
        "Cards and settings groups: `bg-surface border border-line shadow-card`. Never a grey fill.",
        "Menus, popovers and dialogs: `bg-surface border border-line shadow-pop`.",
        "Pills, tabs, chips and tool buttons: `bg-fill`, no border.",
        "Inputs: `bg-field border border-line-field`. An empty checkbox, radio or switch: `border-edge`.",
        "A field with an error turns its border `danger`.",
        "Rows on the page are split by `border-line-soft`. Inside a card, use `border-line`.",
        "Borders come before shadows. Dark mode has almost no shadow.",
      ]),
      "## Shape",
      list([
        "Things you press are pills: buttons, tabs, chips, badges (`rounded-full`).",
        "Inputs, menu items and nav items: `rounded-lg` (10px). The panel of a menu or a popover: `rounded-xl` (14px).",
        "Cards and dialogs: `rounded-(--card-radius)` (18px). The chat composer: `rounded-(--composer-radius)`.",
      ]),
      "## Type",
      list([
        "One interface size: `text-[length:var(--fs-ui)]`, 14px or 13px when compact. Weight and grey carry the hierarchy, not size.",
        "Text is `text-ink`. Anything else people read is `text-ink-2`: times, counts, hints, table headers. `text-ink-3` is for placeholders, decoration and icons.",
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
        "To change the size, corners or shadow of a Plain component, pass a class: `className=\"h-9 rounded-lg\"` wins. No `!important`. For the token corners, write `rounded-(--card-radius)`, `rounded-(--composer-radius)` or `rounded-full`. The short names `rounded-card`, `rounded-composer` and `rounded-pill` are fine on your own elements, but the class merger does not know them, so on a Plain component they may lose.",
        "Comfortable is the default: 32px controls, 42px rows. Use it for settings, chat and start pages.",
        'Compact (`data-density="compact"`) is 28px controls and 34px rows. Use it for long lists and tables.',
        "Spacing is a 4px grid.",
      ]),
      "## Modes",
      list([
        "Every token has a light and a dark value, so a screen built from tokens works in both.",
        "Dark mode is the `dark` class on `<html>`. Menus and dialogs render into `<body>` and follow it.",
        "The class sets `color-scheme` too, so scrollbars and time pickers follow. Do not set it again.",
      ]),
      "## Motion",
      list([
        "Things fade and settle in under a third of a second. Nothing bounces, nothing loops.",
        "Kit components animate with CSS only. Respect `prefers-reduced-motion`.",
      ]),
      "## Icons",
      list([
        'Import each one from its own file: `import { BellIcon } from "@/components/icons/bell"`. Install it with `@plain-ui/icon-bell`.',
        "Outline everywhere. `variant=\"solid\"` marks the selected item, such as the page you are on or a starred row. The other styles are for larger icons, such as one in a card or an empty state. Use one of them for the whole page.",
        "An icon plays once when its control is hovered or focused. Leave that on for buttons, links and menu items.",
        "Set `play=\"none\"` on an icon that turns to show open or closed, on a separator, and on a spinner. Set `play=\"mount\"` on a tick that has just appeared.",
        "16px by default, 14px in small controls, 12px inside a key. The icon takes the text colour.",
      ]),
      "## Accessibility",
      list([
        "Focus is one mark, a solid 2px outline in `focus`. Put `focus-ring` on anything of your own that takes focus, `focus-ring-inset` where the box is clipped, and `focus-outline` or `focus-outline-inset` on a box that marks what it holds, as in `has-[input:focus-visible]:focus-outline-inset`.",
        "Never use a ring utility for focus, and never write `outline-none` on its own.",
        "An icon-only button needs an `aria-label`.",
        "Radix and Base UI handle focus traps and keyboard behaviour in overlays, menus and tabs. Do not rebuild them.",
      ]),
      "## Paste into AGENTS.md",
      "A short form of these rules, for the project's own rules file.",
      fence("md", RULES_SNIPPET),
      `Full design system: ${DOCS_ORIGIN}/design-system`,
    ].join("\n\n") + "\n"
  );
}

/* ------------------------------------------------------------------ */
/* Tokens                                                               */
/* ------------------------------------------------------------------ */

type Decl = { name: string; value: string; note: string };

/* Every variable set under one selector, in all the places the file uses it. */
function block(css: string, selector: string): Decl[] {
  const bodies = [...css.matchAll(/^([^\s@/*}][^{}]*?)\s*\{\n([\s\S]*?)\n\}/gm)].filter((m) => m[1] === selector).map((m) => m[2]);
  return bodies.flatMap((body) =>
    /* The comment has to be on the same line. The next line's belongs to the next group. */
    [...body.matchAll(/^\s*(--[\w-]+):\s*([^;]+);(?:[ \t]*\/\*\s*(.*?)\s*\*\/)?/gm)].map((m) => ({ name: m[1], value: m[2].trim(), note: m[3] ?? "" })),
  );
}

/* What each colour token is used through. */
const CLASSES: Record<string, string> = {
  ...Object.fromEntries([...SHADOWS, ...DENSITY, ...DURATIONS, ...EASINGS].map(({ token, cls }) => [token, cls])),
  "--canvas": "bg-canvas",
  "--page": "bg-page",
  "--surface": "bg-surface",
  "--fill": "bg-fill",
  "--field": "bg-field",
  "--hover": "bg-hover",
  "--raised": "bg-raised",
  "--line": "border-line",
  "--line-soft": "border-line-soft",
  "--line-strong": "border-line-strong",
  "--line-field": "border-line-field",
  "--edge": "border-edge",
  "--ink": "text-ink, bg-ink",
  "--ink-2": "text-ink-2",
  "--ink-3": "text-ink-3",
  "--ok": "bg-ok, border-ok",
  "--warn": "bg-warn, border-warn",
  "--danger": "bg-danger, border-danger",
  "--ok-ink": "text-ok-ink",
  "--warn-ink": "text-warn-ink",
  "--danger-ink": "text-danger-ink",
  "--danger-fill": "bg-danger-fill",
  "--switch-off": "bg-switch-off",
  "--brand": "text-brand, bg-brand",
  "--focus": "focus-ring, focus-ring-inset",
  "--brand-ink": "text-brand-ink",
  "--overlay": "bg-overlay",
  "--radius": "rounded-lg",
  "--card-radius": "rounded-(--card-radius)",
  "--composer-radius": "rounded-(--composer-radius)",
  "--motion-press": "active:scale-(--motion-press)",
};

/* What the token file has no comment for, or says too shortly to stand alone. */
const NOTES: Record<string, string> = {
  "--elev-raised": "active sidebar item and segment, a hairline and a soft shadow",
  "--line": "card borders and dividers",
  "--ink": "text and the main button",
  "--ok": "done: dots, tints and bars",
  "--warn": "needs attention: dots, tints and bars",
  "--danger": "destructive and errors: dots, tints and borders",
  "--ok-ink": "done, as words and icons",
  "--warn-ink": "needs attention, as words and icons",
  "--danger-ink": "errors and destructive actions, as words and icons",
  "--fs-ui": "interface text",
  "--switch-off": "switch track when off",
  "--brand": "the accent, blue until you set your own",
  "--elev-card": "cards and outline buttons",
  "--elev-float": "the composer",
  "--overlay": "the dim behind a dialog",
  "--radius": "inputs, menu items and nav items",
  "--card-radius": "cards and dialogs",
  "--composer-radius": "the chat composer",
  "--motion-in-out": "something that moves from one place to another",
  "--motion-spring": "only what you push or flick: a switch thumb, a press",
};

export function tokensMarkdown({ css = false }: { css?: boolean } = {}) {
  const file = read(TOKEN_FILE);
  const light = block(file, ":root,\n.light");
  const dark = new Map(block(file, ".dark").map((d) => [d.name, d.value]));
  const rest = [...block(file, ":root:root"), ...block(file, ":root")];
  const motion = rest.filter((d) => d.name.startsWith("--motion-"));
  const sizes = rest.filter((d) => !d.name.startsWith("--motion-"));
  const compact = new Map(block(file, '[data-density="compact"]').map((d) => [d.name, d.value]));

  const cls = (d: Decl) => (CLASSES[d.name] ? `\`${CLASSES[d.name]}\`` : "");
  const note = (d: Decl) => cell(NOTES[d.name] ?? d.note);

  const out = [
    "# Plain UI tokens",
    "Every colour, radius and control size in Plain is a CSS variable in one file, `styles/plain.css`. Components read them through the Tailwind classes below and hold no raw colour.",
    "To change one, write it in the project's own stylesheet, below the import. Do not edit `styles/plain.css`: every `add` brings the newest copy.",
    fence("css", OVERRIDES),
    "## Colour and depth",
    [
      "| Variable | Light | Dark | Tailwind | Used for |",
      "| --- | --- | --- | --- | --- |",
      ...light.map((d) => `| \`${d.name}\` | \`${cell(d.value)}\` | \`${cell(dark.get(d.name) ?? d.value)}\` | ${cls(d)} | ${note(d)} |`),
    ].join("\n"),
    "`ok-ink`, `warn-ink` and `danger-ink` are for text, at 4.5 to 1. `ok`, `warn` and `danger` are for marks, at 3 to 1. `line-field` is below 3 to 1 on purpose. Set it to `var(--edge)` if the border of a field has to meet it.",
    "## Size and radius",
    [
      "| Variable | Comfortable | Compact | Tailwind | Used for |",
      "| --- | --- | --- | --- | --- |",
      ...sizes.map((d) => `| \`${d.name}\` | \`${d.value}\` | \`${compact.get(d.name) ?? d.value}\` | ${cls(d)} | ${note(d)} |`),
    ].join("\n"),
    "`rounded-xl` is 1.4 times `--radius`, 14px: the panel of a menu or a popover. `rounded-full` is always round: buttons, tabs, chips and badges.",
    "## Motion",
    ["| Variable | Value | Tailwind | Used for |", "| --- | --- | --- | --- |", ...motion.map((d) => `| \`${d.name}\` | \`${cell(d.value)}\` | ${cls(d)} | ${note(d)} |`)].join("\n"),
    "Under `prefers-reduced-motion` the spring lands without overshoot and nothing scales.",
    "## Focus",
    list([
      "`focus-ring`: a solid 2px outline in `--focus`, 2px away, for the keyboard. On anything that takes focus.",
      "`focus-ring-inset`: the same inside the edge, for fields and parts whose box is clipped.",
      "`focus-outline`, `focus-outline-inset`: the bare outline, for a box that draws it for what it holds.",
    ]),
    "## Switches",
    list([
      "`dark` class: dark values, and `color-scheme`. `light` class: light values inside a dark page.",
      '`data-density="compact"`: the compact sizes, on `<html>` or any container.',
      "`--brand`: the accent. Blue by default. Give `.dark` a brighter value.",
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
      "# Plain UI",
      "> Plain UI is a white and black React UI kit with one accent colour: one token file and a set of components built on Radix, with Base UI for the four parts Radix does not have. It ships as a shadcn registry, so the CLI copies each component into your repo as a file you own.",
      [
        `- Install: run \`${RUNNERS.npm} shadcn@latest ${REGISTRY_ADD}\` once, then \`${installCommand(["button"])}\`, then import styles/plain.css last in the global stylesheet. The steps, and the shadcn files it replaces: ${DOCS_ORIGIN}/docs/installation`,
        `- MCP server: ${MCP_URL} (Streamable HTTP, no key). It can search the components, screens and icons, return the props, usage and source of any of them, and give the install command.`,
        `- Every free component page is also plain markdown at ${SITE_URL}/components/<name>.md, every free screen page at ${SITE_URL}/screens/<name>.md, and every icon page at ${ICONS_ORIGIN}/icons/<name>.md.`,
        `- Every page of the docs and the design system is markdown too, at its address with .md, and all of them are in ${SITE_URL}/llms-full.txt. The MCP server has them as get_docs.`,
        `- Each registry item is JSON at ${REGISTRY_URL.replace("{name}", "<name>")}.`,
      ].join("\n"),
      "## Docs",
      list(DOC_PAGES.map((p) => `[${p.title}](${DOCS_ORIGIN}${p.href}.md): ${p.text}`)),
      "## Design system",
      list(DESIGN_PAGES.map((p) => `[${p.title}](${DOCS_ORIGIN}${p.href}.md): ${p.text}`)),
      "## License and legal",
      list(["license", "terms", "privacy", "refunds"].map((name) => `[${name[0].toUpperCase()}${name.slice(1)}](${SITE_URL}/${name})`)),
      ...CATEGORIES.map((c) => [`## Components: ${c.label}`, list(byCategory(c.id).map((i) => `[${i.title}](${SITE_URL}/components/${i.name}.md): ${i.description}`))].join("\n\n")),
      "## Screens",
      list(SCREENS.map((s) => `[${s.title}](${SITE_URL}/screens/${s.name}.md): ${s.description}`)),
      "## Whole apps, free",
      list(FREE_APPS.map((p) => `[${p.title}](${SITE_URL}/products/${p.slug}): ${p.description} Install all of it with \`${installCommand([`${p.name}-app`])}\`, or one part by its name in ${SITE_URL}/r/registry.json.`)),
      "## Plain Pro",
      `Paid${ON_SALE ? "" : ", and not on sale yet, so none of it can be installed"}. [What is in it](${SITE_URL}/pro), [the price](${SITE_URL}/pricing).`,
      list([...PAID_PRODUCTS.map((p) => `[${p.title}](${SITE_URL}/products/${p.slug}): ${p.description}`), ...PRO_SETS.map((s) => `[${s.label}](${SITE_URL}/screens/${s.id}): ${s.screens.length} screens. ${s.text}`), ...PRO_COMPONENTS.map((c) => `[${c.title}](${SITE_URL}/components/${c.name}): ${c.description}`), `[Gradients](${SITE_URL}/gradients): ${PRO_GRADIENTS.length} finished gradients on ${PRO_SURFACES.length} more surfaces for the free Gradient component: ${PRO_SURFACES.join(", ")}.`, `[Skills](${SITE_URL}/skills): ${SKILLS.length} skills that teach a coding agent to design and build a page.`]),
      "## Icons",
      `[Icons](${ICONS_ORIGIN}/icons): ${ICONS.length} free animated icons in ${iconStyles()}. Install one with \`@plain-ui/icon-<name>\` or all of them with \`@plain-ui/icons\`, and import it from \`@/components/icons/<name>\`. The props, SVG and source of one: ${ICONS_ORIGIN}/icons/<name>.md`,
      list(ICON_CATEGORIES.map((c) => ({ c, names: ICONS.filter((i) => i.category === c.id).map((i) => i.name) })).filter((g) => g.names.length).map((g) => `${g.c.label}: ${g.names.join(", ")}`)),
      `${PRO_ICONS.length} more icons come with Plain Pro. The page of each one has its pictures: ${ICONS_ORIGIN}/icons`,
    ].join("\n\n") + "\n"
  );
}

