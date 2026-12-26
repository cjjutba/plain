import Link from "next/link";

import { WHOLE_PAGES } from "@/lib/ahead";
import { COMPONENTS } from "@/lib/catalog";
import { ICON_CATEGORIES } from "@/lib/icons";
import { latestCards } from "@/lib/latest";
import { library } from "@/lib/library";
import { PRO_PRODUCTS, PRO_SETS, partsOfKind } from "@/lib/pro";
import { SCREEN_CATEGORIES } from "@/lib/screens";
import { cn } from "@/lib/utils";

import { WIDTH } from "./frame";
import { LibraryGrid } from "./library-grid";
import { ProBadge } from "./pro-badge";

/** How many cards the page carries. The rest come when someone asks for them. */
const FIRST = 12;
/** How many names a column has. */
const NAMES = 5;

type Name = { label: string; href: string };
type Column = { title: string; href: string; /** All of it is Pro, so the title says it once. */ pro?: boolean; names: Name[] };

/* A block from five products, by the name of its picture. */
const BLOCKS = ["loft-composer", "coffer-invoices", "weft-review-list", "vane-query-builder", "alcove-colour-picker"];
/* The parts people look for most. */
const PARTS = ["button", "dialog", "calendar", "data-table", "command"];

const COLUMNS: Column[] = [
  { title: "Products", href: "/products", pro: true, names: PRO_PRODUCTS.map(({ title, slug }) => ({ label: title.replace(/ app$/, ""), href: `/products/${slug}` })) },
  {
    title: "Screens",
    href: "/screens",
    names: [
      ...SCREEN_CATEGORIES.map(({ id, label }) => ({ label, href: `/screens/${id}` })),
      /* The rest is Pro. One line says so, and the free names have no badge between them. */
      { label: `${PRO_SETS.length} more in Pro`, href: "/screens?show=pro" },
    ],
  },
  { title: "Blocks", href: "/blocks", pro: true, names: BLOCKS.flatMap((name) => PRO_PRODUCTS.flatMap((product) => partsOfKind(product, "block").filter((part) => part.name === name).map(({ title, slug }) => ({ label: title, href: `/products/${product.slug}/${slug}` })))) },
  { title: "Components", href: "/components", names: PARTS.map((name) => ({ label: COMPONENTS.find((one) => one.name === name)!.title, href: `/components/${name}` })) },
  { title: "Icons", href: "/icons", names: ICON_CATEGORIES.map(({ id, label }) => ({ label: label.split(" and ")[0], href: `/icons#icons-${id}` })) },
];

/**
 * The library on the home page, which is the whole page for someone who is signed in. A visitor
 * gets the landing page in its place.
 */
export function LibraryHome() {
  const latest = latestCards(library());
  return (
    <section
      aria-label="The library"
      className={`${WIDTH} px-5 pt-7 pb-24 visitor:hidden sm:px-8 sm:pt-10 lg:px-6`}
    >
      <h1 className="sr-only">The library</h1>
      {/* On a phone the pictures come first. The menu of the bar has these too. */}
      <nav aria-label="The library" className="grid gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-[repeat(5,auto)] lg:justify-between max-sm:hidden">
        {COLUMNS.map(({ title, href, pro, names }, n) => (
          <div key={title} className={cn("min-w-0", n > 2 && "max-lg:hidden")}>
            <h2 className="flex items-center gap-2 text-[14px] font-medium">
              <Link href={href} className="rounded-sm transition-colors hover:text-ink-2 focus-ring">
                {title}
              </Link>
              {pro && <ProBadge small />}
            </h2>
            <ul role="list" className="mt-3 grid gap-1">
              {names.slice(0, NAMES).map(({ label, href }) => (
                <li key={href} className="flex min-w-0">
                  <Link href={href} prefetch={WHOLE_PAGES ? false : undefined} className="truncate rounded-sm text-[14.5px] leading-[1.6] text-ink-2 transition-colors hover:text-ink focus-ring">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="sm:mt-12">
        <LibraryGrid first={latest.slice(0, FIRST)} total={latest.length} />
      </div>
    </section>
  );
}
