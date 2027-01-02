/* Working with the parts: components, screens and icons, and what is free and what is paid. */
import { PRO_ICONS } from "@/lib/all-icons";
import { ACCOUNTS_ON, KEY_NAME, PRO_REGISTRY_URL, installOf } from "@/lib/accounts";
import { CATEGORIES, COUNT, byCategory } from "@/lib/catalog";
import { ICONS, ICON_STYLES } from "@/lib/icons";
import { REPO_URL } from "@/lib/install";
import { ON_SALE, PRICE, REFUND_DAYS } from "@/lib/pricing";
import { SCREEN_CATEGORIES, SCREEN_COUNT, screensIn } from "@/lib/screens";
import { REGISTRY_URL } from "@/lib/site";
import { SKILLS } from "@/lib/skills";

import type { DocContent, Section } from "./types";

const COMPONENTS: DocContent = {
  sections: [
    {
      id: "files",
      title: "Files you own",
      blocks: [
        `The kit has ${COUNT} components. Installing one copies its source into \`components/ui\`, and you import it from there. There is no \`plain\` package.`,
        { command: "add @plain-ui/button" },
        { name: "toolbar.tsx", code: `import { Button } from "@/components/ui/button"` },
        "An item can write more than one file, and brings the parts, icons and npm packages it needs.",
      ],
    },
    {
      id: "groups",
      title: "What there is",
      blocks: [
        { list: CATEGORIES.map((c) => `**${c.label}** (${byCategory(c.id).length}): ${byCategory(c.id).map((i) => `[${i.title}](/components/${i.name})`).join(", ")}`) },
      ],
    },
    {
      id: "props",
      title: "Props and classes",
      blocks: [
        "Variants and sizes are props, and each component's page lists them. Parts also take the props of the element or the primitive they are built on.",
        "A class you pass wins over the component's own, so you need no `!important`:",
        { name: "toolbar.tsx", code: `<Button className="h-9 rounded-lg">Save</Button>` },
        "For corners from a token, write `rounded-(--card-radius)`, `rounded-(--composer-radius)` or `rounded-full`. The short name `rounded-card` can lose to the component's own.",
      ],
    },
    {
      id: "words",
      title: "Built-in words",
      blocks: [
        "Words a component says by itself, such as Close and Clear, are props with English defaults. Pass your own to translate them.",
        { name: "settings.tsx", code: `<DialogContent closeLabel="Sluiten">\n  <DialogTitle>Instellingen</DialogTitle>\n</DialogContent>` },
        "`closeLabel`, `clearLabel` and `copiedLabel` are examples. Each component's page lists the ones it has.",
      ],
    },
    {
      id: "look-up",
      title: "Look one up",
      blocks: [
        "Every [component page](/components) has a live preview, the props, the keyboard and accessibility notes, and the source. The same is markdown at `/components/<name>.md`, and in the [MCP server](/docs/mcp).",
        "To take a newer copy, see [Updating](/docs/installation#updating).",
      ],
    },
  ],
};

const SCREENS: DocContent = {
  sections: [
    {
      id: "install",
      title: "Install a screen",
      blocks: [
        `A screen is a whole page or a whole flow. The kit has ${SCREEN_COUNT} free ones. Installing one brings every part it uses. If the project has no \`@plain-ui\` registry yet, do [Installation](/docs/installation) first.`,
        { command: "add @plain-ui/pill-auth-screen" },
        { name: "app/login/page.tsx", code: `import { PillAuthScreen } from "@/components/screens/pill-auth-screen"` },
        "The file lands in `components/screens` and is yours to change. Free screens can be tried at `/try/<name>`, such as [the pill login](/try/pill-auth-screen).",
      ],
    },
    {
      id: "groups",
      title: "What there is",
      blocks: [{ list: SCREEN_CATEGORIES.map((c) => `**[${c.label}](/screens/${c.id})** (${screensIn(c.id).length}): ${c.text}`) }],
    },
    {
      id: "data",
      title: "Your data and actions",
      blocks: [
        "A screen ships with no sample people, bills or messages. Your data goes in as props, and each screen's page lists them.",
        {
          list: [
            "A callback that saves something may be async, and the screen waits for it.",
            'It fails by throwing, or by returning `{ error: "Say why" }`. The screen then puts back what it showed and says so.',
            "A control whose callback you leave out is not drawn.",
            "Where a flow ends, a callback such as `onDone` is where your app takes over.",
          ],
        },
        "[Build your first page](/docs/first-page) connects a login from start to end. A screen is only the interface: your server decides who may come in and what is saved.",
      ],
    },
    {
      id: "brand",
      title: "Make it yours",
      blocks: [
        {
          list: [
            'Pass `appName` and `logo`. Most screens say "Plain UI" until you do.',
            "Some screens draw the Plain mark, from `components/blocks`. Put your own in its place.",
            "Most screens have a look of their own: a `look` list at the top of the file sets the tokens again. Change it there, because `--brand` in your stylesheet does not reach it.",
            "A font of its own is installed with the screen, as an npm package.",
            "The logos on the sign in buttons are trademarks of their owners. Follow each company's rules for its button.",
          ],
        },
      ],
    },
    {
      id: "updating",
      title: "Updating a screen",
      blocks: [
        "Run `add` again with `--diff` to see what a newer copy changes. Without it the CLI asks before it overwrites your file. You have likely edited a screen, so commit first.",
        { command: "add @plain-ui/pill-auth-screen --diff" },
      ],
    },
  ],
};

