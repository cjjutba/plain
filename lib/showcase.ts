import type { AppWindowIcon } from "@/components/icons/app-window";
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
import { PRO_PRODUCTS, type ProFlow, type ProProduct } from "@/lib/pro";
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
type Show = {
  /** One of Plain's icons. It stands on a tile, the way an app has one. */
  icon: typeof AppWindowIcon;
  /** What it does, in at most eight words. */
  line: string;
  /** The flow whose picture stands for it in the search, and where no other page is picked. Pick one that is easy to read when it is small. */
  cover: ProFlow["id"];
  /** The flow its preview opens on, when the page that stands for the product has no links to go on with. */
  start?: ProFlow["id"];
  /** The free screen it starts from, which has the same look. The page of that screen links to the product. */
  signIn?: Screen["name"];
};

export const SHOWCASE: Record<ProProduct["slug"], Show> = {
  "ai-assistant-app": { icon: MessageIcon, line: "Chat, projects, pictures, plans and settings.", cover: "pictures", signIn: "pill-auth-screen" },
  "developer-cloud": { icon: CloudIcon, line: "Put apps online from their code.", cover: "deploy", signIn: "grid-auth-screen" },
  "forms-and-surveys-app": { icon: ListChecksIcon, line: "Make forms people finish, and read the answers.", cover: "answer", start: "forms", signIn: "panel-auth-screen" },
  "product-analytics-app": { icon: LineChartIcon, line: "See what people do in your app.", cover: "home", signIn: "sky-auth-screen" },
  "business-account-app": { icon: WalletIcon, line: "A complete money app for a small business.", cover: "overview", signIn: "lilac-auth-screen" },
  "user-accounts-app": { icon: KeyIcon, line: "Sign in and user accounts for your app.", cover: "overview", signIn: "circuit-auth-screen" },
  "inspiration-gallery": { icon: ImageIcon, line: "Save, collect and find pictures, alone or together.", cover: "look-around", signIn: "gallery-auth-screen" },
  "code-review-app": { icon: GitPullRequestIcon, line: "Finds problems in code changes and suggests fixes.", cover: "overview", signIn: "lattice-auth-screen" },
  "clinic-notes-app": { icon: ClipboardIcon, line: "Turns a clinic visit into checked notes.", cover: "check", signIn: "dialog-auth-screen" },
  "payments-app": { icon: ReceiptIcon, line: "Take payments, send invoices, get paid out.", cover: "take", signIn: "wave-auth-screen" },
};

/** The product that starts from this screen. */
export const productOf = (screen: Screen["name"]) => PRO_PRODUCTS.find((product) => SHOWCASE[product.slug]?.signIn === screen);
