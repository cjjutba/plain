import { readFileSync } from "node:fs";
import { join } from "node:path";

/*
 * The code shown under an example: the exported function from
 * components/docs/examples/<component>.tsx, with only the imports it uses.
 * An example ends at the first line that is just "}".
 */
export function exampleSource(component: string, id: string): string {
  const file = readFileSync(join(process.cwd(), "components/docs/examples", `${component}.tsx`), "utf8");
  const start = file.search(new RegExp(`^export function ${id}\\b`, "m"));
  if (start < 0) return "";
  const end = file.indexOf("\n}\n", start);
  const body = file.slice(start, end < 0 ? undefined : end + 2).trim();

  const imports = [...file.matchAll(/^import ([\s\S]*?) from ("[^"]+");?$/gm)]
    .map(([, what, from]) => {
      const named = what.match(/\{([\s\S]*)\}/)?.[1];
      const head = what.replace(/,?\s*\{[\s\S]*\}/, "").trim();
      const used = (named ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s && new RegExp(`\\b${s.replace(/^type /, "").split(" as ").pop()}\\b`).test(body));
      const keepHead = head && new RegExp(`\\b${head.replace(/^\* as /, "")}\\b`).test(body);
      if (!used.length && !keepHead) return null;
      const parts = [keepHead ? head : "", used.length ? `{ ${used.join(", ")} }` : ""].filter(Boolean).join(", ");
      return { from, line: `import ${parts} from ${from}` };
    })
    .filter((i): i is { from: string; line: string } => i !== null);

  /* Packages first, then the kit, the way the usage snippets are laid out. */
  const outside = imports.filter((i) => !i.from.startsWith('"@/')).map((i) => i.line);
  const kit = imports.filter((i) => i.from.startsWith('"@/')).map((i) => i.line);
  const needsClient = /\buse(State|Effect|Ref|Reducer|Transition)\b|\bon[A-Z]\w*=/.test(body);

  return [needsClient ? '"use client"' : "", outside.join("\n"), kit.join("\n"), body].filter(Boolean).join("\n\n");
}
