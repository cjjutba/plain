/*
 * What Plain Pro holds, for the pages that show it. The words come from
 * content/pro/catalogue.json and the sizes of the pictures from
 * content/pro/pictures.json. Two scripts write those files from Plain Pro
 * (scripts/pro-sync.ts and scripts/pro-pictures.ts), so never edit them by hand.
 * The second one also writes content/pro/links, which the preview loads itself, and
 * content/pro/addresses.json, where each screen is in its app.
 *
 * There is no Pro code in this repository, because it is public.
 */
import catalogue from "@/content/pro/catalogue.json";
import sizes from "@/content/pro/pictures.json";
import type { Mode } from "@/lib/look";

export type ProScreen = {
  name: string;
  title: string;
  description: string;
  /** The one line on its page. */
  summary?: string;
  /** The mode it is shown in first. */
  mode: Mode;
  /** What its address calls a view. */
  param: "step" | "view";
  /** Every page and state it has. */
  views: { id: string; label: string }[];
};
export type ProSet = { id: string; label: string; text: string; /** The screen whose picture stands for the set. */ cover: string; screens: ProScreen[] };
export type ProPart = { name: string; /** Its address under the product. */ slug: string; title: string; description: string; words: string };
export type ProGroup = { id: string; title: string; text: string; kind: "component" | "block" | "screen"; parts: ProPart[] };
/** Something someone does from start to end. */
export type ProFlow = { id: string; title: string; text: string; words: string; /** Names of parts, the one that shows it best first. */ parts: string[]; /** Where it starts in the app. */ href: string };
export type ProProduct = { name: string; slug: string; title: string; description: string; href: string; /** The part whose picture stands for all of it. */ cover: string; flows: ProFlow[]; groups: ProGroup[] };
export type ProCatalogue = { products: ProProduct[]; sets: ProSet[] };

/** A link on the picture of a page: where it is, in pixels of the page, and the picture of the page it opens. */
export type ProLink = [x: number, y: number, width: number, height: number, to: string];
/** The links on the pictures of one product, by the name of the picture. */
export type ProLinks = Record<string, { wide?: ProLink[]; phone?: ProLink[] }>;

export type Picture = { src: string; width: number; height: number; /** The addresses with their widths in pixels, when there is a small copy. */ srcSet?: string };
/** One thing in the modes it was taken in. */
/** The one on a phone is in the mode the thing starts in. A product can have a dark one beside it. */
export type Pictures = Partial<Record<Mode | "phone" | "phoneDark", Picture>>;

export const { products: PRO_PRODUCTS, sets: PRO_SETS } = catalogue as ProCatalogue;

export const PRO_SCREENS = PRO_SETS.flatMap((set) => set.screens);
export const partsOfKind = (product: ProProduct, kind: ProGroup["kind"]) => product.groups.filter((group) => group.kind === kind).flatMap((group) => group.parts);

/* A string is the name of another picture: a flow that starts on a screen shows the picture of that screen. */
const SIZES = sizes as unknown as Record<string, [number, number] | string>;

/** The name its pictures are under, which is its own unless it shows the same page as something else. */
export function pictureName(name: string) {
  const same = SIZES[name];
  return typeof same === "string" ? same : name;
}

const count = (kind: ProGroup["kind"]) => PRO_PRODUCTS.reduce((sum, product) => sum + partsOfKind(product, kind).length, 0);

export const PRO_COUNT = {
  screens: PRO_SCREENS.length + count("screen"),
  blocks: count("block"),
  components: count("component"),
};

export function findProScreen(name: string) {
  const set = PRO_SETS.find((one) => one.screens.some((screen) => screen.name === name));
  return set && { set, screen: set.screens.find((screen) => screen.name === name)! };
}

export const findProduct = (slug: string) => PRO_PRODUCTS.find((product) => product.slug === slug);

export const flowSlug = (flow: ProFlow) => `flow-${flow.id}`;

/** Everything with a page of its own under a product, in order: the flows, the screens, the blocks, the components. */
export function piecesOf(product: ProProduct) {
  return [
    ...product.flows.map((flow) => ({ kind: "flow" as const, slug: flowSlug(flow), title: flow.title, description: flow.text, words: flow.words, picture: pictureName(`${product.name}-flow-${flow.id}`), flow })),
    ...(["screen", "block", "component"] as const).flatMap((kind) =>
      partsOfKind(product, kind).map((part) => ({ kind, slug: part.slug, title: part.title, description: part.description, words: part.words, picture: pictureName(part.name), part })),
    ),
  ];
}
export type ProPiece = ReturnType<typeof piecesOf>[number];

/** Pixels of a wide picture for each pixel of the page it was taken of. */
export const SCALE = 1.4;
/** Pixels across the small copy. It fills a card on the sharpest phones, and on a desktop screen with two pixels for one. */
export const SMALL = 1200;
/** Only a whole page in a mode has a small copy. The other views are never on a card. */
export const hasSmall = (file: string, width: number) => width >= 1280 && /-(light|dark)$/.test(file);

function picture(file: string): Picture | undefined {
  const size = SIZES[file];
  if (!size || typeof size === "string") return;
  const src = `/pro/${file}.avif`;
  const srcSet = hasSmall(file, size[0]) ? `/pro/${file}-small.avif ${SMALL}w, ${src} ${Math.round(size[0] * SCALE)}w` : undefined;
  return { src, width: size[0], height: size[1], srcSet };
}

/** The pictures of a screen or a part, by its registry name. */
export function picturesOf(of: string): Pictures {
  const name = pictureName(of);
  return { light: picture(`${name}-light`), dark: picture(`${name}-dark`), phone: picture(`${name}-phone`), phoneDark: picture(`${name}-phone-dark`) };
}

/** The part of a view that matters, cut out large enough to read. */
export const closeUp = (screen: string, view: string) => picture(`${screen}--close-${view}`);

/** The other views of a screen that have a picture, with their labels. */
export function viewPictures(screen: ProScreen) {
  return screen.views.flatMap((view) => {
    const found = picture(`${screen.name}--${view.id}`);
    return found ? [{ ...view, picture: found }] : [];
  });
}
