import { BLOCK_COUNT } from "@/lib/blocks";
import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { PRO_COUNT, PRO_PRODUCTS, PRO_SCREENS } from "@/lib/pro";
import { SCREEN_COUNT } from "@/lib/screens";

/** How many of each kind there are, by the address of its page: what that page lists, free and Pro. */
export type NavCounts = Record<"/products" | "/screens" | "/blocks" | "/components" | "/icons", number>;

/* Only for the server: it reads every list. */
export const navCounts = (): NavCounts => ({
  "/products": PRO_PRODUCTS.length,
  /* The screens of a product are on its own page, so they don't count here. */
  "/screens": SCREEN_COUNT + PRO_SCREENS.length,
  "/blocks": BLOCK_COUNT + PRO_COUNT.blocks,
  "/components": COUNT + PRO_COUNT.components,
  "/icons": ICONS.length,
});
