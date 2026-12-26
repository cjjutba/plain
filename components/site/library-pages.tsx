import { navCounts } from "@/lib/nav-counts";

import { BlocksArt, ComponentsArt, IconsArt, ProductsArt, ScreensArt, SkillsArt } from "./library-art";
import type { LibraryPage } from "./main-nav";
import { ProBadge } from "./pro-badge";

/* What Plain has, for the nav. A layout calls it on the server, so the drawings, the numbers and the badge cost a page no JavaScript. */
export function libraryPages(): LibraryPage[] {
  const count = navCounts();
  return [
    { href: "/products", label: "Products", count: count["/products"], art: <ProductsArt />, badge: <ProBadge small /> },
    { href: "/screens", label: "Screens", count: count["/screens"], art: <ScreensArt /> },
    { href: "/blocks", label: "Blocks", count: count["/blocks"], art: <BlocksArt />, badge: <ProBadge small /> },
    { href: "/components", label: "Components", count: count["/components"], art: <ComponentsArt /> },
    { href: "/icons", label: "Icons", count: count["/icons"], art: <IconsArt /> },
    { href: "/skills", label: "Skills", count: count["/skills"], art: <SkillsArt />, badge: <ProBadge small /> },
  ];
}
