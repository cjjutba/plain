/*
 * How Plain gets into a project, as plain data: the commands, the CSS and the
 * names it shares with shadcn. The installation page, the home page, the FAQ
 * and the text for agents (lib/agent.ts) all read it, so they give one path.
 *
 * Client parts import this file, so keep it to short strings.
 */
import { REGISTRY_URL } from "@/lib/site";

export const RUNNERS = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
} as const;
export type Runner = keyof typeof RUNNERS;

/** Step 1. The quotes keep every shell away from the braces. */
export const REGISTRY_ADD = `registry add "@plain=${REGISTRY_URL}"`;

/** The same by hand: the one entry to put in components.json, not a whole file. */
export const REGISTRY_ENTRY = `"registries": {
  "@plain": "${REGISTRY_URL}"
}`;

/** Step 3. The first three lines are what shadcn init writes. */
export const TOKEN_IMPORT = `@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@import "../styles/plain.css"; /* add this one, last */`;

/** The CLI writes styles/plain.css beside package.json, so the path depends on where the stylesheet is. */
export const TOKEN_PATHS: [stylesheet: string, path: string][] = [
  ["app/globals.css", "../styles/plain.css"],
  ["src/app/globals.css", "../../styles/plain.css"],
  ["src/index.css", "../styles/plain.css"],
];

/** Step 4, in Next.js. */
export const FONTS_TSX = `import { Geist_Mono, Instrument_Sans } from "next/font/google"

const sans = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] })
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${sans.variable} \${mono.variable}\`}>
      <body>{children}</body>
    </html>
  )
}`;

export const FONTS_CSS = `@theme inline {
  --font-sans: var(--font-instrument), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
}`;

const REPO = "cjjutba/plain";
export const REPO_URL = `https://github.com/${REPO}`;

/** The registry as it was in one release. Every release has a git tag, v and its number. */
export const PINNED_REGISTRY = `https://raw.githubusercontent.com/${REPO}/v<version>/public/r/{name}.json`;

/*
 * The components with the same file name as one of shadcn's, so installing one
 * replaces the other. tests/site.test.ts checks that each is still in the kit.
 */
export const SHARED_WITH_SHADCN = [
  "accordion", "alert", "alert-dialog", "avatar", "badge", "breadcrumb", "button", "button-group", "calendar", "card",
  "carousel", "checkbox", "collapsible", "combobox", "command", "context-menu", "dialog", "drawer", "dropdown-menu", "field",
  "form", "hover-card", "input", "input-group", "input-otp", "kbd", "label", "menubar", "navigation-menu", "pagination",
  "popover", "progress", "radio-group", "resizable", "scroll-area", "select", "separator", "sheet", "sidebar", "skeleton",
  "slider", "spinner", "switch", "table", "tabs", "textarea", "toggle", "toggle-group", "tooltip",
] as const;

/** Where the file has the same name and works another way, so code written for shadcn's version has to be rewritten. */
export const DIFFERENT_API: { name: (typeof SHARED_WITH_SHADCN)[number]; title: string; text: string }[] = [
  {
    name: "sidebar",
    title: "Sidebar",
    text: "Plain has no SidebarProvider, SidebarInset, SidebarTrigger or useSidebar. You hold the open state and pass collapsed. shadcn's sidebar blocks need shadcn's file.",
  },
  {
    name: "form",
    title: "Form",
    text: "Plain's is the Radix form, which uses the browser's own checks. shadcn's wraps react-hook-form, so a FormField with control and render does not work with it.",
  },
  {
    name: "carousel",
    title: "Carousel",
    text: "Plain's is CSS scroll snap. There is no Embla under it, so opts, plugins and setApi are gone.",
  },
];

/*
 * What shadcn's file of the same name exports and Plain's does not. An app
 * that imports one of these stops compiling once Plain's file is in its place.
 * Compared with shadcn's files in December 2026.
 */
export const MISSING_PARTS: Partial<Record<(typeof SHARED_WITH_SHADCN)[number], string[]>> = {
  alert: ["AlertAction"],
  "alert-dialog": ["AlertDialogMedia", "AlertDialogOverlay", "AlertDialogPortal"],
  breadcrumb: ["BreadcrumbEllipsis"],
  "button-group": ["ButtonGroupSeparator", "buttonGroupVariants"],
  calendar: ["CalendarDayButton"],
  carousel: ["CarouselApi", "useCarousel"],
  combobox: ["ComboboxChip", "ComboboxChips", "ComboboxChipsInput", "ComboboxCollection", "ComboboxLabel", "ComboboxTrigger", "ComboboxValue", "useComboboxAnchor"],
  drawer: ["DrawerOverlay", "DrawerPortal"],
  field: ["FieldSeparator", "FieldTitle"],
  form: ["FormItem", "useFormField"],
  "input-group": ["InputGroupButton", "InputGroupText", "InputGroupTextarea"],
  menubar: ["MenubarGroup", "MenubarPortal"],
  "navigation-menu": ["NavigationMenuIndicator", "NavigationMenuViewport", "navigationMenuTriggerStyle"],
  popover: ["PopoverDescription", "PopoverHeader", "PopoverTitle"],
  sidebar: [
    "SidebarGroupAction", "SidebarGroupContent", "SidebarInput", "SidebarInset", "SidebarMenuAction", "SidebarMenuSkeleton", "SidebarMenuSubButton",
    "SidebarMenuSubItem", "SidebarProvider", "SidebarRail", "SidebarSeparator", "SidebarTrigger", "useSidebar",
  ],
};

/*
 * What the same part takes in shadcn's file and not in Plain's, for the
 * components that are otherwise alike. Not the whole list: the ones an app
 * is likely to use. A typecheck finds every place.
 */
export const MISSING_PROPS: { name: (typeof SHARED_WITH_SHADCN)[number]; part: string; props: string }[] = [
  { name: "alert-dialog", part: "AlertDialogContent", props: "size" },
  { name: "alert-dialog", part: "AlertDialogCancel", props: "variant and size" },
  { name: "badge", part: "Badge", props: 'variant "secondary", "ghost" and "link"' },
  { name: "card", part: "Card", props: "size" },
  { name: "field", part: "FieldError", props: "errors" },
  { name: "field", part: "FieldLegend", props: "variant" },
  { name: "pagination", part: "PaginationLink", props: "size" },
  { name: "tabs", part: "TabsList", props: 'variant "default"' },
  { name: "toggle-group", part: "ToggleGroup", props: "variant, size and spacing" },
];

/*
 * What an agent has to know about a file that is already there. Checked with
 * shadcn 4.24: with its input closed, the CLI ends at its first question with
 * exit code 0, and every file after that one is missing.
 */
export const OVERWRITE_FOR_AGENTS =
  "Plain replaces files with the same name. The CLI asks about each one that differs, and with no terminal to answer in it stops at the first question, exits as if it had worked, and leaves out every file after it. So run the command with `--dry-run` first. If it lists a file to overwrite, show the user the change (`--diff`) and ask. Yes: add `--overwrite`. No: put `yes n |` in front of the command, which keeps their files and writes the rest. An older `styles/plain.css` is the exception, because every component needs the tokens in the new one: if it is listed, move the user's own values out of it into their global stylesheet, take it with `add @plain/tokens --overwrite`, then keep the rest. Afterwards check that the output lists the files under Created, Updated or Skipped. Skipped is a file that was kept, or was already the same. If it stops at a question about React 19 and npm, `--overwrite` does not answer it: a package in the project is too old for React 19, often react-day-picker 8. Install `react-day-picker@^10` first, then run the command again.";
