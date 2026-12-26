/* What scripts/cloudflare.ts writes for the server Cloudflare doesn't have. */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { expect, test } from "vitest";

import { FORWARDED, forwardedPath } from "@/lib/accounts";
import { POST } from "@/app/mcp/route.server";
import { ICONS, ICON_CATEGORIES } from "@/lib/icons";
import nextConfig from "@/next.config";
import { PAGES } from "@/lib/pack-pages";
import { answerFromPack, packOf } from "@/lib/packs";
import { answerPart } from "@/lib/ranges";
import { headers, packPages, redirectLines, shareParts, worker } from "@/scripts/cloudflare";

test("a choice in a redirect is one line each, and a rest of a path is a splat", () => {
  expect(
    redirectLines([
      { source: "/old/:name(a|b)", destination: "/new#x", permanent: true },
      { source: "/sets/:set(x|y)", destination: "/screens/:set", permanent: true },
      { source: "/apps/:path*", destination: "/products", permanent: false },
    ]),
  ).toEqual(["/old/a /new#x 308", "/old/b /new#x 308", "/sets/x /screens/x 308", "/sets/y /screens/y 308", "/apps/* /products 307"]);
});

test("a redirect Cloudflare can't say stops the build", () => {
  expect(() => redirectLines([{ source: "/a/:name", destination: "/b/:name", permanent: true }])).toThrow("/a/:name");
});

test("every redirect of the site can be said", async () => {
  expect(redirectLines(await nextConfig.redirects!()).length).toBeGreaterThan(0);
});

test("a part that every page of a kind has is kept once, and one that differs stays", () => {
  const out = mkdtempSync(join(tmpdir(), "plain-parts-"));
  for (let page = 0; page < 20; page++) {
    const folder = join(out, "products", "app", `page-${page}`);
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, "__next._index.txt"), "the frame");
    writeFileSync(join(folder, "__next.!KGRvY3Mp.txt"), page === 7 ? "another sidebar" : "the sidebar");
    writeFileSync(join(folder, "__next._tree.txt"), "the same by chance");
    writeFileSync(join(folder, "__next.!KGRvY3Mp.products.$d$product.$d$piece.__PAGE__.txt"), "the same by chance");
  }
  mkdirSync(join(out, "docs", "faq"), { recursive: true });
  writeFileSync(join(out, "docs", "faq", "__next._index.txt"), "few pages");
  const rules = shareParts(out);
  expect(rules).toHaveLength(1);
  const [, kept] = /^\/products\/:p0\/:p1\/__next\._index\.txt \/(parts\/\w+\.txt) 200$/.exec(rules[0])!;
  expect(readFileSync(join(out, kept), "utf8")).toBe("the frame");
  expect(readdirSync(join(out, "products", "app", "page-7"))).toHaveLength(3);
  expect(existsSync(join(out, "docs", "faq", "__next._index.txt"))).toBe(true);
});

