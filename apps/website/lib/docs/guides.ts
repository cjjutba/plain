/* The guides about the kit as a whole: what it is, getting it in, and making it yours. */
import { PRO_ICONS } from "@/lib/all-icons";
import { COUNT } from "@/lib/catalog";
import { COLOUR_GROUPS } from "@/lib/design-tokens";
import { ACTIONS, LOGIN, OVERVIEW, SESSION } from "@/lib/first-page";
import { FREE_PRODUCTS } from "@/lib/free-products";
import { ICONS, ICON_STYLES } from "@/lib/icons";
import {
  DIFFERENT_API,
  FONTS_CSS,
  FONTS_TSX,
  MISSING_PARTS,
  MISSING_PROPS,
  PINNED_REGISTRY,
  REGISTRY_ADD,
  REGISTRY_ENTRY,
  REPO_URL,
  RUNNERS,
  SHARED_WITH_SHADCN,
  TOKEN_IMPORT,
  TOKEN_PATHS,
} from "@/lib/install";
import { SCREEN_COUNT } from "@/lib/screens";
import { FOUR_RULES, RELEASED } from "@/lib/site";

import type { DocContent } from "./types";

/* Not from lib/pro.ts: these words go into the MCP server too, which knows only the names of what is in Pro. */
const [FORMS] = FREE_PRODUCTS;
const partsOf = (kind: "screen" | "block" | "component") => FORMS.groups.filter((group) => group.kind === kind).flatMap((group) => group.parts).length;

const titleOf = (name: string) => name.split("-").map((word, at) => (at ? word : word[0].toUpperCase() + word.slice(1))).join(" ");

const INTRODUCTION: DocContent = {
  sections: [
    {
      id: "start",
      title: "Start here",
      blocks: [
        {
          look: "start",
          cards: [
            { href: "/docs/installation", title: "Install Plain UI", text: "Four steps in an app you already have." },
            { href: "/docs/first-page", title: "Build your first page", text: "From an empty folder to a login that works." },
            { href: "/docs/theming#accent", title: "Change the colour", text: "Set your own accent for the components." },
          ],
        },
      ],
    },
    {
      id: "what",
      title: "What Plain UI is",
      blocks: [
        "Plain UI is a set of React components for web apps, white and black with one accent colour. It ships as a shadcn registry, so the shadcn CLI copies the source into your repo and you own it from then on. There is no package to keep up to date.",
        "It exists because most generated interfaces look alike: gradient text, glow, emoji and a button that shouts. Plain starts from the opposite end: white and black, one accent, and a few fixed rules.",
      ],
    },
    {
      id: "parts",
      title: "What you get",
      blocks: [
        {
          list: [
            "**One token file.** Every colour, size and radius is a CSS variable in `styles/plain.css`, with a light and a dark value.",
            `**${COUNT} components.** They land in \`components/ui\`. They are all live on the [components page](/components), and [Using components](/docs/components) says how they work.`,
            `**${SCREEN_COUNT} screens.** They are whole pages and whole flows, such as signing in. See the [screens page](/screens) and [Using screens](/docs/screens).`,
            `**A whole app.** The [forms and surveys app](/products/forms-and-surveys-app) is free too, with ${partsOf("screen")} screens, ${partsOf("block")} blocks and ${partsOf("component")} components of its own.`,
            `**${ICONS.length} icons.** Plain draws its own, in ${ICON_STYLES.length} styles, and they move when they are used. Pro has ${PRO_ICONS.length.toLocaleString("en")} more. See the [icons page](/icons) and [Using icons](/docs/icons).`,
            "**Plain Pro, if you want more.** Whole apps, their [blocks](/blocks) and more sets of screens, paid [once or yearly](/pricing). It has a Pro badge wherever you meet it. Everything else is free. See [Free and Pro](/docs/pro).",
            "**Two densities.** Comfortable is the default. One attribute on `html` switches to compact.",
            "**An MCP server.** A coding agent can search the kit, read a component and install it. See [MCP server](/docs/mcp).",
          ],
        },
      ],
    },
    {
      id: "how",
      title: "How the pieces fit",
      blocks: [
        {
          list: [
            "[Radix](https://www.radix-ui.com/primitives) handles focus, keyboard and screen reader behaviour for menus, dialogs, selects and tabs. [Base UI](https://base-ui.com) does the same for the four parts Radix does not have: combobox, autocomplete, number field and meter.",
            "The token file sets the look. Components read tokens through Tailwind names such as `bg-fill` and `text-ink-2`, and hold no raw colour. Your own values go in your CSS, as [Theming](/docs/theming) shows.",
            "The component files are yours. Edit a variant, rename a prop or delete what you don't use.",
          ],
        },
      ],
    },
    { id: "rules", title: "The four rules", blocks: [{ look: "rules", cards: FOUR_RULES.map(([title, text]) => ({ title, text })) }] },
  ],
};

