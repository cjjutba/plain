import { PRO_PRODUCTS, partsOfKind, picturesOf, piecesOf } from "@/lib/pro";

/* What the sidebar needs to list Pro beside what is free. */
export type ProNavItem = { href: string; title: string; words?: string; /** Shown when it is pointed at. */ picture?: string };
export type ProNavGroup = { id: string; label: string; items: ProNavItem[]; /** The page of the group, where it has one. */ href?: string };
export type ProNav = {
  components: ProNavGroup[];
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
export const productNav = (slug: string): ProNav => ({ components: [], products: PRODUCTS.filter((product) => product.href === `/products/${slug}`) });

/** What is in Pro for the sidebar of the docs: the components. */
export const proNav = (): ProNav => ({
  components: PRO_PRODUCTS.map((product) => ({
    id: product.slug,
    label: product.title,
    href: `/components#${product.slug}`,
    items: partsOfKind(product, "component").map((part) => ({ href: `/products/${product.slug}/${part.slug}`, title: part.title, words: part.words })),
  })),
  products: [],
});
