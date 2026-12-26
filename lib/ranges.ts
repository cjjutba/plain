/*
 * Parts of a file, for videos. Safari plays a video only from a server that sends the part it asks for,
 * and Cloudflare sends a file of the site whole. So cloudflare-worker.ts answers for the videos.
 */

/** The first and last byte a Range header asks for, `null` when the file has none of them, or `undefined` when the whole file is the answer. */
export function rangeOf(header: string | null, size: number) {
  const [, from, to] = /^bytes=(\d*)-(\d*)$/.exec(header?.trim() ?? "") ?? [];
  if (from === undefined || (!from && !to) || (from && to && Number(to) < Number(from))) return undefined;
  const first = from ? Number(from) : Math.max(0, size - Number(to));
  const last = from && to ? Math.min(Number(to), size - 1) : size - 1;
  return first < size && (from || Number(to) > 0) ? { first, last } : null;
}

/** Answers with the part of the file that was asked for. `assets` reads the files of the site. */
export async function answerPart(request: Request, assets: (request: Request) => Promise<Response>) {
  const range = request.headers.get("range");
  if (request.method !== "GET" || !range) return assets(request);
  const whole = await assets(request);
  if (whole.status !== 200) return whole;
  const headers = new Headers(whole.headers);
  /* If the browser has a part of an older file, it gets the new one whole. */
  const older = request.headers.get("if-range");
  if (older && older !== headers.get("ETag")) return whole;
  const file = await whole.arrayBuffer();
  const part = rangeOf(range, file.byteLength);
  headers.set("Accept-Ranges", "bytes");
  if (part === undefined) return new Response(file, { headers });
  headers.delete("Content-Length");
  headers.set("Content-Range", part ? `bytes ${part.first}-${part.last}/${file.byteLength}` : `bytes */${file.byteLength}`);
  if (!part) return new Response(null, { status: 416, headers });
  return new Response(new Uint8Array(file, part.first, part.last - part.first + 1), { status: 206, headers });
}
