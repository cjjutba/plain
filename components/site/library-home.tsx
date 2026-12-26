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
import { LibrarySearch } from "./library-search";
import { PlainMark } from "./logo";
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
 * The library on the home page. For someone who is signed in it is the whole page. A visitor
 * sees the top of it in a window under the headline, and it works there too. It is one
 * element that changes with `member:` and `visitor:`, so the page has it once.
 */
export function LibraryHome({ className }: { className?: string }) {
  const latest = latestCards(library());
  return (
    <section
      aria-label="The library"
      className={cn(
        `${WIDTH} member:px-5 member:pt-7 member:pb-24 sm:member:px-8 sm:member:pt-10 lg:member:px-6`,
        "visitor:w-[calc(100%-24px)] visitor:max-w-[1752px] visitor:overflow-hidden visitor:rounded-[24px] visitor:border visitor:border-line visitor:bg-surface visitor:px-5 visitor:pt-5 visitor:pb-7 sm:visitor:w-[calc(100%-64px)] sm:visitor:px-8 lg:visitor:w-[calc(100%-48px)]",
        className,
      )}
    >
      <h1 className="sr-only visitor:hidden">The library</h1>
      <div className="relative flex items-center justify-center gap-4 member:hidden">
        <PlainMark className="absolute left-0 max-sm:hidden" />
        <LibrarySearch />
      </div>
      {/* On a phone the pictures come first for someone who is signed in. The menu of the bar has these too. */}
      <nav aria-label="The library" className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-[repeat(5,auto)] lg:justify-between max-sm:member:hidden visitor:mt-9 visitor:gap-y-8">
        {COLUMNS.map(({ title, href, pro, names }, n) => (
          <div key={title} className={cn("min-w-0", n === 4 && "max-lg:hidden", n === 3 && "sm:max-lg:hidden")}>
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
      <div className="sm:mt-12 visitor:mt-10">
        <LibraryGrid first={latest.slice(0, FIRST)} total={latest.length} />
      </div>
    </section>
  );
}