const INSTALLATION: DocContent = {
  top: ["Already have shadcn components? Read [what Plain UI replaces](#existing) before the first install. To take a newer copy later, see [Updating](#updating)."],
  sections: [
    {
      id: "requirements",
      title: "What you need first",
      blocks: [{ list: ["React 19", "Tailwind CSS v4", "shadcn, which means a `components.json` at the root. Run `npx shadcn@latest init` if you don't have one."] }],
    },
    {
      id: "install",
      title: "Install",
      blocks: [
        {
          steps: [
            {
              title: "Add the registry",
              blocks: [
                "Once per project. It needs React 19, Tailwind v4 and a components.json, which shadcn init writes.",
                { command: REGISTRY_ADD },
                "Or by hand: put this entry inside the outer braces of `components.json`. If the file already has `registries`, add only the `@plain-ui` line.",
                { name: "components.json", code: REGISTRY_ENTRY, lang: "json" },
              ],
            },
            {
              title: "Add what you need",
              blocks: [
                "Each piece brings the parts it depends on, the tokens included. In a project that has shadcn components, commit first: files with the same name are replaced.",
                { command: "add @plain-ui/select @plain-ui/dialog" },
              ],
            },
            {
              title: "Import the tokens",
              blocks: [
                "The CLI writes styles/plain.css beside package.json. Import it last. Without it the components have no colours and no sizes.",
                { name: "app/globals.css", code: TOKEN_IMPORT, lang: "css" },
                "`shadcn init` writes the first three lines. If your project is older and one is missing, install `tw-animate-css` and `shadcn` and add it. The path of the last line depends on where your stylesheet is:",
                { list: TOKEN_PATHS.map(([stylesheet, path]) => `\`${stylesheet}\` imports \`${path}\``) },
              ],
            },
            {
              title: "Set the fonts",
              blocks: [
                "Components install no fonts. Plain is drawn with Instrument Sans, and Geist Mono for data. Any pair works. A screen with a font of its own installs it with the screen.",
                { name: "app/layout.tsx", code: FONTS_TSX },
                { name: "app/globals.css", code: FONTS_CSS, lang: "css" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "use",
      title: "Use a component",
      blocks: [
        "Components land in `components/ui` and import like any other file in your app. Variants and sizes are props. [Using components](/docs/components) has the rest.",
        {
          name: "app/invoices/toolbar.tsx",
          code: `import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function Toolbar() {
  return (
    <div className="flex items-center gap-2">
      <Badge variant="ok">Paid</Badge>
      <Button variant="secondary">Filter</Button>
      <Button>New invoice</Button>
    </div>
  )
}`,
        },
      ],
    },
    {
      id: "existing",
      title: "If you already have shadcn components",
      blocks: [
        `Plain replaces files with the same name. ${SHARED_WITH_SHADCN.length} of its components share a file name with one of shadcn's and go in the same \`components/ui\` folder, and many items bring \`button.tsx\`. So commit first, then look before you write:`,
        { command: "add @plain-ui/dialog --dry-run" },
        "`--dry-run` lists every file the command would create or overwrite. `--diff` in its place shows the changes in each. Neither writes anything.",
        {
          list: [
            "The CLI asks about each file that differs, and No is the default. `--overwrite` says yes to all of them.",
            "In a script, or in an agent with no terminal, nobody can answer. The command then stops at the first question without an error, and the files after it are missing. Use `--overwrite`, or put `yes n |` in front of the command to keep your files and get the rest. Don't keep an older `styles/plain.css` that way: take the new one first with `add @plain-ui/tokens --overwrite`, because every component needs it.",
            "With npm, the CLI can also stop at a question about React 19, which `--overwrite` does not answer. It means a package in your project is too old for React 19, often `react-day-picker` 8. Install `react-day-picker@^10` first.",
            "If you keep your own Button, Plain's screens and larger components run on it. It lacks sizes and variants they use, so expect type errors and a mixed look.",
            "A later add from shadcn or another registry can offer to replace Plain's file in the same way.",
          ],
        },
        {
          sub: "The names they share",
          id: "shared-names",
          blocks: [SHARED_WITH_SHADCN.map((name) => `\`${name}\``).join(", "), "A project from before Sonner may also have a `toast.tsx`, which Plain's replaces."],
        },
        {
          sub: "Where the parts differ",
          id: "differences",
          blocks: [
            "Most take the same props, with a few more variants. These work another way, so code written for shadcn's version has to change. Run a typecheck after the install to find the places.",
            { list: DIFFERENT_API.map((c) => `[${c.title}](/components/${c.name}). ${c.text}`) },
            "In the rest, a few parts take less than shadcn's do:",
            { list: MISSING_PROPS.map((p) => `[${p.part}](/components/${p.name}) has no ${p.props}.`) },
            "Some files also leave out parts that shadcn's export. An import of one of these fails after an overwrite, in shadcn's own blocks too:",
            { list: Object.entries(MISSING_PARTS).map(([name, parts]) => `[${titleOf(name)}](/components/${name}): ${parts.map((part) => `\`${part}\``).join(", ")}`) },
          ],
        },
      ],
    },
    {
      id: "providers",
      title: "Two things to add once",
      blocks: [
        "Tooltips need a provider and toasts need a place to appear. Add both to your root layout when you install [Tooltip](/components/tooltip) or [Toast](/components/toast).",
        {
          name: "app/layout.tsx",
          code: `import { Toaster } from "@/components/ui/toast"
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
        },
      ],
    },
    {
      id: "updating",
      title: "Updating",
      blocks: [
        `The CLI copies each file once, and nothing changes until you ask.${RELEASED ? " The [changelog](/docs/changelog) lists what is new." : ""} To take a newer one, look at the difference first, then run the same command without \`--diff\`:`,
        { command: "add @plain-ui/button --diff" },
        "It asks before it overwrites a file you have changed. When it asks about `styles/plain.css`, say yes. Take that file before any other, because every component needs the tokens in the newest one:",
        { command: "add @plain-ui/tokens --overwrite" },
        "New components on an old copy look broken: a solid red button has no background, cards and dialogs lose their corners, and focus marks go missing. If you wrote your own colours in that file, move them to [your stylesheet](/docs/theming#change) before you overwrite it. After that you can always take the new file.",
        "A screen and an icon update the same way, with `@plain-ui/<name>` and `@plain-ui/icon-<name>`. Your changes to a file are lost if you say yes, so commit first.",
      ],
    },
    ...(RELEASED
      ? [
          {
            id: "pin",
            title: "Pin a release",
            blocks: [
              "The site serves the latest release. To stay on one, point the registry at its git tag instead, with the number in place of `<version>`:",
              { name: "components.json", lang: "json" as const, code: `"registries": {\n  "@plain-ui": "${PINNED_REGISTRY}"\n}` },
              `Everything an item brings comes from the same tag. Each release makes its tag, so pick a number from the [list of tags](${REPO_URL}/tags).`,
              "The number tells you what an update asks of you. When only the last part goes up, it fixes and improves. When the middle part goes up, it adds things, and can change a colour or a size. When the first part goes up, there are changes you need to act on, and the [changelog](/docs/changelog) says which.",
            ],
          },
        ]
      : []),
    {
      id: "other-setups",
      title: "Monorepos and other aliases",
      blocks: [
        {
          list: [
            "In shadcn's monorepo, run every `add` inside the ui package (`cd packages/ui`), and add the registry to the `components.json` there. The components and their icons then land together, and you import both from `@workspace/ui/components`. Run it from `apps/web` and the icons and screens go to the app while the components go to the package. The tokens land in `packages/ui/styles/plain.css`, which `packages/ui/src/styles/globals.css` imports as `../../styles/plain.css`.",
            "Icons and screens go under the folder your `components` alias points at, on every system. With `@/app/_components`, the bell is `@/app/_components/icons/bell`. The CLI rewrites the imports in the files it writes. In the examples here, swap `@/components` for your alias.",
          ],
        },
      ],
    },
  ],
};

/* create-next-app makes an npm project, so the whole guide stays with npm. */
const SHADCN = `${RUNNERS.npm} shadcn@latest`;

/* The CLI writes styles/plain.css beside package.json, also in an app with a src folder. */
const SRC_TOKENS = TOKEN_PATHS.find(([stylesheet]) => stylesheet === "src/app/globals.css")![1];

const FIRST_PAGE: DocContent = {
  sections: [
    {
      id: "app",
      title: "1. Make an app",
      blocks: [
        "You need [Node.js](https://nodejs.org). If you already have a Next.js app, start at step 2. The files here go beside `package.json`. In an app with a `src` folder, put them inside it.",
        { name: "terminal", lang: "bash", code: "npx create-next-app@latest my-app --yes\ncd my-app" },
      ],
    },
    {
      id: "plain",
      title: "2. Add shadcn and Plain UI",
      blocks: [
        "Run every command inside your app. The first one sets up shadcn, so skip it if you have a `components.json`. The second tells shadcn where Plain is.",
        { name: "terminal", lang: "bash", code: `${SHADCN} init -b radix -p nova\n${SHADCN} ${REGISTRY_ADD}` },
      ],
    },
    {
      id: "login",
      title: "3. Add the login",
      blocks: [
        "This brings the screen and every part it uses. If it asks to replace `button.tsx`, say yes.",
        { name: "terminal", lang: "bash", code: `${SHADCN} add @plain-ui/pill-auth-screen` },
        "Then import the colours and sizes, below the other imports. Leave the rest of the file as it is.",
        { name: "app/globals.css", lang: "css", code: TOKEN_IMPORT },
        `With a \`src\` folder, the last line is \`@import "${SRC_TOKENS}"\`.`,
      ],
    },
    {
      id: "account",
      title: "4. Make a test account",
      blocks: ["Plain UI draws the login. Who may come in is decided by your server. This file lets one test account in, only on your computer.", { name: "lib/session.ts", code: SESSION }],
    },
    {
      id: "connect",
      title: "5. Connect the login",
      blocks: [
        "The screen calls one function for each step. An answer with an `error` shows under the field.",
        { name: "app/login/actions.ts", code: ACTIONS },
        { name: "app/login/page.tsx", code: LOGIN },
      ],
    },
    { id: "inside", title: "6. Add the page behind it", blocks: ["It sends anyone who is not logged in back to the login.", { name: "app/overview/page.tsx", code: OVERVIEW }] },
    {
      id: "try",
      title: "7. Try it",
      blocks: [
        { name: "terminal", lang: "bash", code: "npm run dev" },
        "Open `localhost:3000/overview`. You land on the login. Enter `you@example.com` and `correct horse`, and you are in. Any other password shows the error.",
      ],
    },
    {
      id: "live",
      title: "Before real people use it",
      blocks: [
        {
          list: [
            "Replace `lib/session.ts` with a sign in service or your own server. Until then nobody can log in to the live app.",
            "Connect sign up, codes and new passwords, where the page says `notYet`. The [screen's page](/screens/pill-auth-screen) lists every step.",
            "Check who is asking wherever you read or save data, not only on the page.",
          ],
        },
      ],
    },
    {
      id: "next",
      title: "What next",
      blocks: [
        {
          list: [
            "[Change the colour](/docs/theming#accent) of the components. The login has a look of its own: its colours are in the `look` list at the top of `pill-auth-screen.tsx`.",
            "Pick a [different login](/screens/auth). They take the same kind of functions.",
            "Fill the page with [components](/components).",
          ],
        },
      ],
    },
  ],
};

const UTILITIES: [string, string][] = [
  ["bg-page, bg-surface, bg-fill, bg-canvas, bg-field, bg-hover", "Surfaces"],
  ["text-ink, text-ink-2, text-ink-3", "Text"],
  ["border-line, border-line-soft, border-line-strong, border-line-field, border-edge", "Lines"],
  ["text-brand, bg-brand, text-brand-ink", "The accent"],
  ["text-ok-ink, text-warn-ink, text-danger-ink", "State, as words and icons"],
  ["bg-ok, bg-warn, bg-danger, border-danger", "State, as dots, tints and borders"],
  ["focus-ring, focus-ring-inset, focus-outline, focus-outline-inset", "The focus outline"],
  ["rounded-lg, rounded-(--card-radius), rounded-(--composer-radius), rounded-full", "Shape"],
  ["h-control, h-row, h-nav", "Sizes that follow the density"],
  ["shadow-card, shadow-float, shadow-pop, shadow-raised", "Depth"],
  ["text-[length:var(--fs-ui)]", "Interface text size"],
];

const THEMING: DocContent = {
  top: [{ demo: "playground", md: [] }],
  sections: [
    {
      id: "file",
      title: "The token file",
      blocks: [
        "The CLI writes `styles/plain.css` the first time you add a component. Every colour, radius and control size in Plain UI is a CSS variable in that file, with a light and a dark value where it needs one.",
        "Leave that file as it is. Every component depends on it, so each `add` brings the newest copy, and your edits would stand in the way of it. Set your values in your own stylesheet instead, below the imports.",
        "Every value is listed in the design system: [colour and depth](/design-system/colour), [type and spacing](/design-system/typography) and [motion](/design-system/motion).",
      ],
    },
    {
      id: "change",
      title: "Change a value",
      blocks: [
        {
          name: "app/globals.css",
          lang: "css",
          code: `@import "../styles/plain.css";

/* yours, below every import */
:root,
.light {
  --ink: #111827;       /* text and the main button */
}

.dark {
  --ink: #f9fafb;
  --surface: #17171a;   /* cards, menus and dialogs */
}

:root:root {
  --radius: 6px;        /* inputs, menu items and nav items, 10px by default */
}`,
        },
        {
          list: [
            "Your lines win because they come later. No !important and no edit to a component.",
            "For the same reason a colour set only under `:root` holds in dark mode too. Give `.dark` a value of its own.",
            "`--radius` needs the doubled `:root:root`. `shadcn init` writes a radius in the same file, and Plain uses the doubled selector to win over it.",
            "The names shadcn uses, such as `--primary` and `--border`, follow Plain's tokens, so shadcn components you already have pick up the look. Change the Plain token, not those.",
          ],
        },
      ],
    },
    {
      id: "switches",
      title: "Two switches",
      blocks: [
        "A class and an attribute change the look without any CSS. Put them on html to cover the whole app, menus and dialogs included.",
        { name: "app/layout.tsx", code: `<html lang="en" className="dark" data-density="compact">` },
        "[Dark mode](/docs/dark-mode) has a page, and so do [type and spacing](/design-system/typography).",
      ],
    },
    {
      id: "accent",
      title: "Your accent",
      blocks: [
        "Plain UI is white and black with one blue accent. It is a single token, `--brand`. Give it another value and every part that uses the accent follows. For no accent at all, set `--brand` to `var(--ink)` and `--brand-ink` to `var(--page)`, in both modes.",
        {
          name: "app/globals.css",
          lang: "css",
          code: `:root,
.light {
  --brand: #7a35e0;      /* light mode */
  --brand-ink: #ffffff;  /* text that sits on the accent */
}

.dark {
  --brand: #b18cff;      /* a brighter value keeps its weight on black */
  --brand-ink: #0a0a0a;
}`,
        },
        {
          list: [
            "It shows on the focus outline, links, switches, checkboxes, radios, sliders, progress, the selected row, the open tab and today in a calendar.",
            "It never fills a button. The main action is always ink.",
            "A screen with a look of its own, such as a login, keeps its colours. They are in the list at the top of its file.",
            "The light value is used for link text, so check it against white. It needs a contrast of at least 4.5 to 1.",
          ],
        },
      ],
    },
    {
      id: "fonts",
      title: "Your fonts",
      blocks: [
        "The kit reads `--font-sans` for the interface and `--font-mono` for data, so any pair works. Components install no fonts. Plain is drawn with Instrument Sans and Geist Mono, and in Next.js these lines load them:",
        { name: "app/layout.tsx", code: FONTS_TSX },
        { name: "app/globals.css", code: FONTS_CSS, lang: "css" },
        "A screen with a font of its own installs it and keeps it.",
      ],
    },
    {
      id: "utilities",
      title: "Token utilities",
      blocks: [
        "Build your own screens with the same tokens through Tailwind, and keep raw hex values out of them.",
        { table: { head: ["Classes", "Used for"], cols: ["64%", "36%"], mono: [0], rows: UTILITIES } },
        "Write the interface size as `text-[length:var(--fs-ui)]`. A named size like `text-ui` looks like a colour to `cn()`, which then drops your text colour.",
        "For corners on a Plain component, use the four in the table. The short names `rounded-card`, `rounded-composer` and `rounded-pill` work on elements of your own, but `cn()` does not know them, so the component's corner can stay. To change every card at once, set `--card-radius`.",
      ],
    },
  ],
};

const DARK_MODE: DocContent = {
  sections: [
    {
      id: "class",
      title: "One class",
      blocks: [
        "Add `dark` to html. Every token has a dark value, so nothing else changes and your own screens need no `dark:` classes. The class also sets `color-scheme`, so scrollbars, time pickers and other parts the browser draws turn dark too.",
        { demo: "mode", md: [] },
        { name: "app/layout.tsx", code: `<html lang="en" className="dark">` },
      ],
    },
    {
      id: "saved",
      title: "Remember the choice",
      blocks: [
        "If people can switch modes, set the class before the first paint. Otherwise a saved dark mode flashes light on every load. A short script in head does it.",
        {
          name: "app/layout.tsx",
          code: `const setMode = \`try{if(localStorage.getItem("mode")==="dark")document.documentElement.classList.add("dark")}catch(e){}\`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: setMode }} />
      </head>
      <body>{children}</body>
    </html>
  )
}`,
        },
        'A library such as next-themes does the same when you set `attribute="class"`.',
      ],
    },
    {
      id: "system",
      title: "Follow the device",
      blocks: [
        "The script above follows only a saved choice. To start in the mode of the device until someone picks one, use this line in its place.",
        {
          name: "app/layout.tsx",
          code: `const setMode = \`try{var m=localStorage.getItem("mode");if(m==="dark"||(!m&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}\``,
        },
        "It reads the device once, when the page loads.",
      ],
    },
    {
      id: "islands",
      title: "One part of a page",
      blocks: [
        "`dark` and `light` also work on any wrapper. Everything inside takes that mode, whatever the page is in.",
        { demo: "islands", md: [] },
        { name: "app/page.tsx", code: `<section className="dark bg-page text-ink">\n  <Pricing />\n</section>` },
      ],
    },
    {
      id: "portals",
      title: "Menus and dialogs",
      blocks: [
        "Menus, selects, tooltips, popovers, sheets and dialogs render into body, outside any wrapper. They follow the class on html. Put `dark` and `data-density` there when they should apply to the whole app.",
        "[Toasts](/components/toast) follow the `dark` class on html by themselves.",
      ],
    },
  ],
};

/* Worked out here with the WCAG 2 formula, from the same values the colour page lists. */
const TOKENS = new Map(COLOUR_GROUPS.flatMap((g) => g.tokens).map((t) => [t.token, t]));

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(mode: "light" | "dark", a: string, b: string) {
  const [high, low] = [a, b].map((t) => luminance(TOKENS.get(`--${t}`)![mode])).sort((x, y) => y - x);
  /* Cut, not rounded, so nothing reads as passing when it falls just short. */
  return `${(Math.floor(((high + 0.05) / (low + 0.05)) * 10) / 10).toFixed(1)} : 1`;
}

type Pair = [on: string, under: string, use: string];

const ratios = (pairs: Pair[]) => ({
  table: {
    head: ["Pair", "Light", "Dark", "Used for"],
    cols: ["32%", "17%", "17%", "34%"],
    mono: [0, 1, 2],
    rows: pairs.map(([on, under, use]) => [`${on} on ${under}`, contrast("light", on, under), contrast("dark", on, under), use]),
  },
});

const TEXT: Pair[] = [
  ["ink", "page", "Any text"],
  ["ink-2", "page", "Any text"],
  ["ink-2", "canvas", "Any text"],
  ["ink-2", "fill", "Any text"],
  ["ink-3", "page", "Placeholders and decoration"],
  ["ok-ink", "surface", "Words and icons that say done"],
  ["warn-ink", "surface", "Words and icons that need attention"],
  ["danger-ink", "surface", "Error text"],
];

const MARKS: Pair[] = [
  ["focus", "page", "The focus outline"],
  ["edge", "surface", "An empty checkbox, radio or switch"],
  ["ok", "surface", "Dots, bars and tints"],
  ["warn", "surface", "Dots, bars and tints"],
  ["danger", "surface", "Dots, bars and the border of a field with an error"],
  ["line-field", "page", "The edge of an input, below 3 to 1"],
];

const ACCESSIBILITY: DocContent = {
  sections: [
    {
      id: "handled",
      title: "What the kit handles",
      blocks: [
        "The parts with real keyboard and screen reader behaviour sit on [Radix](https://www.radix-ui.com/primitives), and on [Base UI](https://base-ui.com) for the four Radix does not have. Both follow the WAI-ARIA patterns, so the roles, states and focus rules are already in place.",
        {
          list: [
            "Every control can be reached and used from the keyboard.",
            "Dialogs, sheets and drawers hold focus while open and give it back when they close.",
            "Controls announce their role and state: a switch says on or off, a branch says open or closed.",
            "Focus is one solid 2px outline, well above 3 to 1 in both modes. The [Icons and focus](/design-system/iconography#focus) page shows it on each kind of control.",
            "Slides and resizes stop for people who ask for less motion. See [Motion](/design-system/motion).",
          ],
        },
      ],
    },
    {
      id: "keyboard",
      title: "Keyboard",
      blocks: [
        {
          table: {
            head: ["Key", "What it does"],
            cols: ["24%", "76%"],
            rows: [
              ["Tab", "Moves to the next control. A menu, a tab list, a radio group or a tree is one stop."],
              ["Arrow keys", "Move inside a menu, tabs, a radio group, a slider, a tree or a calendar."],
              ["Enter or Space", "Presses a button, picks an item, opens a branch."],
              ["Escape", "Closes the menu, popover, dialog or sheet that is open, and clears a search field."],
              ["Home and End", "Jump to the first or last item in a list, or the ends of a slider."],
              ["Typing", "In a menu or a select, jumps to the item that starts with what you typed."],
            ],
          },
        },
      ],
    },
    {
      id: "contrast",
      title: "Contrast",
      blocks: [
        "Text needs a contrast of 4.5 to 1 against what is behind it. Everything below passes, in both modes.",
        ratios(TEXT),
        "`text-ink-3` passes on page and on a card, and falls just short on canvas in light mode. Keep it for placeholders and decoration, and set what people read, small text included, in `text-ink-2`.",
        "Each state colour has two values. `ok`, `warn` and `danger` are for marks, which need 3 to 1. `text-ok-ink`, `text-warn-ink` and `text-danger-ink` are for words. White text on the solid red button is 5.2 to 1.",
        ratios(MARKS),
        "One edge is quieter than 3 to 1 on purpose: the border of an input. The label above it and the text inside it say what it is, and a heavier line on every field makes a long form hard to read. If your app has to meet WCAG 1.4.11 on the border itself, raise it in your own CSS, below the import of `plain.css`:",
        {
          name: "app/globals.css",
          lang: "css",
          code: `:root,
.light,
.dark {
  --line-field: var(--edge); /* 3 to 1, like a checkbox */
}`,
        },
      ],
    },
    {
      id: "size",
      title: "Target size",
      blocks: ['Controls are 32px tall, and 28px in compact density. Both clear the 24px minimum in WCAG 2.2. On a touch screen, use `size="lg"` buttons, which are 40px, for the main actions.'],
    },
    {
      id: "right-to-left",
      title: "Right to left",
      blocks: [
        'For Arabic, Hebrew and other languages that read from the right, set `dir="rtl"` on the page. That turns the layout. Then wrap the app in two providers, which turn the arrow keys, so Arrow Left moves to the tab on the left. Without them tabs, radios, sliders and submenus still go the other way.',
        "The second provider comes from `@base-ui/react`. Install it, or leave that provider out if you use no combobox, autocomplete, number field or meter.",
        {
          name: "components/right-to-left.tsx",
          code: `"use client"

import { DirectionProvider } from "@base-ui/react/direction-provider"
import { Direction } from "radix-ui"

export function RightToLeft({ children }: { children: React.ReactNode }) {
  return (
    <Direction.Provider dir="rtl">
      <DirectionProvider direction="rtl">{children}</DirectionProvider>
    </Direction.Provider>
  )
}`,
        },
      ],
    },
    {
      id: "yours",
      title: "What is still yours",
      blocks: [
        {
          list: [
            "A name for every control. A field needs a Label with `htmlFor`, and an icon button needs an `aria-label`.",
            "A title for every dialog, sheet and drawer. If the design has none, keep the title and hide it with `sr-only`.",
            "Text for every image that carries meaning, and an empty alt for the ones that do not.",
            "Headings in order, one h1 per page.",
            "Errors in words, next to the field. Colour alone tells nothing to someone who cannot see red.",
          ],
        },
        {
          name: "examples",
          code: `<Label htmlFor="email">Email</Label>
<Input id="email" type="email" aria-invalid={Boolean(error)} aria-describedby="email-error" />
<FieldError id="email-error">{error}</FieldError>

<Button variant="ghost" size="icon" aria-label="Close panel">
  <XIcon />
</Button>`,
        },
      ],
    },
    {
      id: "check",
      title: "Check your screens",
      blocks: [
        {
          list: [
            "Put the mouse away and finish one whole task with the keyboard.",
            "Turn on VoiceOver or NVDA and listen to the same task.",
            "Zoom the browser to 200 percent and look for text that is cut off.",
            "Run [axe DevTools](https://www.deque.com/axe/devtools/) or Lighthouse. They catch missing names and low contrast. They cannot tell whether a screen makes sense read aloud, which is why the first two steps come first.",
          ],
        },
      ],
    },
  ],
};

export const GUIDE_PAGES: Record<string, DocContent> = {
  "/docs": INTRODUCTION,
  "/docs/installation": INSTALLATION,
  "/docs/first-page": FIRST_PAGE,
  "/docs/theming": THEMING,
  "/docs/dark-mode": DARK_MODE,
  "/docs/accessibility": ACCESSIBILITY,
};
