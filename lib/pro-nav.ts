import { CATEGORY_WORDS } from "@/lib/find-words";
import { PRO_PRODUCTS, PRO_SETS, partsOfKind, picturesOf, piecesOf } from "@/lib/pro";

/* What the sidebar needs to list Pro beside what is free. */
export type ProNavItem = { href: string; title: string; words?: string; /** Shown when it is pointed at. */ picture?: string };
export type ProNavGroup = { id: string; label: string; items: ProNavItem[]; /** The page of the group, where it has one. */ href?: string };
export type ProNav = {
  components: ProNavGroup[];
  blocks: ProNavGroup[];
  screens: ProNavGroup[];
  products: { href: string; title: string; groups: ProNavGroup[] }[];
};

const LABELS = { flow: "Flows", screen: "Screens", block: "Blocks", component: "Components" };

const PRODUCTS: ProNav["products"] = PRO_PRODUCTS.map((product) => {
  const pieces = piecesOf(product);
  const href = `/products/${product.slug}`;
  return {
    href,
    title: product.title,
    groups: (["flow", "screen", "block", "component"] as const).map((kind) => ({
      id: kind,
      label: LABELS[kind],
      items: pieces.filter((piece) => piece.kind === kind).map((piece) => ({ href: `${href}/${piece.slug}`, title: piece.title, words: piece.words, picture: kind === "flow" || kind === "screen" ? picturesOf(piece.picture).light?.src : undefined })),
    })),
  };
});

/** Only the parts of one product, for its own pages. All ten are over 100 KB, on every page that gets them. */
export const productNav = (slug: string): ProNav => ({ components: [], blocks: [], screens: [], products: PRODUCTS.filter((product) => product.href === `/products/${slug}`) });

/** What is in Pro for the sidebar of the docs. It has no list of the parts of a product. */
export function proNav(): ProNav {
  const partsIn = (kind: "block" | "component"): ProNavGroup[] =>
    PRO_PRODUCTS.map((product) => ({
      id: product.slug,
      label: product.title,
      items: partsOfKind(product, kind).map((part) => ({ href: `/products/${product.slug}/${part.slug}`, title: part.title, words: part.words })),
    }));
  return {
    components: partsIn("component").map((group) => ({ ...group, href: `/components#${group.id}` })),
    blocks: partsIn("block").map((group) => ({ ...group, href: `/blocks/${group.id}` })),
    /* The screens of a product are on its own page. They only work together, as the whole app. */
    screens: PRO_SETS.map((set) => ({
      id: set.id,
      label: set.label,
      href: `/screens/${set.id}`,
      items: set.screens.map((screen) => ({ href: `/screens/${screen.name}`, title: screen.title, words: CATEGORY_WORDS[set.id], picture: picturesOf(screen.name)[screen.mode]?.src })),
    })),
    products: [],
  };
}
