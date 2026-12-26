import { DRAWINGS } from "@/components/docs/icon-drawings";
import { CATEGORIES, COMPONENTS, DESIGN_PAGES, DOC_PAGES } from "@/lib/catalog";
import { CATEGORY_WORDS } from "@/lib/find-words";
import { iconShapes } from "@/lib/icon-svg";
import { ICONS, ICON_STYLE } from "@/lib/icons";
import { ALIASES } from "@/lib/kit-search";
import type { Mode } from "@/lib/look";
import { PRO_PRODUCTS, PRO_SETS, pictureName, picturesOf, piecesOf, viewPictures, type Pictures, type ProProduct } from "@/lib/pro";
import { SCREENS, SCREEN_CATEGORIES } from "@/lib/screens";
import { cardShots, phoneShot } from "@/lib/shots";
import { SHOWCASE } from "@/lib/showcase";
import { SKILLS } from "@/lib/skills";
import { stepLabel, stepsOf } from "@/lib/steps";
import { viewThumb, type Thumb } from "@/lib/thumbs";

/*
 * Everything Plain has, free and Pro, as one list. The search asks for it at
 * /api/library when it opens, so no page carries it. It holds what the search
 * shows and the words it looks in.
 */
export type Kind = "product" | "set" | "flow" | "screen" | "block" | "component" | "icon" | "doc";
export type EntryView = { id: string; label: string; /** For Pro: its picture, when it has one of its own. */ thumb?: Thumb };
export type Entry = {
  kind: Kind;
  title: string;
  /** One line about it. */
  text: string;
  /** The product, the set or the category it belongs to. */
  from: string;
  /** For a screen that is not part of a product: the id of its set or group. */
  group?: string;
  href: string;
  pro: boolean;
  /** Search words of its own. */
  words: string;
  /** What people call it. Each one is a whole name, and the number says how far down that name's list it is. */
  names?: [name: string, place: number][];
  /** Its steps, pages and states: "Payment failed". */
  views?: EntryView[];
  thumb?: Thumb;
  /** For the cards of a list page. */
  pictures?: Pictures;
  mode?: Mode;
  /** The shapes of an icon, or of the icon a product has. */
  shapes?: string;
};

const NAMES = new Map<string, [string, number][]>();
for (const [name, items] of Object.entries(ALIASES)) items.forEach((item, place) => NAMES.set(item, [...(NAMES.get(item) ?? []), [name, place]]));

/** The picture that stands for a product. */
const coverOf = (product: ProProduct) => pictureName(`${product.name}-flow-${SHOWCASE[product.slug]?.cover ?? product.flows[0].id}`);

/** The icon of a product, filled, as on its tile. */
const markOf = (product: ProProduct) => {
  const icon = ICONS.find(({ name }) => DRAWINGS[name] === SHOWCASE[product.slug]?.icon);
  return icon && iconShapes(icon.name, "solid");
};

const labelIn = (list: readonly { id: string; label: string }[], id: string) => list.find((one) => one.id === id)!.label;

/* The pages with all of a kind. */
const LISTS = [
  ["products", "Whole products, ready to make your own."],
  ["screens", "Whole pages, with every step, error and wait."],
  ["blocks", "Parts of a page, made of components."],
  ["components", "The parts everything is made of."],
  ["icons", "Every icon, in each style."],
  ["skills", "They teach your agent good design.", true],
] as const;

