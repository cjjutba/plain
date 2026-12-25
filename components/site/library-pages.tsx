import { navCounts } from "@/lib/nav-counts";

import type { LibraryPage } from "./library-menu";
import { ProBadge } from "./pro-badge";

/* What Plain has, for the nav. A layout calls it on the server, so the words, the numbers and the badge cost a page no JavaScript. */
export function libraryPages(): LibraryPage[] {
  const count = navCounts();
  return [
    { href: "/products", label: "Products", text: "Whole apps, ready to make yours", count: count["/products"], badge: <ProBadge className="ms-auto" /> },
    { href: "/screens", label: "Screens", text: "Full pages, with every step", count: count["/screens"] },
    { href: "/blocks", label: "Blocks", text: "Parts of a page", count: count["/blocks"] },
    { href: "/components", label: "Components", text: "Buttons, fields, menus and more", count: count["/components"] },
    { href: "/icons", label: "Icons", text: "Animated, in many styles", count: count["/icons"] },
  ];
}
