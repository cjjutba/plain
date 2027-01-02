import { SALE } from "@/lib/pricing";

/** The sale (lib/pricing.ts), as the banner of the landing page and the card in the sidebar say it. Both leave when it is over. */
export const OFFER = { lead: SALE.name, go: "Unlock Pro", href: "/pricing" };

/* Closing it in one place closes it in both. Another sale is a new one, so someone who closed this one sees it. */
export const OFFER_ID = `sale-${SALE.price}-${SALE.ends}`;
export const OFFER_KEY = "plain-offer-closed";
