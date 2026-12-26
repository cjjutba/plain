/*
 * Keeps the pictures of shared links between builds. There are over 1,600 of them, a
 * sixth of a second each, and nearly none change from one build to the next. They are
 * in .next/cache, which GitHub, Vercel and a computer all keep.
 *
 * A picture is found by what is drawn in it and by the code that draws it, so a
 * change to either paints it again.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const DRAWN_BY = ["lib/og.tsx", "components/blocks/plain-mark.tsx", "lib/design-tokens.ts", "node_modules/next/package.json"];

const inProject = (path: string) => join(/*turbopackIgnore: true*/ process.cwd(), path);

let drawnBy: string | undefined;

function fileOf(picture: unknown) {
  drawnBy ??= DRAWN_BY.map((path) => readFileSync(inProject(path), "utf8")).join("\0");
  return inProject(`.next/cache/og/${createHash("sha256").update(drawnBy).update(JSON.stringify(picture)).digest("hex")}.png`);
}

export async function kept(picture: unknown, paint: () => Promise<Response>): Promise<Response> {
  /* A server has no such folder to write to, and paints one now and then. */
  if (process.env.NEXT_PHASE !== "phase-production-build") return paint();
  const file = fileOf(picture);
  const headers = { "Content-Type": "image/png" };
  try {
    return new Response(readFileSync(file), { headers });
  } catch {
    const bytes = Buffer.from(await (await paint()).arrayBuffer());
    mkdirSync(dirname(file), { recursive: true });
    /* Written next to it first, so a build that is stopped halfway leaves no half picture. */
    writeFileSync(`${file}.${process.pid}`, bytes);
    renameSync(`${file}.${process.pid}`, file);
    return new Response(bytes, { headers });
  }
}
