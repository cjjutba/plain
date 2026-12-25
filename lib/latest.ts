import type { Entry } from "@/lib/library";

/*
 * What was added, the newest first, for the library home. A line is what came at the same
 * time: products, or a set or a group of screens. The page takes one of each in turn, so a
 * large set doesn't push the others down. A set that is not here comes first, so a new one
 * shows up by itself. Add its line at the top with the next one.
 */
const ADDED: string[][] = [["products", "studio", "workspace", "money", "billing", "console", "applications", "booking"], ["onboarding"], ["auth"]];

/** The same sets of screens by the date each was finished, the newest first, for the New tab of the screens page. Add a new one at the top. */
const BY_DATE = ["applications", "money", "booking", "billing", "studio", "console", "workspace", "onboarding", "auth"];

/** The newest first. A set that is not in the list comes before the others. */
export const setsByDate = <T extends { id: string }>(sets: T[]) => sets.toSorted((a, b) => BY_DATE.indexOf(a.id) - BY_DATE.indexOf(b.id));

/** What a card needs of an entry. The home page carries the first ones. */
export type LibraryCard = Pick<Entry, "kind" | "title" | "href" | "pro" | "mode" | "pictures" | "thumb">;

/** A card, and where it comes from. */
export type ListedCard = LibraryCard & Partial<Pick<Entry, "group" | "from">>;

const cardOf = ({ kind, title, href, pro, mode, pictures, thumb }: LibraryCard): LibraryCard => ({ kind, title, href, pro, mode, pictures, thumb: pictures ? undefined : thumb });

/** The first of each list, then the second of each, and so on. */
export const inTurn = <T>(lists: T[][]) => Array.from({ length: Math.max(0, ...lists.map((list) => list.length)) }, (_, at) => lists.flatMap((list) => list.slice(at, at + 1))).flat();

function groupBy(entries: ListedCard[], nameOf: (entry: ListedCard) => string | undefined) {
  const groups = new Map<string, LibraryCard[]>();
  for (const entry of entries) {
    const name = nameOf(entry);
    if (name) groups.set(name, [...(groups.get(name) ?? []), cardOf(entry)]);
  }
  return groups;
}

/** The products and the screens, the newest first. The screens of a product are on its own page. */
export function latestCards(entries: ListedCard[]): LibraryCard[] {
  const groups = groupBy(entries, ({ kind, group }) => (kind === "product" ? "products" : kind === "screen" ? group : undefined));
  const known = new Set(ADDED.flat());
  return [[...groups.keys()].filter((name) => !known.has(name)), ...ADDED].flatMap((names) => inTurn(names.flatMap((name) => (groups.has(name) ? [groups.get(name)!] : []))));
}

/** The blocks of the products, one of each product in turn. */
export const blockCards = (entries: ListedCard[]) => inTurn([...groupBy(entries, ({ kind, from }) => (kind === "block" ? from : undefined)).values()]);

/** The cards of the pages someone saved, by their addresses. A page of any kind can be saved. */
export const savedCards = (entries: Entry[], saved: string[]) =>
  saved.flatMap((name) => {
    const entry = entries.find(({ href }) => href === `/${name}`);
    return entry ? [cardOf(entry)] : [];
  });
