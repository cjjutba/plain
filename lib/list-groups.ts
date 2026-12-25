import { PRO_PRODUCTS, PRO_SETS, partsOfKind, picturesOf } from "@/lib/pro";
import { SCREEN_CATEGORIES, screensIn } from "@/lib/screens";
import { cardShots, phoneShot } from "@/lib/shots";

import { blockCards, inTurn, latestCards, setsByDate, type LibraryCard } from "./latest";
import { SHOWCASE } from "./showcase";

/*
 * What the pages of the screens and the blocks list, a group for each line of the menu. The free screens
 * come before the ones of Pro, and every block is part of a product in Pro.
 */
export type ListGroup = {
  id: string;
  /** Its name in the menu, and what the entries of the search say they are from. */
  label: string;
  from: string;
  /** The title of its page. */
  title: string;
  text: string;
  /** The page with only this group. */
  href: string;
  /** All of it comes with Plain Pro. */
  pro: boolean;
  cards: LibraryCard[];
};

/** A short name for a title, where the label of a group doesn't read well before "screens". */
const SHORT: Record<string, string> = { billing: "Billing", applications: "Application", studio: "AI studio", console: "Developer console" };

const screenGroup = ({ id, label, text }: { id: string; label: string; text: string }, pro: boolean, cards: LibraryCard[]): ListGroup => ({
  id,
  label,
  from: label,
  title: `${SHORT[id] ?? label} screens`,
  text: `${text} ${cards.length} ${pro ? "screens with Pro" : "free screens"}.`,
  href: `/screens/${id}`,
  pro,
  cards,
});

export const screenGroups = (): ListGroup[] => [
  ...SCREEN_CATEGORIES.map((group) =>
    screenGroup(
      group,
      false,
      screensIn(group.id).map((s) => ({ kind: "screen", title: s.title, href: `/screens/${s.name}`, pro: false, mode: s.mode, pictures: { ...cardShots(s.name, s), phone: phoneShot(s.name, s.mode) } })),
    ),
  ),
  ...PRO_SETS.map((set) =>
    screenGroup(
      set,
      true,
      set.screens.map((s) => ({ kind: "screen", title: s.title, href: `/screens/${s.name}`, pro: true, mode: s.mode, pictures: picturesOf(s.name) })),
    ),
  ),
];

export const blockGroups = (): ListGroup[] =>
  PRO_PRODUCTS.map((product) => {
    const cards = partsOfKind(product, "block").map((part): LibraryCard => ({ kind: "block", title: part.title, href: `/products/${product.slug}/${part.slug}`, pro: true, pictures: picturesOf(part.name) }));
    return {
      id: product.slug,
      label: product.title.replace(/ app$/, ""),
      from: product.title,
      title: `${product.title} blocks`,
      text: `${cards.length} parts of one app, in the same look, with Pro.`,
      href: `/blocks/${product.slug}`,
      pro: true,
      cards,
    };
  });

const listed = (groups: ListGroup[]) => groups.flatMap(({ id, from, cards }) => cards.map((card) => ({ ...card, group: id, from })));

const productsByDate = (groups: ListGroup[]) => groups.toSorted((a, b) => Date.parse(SHOWCASE[b.id].added) - Date.parse(SHOWCASE[a.id].added));

/** Every card of a list, the newest first and no two of a group side by side. */
export const mixed = (kind: "screen" | "block", groups: ListGroup[]) => (kind === "screen" ? latestCards(listed(groups)) : blockCards(listed(productsByDate(groups))));

/** How much the New tab has. Numbers and not a time, so it is never empty and never all of them. */
const NEW = { groups: 3, cards: 24 };

/** The addresses in the New tab: the groups that were added last, one card of each in turn. */
export function newest(kind: "screen" | "block", groups: ListGroup[]) {
  const last = kind === "screen" ? setsByDate(groups) : productsByDate(groups);
  return inTurn(last.slice(0, NEW.groups).map(({ cards }) => cards))
    .slice(0, NEW.cards)
    .map(({ href }) => href);
}
