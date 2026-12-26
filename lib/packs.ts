/*
 * The files of the pages there are thousands of, on Cloudflare, where a site has at most
 * 20,000 files. An icon makes seven: its page, the page's data in three parts, its picture for
 * shared links, its markdown and its registry file. A flow, a screen or a part of a product makes
 * four. So scripts/cloudflare.ts puts those of eight pages into one pack, and the Worker takes the
 * one asked for out of it.
 *
 * A pack is the length of its list in four bytes, the list as JSON, then every file
 * one after another. Text is in there gzipped, ready to send.
 */
import { ICONS } from "@/lib/icons";
import { PRO_PRODUCTS, piecesOf } from "@/lib/pro";

/** More pages in a pack is fewer files, but more to read for every request. */
const PAGES_IN_PACK = 8;

/** One file in a pack: where it starts after the list, how long it is, and what it is sent with. */
type Packed = { at: number; size: number; gzip: boolean; headers: Record<string, string> };
type PackList = Record<string, Packed>;

const PAGES = [...ICONS.map(({ name }) => `/icons/${name}`), ...PRO_PRODUCTS.flatMap((product) => piecesOf(product).map(({ slug }) => `/products/${product.slug}/${slug}`))];
const PLACES = new Map(PAGES.map((page, at) => [page, Math.floor(at / PAGES_IN_PACK)]));

/** `/icons/bell`, everything under it, `/icons/bell.md` and `/r/icon-bell.json` are in the pack of the bell. A page of a product has the same, but no markdown and nothing in the registry. */
export function packOf(path: string) {
  const icon = /^\/r\/icon-([a-z0-9-]+)\.json$/.exec(path)?.[1];
  const page = icon ? `/icons/${icon}` : /^(\/icons\/[a-z0-9-]+|\/products\/[a-z0-9-]+\/[a-z0-9-]+)(?:[./]|$)/.exec(path)?.[1];
  const place = PLACES.get(page ?? "");
  return place === undefined ? undefined : `/packs/${place}`;
}

export function writePack(files: { path: string; bytes: Uint8Array; gzip: boolean; headers: Record<string, string> }[]) {
  const list: PackList = {};
  let at = 0;
  for (const { path, bytes, gzip, headers } of files) {
    list[path] = { at, size: bytes.length, gzip, headers };
    at += bytes.length;
  }
  const head = new TextEncoder().encode(JSON.stringify(list));
  const pack = new Uint8Array(4 + head.length + at);
  new DataView(pack.buffer).setUint32(0, head.length);
  pack.set(head, 4);
  for (const { path, bytes } of files) pack.set(bytes, 4 + head.length + list[path].at);
  return pack;
}

/** One file out of a pack, by its address. */
export function readPack(pack: ArrayBuffer, path: string) {
  const start = 4 + new DataView(pack).getUint32(0);
  const list: PackList = JSON.parse(new TextDecoder().decode(new Uint8Array(pack, 4, start - 4)));
  if (!Object.hasOwn(list, path)) return undefined;
  const { at, size, gzip, headers } = list[path];
  return { bytes: new Uint8Array(pack, start + at, size), gzip, headers };
}

/** Answers for an address in a pack. `assets` reads the files of the site. Anything else is `undefined`. */
export async function answerFromPack(request: Request, assets: (path: string) => Promise<Response>): Promise<Response | undefined> {
  const url = new URL(request.url);
  const path = url.pathname.replaceAll("%21", "!").replaceAll("%24", "$");
  /* The same as for every other page: one address, with no slash and no ending. */
  const plain = path.replace(/(?:\.html|\/)$/, "");
  const at = packOf(plain);
  if (!at) return undefined;
  if (request.method !== "GET" && request.method !== "HEAD") return new Response(null, { status: 405, headers: { Allow: "GET, HEAD" } });
  const pack = await assets(at);
  if (!pack.ok) throw new Error(`${at} answered ${pack.status}`);
  const file = readPack(await pack.arrayBuffer(), plain);
  if (!file) return undefined;
  if (plain !== path) return new Response(null, { status: 307, headers: { Location: plain + url.search } });
  const headers = new Headers(file.headers);
  const known = request.headers.get("if-none-match")?.split(",").map((tag) => tag.trim().replace(/^W\//, ""));
  if (known?.includes(file.headers.ETag)) return new Response(null, { status: 304, headers });
  if (request.method === "HEAD") return new Response(null, { headers });
  if (!file.gzip) return new Response(file.bytes, { headers });
  /* Cloudflare writes its own Accept-Encoding, and keeps what the caller sent next to it. */
  const takes = (request as { cf?: { clientAcceptEncoding?: string } }).cf?.clientAcceptEncoding ?? request.headers.get("accept-encoding");
  if (!takes?.includes("gzip")) return new Response(new Response(file.bytes).body!.pipeThrough(new DecompressionStream("gzip")), { headers });
  headers.set("Content-Encoding", "gzip");
  return new Response(file.bytes, { headers, encodeBody: "manual" } as ResponseInit);
}