test("the files of an icon and of a part of a product are answered from a pack as they were", async () => {
  const out = mkdtempSync(join(tmpdir(), "plain-packs-"));
  const files: Record<string, [string, string]> = {
    "icons/bell.html": ["/icons/bell", "text/html; charset=utf-8"],
    "icons/bell.txt": ["/icons/bell.txt", "text/plain; charset=utf-8"],
    "icons/bell.md": ["/icons/bell.md", "text/markdown; charset=utf-8"],
    "icons/bell/__next.!KGRvY3Mp.icons.$d$name.__PAGE__.txt": ["/icons/bell/__next.!KGRvY3Mp.icons.$d$name.__PAGE__.txt", "text/plain; charset=utf-8"],
    "icons/bell/opengraph-image-1a2b3c": ["/icons/bell/opengraph-image-1a2b3c", "image/png"],
    "products/ai-assistant-app/chat-screen.html": ["/products/ai-assistant-app/chat-screen", "text/html; charset=utf-8"],
    "products/ai-assistant-app/chat-screen/__next._tree.txt": ["/products/ai-assistant-app/chat-screen/__next._tree.txt", "text/plain; charset=utf-8"],
    "r/icon-bell.json": ["/r/icon-bell.json", "application/json"],
  };
  mkdirSync(join(out, "icons", "bell"), { recursive: true });
  mkdirSync(join(out, "r"));
  mkdirSync(join(out, "products", "ai-assistant-app", "chat-screen"), { recursive: true });
  for (const file of [...Object.keys(files), "products/ai-assistant-app.html", "products/ai-assistant-app/__next._tree.txt", "r/icon.json", "r/icons.json"]) writeFileSync(join(out, file), `what is in ${file}`);
  await packPages(out, [{ key: "X-Frame-Options", value: "DENY" }]);
  expect(readdirSync(join(out, "r")).sort()).toEqual(["icon.json", "icons.json"]);
  /* The page of a whole product stays a file. */
  expect(existsSync(join(out, "products", "ai-assistant-app.html"))).toBe(true);
  expect(existsSync(join(out, "products", "ai-assistant-app", "__next._tree.txt"))).toBe(true);

  const assets = async (path: string) => (existsSync(join(out, path)) ? new Response(readFileSync(join(out, path))) : new Response(null, { status: 404 }));
  const ask = (path: string, init?: RequestInit) => answerFromPack(new Request(`https://plain.test${path}`, init), assets);
  for (const [file, [path, type]] of Object.entries(files)) {
    const answer = (await ask(path))!;
    expect(await answer.text(), path).toBe(`what is in ${file}`);
    expect(answer.headers.get("Content-Type"), path).toBe(type);
    expect(answer.headers.get("X-Frame-Options"), path).toBe("DENY");
    const packed = (await ask(path, { headers: { "Accept-Encoding": "gzip, br" } }))!;
    expect(packed.headers.get("Content-Encoding"), path).toBe(type === "image/png" ? null : "gzip");
    const again = (await ask(path, { headers: { "If-None-Match": `W/${answer.headers.get("ETag")}` } }))!;
    expect(again.status, path).toBe(304);
  }
  expect((await ask("/icons/bell.md"))!.headers.get("Link")).toMatch(/\/icons\/bell>; rel="canonical"$/);
  expect((await ask("/icons/bell/?style=solid"))!.headers.get("Location")).toBe("/icons/bell?style=solid");
  expect((await ask("/icons/bell", { method: "POST" }))!.status).toBe(405);
  for (const none of ["/icons/nope", "/icons/bell/nope", "/icons/", "/products/ai-assistant-app", "/products/ai-assistant-app/nope", "/products/ai-assistant-app/__next._tree.txt", "/r/icon-nope.json", "/r/icons.json"]) expect(await ask(none), none).toBeUndefined();
});

test("an icon alone in the registry is in a pack, and what all of them share is not", () => {
  expect(packOf("/r/icon-bell.json")).toBe(packOf("/icons/bell"));
  for (const shared of ["/icons", "/r/icon.json", "/r/icons.json", "/r/bell.json"]) expect(packOf(shared)).toBeUndefined();
});

test("Cloudflare runs the Worker for the MCP server, the pages in packs, the videos and what is passed on, and for nothing else", () => {
  const settings = JSON.parse(readFileSync("wrangler.jsonc", "utf8").replace(/^\s*\/\/.*$/gm, ""));
  expect(settings.assets.run_worker_first).toEqual(["/mcp", "/icons/*", "/products/*/*", "/r/icon-*", "/home/*.mp4", "/pro/*.mp4", ...FORWARDED]);
  /* Every folder with a video has its line. */
  for (const { name, parentPath } of readdirSync("public", { recursive: true, withFileTypes: true })) if (name.endsWith(".mp4")) expect(["public/home", "public/pro"]).toContain(parentPath);
});

