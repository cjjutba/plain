/*
 * What the MCP server offers, as plain data: the name, title and description
 * of every tool, and its arguments. lib/mcp.ts registers the tools from this
 * list and the docs page prints it, so the two cannot drift apart.
 *
 * The descriptions are written for the model that reads them. Each one says
 * what comes back and when to call it.
 */
import { ICON_CATEGORIES } from "@/lib/icons";

/** name, type, what it does */
export type ToolArg = [string, string, string];

export type ToolDoc = {
  name: string;
  title: string;
  description: string;
  args: ToolArg[];
  /** Also returns the data as JSON (structuredContent), with an output schema. */
  json?: true;
};

export const TOOLS = [
  {
    name: "list_components",
    title: "List components",
    json: true,
    description:
      "List every Plain component with its registry name, category and a one-line description. Call this first when you need to know what the kit has. Pass a category to narrow the list.",
    args: [["category", '"actions" | "forms" | "overlays" | "navigation" | "display"', "Optional. Only this category."]],
  },
  {
    name: "search_components",
    title: "Search the kit",
    json: true,
    description:
      "Find anything in Plain by what it does: components, blocks (finished parts of an app), screens (whole pages) and icons, in one list, best first, with the kind of each. Knows common other names such as modal, snackbar, login, kanban, chart and pricing. Call this first when the user describes a need rather than naming a part.",
    args: [
      ["query", "string", "What you are looking for, in a few words."],
      ["limit", "number", "Optional. How many results, 1 to 25. Default 8."],
    ],
  },
  {
    name: "get_component",
    title: "Get a component",
    description:
      "Get everything needed to use one Plain component: what it is for, the install command, the packages and Plain parts it brings, a usage example, its props, when to use it and the full source file. Call this before writing code with a Plain component.",
    args: [
      ["name", "string", "The registry name, for example button or date-picker."],
      ["include_source", "boolean", "Optional. Set false to leave the source file out. Default true."],
    ],
  },
  {
    name: "list_blocks",
    title: "List blocks",
    json: true,
    description:
      "List every Plain block with its registry name and a one-line description. A block is a finished part of an app built from Plain components, such as an app shell, sign in buttons for other accounts, a kanban board, an event calendar, a billing page or a chat composer. Call this before you build a layout, a settings or list view, a board, a calendar, a setup checklist or a chat box by hand. A whole sign in or onboarding is a screen: see list_screens.",
    args: [],
  },
  {
    name: "get_block",
    title: "Get a block",
    description:
      "Get everything needed to use one Plain block: the install command, the components it brings, a usage example, its props, what is left to you and the full source file. Take the name from list_blocks.",
    args: [
      ["name", "string", "The registry name, for example app-shell or team-members."],
      ["include_source", "boolean", "Optional. Set false to leave the source file out. Default true."],
    ],
  },
  {
    name: "list_screens",
    title: "List screens",
    json: true,
    description:
      "List every Plain screen with its registry name, category and a one-line description. A screen is a whole page built from Plain blocks, such as an overview, an inbox, an issue list, one issue, a board, a calendar, projects, settings, a plans page, a chat with an agent, sign in, sign up, a forgotten password, onboarding, documents, a CRM, team chat, mail, support, files, analytics, a table, orders or a not found page. Call this first when the user asks for a page or an app, before list_blocks.",
    args: [],
  },
  {
    name: "get_screen",
    title: "Get a screen",
    description:
      "Get everything needed to use one Plain screen: the install command, the blocks and components it brings, a usage example, its props, what is left to you and the full source file. Take the name from list_screens.",
    args: [
      ["name", "string", "The registry name, for example pill-auth-screen or meadow-home-screen."],
      ["include_source", "boolean", "Optional. Set false to leave the source file out. Default true."],
    ],
  },
  {
    name: "search_icons",
    title: "Search icons",
    json: true,
    description:
      "Find Plain icons by name or by what they mean, such as bin, gear or close. It knows the names other icon sets use. Leave the query out to list every icon, or pass a category to narrow the list. Call this before you add an icon, and do not install another icon package.",
    args: [
      ["query", "string", "Optional. What the icon should show, in a word or two."],
      ["category", ICON_CATEGORIES.map((c) => `"${c.id}"`).join(" | "), "Optional. Only this category."],
    ],
  },
  {
    name: "get_icon",
    title: "Get an icon",
    description:
      "Get everything needed to use one Plain icon: the install command, the import, its styles, its props, when it moves, the SVG of every style and the source file. Take the name from search_icons.",
    args: [
      ["name", "string", "The icon name, for example bell or arrow-up-right."],
      ["include_source", "boolean", "Optional. Set false to leave the source file out. Default true."],
    ],
  },
  {
    name: "get_install_command",
    title: "Get the install command",
    json: true,
    description:
      "Get the shadcn CLI command that adds one or more Plain components, blocks, screens or icons to a project, with the files it writes and the packages it installs. Take the names from list_components, search_components, list_blocks, list_screens or search_icons. An icon is icon-<name>, icons is the whole set, and tokens is the token file.",
    args: [
      ["names", "string[]", "One to forty registry names."],
      ["package_manager", '"pnpm" | "npm" | "yarn" | "bun"', "Optional. Default npm."],
    ],
  },
  {
    name: "get_setup_guide",
    title: "Get the setup guide",
    description:
      "Get the one-time setup for a project that has no Plain components yet: what it needs, the registry entry for components.json, the CSS import, the providers, dark mode and density. Call this when components.json has no @plain registry.",
    args: [],
  },
  {
    name: "get_design_rules",
    title: "Get the design rules",
    description:
      "Get the rules for building screens with Plain: colour, surfaces, shape, type, buttons and density, and the token classes to use in place of raw values. Read them before you lay out a screen or style anything by hand.",
    args: [],
  },
  {
    name: "get_tokens",
    title: "Get the tokens",
    description:
      "Get the Plain design tokens: every colour with its light and dark value, the sizes for each density, the motion, the focus classes, and the Tailwind class for each. Set include_css to get the whole token file as well.",
    args: [["include_css", "boolean", "Optional. Also return styles/plain.css in full. Default false."]],
  },
] as const satisfies readonly ToolDoc[];

export type ToolName = (typeof TOOLS)[number]["name"];

export const TOOL_COUNT = TOOLS.length;

/** The tools that also return their data as JSON. */
export const JSON_TOOLS: readonly ToolName[] = TOOLS.filter((t) => "json" in t && t.json).map((t) => t.name);

/** One prompt, for clients that list prompts as slash commands. */
export const PROMPT = {
  name: "build_with_plain",
  title: "Build with Plain",
  description: "Build a screen or a component from Plain parts, following the kit's rules.",
} as const;

/** What a client can read without calling a tool. */
export const RESOURCES = [
  { uri: "plain://rules", name: "design-rules", title: "Plain design rules", description: "The rules for building screens with Plain." },
  { uri: "plain://setup", name: "setup-guide", title: "Plain setup guide", description: "The one-time setup for a new project." },
  { uri: "plain://tokens", name: "tokens", title: "Plain tokens", description: "Every token, with its light and dark value and its Tailwind class." },
  { uri: "plain://components", name: "components", title: "Plain components", description: "Every component, by category." },
] as const;

/** One resource per component: plain://components/button and so on. */
export const COMPONENT_URI = "plain://components/{name}";