const ICON_PAGE: DocContent = {
  sections: [
    {
      id: "install",
      title: "Install an icon",
      blocks: [
        `Plain UI draws its own icons. ${ICONS.length} are free, and each is one file in \`components/icons\`.`,
        { command: "add @plain-ui/icon-bell" },
        "`@plain-ui/icons` brings all the free ones:",
        { command: "add @plain-ui/icons" },
        { name: "row.tsx", code: `import { BellIcon } from "@/components/icons/bell"\n\n<BellIcon />` },
        `The other ${PRO_ICONS.length.toLocaleString("en")} come with [Plain Pro](/docs/pro) and can't be installed from the free registry.`,
      ],
    },
    {
      id: "styles",
      title: "Styles and size",
      blocks: [
        "Pass the style as `variant`. An icon takes the text colour around it and is 16px unless `size` says otherwise.",
        { table: { head: ["Variant", "For"], cols: ["24%", "76%"], mono: [0], rows: ICON_STYLES.map((s) => [s.id, s.text]) } },
        { name: "row.tsx", code: `<StarIcon variant={starred ? "solid" : "outline"} />\n<BellIcon size={24} />` },
      ],
    },
    {
      id: "motion",
      title: "When it moves",
      blocks: [
        "An icon plays once when its control is hovered, tapped or focused. It stays still for people who ask their system for less motion.",
        {
          list: ['`play="none"` keeps it still, for an icon that turns to show open or closed, a separator or a spinner.', '`play="mount"` plays it as it appears, such as a tick that has just arrived.'],
        },
      ],
    },
    {
      id: "sound",
      title: "Sound",
      blocks: [
        "Every icon has a sound. Press one on the [icons page](/icons) to hear it. In your app nothing plays until you add this to your layout and someone turns it on.",
        { command: "add @plain-ui/sounds" },
        { name: "layout.tsx", code: `import { IconSounds } from "@/components/icons/icon-sounds"\n\n<IconSounds />` },
        { name: "settings.tsx", code: `const { on } = useIconSounds()\n\n<Switch checked={on} onCheckedChange={(on) => setIconSounds({ on })} />` },
        "Only a click, a tap or a key plays a sound, never the pointer passing by. `data-silent` keeps a part of the page quiet.",
        "An icon of your own can have a sound too. Give it a `data-sound` with a name, and hand over what that name plays. A cue can use the recordings that are already there.",
        { name: "layout.tsx", code: `<IconSounds more={() => import("./my-sounds")} />` },
        { name: "my-sounds.ts", code: `import type { MoreSounds } from "@/components/icons/icon-player"\n\nexport const scores: MoreSounds["scores"] = {\n  "my-icon": [{ sound: "table-knock", at: 180 }],\n}` },
      ],
    },
    {
      id: "labels",
      title: "Labels",
      blocks: [
        "An icon beside text is decoration. A button with only an icon needs an `aria-label`.",
        { name: "toolbar.tsx", code: `<Button variant="ghost" size="icon" aria-label="Delete issue">\n  <TrashIcon />\n</Button>` },
        "[Icons and focus](/design-system/iconography) has the drawing rules and the sizes.",
      ],
    },
    {
      id: "files",
      title: "SVG and markdown",
      blocks: ["Pick an icon on the [icons page](/icons) to copy or download its SVG in any style. Its props, SVG files and source are in markdown at `/icons/<name>.md`."],
    },
  ],
};

