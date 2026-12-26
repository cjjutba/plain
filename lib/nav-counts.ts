import { COUNT } from "@/lib/catalog";
import { ICONS } from "@/lib/icons";
import { PRO_COUNT, PRO_PRODUCTS, PRO_SCREENS } from "@/lib/pro";
import { SCREEN_COUNT } from "@/lib/screens";
import { SKILLS } from "@/lib/skills";

/** How many of each kind there are, by the address of its page: what that page lists. */
export type NavCounts = Record<"/products" | "/screens" | "/blocks" | "/components" | "/icons" | "/skills", number>;

/* Only for the server: it reads every list. */
export const navCounts = (): NavCounts => ({
  "/products": PRO_PRODUCTS.length,
  /* The screens of a product are on its own page, so they don't count here. */
  "/screens": SCREEN_COUNT + PRO_SCREENS.length,
  "/blocks": PRO_COUNT.blocks,
  "/components": COUNT + PRO_COUNT.components,
  "/icons": ICONS.length,
  "/skills": SKILLS.length,
});
