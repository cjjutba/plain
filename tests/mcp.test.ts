/*
 * Contract tests for the MCP server at /mcp. They call the route handler in
 * app/mcp/route.server.ts with real HTTP requests, the way a client does, and check
 * what clients depend on: the tool list and its schemas, the docs in
 * lib/mcp-tools.ts, the answers for known and unknown names, the resources
 * and the prompt.
 *
 * A change to a tool's arguments or output changes the snapshot. Check that
 * it is meant, then run pnpm test -u.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { CLIENT_CAPABILITIES_META_KEY, CLIENT_INFO_META_KEY, PROTOCOL_VERSION_META_KEY } from "@modelcontextprotocol/server";
import { describe, expect, test } from "vitest";

import { GET, OPTIONS, POST } from "@/app/mcp/route.server";
import { SOURCE_LIMIT } from "@/lib/agent";
import { COMPONENTS } from "@/lib/catalog";
import { ICONS, ICON_STYLES } from "@/lib/icons";
import { MCP_CLIENTS } from "@/lib/mcp-clients";
import { JSON_TOOLS, PROMPT, RESOURCES, TOOLS } from "@/lib/mcp-tools";
import { SCREENS } from "@/lib/screens";
import { KIT_VERSION, MCP_URL, SITE_URL } from "@/lib/site";

const PROTOCOL = "2025-06-18";
const MODERN = "2026-07-28";
const URL_ = "http://localhost/mcp";

type Json = Record<string, unknown>;
type Content = { type: string; text: string };
type ToolResult = { content: Content[]; structuredContent?: Json; isError?: boolean };
type Tool = { name: string; title: string; description: string; inputSchema: Json; outputSchema?: Json; annotations: Json };

let nextId = 0;

/* One JSON-RPC request over Streamable HTTP. The answer comes as JSON or as one SSE message. */
async function rpc(method: string, params?: unknown) {
  const id = ++nextId;
  const response = await POST(
    new Request(URL_, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": PROTOCOL },
      body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
    }),
  );
  expect(response.status).toBe(200);
  const body = await response.text();
  const json = response.headers.get("content-type")?.includes("text/event-stream")
    ? body
        .split("\n")
        .filter((line) => line.startsWith("data: "))
        .map((line) => line.slice(6))
        .join("")
    : body;
  const message = JSON.parse(json) as { id: number; result?: unknown; error?: { code: number; message: string } };
  expect(message.id).toBe(id);
  return message;
}

async function result<T>(method: string, params?: unknown) {
  const message = await rpc(method, params);
  expect(message.error).toBeUndefined();
  return message.result as T;
}

const call = (name: string, args: Json = {}) => result<ToolResult>("tools/call", { name, arguments: args });
const textOf = (r: ToolResult) => r.content.map((c) => c.text).join("\n");

async function ok(name: string, args: Json = {}) {
  const r = await call(name, args);
  expect(r.isError, textOf(r)).toBeFalsy();
  expect(textOf(r).length).toBeGreaterThan(0);
  return r;
}

async function failed(name: string, args: Json = {}) {
  const r = await call(name, args);
  expect(r.isError).toBe(true);
  return textOf(r);
}

