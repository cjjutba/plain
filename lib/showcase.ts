import type { AppWindowIcon } from "@/components/icons/app-window";
import { CalendarCheckIcon } from "@/components/icons/calendar-check";
import { ClipboardIcon } from "@/components/icons/clipboard";
import { CloudIcon } from "@/components/icons/cloud";
import { GitPullRequestIcon } from "@/components/icons/git-pull-request";
import { ImageIcon } from "@/components/icons/image";
import { KeyIcon } from "@/components/icons/key";
import { LineChartIcon } from "@/components/icons/line-chart";
import { ListChecksIcon } from "@/components/icons/list-checks";
import { MessageIcon } from "@/components/icons/message";
import { ReceiptIcon } from "@/components/icons/receipt";
import { WalletIcon } from "@/components/icons/wallet";
import { PRO_PRODUCTS, partsOfKind, picturesOf, type ProFlow, type ProProduct } from "@/lib/pro";
import type { Screen } from "@/lib/screens";

/*
 * What the products page needs to know about a product. To add one:
 *
 * 1. Finish it in Plain Pro, and add it to lib/products.ts there.
 * 2. Here, run pnpm pro:sync and pnpm pro:pictures. They write its names and pictures.
 * 3. Add its line below.
 *
 * Only a finished product is added. Its card and its page need nothing else.
 */
/** The kinds to pick from on the products page: what someone is making. Each has more than one product. */
export const KINDS = [
  { id: "ai", label: "AI" },
  { id: "money", label: "Money" },
  { id: "business", label: "Business" },
  { id: "developers", label: "Developers" },
  { id: "creative", label: "Creative" },
] as const;

/** A product finished after this is new: the products page has a tab and a sort for those, and neither while there is none. The first ten are not. */
const NEW_SINCE = "2026-12-26T06:00Z";

type Show = {
  /** One of Plain's icons. It stands on a tile, the way an app has one. */
  icon: typeof AppWindowIcon;
  /** What it does, in at most eight words. */
  line: string;
  /** When it was finished in Plain Pro. After NEW_SINCE it is new. */
  added: string;
  /** The kinds it is listed under on the products page. "More products" on a page shows the ones that share the most of these first. */
  kinds: (typeof KINDS)[number]["id"][];
  /** The flow whose picture stands for it in the search, and where no other page is picked. Pick one that is easy to read when it is small. */
  cover: ProFlow["id"];
  /** The flow its preview opens on, when the page that stands for the product has no links to go on with. */
  start?: ProFlow["id"];
  /** The free screen it starts from, which has the same look. The page of that screen links to the product. */
  signIn?: Screen["name"];
  /**
   * It has a video, which its Preview tab shows in place of the pictures. It is four files in public/pro/, each 1920 by 1200:
   * <name>-video-light.mp4 and -dark.mp4, and a still of each that ends in .avif. The name is the one in Plain Pro, such as loft.
   */
  video?: boolean;
};

