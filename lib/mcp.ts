/*
 * The Plain MCP server. app/mcp/route.ts serves it over Streamable HTTP.
 *
 * It is read only and holds no state: every request gets a fresh server from
 * createServer(), so it runs on any number of serverless instances with no
 * session store. Nothing here needs a key, and nothing writes anywhere.
 *
 * The tool names, titles and descriptions live in lib/mcp-tools.ts, where the
 * docs page reads them too. The text each tool returns comes from
 * lib/agent.ts.
 */
import { McpServer, ResourceNotFoundError, ResourceTemplate } from "@modelcontextprotocol/server";
import * as z from "zod";

import {
  blockInfo,
  blockMarkdown,
  blocksMarkdown,
  catalogMarkdown,
  componentInfo,
  componentMarkdown,
  helperMarkdown,
  iconInfo,
  iconMarkdown,
  iconsMarkdown,
  installCommand,
  rulesMarkdown,
  screenInfo,
  screenMarkdown,
  screensMarkdown,
  setupMarkdown,
  tokensMarkdown,
  type ComponentInfo,
} from "@/lib/agent";
import { BLOCKS, findBlock } from "@/lib/blocks";
import { CATEGORIES, COMPONENTS, type Category } from "@/lib/catalog";
import { ICON_CATEGORIES, findIcon, searchIcons, type IconCategory } from "@/lib/icons";
import { RUNNERS, type Runner } from "@/lib/install";
import { searchKit } from "@/lib/kit-search";
import { COMPONENT_URI, PROMPT, RESOURCES, TOOLS, type ToolName } from "@/lib/mcp-tools";
import { filesOf, findItem, kindOf, landing, packageName, packagesOf } from "@/lib/registry";
import { SCREENS, findScreen } from "@/lib/screens";
import { KIT_VERSION, SITE_URL } from "@/lib/site";

const INSTRUCTIONS = `Plain is a black and white React UI kit, installed with the shadcn CLI. Use this server whenever you build or change interface code in a project that uses Plain, or when the user asks for Plain components.

How to work with it:
1. Find it. Call search_components with what the user needs. It searches components, blocks, screens and icons at once and says which kind each result is. Prefer a screen or a block over building the same thing from components. list_components, list_blocks and list_screens show everything.
2. Call get_component before you write code with a component. It returns the props, a usage example and the source. Do not guess props.
3. If the component is not in the project yet (no file at components/ui/<name>.tsx), run the command from get_install_command. If components.json has no "@plain" registry, follow get_setup_guide first. Then read the CLI's output: a file it lists under Skipped was not installed, and the project still has its own version.
4. For a larger part of an app, such as the frame, a members list or a table with filters, call list_blocks before you build it. get_block returns the source, and get_install_command installs it like a component.
5. For a whole page, such as an overview, a list with details, settings, a chat or a sign in, call list_screens first. get_screen returns the source, and installing it brings the blocks it is built from.
6. For an icon, call search_icons, then install it as @plain/icon-<name>. Plain has its own set with motion built in. Do not add lucide-react or another icon package.
7. Call get_design_rules once before you lay out a screen of your own. Use token classes (bg-surface, text-ink-2, border-line, rounded-pill), never raw colours. The project's own token values go in its global stylesheet, not in styles/plain.css. One ink button per view. No gradients, glow or emoji.

Components are files the project owns, imported from "@/components/ui/<name>". Blocks are imported from "@/components/blocks/<name>", screens from "@/components/screens/<name>" and icons from "@/components/icons/<name>". There is no npm package named plain.`;

/* Every tool only reads the catalog, and the same call always returns the same thing. */
const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false } as const;

const CATEGORY_IDS = CATEGORIES.map((c) => c.id) as [Category, ...Category[]];
const ICON_CATEGORY_IDS = ICON_CATEGORIES.map((c) => c.id) as [IconCategory, ...IconCategory[]];
const RUNNER_IDS = Object.keys(RUNNERS) as [Runner, ...Runner[]];