/* The schema without the prose, so the snapshot changes only when the contract does. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => key !== "description" && key !== "$schema")
        .map(([key, v]) => [key, shape(v)]),
    );
  return value;
}

describe("transport", () => {
  test("initialize names the server and what it offers", async () => {
    const init = await result<{ protocolVersion: string; serverInfo: Json; capabilities: Json; instructions: string }>("initialize", {
      protocolVersion: PROTOCOL,
      capabilities: {},
      clientInfo: { name: "plain-tests", version: "1.0.0" },
    });
    expect(init.protocolVersion).toBe(PROTOCOL);
    expect(init.serverInfo).toMatchObject({ name: "plain", title: "Plain", version: KIT_VERSION, websiteUrl: SITE_URL });
    expect(Object.keys(init.capabilities)).toEqual(expect.arrayContaining(["tools", "resources", "prompts"]));

    const named = new Set(init.instructions.match(/\b(?:list|search|get)_[a-z_]+\b/g));
    expect(named.size).toBeGreaterThan(0);
    for (const name of named) expect(TOOLS.map((t) => t.name), `instructions name ${name}`).toContain(name);
  });

  test("answers any origin, and preflight", async () => {
    const response = await POST(
      new Request(URL_, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": PROTOCOL, origin: "https://example.com" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping" }),
      }),
    );
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    expect(response.headers.get("access-control-expose-headers")).toContain("Mcp-Session-Id");

    const preflight = OPTIONS();
    expect(preflight.status).toBe(204);
    expect(preflight.headers.get("access-control-allow-origin")).toBe("*");
    expect(preflight.headers.get("access-control-allow-methods")).toContain("POST");
  });

  test("sends a browser to the setup page", async () => {
    const response = await GET(new Request(URL_, { headers: { accept: "text/html" } }));
    expect(response.status).toBe(302);
    expect(new URL(response.headers.get("location")!).pathname).toBe("/docs/mcp");
  });

  test("never announces list changes, because the catalog is fixed", async () => {
    const init = await result<{ capabilities: Record<string, { listChanged?: boolean }> }>("initialize", {
      protocolVersion: PROTOCOL,
      capabilities: {},
      clientInfo: { name: "plain-tests", version: "1.0.0" },
    });
    for (const kind of ["tools", "resources", "prompts"]) expect(init.capabilities[kind]?.listChanged, kind).toBe(false);
  });

  test("subscriptions/listen answers at once instead of holding a stream open", async () => {
    const started = Date.now();
    const response = await POST(
      new Request(URL_, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": MODERN, "mcp-method": "subscriptions/listen" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "subscriptions/listen",
          params: {
            notifications: { toolsListChanged: true, resourcesListChanged: true, promptsListChanged: true },
            _meta: {
              [PROTOCOL_VERSION_META_KEY]: MODERN,
              [CLIENT_INFO_META_KEY]: { name: "plain-tests", version: "1.0.0" },
              [CLIENT_CAPABILITIES_META_KEY]: {},
            },
          },
        }),
      }),
    );
    expect(response.status).toBe(200);
    const messages = (await response.text())
      .split("\n")
      .filter((line) => line.startsWith("data: "))
      .map((line) => JSON.parse(line.slice(6)) as Json);
    expect(Date.now() - started).toBeLessThan(2000);
    expect(messages[0]).toMatchObject({ method: "notifications/subscriptions/acknowledged", params: { notifications: {} } });
    expect(messages.at(-1)).toMatchObject({ id: 1, result: { resultType: "complete" } });
  });

  test("rejects a batch", async () => {
    const response = await POST(
      new Request(URL_, {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": PROTOCOL },
        body: JSON.stringify([
          { jsonrpc: "2.0", id: 1, method: "ping" },
          { jsonrpc: "2.0", id: 2, method: "tools/list" },
        ]),
      }),
    );
    expect(response.status).toBe(400);
    expect(response.headers.get("access-control-allow-origin")).toBe("*");
    expect(await response.json()).toMatchObject({ jsonrpc: "2.0", id: null, error: { code: -32600 } });
  });

  test("rejects a body over 64 KB, and takes one just under it", async () => {
    const send = (size: number) => {
      const body = JSON.stringify({ jsonrpc: "2.0", id: 1, method: "ping", params: { _meta: { pad: "" } } });
      return POST(
        new Request(URL_, {
          method: "POST",
          headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": PROTOCOL },
          body: body.replace('"pad":""', `"pad":"${"x".repeat(size - body.length)}"`),
        }),
      );
    };
    const large = await send(64 * 1024 + 1);
    expect(large.status).toBe(413);
    expect(await large.json()).toMatchObject({ jsonrpc: "2.0", error: { code: -32000 } });
    expect((await send(64 * 1024)).status).toBe(200);
  });

  test("rejects an unknown method and an unknown tool", async () => {
    expect((await rpc("nope/method")).error?.code).toBe(-32601);
    const unknownTool = await rpc("tools/call", { name: "nope_tool", arguments: {} });
    const failedCall = unknownTool.error ?? ((unknownTool.result as ToolResult | undefined)?.isError ? {} : undefined);
    expect(failedCall).toBeDefined();
  });
});

describe("tools/list", () => {
  test("lists the tools in lib/mcp-tools.ts, in order, with their titles and descriptions", async () => {
    const { tools } = await result<{ tools: Tool[] }>("tools/list");
    expect(tools.map((t) => t.name)).toEqual(TOOLS.map((t) => t.name));
    for (const doc of TOOLS) {
      const tool = tools.find((t) => t.name === doc.name)!;
      expect(tool.title).toBe(doc.title);
      expect(tool.description).toBe(doc.description);
    }
  });

  test("every tool is read only", async () => {
    const { tools } = await result<{ tools: Tool[] }>("tools/list");
    for (const tool of tools)
      expect(tool.annotations, tool.name).toMatchObject({ readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false });
  });

  test("the arguments the docs page lists match each input schema", async () => {
    const { tools } = await result<{ tools: Tool[] }>("tools/list");
    for (const doc of TOOLS) {
      const schema = tools.find((t) => t.name === doc.name)!.inputSchema as { type: string; properties?: Json; required?: string[] };
      expect(schema.type, doc.name).toBe("object");
      const args = doc.args as readonly (readonly [string, string, string])[];
      expect(Object.keys(schema.properties ?? {}), doc.name).toEqual(args.map(([name]) => name));
      const required = args.filter(([, , text]) => !text.startsWith("Optional.")).map(([name]) => name);
      expect([...(schema.required ?? [])].sort(), doc.name).toEqual(required.sort());
    }
  });

  test("the tools the docs page says return JSON are the ones with an output schema", async () => {
    const { tools } = await result<{ tools: Tool[] }>("tools/list");
    expect(tools.filter((t) => t.outputSchema).map((t) => t.name)).toEqual([...JSON_TOOLS]);
  });

  test("schemas match the snapshot", async () => {
    const { tools } = await result<{ tools: Tool[] }>("tools/list");
    expect(tools.map(({ name, inputSchema, outputSchema }) => ({ name, inputSchema: shape(inputSchema), outputSchema: shape(outputSchema) }))).toMatchSnapshot();
  });
});

describe("components", () => {
  test("list_components returns the whole catalog, or one category", async () => {
    const all = await ok("list_components");
    expect(all.structuredContent).toMatchObject({ count: COMPONENTS.length });
    expect((all.structuredContent!.components as Json[]).map((c) => c.name)).toEqual(COMPONENTS.map((c) => c.name));

    const forms = await ok("list_components", { category: "forms" });
    const listed = forms.structuredContent!.components as Json[];
    expect(listed.length).toBe(COMPONENTS.filter((c) => c.category === "forms").length);
    expect(listed.every((c) => c.category === "forms")).toBe(true);
  });

  const search = async (query: string, limit?: number) => (await ok("search_components", { query, ...(limit && { limit }) })).structuredContent! as { query: string; count: number; items: { name: string; kind: string }[] };

  test("search_components knows other names", async () => {
    const r = await search("modal", 3);
    expect(r.items[0]).toMatchObject({ name: "dialog", kind: "component" });
    expect(r.items.length).toBeLessThanOrEqual(3);
    expect(r).toMatchObject({ query: "modal", count: r.items.length });
  });

  test.each([
    ["sign in", "pill-auth-screen", "screen"],
    ["login page", "pill-auth-screen", "screen"],
    ["kanban board", "wallpaper-board-screen", "screen"],
    ["typing indicator", "plum-chat-screen", "screen"],
    ["chart", "violet-analytics-screen", "screen"],
    ["dashboard", "stat", "component"],
    ["not found", "empty-state", "component"],
    ["trash icon", "icon-trash", "icon"],
    ["toast message", "toast", "component"],
    ["status badge", "badge", "component"],
    ["uploading", "file-upload", "component"],
    ["expandable", "accordion", "component"],
    ["pop up", "popover", "component"],
    ["message input", "composer", "component"],
    ["load more", "pagination", "component"],
    ["scheduling", "date-picker", "component"],
    ["email input", "input", "component"],
    ["an email input", "input", "component"],
    ["email input component", "input", "component"],
    ["the password input component", "input", "component"],
    ["sign up form with email input and password input", "pill-auth-screen", "screen"],
    ["file picker", "file-upload", "component"],
    ["gear", "icon-settings", "icon"],
    ["bin", "icon-trash", "icon"],
  ])("search_components finds what the kit already ships for %s", async (query, name, kind) => {
    expect((await search(query)).items[0]).toMatchObject({ name, kind });
  });

  test("search_components adds what an everyday word also means", async () => {
    const names = async (query: string) => (await search(query)).items.map((i) => i.name);
    expect((await names("status")).slice(0, 3)).toContain("badge");
    expect(await names("logout")).toContain("icon-log-out");
  });

  test("search_components matches whole words", async () => {
    for (const [query, wrong] of [
      ["shipping", "input-otp"],
      ["update profile", "date-picker"],
      ["orange color", "slider"],
      ["stage", "badge"],
      ["feedback form", "timeline"],
    ])
      expect((await call("search_components", { query })).structuredContent!.items, query).not.toContainEqual(expect.objectContaining({ name: wrong }));
  });

  test("search_components validates its input", async () => {
    expect(await failed("search_components", { query: "" })).toMatch(/query/);
    expect(await failed("search_components", { query: "x", limit: 26 })).toMatch(/limit/);
  });

  test("get_component returns the guide and the source", async () => {
    const source = readFileSync(join(process.cwd(), "components/ui/button.tsx"), "utf8");
    const text = textOf(await ok("get_component", { name: "button" }));
    expect(text).toMatch(/^# Button/);
    expect(text).toContain("@plain/button");
    expect(text).toContain(`${SITE_URL}/components/button`);
    expect(text).toContain(source.trim());

    const short = textOf(await ok("get_component", { name: "@plain/button", include_source: false }));
    expect(short).toMatch(/^# Button/);
    expect(short).not.toContain(source.trim());
  });

  test("get_component points screens to their tool, and suggests names", async () => {
    expect(await failed("get_component", { name: "meadow-home-screen" })).toContain("get_screen");
    expect(await failed("get_component", { name: "nope" })).toContain('Nothing in Plain is named "nope"');
    expect(await failed("get_component", { name: "modal" })).toMatch(/Did you mean .*dialog/);
    expect(await failed("get_component", { name: "kanban" })).toMatch(/Did you mean .*\(screen\)/);
    expect(await failed("get_component", { name: "tokens" })).toContain("get_tokens");
  });

  test("get_component gives every file a component ships, and what the screens share", async () => {
    const button = textOf(await ok("get_component", { name: "button" }));
    for (const file of ["button", "ripple"]) {
      expect(button).toContain(`components/ui/${file}.tsx`);
      expect(button).toContain(readFileSync(join(process.cwd(), `components/ui/${file}.tsx`), "utf8").trim());
    }
    expect(textOf(await ok("get_component", { name: "block-utils" }))).toContain(readFileSync(join(process.cwd(), "lib/block-utils.ts"), "utf8").trim());
    expect(textOf(await ok("get_component", { name: "provider-buttons" }))).toContain(readFileSync(join(process.cwd(), "components/blocks/provider-buttons.tsx"), "utf8").trim());
  });

  test("every component in the catalog has a page", async () => {
    for (const { name, title } of COMPONENTS) expect(textOf(await ok("get_component", { name, include_source: false }))).toContain(`# ${title}`);
  });
});

describe("screens", () => {
  test("list_screens and get_screen", async () => {
    const list = await ok("list_screens");
    expect(list.structuredContent).toMatchObject({ count: SCREENS.length });
    expect((list.structuredContent!.screens as Json[]).map((s) => s.name)).toEqual(SCREENS.map((s) => s.name));

    const source = readFileSync(join(process.cwd(), "components/screens/meadow-home-screen.tsx"), "utf8");
    expect(textOf(await ok("get_screen", { name: "meadow-home-screen", include_source: true }))).toContain(source.trim());
    expect(await failed("get_screen", { name: "nope" })).toContain('No screen named "nope"');
  });

  /* An agent reads and pays for the whole answer, and some cut a long one. */
  test("a source comes along when it is short, and the answer says how to get a long one", async () => {
    const parts = [...SCREENS.map(({ name }) => ["get_screen", "screens", name]), ...COMPONENTS.map(({ name }) => ["get_component", "components", name])];
    const seen = { short: 0, long: 0 };
    for (const [tool, folder, name] of parts) {
      const page = textOf(await ok(tool, { name }));
      const whole = textOf(await ok(tool, { name, include_source: true }));
      const without = textOf(await ok(tool, { name, include_source: false }));
      const size = whole.length - without.length;
      expect(whole, name).toContain("## Source");
      expect(without, name).not.toContain("## Source");
      if (size < SOURCE_LIMIT) {
        seen.short++;
        expect(page, name).toBe(whole);
      } else {
        seen.long++;
        expect(page.length - without.length, name).toBeLessThan(1000);
        for (const way of [`@plain/${name}`, "`include_source: true`", `${SITE_URL}/${folder}/${name}.md`]) expect(page, name).toContain(way);
      }
    }
    expect(seen.short).toBeGreaterThan(0);
    expect(seen.long).toBeGreaterThan(0);
  });

  test("the tools name the size a source is left out at", () => {
    for (const tool of TOOLS.filter((t) => t.name === "get_screen" || t.name === "get_component"))
      expect(JSON.stringify(tool.args)).toContain(`over ${SOURCE_LIMIT / 1000} KB`);
  });
});