test("a video is sent in the parts a browser asks for", async () => {
  const assets = async () => new Response("0123456789", { headers: { "Content-Type": "video/mp4", ETag: '"now"' } });
  const ask = (headers: HeadersInit, method = "GET") => answerPart(new Request("https://plain.test/home/film.mp4", { method, headers }), assets);
  for (const [range, part, says] of [
    ["bytes=0-1", "01", "bytes 0-1/10"],
    ["bytes=4-", "456789", "bytes 4-9/10"],
    ["bytes=8-99", "89", "bytes 8-9/10"],
    ["bytes=-3", "789", "bytes 7-9/10"],
    ["bytes=-99", "0123456789", "bytes 0-9/10"],
  ]) {
    const answer = await ask({ Range: range });
    expect(answer.status, range).toBe(206);
    expect(answer.headers.get("Content-Range"), range).toBe(says);
    expect(answer.headers.get("Content-Type"), range).toBe("video/mp4");
    expect(await answer.text(), range).toBe(part);
  }
  for (const range of ["bytes=10-", "bytes=-0"]) {
    const answer = await ask({ Range: range });
    expect(answer.status, range).toBe(416);
    expect(answer.headers.get("Content-Range"), range).toBe("bytes */10");
  }
  /* What is not one part of the file is answered with all of it. */
  for (const headers of [{}, { Range: "bytes=5-2" }, { Range: "bytes=0-1,4-5" }, { Range: "bytes=-" }, { Range: "lines=1-2" }, { Range: "bytes=0-1", "If-Range": '"old"' }] as HeadersInit[]) {
    const answer = await ask(headers);
    expect(answer.status).toBe(200);
    expect(await answer.text()).toBe("0123456789");
  }
  expect((await ask({ Range: "bytes=0-1", "If-Range": '"now"' })).status).toBe(206);
  expect((await ask({ Range: "bytes=0-1" }, "HEAD")).status).toBe(200);
});

test("the account server gets its own addresses, and the site keeps the rest", () => {
  expect(forwardedPath("/api/account/saved/blocks/board")).toBe("/api/account/saved/blocks/board");
  expect(forwardedPath("/pro/r/some-app.json")).toBe("/r/some-app.json");
  for (const ours of ["/api/library", "/api/markdown/button", "/pro", "/pro/picture.avif", "/api/accounts"]) expect(forwardedPath(ours)).toBeUndefined();
});

test("a browser keeps every folder of pictures for a day, on both hosts", async () => {
  const folders = readdirSync("public", { withFileTypes: true }).filter((entry) => entry.isDirectory() && readdirSync(join("public", entry.name)).some((name) => /\.(avif|webp|jpg|png)$/.test(name)));
  const rule = (await nextConfig.headers!()).find(({ headers }) => headers.some(({ key }) => key === "Cache-Control"))!;
  const kept = new RegExp(`^${rule.source.replace(/:\w+\(/g, "(")}$`);
  const cloudflare = headers([], []);
  expect(folders.map(({ name }) => name)).toContain("thumbs");
  for (const { name } of folders) {
    expect(`/${name}/some-page-dark.avif`).toMatch(kept);
    expect(cloudflare).toContain(`/${name}/*\n  Cache-Control: ${rule.headers[0].value}`);
  }
});

test("the Worker starts without the code of the icons and what Pro holds, and answers the same", async () => {
  const to = mkdtempSync(join(tmpdir(), "plain-worker-"));
  const inside = await worker(to);
  expect(inside.filter((file) => /^(components\/icons\/(?!icon)|components\/docs\/icon-drawings|content\/pro\/)/.test(file))).toEqual([]);

  const built = (await import(/* @vite-ignore */ pathToFileURL(join(to, "worker.js")).href)).default;
  const ask = (name: string) =>
    new Request("https://plain.test/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "get_icon", arguments: { name } } }),
    });
  for (const { id } of ICON_CATEGORIES) {
    const { name } = ICONS.find((icon) => icon.category === id)!;
    const answer = await (await built.fetch(ask(name), {})).text();
    expect(answer, name).toContain("<svg");
    expect(answer, name).toBe(await (await POST(ask(name))).text());
  }

  /* The list of pages is finished too, so the last one is still found in its pack. */
  const asked: string[] = [];
  const ASSETS = { fetch: async (request: Request) => (asked.push(new URL(request.url).pathname), new Response(null, { status: 404 })) };
  await expect(built.fetch(new Request(`https://plain.test${PAGES.at(-1)}`), { ASSETS })).rejects.toThrow("404");
  expect(asked).toEqual([packOf(PAGES.at(-1)!)]);
}, 60_000);