const KEYS: Section = {
  id: "keys",
  title: "License keys and accounts",
  blocks: [
    "The free kit needs no account and no key. A license key is how the shadcn CLI gets the parts of Pro.",
    { sub: "Save the key", id: "save-key", blocks: ["Put it in this file, and keep the file out of Git. Treat it like a password.", { name: ".env.local", lang: "text", code: `${KEY_NAME}=your-key` }] },
    {
      sub: "Connect the project",
      id: "connect-pro",
      blocks: [
        "Add this to `components.json`, and keep what is already there.",
        {
          name: "components.json",
          lang: "json",
          code: `"registries": {\n  "@plain-ui": "${REGISTRY_URL}",\n  "@plain-pro": {\n    "url": "${PRO_REGISTRY_URL}",\n    "headers": {\n      "Authorization": "Bearer \${${KEY_NAME}}"\n    }\n  }\n}`,
        },
        "Then add a part by its name:",
        { name: "terminal", lang: "bash", code: installOf("<name>") },
      ],
    },
    {
      sub: "Your account",
      id: "your-account",
      blocks: [
        {
          list: [
            "[Your account](/account) shows the key. If it leaks, replace it there and the old one stops.",
            "After a yearly plan ends you keep the code you have. New installs and updates stop.",
            "Deleting your account also stops your key.",
          ],
        },
      ],
    },
  ],
};

const PRO: DocContent = {
  sections: [
    {
      id: "free",
      title: "The free kit",
      blocks: [
        `The components, screens and icons without a Pro badge have the [MIT license](${REPO_URL}/blob/main/LICENSE). You may use and change them, also in products you sell. Keep the license text with copies of the code. They need no account.`,
      ],
    },
    {
      id: "pro",
      title: "Plain Pro",
      blocks: [
        `Pro is the paid part: whole [products](/products), their [blocks](/blocks), more [screens](/screens), animated components, ${PRO_ICONS.length.toLocaleString("en")} more [icons](/icons), more [gradients](/gradients) and [skills](/skills) for a coding agent. It has a Pro badge wherever you meet it.`,
        `It costs $${PRICE.full} once or $${PRICE.yearly} a year. Both bring all of Pro. ${ON_SALE ? "" : "It is not on sale yet, and there is no date. "}[Pricing](/pricing) has the details, and any sale.`,
        "It is the interface only. There is no server with it: you connect your own accounts, database, payments and emails.",
        "The free MCP server names what is in Pro, but has none of its source and no command to install it.",
      ],
    },
    {
      id: "skills",
      title: "Skills",
      blocks: ["Skills are files that teach a coding agent. They come with Pro.", ...(ACCOUNTS_ON ? ["One command brings them all, with your key in the project: `npx shadcn@latest add @plain-pro/skills` for Claude Code, or `@plain-pro/skills-for-agents` for agents that read `.agents/skills`."] : []), { list: SKILLS.map((s) => `[${s.title}](/skills/${s.id}): ${s.text}`) }],
    },
    {
      id: "license",
      title: "License and refunds",
      blocks: [
        {
          list: [
            "One purchase is for one person. A company can buy it for one person it names.",
            "Use and change the Pro code in as many apps as you like, for yourself and for clients, free or paid.",
            "Don't sell or share the Pro code by itself, keep it out of public repositories, and don't share your license key.",
            `You can ask for a refund within ${REFUND_DAYS} days of buying Pro.`,
          ],
        },
        "This is a summary. The [license](/license), [terms](/terms) and [refunds](/refunds) pages are the ones that count.",
      ],
    },
    ...(ACCOUNTS_ON ? [KEYS] : []),
  ],
};

export const PART_PAGES: Record<string, DocContent> = {
  "/docs/components": COMPONENTS,
  "/docs/screens": SCREENS,
  "/docs/icons": ICON_PAGE,
  "/docs/pro": PRO,
};