describe("icons", () => {
  test("search_icons lists every icon, finds by meaning and filters by category", async () => {
    const all = await ok("search_icons");
    expect(all.structuredContent).toMatchObject({ count: ICONS.length });

    const bin = await ok("search_icons", { query: "bin" });
    expect(bin.structuredContent!.icons).toContainEqual(expect.objectContaining({ name: "trash", component: "TrashIcon", item: "icon-trash" }));

    const arrows = await ok("search_icons", { category: "arrows" });
    const listed = arrows.structuredContent!.icons as Json[];
    expect(listed.length).toBe(ICONS.filter((i) => i.category === "arrows").length);
    expect(listed.every((i) => i.category === "arrows")).toBe(true);
  });

  test("get_icon takes any form of the name", async () => {
    for (const name of ["bell", "icon-bell", "@plain/icon-bell"]) {
      const text = textOf(await ok("get_icon", { name }));
      expect(text).toContain("BellIcon");
      expect(text).toContain("@plain/icon-bell");
      for (const style of ICON_STYLES) expect(text).toContain(`${style.label}\n\n\`\`\`svg\n<svg`);
    }
    expect(await failed("get_icon", { name: "nope" })).toContain('No icon named "nope"');
  });
});

describe("get_install_command", () => {
  test("follows the parts a component brings", async () => {
    const r = await ok("get_install_command", { names: ["dialog"] });
    expect(r.structuredContent!.command).toBe("npx shadcn@latest add @plain/dialog");
    expect(r.structuredContent!.files).toEqual(expect.arrayContaining(["components/ui/dialog.tsx", "components/ui/button.tsx", "components/ui/ripple.tsx", "components/icons/x.tsx", "styles/plain.css"]));
    expect(r.structuredContent!.packages).toContain("radix-ui");
    expect(r.structuredContent!.items).toEqual(expect.arrayContaining(["dialog", "button"]));
    /* Names in the data, the range the CLI asks for in the text. */
    expect(textOf(r)).toContain("`radix-ui@^1`");
    expect(textOf(r)).toContain("Skipped");
  });

  test("lists every file each item in the registry writes", async () => {
    const { items } = JSON.parse(readFileSync(join(process.cwd(), "registry.json"), "utf8")) as { items: { name: string; files?: { path: string }[] }[] };
    for (const item of items.filter((i) => !i.name.startsWith("icon-"))) {
      const files = (await ok("get_install_command", { names: [item.name] })).structuredContent!.files as string[];
      for (const { path } of item.files ?? []) expect(files, item.name).toContain(path === "registry/plain/tokens.css" ? "styles/plain.css" : path);
      expect(files.every((f) => !/^[@~]/.test(f)), item.name).toBe(true);
    }
  });

  test("takes the tokens on their own", async () => {
    const r = await ok("get_install_command", { names: ["tokens"], package_manager: "pnpm" });
    expect(r.structuredContent).toEqual({ command: "pnpm dlx shadcn@latest add @plain/tokens", files: ["styles/plain.css"], packages: [], items: ["tokens"] });
  });

  test("takes an icon by its bare name and another package manager", async () => {
    const r = await ok("get_install_command", { names: ["bell"], package_manager: "npm" });
    expect(r.structuredContent).toEqual({
      command: "npx shadcn@latest add @plain/icon-bell",
      files: ["components/icons/bell.tsx", "components/icons/icon.tsx", "components/icons/icon-frame.tsx", "components/icons/icon-motion.ts", "components/icons/icon-styles.tsx"],
      packages: [],
      items: ["icon-bell", "icon"],
    });
  });

  test("installs several items in one command", async () => {
    const r = await ok("get_install_command", { names: ["select", "provider-buttons", "meadow-home-screen"], package_manager: "bun" });
    const command = r.structuredContent!.command as string;
    for (const name of ["select", "provider-buttons", "meadow-home-screen"]) expect(command).toContain(`@plain/${name}`);
    expect(r.structuredContent!.files).toContain("components/screens/meadow-home-screen.tsx");
  });

  test("rejects unknown names and empty lists", async () => {
    expect(await failed("get_install_command", { names: ["nope"] })).toContain('Nothing in Plain is named "nope"');
    expect(await failed("get_install_command", { names: [] })).toMatch(/names/);
  });
});