const meta = (name: ToolName) => {
  const tool = TOOLS.find((t) => t.name === name)!;
  return { title: tool.title, description: tool.description, annotations: { title: tool.title, ...READ_ONLY } };
};

const text = (value: string) => ({ content: [{ type: "text" as const, text: value }] });
const fail = (value: string) => ({ ...text(value), isError: true as const });

const componentShape = z.object({
  name: z.string().describe("Registry name. Install it as @plain/<name>."),
  title: z.string(),
  category: z.enum(CATEGORY_IDS),
  description: z.string(),
  url: z.string().describe("The component's page."),
});

const brief = ({ name, title, category, description, url }: ComponentInfo) => ({ name, title, category, description, url });

const toKey = (name: string) => name.toLowerCase().replace(/^@plain\//, "").replaceAll(" ", "-");

/* "bell" on its own means the icon when nothing else has that name. */
const toItem = (name: string) => {
  const key = toKey(name);
  return !findItem(key) && findIcon(key) ? `icon-${key}` : key;
};

/** Says which names are wrong and what the caller probably meant. */
function unknown(names: string[]) {
  const lines = names.map((n) => {
    const near = searchKit(n.replaceAll("-", " "), 3).map((h) => (h.kind === "component" ? h.name : `${h.name} (${h.kind})`));
    return near.length ? `Nothing in Plain is named "${n}". Did you mean ${near.join(", ")}?` : `Nothing in Plain is named "${n}".`;
  });
  return fail(`${lines.join("\n")}\nCall list_components for every component, list_blocks for every block, list_screens for every screen and search_icons for every icon.`);
}

export function createServer() {
  const server = new McpServer(
    { name: "plain", title: "Plain", version: KIT_VERSION, websiteUrl: SITE_URL },
    {
      instructions: INSTRUCTIONS,
      /* The catalog is fixed for each deploy, so nothing is ever announced. This also makes subscriptions/listen answer at once instead of holding a stream open. */
      capabilities: { tools: { listChanged: false }, resources: { listChanged: false }, prompts: { listChanged: false } },
    },
  );

  /* ---------------------------------------------------------------- */
  /* Tools                                                              */
  /* ---------------------------------------------------------------- */

  server.registerTool(
    "list_components",
    {
      ...meta("list_components"),
      inputSchema: z.object({
        category: z.enum(CATEGORY_IDS).optional().describe("Only this category. Leave it out for every component."),
      }),
      outputSchema: z.object({ count: z.number(), components: z.array(componentShape) }),
    },
    async ({ category }) => {
      const components = COMPONENTS.filter((c) => !category || c.category === category).map((c) => brief(componentInfo(c)));
      return { ...text(catalogMarkdown(category)), structuredContent: { count: components.length, components } };
    },
  );

  server.registerTool(
    "search_components",
    {
      ...meta("search_components"),
      inputSchema: z.object({
        query: z.string().trim().min(1).max(200).describe('What you are looking for, in a few words. For example "date range" or "confirm delete".'),
        limit: z.number().int().min(1).max(25).optional().describe("How many results. Default 8."),
      }),
      outputSchema: z.object({
        query: z.string(),
        count: z.number(),
        items: z.array(
          z.object({
            name: z.string().describe("Registry name. Install it as @plain/<name>."),
            title: z.string(),
            kind: z.enum(["component", "block", "screen", "icon"]),
            category: z.string(),
            description: z.string(),
            url: z.string(),
          }),
        ),
      }),
    },
    async ({ query, limit }) => {
      const hits = searchKit(query, limit ?? 8);
      const items = hits.map(({ name, title, kind, category, description, url }) => ({ name, title, kind, category, description, url }));
      const body = hits.length
        ? [
            `${hits.length} ${hits.length === 1 ? "match" : "matches"} for "${query}", best first. Call get_component, get_block, get_screen or get_icon with a name, by its kind, for the props, usage and source. A screen or a block is already built, so use it before you put the same thing together from components.`,
            hits.map((h) => `- \`${h.name}\` (${h.kind}, ${h.title}): ${h.description}`).join("\n"),
          ].join("\n\n")
        : `Nothing in Plain matches "${query}". Try another word, or call list_components, list_blocks and list_screens to see everything.`;
      return { ...text(body), structuredContent: { query, count: items.length, items } };
    },
  );

  server.registerTool(
    "get_component",
    {
      ...meta("get_component"),
      inputSchema: z.object({
        name: z.string().trim().min(1).max(60).describe('The registry name, for example "button" or "date-picker". "@plain/button" works too.'),
        include_source: z.boolean().optional().describe("Set false to leave the source file out. Default true."),
      }),
    },
    async ({ name, include_source }) => {
      const key = toKey(name);
      if (findBlock(key)) return fail(`"${key}" is a block. Call get_block for it.`);
      if (findScreen(key)) return fail(`"${key}" is a screen. Call get_screen for it.`);
      if (key === "tokens") return fail('"tokens" is the token file. Call get_tokens for it.');
      if (findItem(key) && kindOf(key) === "icon") return fail(`"${key}" is an icon. Call get_icon for it.`);
      const options = { source: include_source ?? true };
      const doc = componentMarkdown(key, options) ?? helperMarkdown(key, options);
      return doc ? text(doc) : unknown([name]);
    },
  );

  server.registerTool(
    "list_blocks",
    {
      ...meta("list_blocks"),
      outputSchema: z.object({
        count: z.number(),
        blocks: z.array(z.object({ name: z.string(), title: z.string(), category: z.string(), description: z.string(), url: z.string() })),
      }),
    },
    async () => {
      const blocks = BLOCKS.map((b) => {
        const { name, title, category, description, url } = blockInfo(b);
        return { name, title, category, description, url };
      });
      return { ...text(blocksMarkdown()), structuredContent: { count: blocks.length, blocks } };
    },
  );

  server.registerTool(
    "get_block",
    {
      ...meta("get_block"),
      inputSchema: z.object({
        name: z.string().trim().min(1).max(60).describe('The registry name, for example "app-shell". "@plain/app-shell" works too.'),
        include_source: z.boolean().optional().describe("Set false to leave the source file out. Default true."),
      }),
    },
    async ({ name, include_source }) => {
      const doc = blockMarkdown(toKey(name), { source: include_source ?? true });
      return doc ? text(doc) : fail(`No block named "${name}". The blocks are ${BLOCKS.map((b) => b.name).join(", ")}.`);
    },
  );

  server.registerTool(
    "list_screens",
    {
      ...meta("list_screens"),
      outputSchema: z.object({
        count: z.number(),
        screens: z.array(z.object({ name: z.string(), title: z.string(), category: z.string(), description: z.string(), url: z.string() })),
      }),
    },
    async () => {
      const screens = SCREENS.map((s) => {
        const { name, title, description, url } = screenInfo(s);
        return { name, title, category: s.category, description, url };
      });
      return { ...text(screensMarkdown()), structuredContent: { count: screens.length, screens } };
    },
  );

  server.registerTool(
    "get_screen",
    {
      ...meta("get_screen"),
      inputSchema: z.object({
        name: z.string().trim().min(1).max(60).describe('The registry name, for example "overview-screen". "@plain/overview-screen" works too.'),
        include_source: z.boolean().optional().describe("Set false to leave the source file out. Default true."),
      }),
    },
    async ({ name, include_source }) => {
      const doc = screenMarkdown(toKey(name), { source: include_source ?? true });
      return doc ? text(doc) : fail(`No screen named "${name}". The screens are ${SCREENS.map((s) => s.name).join(", ")}.`);
    },
  );

  server.registerTool(
    "search_icons",
    {
      ...meta("search_icons"),
      inputSchema: z.object({
        query: z.string().trim().max(100).optional().describe('What the icon should show, for example "bin" or "arrow right". Leave it out for every icon.'),
        category: z.enum(ICON_CATEGORY_IDS).optional().describe("Only this category."),
      }),
      outputSchema: z.object({
        count: z.number(),
        icons: z.array(
          z.object({
            name: z.string(),
            title: z.string(),
            category: z.enum(ICON_CATEGORY_IDS),
            component: z.string().describe("The export to import from @/components/icons/<name>."),
            item: z.string().describe("Install it as @plain/<item>."),
          }),
        ),
      }),
    },
    async ({ query, category }) => {
      const found = searchIcons(query ?? "").filter((i) => !category || i.category === category);
      const icons = found.map((i) => {
        const { name, title, category, component, item } = iconInfo(i);
        return { name, title, category, component, item };
      });
      const body = found.length
        ? iconsMarkdown(found, query ? `Plain icons for "${query}"` : undefined)
        : `No Plain icon matches "${query}". Try another word, or call search_icons with no query for the whole list.`;
      return { ...text(body), structuredContent: { count: icons.length, icons } };
    },
  );

  server.registerTool(
    "get_icon",
    {
      ...meta("get_icon"),
      inputSchema: z.object({
        name: z.string().trim().min(1).max(60).describe('The icon name, for example "bell". "icon-bell" and "@plain/icon-bell" work too.'),
        include_source: z.boolean().optional().describe("Set false to leave the source file out. Default true."),
      }),
    },
    async ({ name, include_source }) => {
      const key = toKey(name).replace(/^icon-/, "");
      const doc = iconMarkdown(key, { source: include_source ?? true });
      if (doc) return text(doc);
      const near = searchIcons(key).slice(0, 5).map((i) => i.name);
      return fail(`No icon named "${name}".${near.length ? ` Did you mean ${near.join(", ")}?` : ""} Call search_icons to find one.`);
    },
  );

  server.registerTool(
    "get_install_command",
    {
      ...meta("get_install_command"),
      inputSchema: z.object({
        names: z.array(z.string().trim().min(1).max(60)).min(1).max(40).describe('Registry names, for example ["dialog", "sign-in", "icon-bell"]. "tokens" is the token file alone.'),
        package_manager: z.enum(RUNNER_IDS).optional().describe("Which package manager runs the CLI. Default npm, which works in any project."),
      }),
      outputSchema: z.object({
        command: z.string(),
        files: z.array(z.string()).describe("Files the command writes."),
        packages: z.array(z.string()).describe("npm packages it installs."),
        items: z.array(z.string()).describe("Every registry item that lands, the parts, icons, helpers and tokens it brings included."),
      }),
    },
    async ({ names, package_manager }) => {
      const keys = [...new Set(names.map(toItem))];
      const missing = keys.filter((k) => !findItem(k));
      if (missing.length) return unknown(missing);

      /* Everything the CLI would write, read from the registry, so a second file or a helper is never left out. */
      const items = landing(keys);
      const command = installCommand(keys, package_manager);
      const files = items.flatMap(filesOf);
      const ranges = [...new Set(items.flatMap(packagesOf))].sort();
      const packages = [...new Set(ranges.map(packageName))];
      const brought = items.filter((k) => !keys.includes(k) && kindOf(k) !== "icon" && kindOf(k) !== "tokens");
      const listed = files.filter((f) => !f.startsWith("components/icons/"));
      const iconFiles = files.length - listed.length;

      const body = [
        "Run this from the project root.",
        "```bash\n" + command + "\n```",
        `It writes:\n${[...listed.map((f) => `- \`${f}\``), ...(iconFiles ? [`- ${iconFiles} ${iconFiles === 1 ? "file" : "files"} in \`components/icons\``] : [])].join("\n")}`,
        ...(brought.length ? [`${brought.map((b) => `\`${b}\``).join(", ")} ${brought.length === 1 ? "comes" : "come"} along as ${brought.length === 1 ? "a part" : "parts"}.`] : []),
        ...(ranges.length ? [`It installs: ${ranges.map((p) => `\`${p}\``).join(", ")}.`] : []),
        'The CLI needs the "@plain" registry in components.json. If it is missing, call get_setup_guide.',
        ...(files.includes("styles/plain.css") ? ["The global stylesheet has to import `styles/plain.css`, after its other imports. Without it nothing has a colour or a size."] : []),
        "Plain replaces files with the same name. The CLI asks before it overwrites a file that differs, and with no terminal to answer in it keeps the old one. So check its output: anything listed under Skipped is still the project's own version, or already the same. Run the command with `--diff` to see which, and ask the user before you add `--overwrite`.",
      ].join("\n\n");

      return { ...text(body), structuredContent: { command, files, packages, items } };
    },
  );

  server.registerTool("get_setup_guide", meta("get_setup_guide"), async () => text(setupMarkdown()));

  server.registerTool("get_design_rules", meta("get_design_rules"), async () => text(rulesMarkdown()));

  server.registerTool(
    "get_tokens",
    {
      ...meta("get_tokens"),
      inputSchema: z.object({
        include_css: z.boolean().optional().describe("Also return the whole token file. Default false."),
      }),
    },
    async ({ include_css }) => text(tokensMarkdown({ css: include_css ?? false })),
  );

  /* ---------------------------------------------------------------- */
  /* Resources: the same text, for clients that attach context by hand   */
  /* ---------------------------------------------------------------- */

  const READERS: Record<(typeof RESOURCES)[number]["uri"], () => string> = {
    "plain://rules": rulesMarkdown,
    "plain://setup": setupMarkdown,
    "plain://tokens": () => tokensMarkdown({ css: true }),
    "plain://components": () => catalogMarkdown(),
  };

  for (const r of RESOURCES) {
    server.registerResource(r.name, r.uri, { title: r.title, description: r.description, mimeType: "text/markdown" }, async (uri) => ({
      contents: [{ uri: uri.href, mimeType: "text/markdown", text: READERS[r.uri]() }],
    }));
  }

  server.registerResource(
    "component",
    new ResourceTemplate(COMPONENT_URI, {
      list: async () => ({
        resources: COMPONENTS.map((c) => ({
          uri: COMPONENT_URI.replace("{name}", c.name),
          name: c.name,
          title: c.title,
          description: c.description,
          mimeType: "text/markdown",
        })),
      }),
      complete: { name: (value) => COMPONENTS.map((c) => c.name).filter((n) => n.startsWith(value.toLowerCase())) },
    }),
    { title: "Plain component", description: "One component: its props, usage, notes and source.", mimeType: "text/markdown" },
    async (uri, { name }) => {
      const doc = componentMarkdown(String(name));
      if (!doc) throw new ResourceNotFoundError(uri.href, `No component named "${String(name)}".`);
      return { contents: [{ uri: uri.href, mimeType: "text/markdown", text: doc }] };
    },
  );

  /* ---------------------------------------------------------------- */
  /* Prompt                                                             */
  /* ---------------------------------------------------------------- */

  server.registerPrompt(
    PROMPT.name,
    {
      title: PROMPT.title,
      description: PROMPT.description,
      argsSchema: z.object({ task: z.string().min(1).max(2000).describe("What to build. For example: a settings page with a profile form.") }),
    },
    ({ task }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `Build this with the Plain UI kit: ${task}

Work in this order:
1. Call get_design_rules and follow it.
2. Call list_screens and list_blocks to see if a finished screen or block covers it or part of it, then search_components or list_components to pick the rest. Use what the kit has before writing anything new.
3. Call get_screen, get_block or get_component for each part you use, and take the props from what it returns.
4. If a part is not in the project yet, run the command from get_install_command. If components.json has no "@plain" registry, do get_setup_guide first.
5. Write the screen with token classes only. Check it in light and dark.`,
          },
        },
      ],
    }),
  );

  return server;
}
