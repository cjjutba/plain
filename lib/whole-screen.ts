/*
 * A screen as one registry file, with every Plain part it needs in it. The shadcn CLI
 * asks for one part after another, and a screen has up to 85, so on a slow network most of
 * an install was waiting. What lands in an app is the same.
 *
 * public/r keeps the parts apart, as they are written and released. The site makes the
 * whole file when it is built: app/api/registry/ does on Vercel and scripts/cloudflare.ts
 * on Cloudflare. Server only.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";

export type RegistryFile = {
  name: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string; type: string; target?: string; content?: string }[];
};

/* What a screen can take over from a part. A part with anything else is still asked for by name: the
   tokens have a note on how to import them, which would show once for each screen of an install. */
const TAKEN = new Set(["$schema", "name", "type", "title", "description", "dependencies", "registryDependencies", "files"]);

const fromDisk = (name: string): RegistryFile => JSON.parse(readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), "public/r", `${name}.json`), "utf8"));

const once = (all: string[]) => (all.length > 0 ? [...new Set(all)] : undefined);

export function wholeScreen(name: string, read = fromDisk): RegistryFile {
  const screen = read(name);
  const parts = new Map([[name, screen]]);
  const asked: string[] = [];
  /* A map also walks what is added on the way, and each part once. */
  for (const part of parts.values()) {
    for (const need of part.registryDependencies ?? []) {
      const plain = /^@plain\/(.+)$/.exec(need)?.[1];
      if (plain && parts.has(plain)) continue;
      const found = plain ? read(plain) : undefined;
      if (plain && found && Object.keys(found).every((key) => TAKEN.has(key))) parts.set(plain, found);
      else asked.push(need);
    }
  }
  /* What a part needs comes before it, as the CLI has it. */
  const all = [...parts.values()].reverse();
  return {
    ...screen,
    dependencies: once(all.flatMap((part) => part.dependencies ?? [])),
    registryDependencies: once(asked),
    /* Two parts may bring the same file. */
    files: [...new Map(all.flatMap((part) => part.files ?? []).map((file) => [file.target ?? file.path, file])).values()],
  };
}
