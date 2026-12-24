import { BLOCKS } from "@/lib/blocks";
import { COMPONENTS } from "@/lib/catalog";
import { CATEGORY_WORDS } from "@/lib/find-words";
import type { Mode } from "@/lib/look";
import { PRO_PRODUCTS, PRO_SETS, picturesOf, piecesOf, type Pictures } from "@/lib/pro";
import { SCREENS, SCREEN_CATEGORIES } from "@/lib/screens";

/*
 * Everything Plain has, free and Pro, as one list. The products page searches
 * it, so "onboarding" finds the flow in an app and the screens that stand alone.
 */
export type Kind = "product" | "flow" | "screen" | "block" | "component";
export type Entry = {
  kind: Kind;
  title: string;
  text: string;
  /** The product or the set it belongs to. */
  from: string;
  href: string;
  pro: boolean;
  words: string;
  /** For Pro: its pictures, and the mode to show first when it has one of its own. */
  pictures?: Pictures;
  mode?: Mode;
  /** For free: what the live preview loads, and how wide it is laid out. */
  frame?: { name: string; width: number };
};

export function library(): Entry[] {
  return [
    ...PRO_PRODUCTS.flatMap((product): Entry[] => [
      { kind: "product", title: product.title, text: product.description, from: "", href: `/products/${product.slug}`, pro: true, words: "app product whole complete template starter", pictures: picturesOf(product.cover) },
      ...piecesOf(product).map((piece) => ({ kind: piece.kind, title: piece.title, text: piece.description, from: product.title, href: `/products/${product.slug}/${piece.slug}`, pro: true, words: piece.words, pictures: picturesOf(piece.picture) })),
    ]),
    ...SCREENS.map((screen): Entry => ({ kind: "screen", title: screen.title, text: screen.description, from: SCREEN_CATEGORIES.find((c) => c.id === screen.category)!.label, href: `/screens/${screen.name}`, pro: false, words: CATEGORY_WORDS[screen.category] ?? "", mode: screen.mode, frame: { name: screen.name, width: 1280 } })),
    ...PRO_SETS.flatMap((set): Entry[] => [
      { kind: "product", title: set.label, text: set.text, from: "", href: `/products/${set.id}`, pro: true, words: CATEGORY_WORDS[set.id] ?? "", pictures: picturesOf(set.cover), mode: set.screens.find((screen) => screen.name === set.cover)?.mode },
      ...set.screens.map((screen) => ({ kind: "screen" as const, title: screen.title, text: screen.description, from: set.label, href: `/screens/${screen.name}`, pro: true, words: CATEGORY_WORDS[set.id] ?? "", pictures: picturesOf(screen.name), mode: screen.mode })),
    ]),
    ...BLOCKS.map((block): Entry => ({ kind: "block", title: block.title, text: block.description, from: "Blocks", href: `/blocks/${block.name}`, pro: false, words: "", frame: { name: block.name, width: block.thumb } })),
    ...COMPONENTS.map((item): Entry => ({ kind: "component", title: item.title, text: item.description, from: "Components", href: `/components/${item.name}`, pro: false, words: "" })),
  ];
}

