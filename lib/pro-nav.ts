import { CATEGORY_WORDS } from "@/lib/find-words";
import { PRO_PRODUCTS, PRO_SETS, partsOfKind, picturesOf, piecesOf, type ProGroup } from "@/lib/pro";

/* What the sidebar needs to list Pro beside what is free. */
export type ProNavItem = { href: string; title: string; words?: string; /** Shown when it is pointed at. */ picture?: string };
export type ProNavGroup = { id: string; label: string; items: ProNavItem[] };
export type ProNav = {
  components: ProNavGroup[];
  blocks: ProNavGroup[];
  screens: ProNavGroup[];
  products: { href: string; title: string; groups: ProNavGroup[] }[];
};

const LABELS = { flow: "Flows", screen: "Screens", block: "Blocks", component: "Components" };

export function proNav(): ProNav {
  const partsIn = (kind: ProGroup["kind"]): ProNavGroup[] =>
    PRO_PRODUCTS.map((product) => ({
      id: product.slug,
      label: product.title,
      items: partsOfKind(product, kind).map((part) => ({ href: `/products/${product.slug}/${part.slug}`, title: part.title, words: part.words, picture: kind === "screen" ? picturesOf(part.name).light?.src : undefined })),
    }));
  return {
    components: partsIn("component"),
    blocks: partsIn("block"),
    screens: [
      ...PRO_SETS.map((set) => ({
        id: set.id,
        label: set.label,
        items: set.screens.map((screen) => ({ href: `/screens/${screen.name}`, title: screen.title, words: CATEGORY_WORDS[set.id], picture: picturesOf(screen.name)[screen.mode]?.src })),
      })),
      ...partsIn("screen"),
    ],
    products: PRO_PRODUCTS.map((product) => {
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
    }),
  };
}