describe("guides", () => {
  test("get_setup_guide, get_design_rules and get_tokens answer", async () => {
    await ok("get_setup_guide");
    await ok("get_design_rules");
    const tokens = readFileSync(join(process.cwd(), "registry/plain/tokens.css"), "utf8");
    expect(textOf(await ok("get_tokens"))).not.toContain(tokens.trim());
    expect(textOf(await ok("get_tokens", { include_css: true }))).toContain(tokens.trim());
  });

  test("get_tokens lists every variable a person can set, each with its own note", async () => {
    const text = textOf(await ok("get_tokens"));
    const css = readFileSync(join(process.cwd(), "registry/plain/tokens.css"), "utf8");
    /* The derived block at the end is shadcn's names, which the text mentions as a group. */
    const own = css.slice(0, css.indexOf("/* derived tokens"));
    for (const [, name] of own.matchAll(/^\s*(--[\w-]+):/gm)) expect(text, name).toContain(`| \`${name}\` |`);
    const row = (name: string) => text.split("\n").find((l) => l.startsWith(`| \`${name}\` |`))!;
    expect(row("--elev-raised")).toMatch(/sidebar item/);
    expect(row("--card-radius")).toContain("rounded-(--card-radius)");
    expect(row("--radius")).toContain("10px");
    expect(row("--control")).toContain("28px");
  });

  test("the setup guide has every step, and the rules match the token file", async () => {
    const setup = textOf(await ok("get_setup_guide"));
    expect(setup).toContain(`registry add "@plain=${SITE_URL}/r/{name}.json"`);
    expect(setup).toContain("../../styles/plain.css");
    expect(setup).toContain("--font-sans");
    expect(setup).toContain("--dry-run");

    const rules = textOf(await ok("get_design_rules"));
    const css = readFileSync(join(process.cwd(), "registry/plain/tokens.css"), "utf8");
    for (const [, name] of rules.matchAll(/`(focus-[a-z-]+)`/g)) expect(css, name).toContain(`@utility ${name} {`);
    expect(rules).toContain("shadow-pop");
  });
});

