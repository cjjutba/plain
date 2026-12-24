import { BLOCKS } from "@/lib/blocks";
import { COMPONENTS } from "@/lib/catalog";
import { CATEGORY_WORDS } from "@/lib/find-words";
import { PRO_PRODUCTS, PRO_SETS, piecesOf } from "@/lib/pro";
import { SCREENS, SCREEN_CATEGORIES } from "@/lib/screens";

/*
 * Everything Plain has, free and Pro, as one list. The search asks
 * for it, so "onboarding" finds the flow in an app and the screens that stand alone.
 */
export type Kind = "product" | "set" | "flow" | "screen" | "block" | "component";
export type Entry = {
  kind: Kind;
  title: string;
  /** The product or the set it belongs to. */
  from: string;
  href: string;
  pro: boolean;
  words: string;
};

export function library(): Entry[] {
  return [
    ...PRO_PRODUCTS.flatMap((product): Entry[] => [
      { kind: "product", title: product.title, from: "", href: `/products/${product.slug}`, pro: true, words: "app product whole complete template" },
      ...piecesOf(product).map((piece) => ({ kind: piece.kind, title: piece.title, from: product.title, href: `/products/${product.slug}/${piece.slug}`, pro: true, words: piece.words })),
    ]),
    ...SCREENS.map((screen): Entry => ({ kind: "screen", title: screen.title, from: SCREEN_CATEGORIES.find((c) => c.id === screen.category)!.label, href: `/screens/${screen.name}`, pro: false, words: CATEGORY_WORDS[screen.category] ?? "" })),
    ...PRO_SETS.flatMap((set): Entry[] => [
      { kind: "set", title: set.label, from: "", href: `/screens/${set.id}`, pro: true, words: CATEGORY_WORDS[set.id] ?? "" },
      ...set.screens.map((screen) => ({ kind: "screen" as const, title: screen.title, from: set.label, href: `/screens/${screen.name}`, pro: true, words: CATEGORY_WORDS[set.id] ?? "" })),
    ]),
    ...BLOCKS.map((block): Entry => ({ kind: "block", title: block.title, from: "Blocks", href: `/blocks/${block.name}`, pro: false, words: "" })),
    ...COMPONENTS.map((item): Entry => ({ kind: "component", title: item.title, from: "Components", href: `/components/${item.name}`, pro: false, words: "" })),
  ];
}