export function library(): Entry[] {
  return [
    ...PRO_PRODUCTS.flatMap((product): Entry[] => {
      const home = `/products/${product.slug}`;
      return [
        { kind: "product", title: product.title, text: SHOWCASE[product.slug]?.line ?? product.description, from: "", href: home, pro: true, words: "app product whole complete template", thumb: { name: coverOf(product) }, pictures: picturesOf(coverOf(product)), shapes: markOf(product) },
        ...piecesOf(product).map((piece): Entry => ({ kind: piece.kind, title: piece.title, text: piece.description, from: product.title, href: `${home}/${piece.slug}`, pro: true, words: piece.words, thumb: { name: piece.picture }, pictures: piece.kind === "block" ? picturesOf(piece.picture) : undefined })),
      ];
    }),

    ...SCREEN_CATEGORIES.map((group): Entry => {
      const first = SCREENS.find((screen) => screen.category === group.id)!;
      return { kind: "set", title: group.label, text: group.text, from: "", href: `/screens/${group.id}`, pro: false, words: CATEGORY_WORDS[group.id] ?? "", thumb: { name: first.name, mode: first.mode } };
    }),
    ...SCREENS.map(
      (screen): Entry => ({
        kind: "screen",
        title: screen.title,
        text: screen.description,
        from: labelIn(SCREEN_CATEGORIES, screen.category),
        group: screen.category,
        href: `/screens/${screen.name}`,
        pro: false,
        words: CATEGORY_WORDS[screen.category] ?? "",
        names: NAMES.get(screen.name),
        views: stepsOf(screen.name).map((id) => ({ id, label: stepLabel(id) })),
        thumb: { name: screen.name, mode: screen.mode },
        pictures: { ...cardShots(screen.name, screen), phone: phoneShot(screen.name, screen.mode) },
        mode: screen.mode,
      }),
    ),
    ...PRO_SETS.flatMap((set): Entry[] => [
      { kind: "set", title: set.label, text: set.text, from: "", href: `/screens/${set.id}`, pro: true, words: CATEGORY_WORDS[set.id] ?? "", thumb: { name: set.cover, mode: set.screens.find((screen) => screen.name === set.cover)?.mode } },
      ...set.screens.map((screen): Entry => {
        const pictured = new Set(viewPictures(screen).map((view) => view.id));
        return {
          kind: "screen",
          title: screen.title,
          text: screen.description,
          from: set.label,
          group: set.id,
          href: `/screens/${screen.name}`,
          pro: true,
          words: CATEGORY_WORDS[set.id] ?? "",
          /* Every screen loads and has a first page, so those say nothing about one. */
          views: screen.views.filter(({ label }) => label !== "Main").map(({ id, label }) => ({ id, label, thumb: pictured.has(id) ? { name: viewThumb(screen.name, id), mode: screen.mode } : undefined })),
          thumb: { name: screen.name, mode: screen.mode },
          pictures: picturesOf(screen.name),
          mode: screen.mode,
        };
      }),
    ]),

    ...COMPONENTS.map((item): Entry => ({ kind: "component", title: item.title, text: item.description, from: labelIn(CATEGORIES, item.category), href: `/components/${item.name}`, pro: false, words: "", names: NAMES.get(item.name), thumb: { name: item.name } })),
    ...ICONS.map((icon): Entry => ({ kind: "icon", title: icon.title, text: "", from: "", href: `/icons/${icon.name}`, pro: false, words: icon.words, shapes: iconShapes(icon.name, ICON_STYLE) })),
    ...LISTS.map(([name, text, pro = false]): Entry => ({ kind: "doc", title: `All ${name}`, text, from: "", href: `/${name}`, pro, words: "overview library list", names: [[name, 0]] })),
    ...SKILLS.map((skill): Entry => ({ kind: "doc", title: skill.title, text: skill.text, from: "Skills", href: `/skills#${skill.id}`, pro: true, words: `skills agent ai ${skill.words}` })),
    ...DOC_PAGES.map((page): Entry => ({ kind: "doc", title: page.title, text: page.text, from: "Docs", href: page.href, pro: false, words: `docs guide ${page.words ?? ""}` })),
    ...DESIGN_PAGES.map((page): Entry => ({ kind: "doc", title: page.title, text: page.text, from: "Design system", href: page.href, pro: false, words: `design system tokens ${page.words ?? ""}` })),
  ];
}