describe("resources and prompt", () => {
  test("lists the fixed resources and one per component", async () => {
    const { resources } = await result<{ resources: Json[] }>("resources/list");
    const uris = resources.map((r) => r.uri);
    for (const r of RESOURCES) expect(uris).toContain(r.uri);
    for (const c of COMPONENTS) expect(uris).toContain(`plain://components/${c.name}`);

    const { resourceTemplates } = await result<{ resourceTemplates: Json[] }>("resources/templates/list");
    expect(resourceTemplates.map((t) => t.uriTemplate)).toContain("plain://components/{name}");
  });

  test("reads every fixed resource and a component", async () => {
    for (const { uri } of [...RESOURCES, { uri: "plain://components/button" }]) {
      const { contents } = await result<{ contents: { uri: string; mimeType: string; text: string }[] }>("resources/read", { uri });
      expect(contents[0]).toMatchObject({ uri, mimeType: "text/markdown" });
      expect(contents[0].text.length).toBeGreaterThan(0);
    }
    /* The protocol's "not found", not an internal error. */
    expect((await rpc("resources/read", { uri: "plain://components/nope" })).error).toMatchObject({ message: expect.stringContaining("nope") });
    expect((await rpc("resources/read", { uri: "plain://components/nope" })).error!.code).not.toBe(-32603);
  });

  test("the prompt takes a task", async () => {
    const { prompts } = await result<{ prompts: Json[] }>("prompts/list");
    expect(prompts).toContainEqual(expect.objectContaining({ name: PROMPT.name, title: PROMPT.title }));

    const prompt = await result<{ messages: { role: string; content: Content }[] }>("prompts/get", { name: PROMPT.name, arguments: { task: "a settings page" } });
    expect(prompt.messages[0].role).toBe("user");
    expect(prompt.messages[0].content.text).toContain("Build this with the Plain UI kit: a settings page");
  });
});

