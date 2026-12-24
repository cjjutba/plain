import type { AppWindowIcon } from "@/components/icons/app-window";
import { KeyIcon } from "@/components/icons/key";
import { MessageIcon } from "@/components/icons/message";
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
  /** The flow whose picture is on its card. Pick one that is easy to read when it is small. */
  cover: ProFlow["id"];
  /** The free screen it starts from, which has the same look. The page of that screen links to the product. */
  signIn?: Screen["name"];
};

export const SHOWCASE: Record<ProProduct["slug"], Show> = {
  "ai-assistant-app": { icon: MessageIcon, line: "Chat, projects, pictures, plans and settings.", cover: "pictures", signIn: "pill-auth-screen" },
  "user-accounts-app": { icon: KeyIcon, line: "Sign in and user accounts for your app.", cover: "overview", signIn: "circuit-auth-screen" },
};

/** The product that starts from this screen. */
export const productOf = (screen: Screen["name"]) => PRO_PRODUCTS.find((product) => SHOWCASE[product.slug]?.signIn === screen);