export const SHOWCASE: Record<ProProduct["slug"], Show> = {
  "ai-assistant-app": { icon: MessageIcon, line: "Chat, projects, pictures, plans and settings.", added: "2026-12-24T11:00Z", kinds: ["ai", "creative"], cover: "pictures", signIn: "pill-auth-screen", video: true },
  "developer-cloud": { icon: CloudIcon, line: "Put apps online from their code.", added: "2026-12-24T18:46Z", kinds: ["developers"], cover: "deploy", signIn: "grid-auth-screen", video: true },
  "forms-and-surveys-app": { icon: ListChecksIcon, line: "Make forms people finish, and read the answers.", added: "2026-12-24T18:20Z", kinds: ["business"], cover: "answer", start: "forms", signIn: "panel-auth-screen", video: true },
  "product-analytics-app": { icon: LineChartIcon, line: "See what people do in your app.", added: "2026-12-24T17:52Z", kinds: ["business", "developers"], cover: "home", signIn: "sky-auth-screen", video: true },
  "business-account-app": { icon: WalletIcon, line: "A complete money app for a small business.", added: "2026-12-24T18:31Z", kinds: ["money"], cover: "overview", signIn: "lilac-auth-screen", video: true },
  "user-accounts-app": { icon: KeyIcon, line: "Sign in and user accounts for your app.", added: "2026-12-24T16:23Z", kinds: ["developers"], cover: "overview", signIn: "circuit-auth-screen", video: true },
  "inspiration-gallery": { icon: ImageIcon, line: "Save, collect and find pictures, alone or together.", added: "2026-12-24T16:58Z", kinds: ["creative"], cover: "look-around", signIn: "gallery-auth-screen", video: true },
  "code-review-app": { icon: GitPullRequestIcon, line: "Finds problems in code changes and suggests fixes.", added: "2026-12-24T17:16Z", kinds: ["ai", "developers"], cover: "overview", signIn: "lattice-auth-screen", video: true },
  "clinic-notes-app": { icon: ClipboardIcon, line: "Turns a clinic visit into checked notes.", added: "2026-12-24T17:30Z", kinds: ["ai", "business"], cover: "check", signIn: "dialog-auth-screen", video: true },
  "payments-app": { icon: ReceiptIcon, line: "Take payments, send invoices, get paid out.", added: "2026-12-24T19:03Z", kinds: ["money"], cover: "take", signIn: "wave-auth-screen", video: true },
  "booking-app": { icon: CalendarCheckIcon, line: "Bookings, clients, checkout and pay for a salon.", added: "2026-12-26T09:24Z", kinds: ["business"], cover: "calendar", video: true },
};

/** The product that starts from this screen. */
export const productOf = (screen: Screen["name"]) => PRO_PRODUCTS.find((product) => SHOWCASE[product.slug]?.signIn === screen);

/*
 * The order on the products page, and the flow whose page says at a glance what the app is. Two that look alike are
 * never side by side. A product that is not here yet comes last. It has its cover, and so has one whose flow is gone.
 */
const ORDER: [product: ProProduct["slug"], flow: ProFlow["id"]][] = [
  ["ai-assistant-app", "pictures"],
  ["booking-app", "calendar"],
  ["inspiration-gallery", "look-around"],
  ["business-account-app", "cards"],
  ["forms-and-surveys-app", "look"],
  ["product-analytics-app", "dashboards"],
  ["user-accounts-app", "look"],
  ["developer-cloud", "watch"],
  ["payments-app", "pay"],
  ["clinic-notes-app", "check"],
  ["code-review-app", "problems"],
];
const placeOf = ({ slug }: ProProduct) => (ORDER.findIndex(([one]) => one === slug) + ORDER.length + 1) % (ORDER.length + 1);

const flowOf = (product: ProProduct) => product.flows.find(({ id }) => id === ORDER[placeOf(product)]?.[1])?.id ?? SHOWCASE[product.slug].cover;

/** Every product as a card, in the order of the products page. */
export const PRODUCT_CARDS = [...PRO_PRODUCTS]
  .sort((a, b) => placeOf(a) - placeOf(b))
  .map((product) => ({
    slug: product.slug,
    href: `/products/${product.slug}`,
    title: product.title,
    screens: partsOfKind(product, "screen").length,
    kinds: SHOWCASE[product.slug].kinds,
    added: SHOWCASE[product.slug].added,
    fresh: Date.parse(SHOWCASE[product.slug].added) > Date.parse(NEW_SINCE),
    pictures: picturesOf(`${product.name}-flow-${flowOf(product)}`),
  }));

/** The other products, the ones most like it first. */
export function moreLike(slug: ProProduct["slug"], count = 6) {
  const shared = (other: ProProduct["slug"]) => SHOWCASE[other].kinds.filter((one) => SHOWCASE[slug].kinds.includes(one)).length;
  return PRODUCT_CARDS.filter((card) => card.slug !== slug)
    .sort((a, b) => shared(b.slug) - shared(a.slug))
    .slice(0, count);
}