/* lib/mcp-clients.ts: the setup the docs page and the component dialog print for each client. */
describe("client setup", () => {
  const urlsIn = (text: string) => text.match(/https?:\/\/[^\s'"\\]+/g) ?? [];

  test("every client is well formed", () => {
    expect(new Set(MCP_CLIENTS.map((c) => c.id)).size).toBe(MCP_CLIENTS.length);
    expect(new Set(MCP_CLIENTS.map((c) => c.label)).size).toBe(MCP_CLIENTS.length);
    for (const c of MCP_CLIENTS) {
      expect(c.id, c.label).toMatch(/^[a-z][a-z-]*$/);
      expect(c.label.trim().length, c.id).toBeGreaterThan(0);
      expect(c.text, c.id).toMatch(/^[A-Z].*\.$/);
      expect(c.text, `${c.id} uses no em or en dash`).not.toMatch(/[\u2013\u2014]/);
      expect(c.blocks.length, c.id).toBeGreaterThan(0);
      expect(new Set(c.blocks.map((b) => b.name)).size, c.id).toBe(c.blocks.length);
      expect(new URL(c.docs).protocol, c.id).toBe("https:");
    }
  });

  test("every snippet points at the site's MCP URL and no other", () => {
    for (const c of MCP_CLIENTS) {
      for (const b of c.blocks) {
        expect(b.code, `${c.id} ${b.name}`).toContain(MCP_URL);
        for (const url of urlsIn(b.code)) expect(url, `${c.id} ${b.name}`).toBe(MCP_URL);
      }
    }
  });

  test("every JSON snippet parses and names the server plain", () => {
    for (const c of MCP_CLIENTS) {
      for (const b of c.blocks.filter((b) => b.name.endsWith(".json"))) {
        const config = JSON.parse(b.code) as { mcpServers?: Json; servers?: Json };
        expect(Object.keys(config.mcpServers ?? config.servers ?? {}), `${c.id} ${b.name}`).toEqual(["plain"]);
      }
      for (const b of c.blocks.filter((b) => b.name === "terminal")) expect(b.code, c.id).toMatch(/\bplain\b/);
    }
  });

  test("the VS Code command and the Codex config are valid", () => {
    const vscode = MCP_CLIENTS.find((c) => c.id === "vscode")!.blocks.find((b) => b.name === "terminal")!.code;
    expect(JSON.parse(vscode.match(/^code --add-mcp '(.*)'$/)![1])).toEqual({ name: "plain", type: "http", url: MCP_URL });

    const codex = MCP_CLIENTS.find((c) => c.id === "codex")!.blocks.find((b) => b.name.endsWith(".toml"))!.code;
    expect(codex).toBe(`[mcp_servers.plain]\nurl = "${MCP_URL}"`);
  });

  test("the one-click links add the site's MCP URL", () => {
    const linked = MCP_CLIENTS.filter((c) => c.link);
    expect(linked.map((c) => c.id).sort()).toEqual(["chatgpt", "claude", "grok-build"]);

    const grok = new URL(MCP_CLIENTS.find((c) => c.id === "grok-build")!.link!.href);
    expect(`${grok.protocol}//${grok.host}${grok.pathname}`).toBe("cursor://anysphere.cursor-deeplink/mcp/install");
    expect(grok.searchParams.get("name")).toBe("plain");
    expect(JSON.parse(atob(grok.searchParams.get("config")!))).toEqual({ url: MCP_URL });

    const claude = new URL(MCP_CLIENTS.find((c) => c.id === "claude")!.link!.href);
    expect(claude.origin + claude.pathname).toBe("https://claude.ai/customize/connectors");
    expect(claude.searchParams.get("modal")).toBe("add-custom-connector");
    expect(claude.searchParams.get("connectorUrl")).toBe(MCP_URL);

    expect(MCP_CLIENTS.find((c) => c.id === "chatgpt")!.link!.href).toBe("https://chatgpt.com/plugins");
  });
});
