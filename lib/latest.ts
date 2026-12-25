import type { Entry } from "@/lib/library";

/*
 * What was added, the newest first, for the library home. A line is what came at the same
 * time: products, a set or a group of screens, or the blocks. The page takes one of each in
 * turn, so a large set doesn't push the others down. A set that is not here comes first, so
 * a new one shows up by itself. Add its line at the top with the next one.
 */
const ADDED: string[][] = [
  ["products", "studio", "workspace", "money", "billing", "console", "applications", "booking"],
  ["onboarding"],
  ["auth"],
  ["blocks"],
];

/** The kinds the library home shows as pictures. */
export type LibraryKind = "product" | "screen" | "block";
/** An entry with its picture, and only what a card needs. The home page carries the first ones. */
export type LibraryCard = Pick<Entry, "title" | "href" | "pro" | "mode"> & { kind: LibraryKind; pictures: NonNullable<Entry["pictures"]> };

const KINDS: readonly string[] = ["product", "screen", "block"] satisfies LibraryKind[];

/** The cards of the library home, the newest first. The screens and blocks of a product are on its own page. */
export function latestCards(entries: Entry[]): LibraryCard[] {
  const sources = new Map<string, LibraryCard[]>();
  for (const { kind, title, href, pro, mode, pictures, group } of entries) {
    if (!KINDS.includes(kind) || !pictures || (pro && kind === "block")) continue;
    const source = kind === "product" ? "products" : kind === "block" ? "blocks" : group;
    if (!source) continue;
    sources.set(source, [...(sources.get(source) ?? []), { kind: kind as LibraryKind, title, href, pro, mode, pictures }]);
  }
  const known = new Set(ADDED.flat());
  const batches = [[...sources.keys()].filter((name) => !known.has(name)), ...ADDED];
  return batches.flatMap((names) => {
    const lists = names.flatMap((name) => (sources.has(name) ? [sources.get(name)!] : []));
    const longest = Math.max(0, ...lists.map((list) => list.length));
    return Array.from({ length: longest }, (_, at) => lists.flatMap((list) => list[at] ?? [])).flat();
  });
}
