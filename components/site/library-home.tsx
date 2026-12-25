import Link from "next/link";

import { COMPONENTS } from "@/lib/catalog";
import { ICON_CATEGORIES } from "@/lib/icons";
import { latestCards } from "@/lib/latest";
import { library } from "@/lib/library";
import { PRO_PRODUCTS, PRO_SETS, partsOfKind } from "@/lib/pro";
import { SCREEN_CATEGORIES } from "@/lib/screens";
import { cn } from "@/lib/utils";

import { LibraryGrid } from "./library-grid";
import { LibrarySearch } from "./library-search";
import { PlainMark } from "./logo";
import { ProBadge } from "./pro-badge";

/** How many cards the page carries. The rest come when someone asks for them. */
const FIRST = 12;
/** How many names a column has. */
const NAMES = 5;

type Name = { label: string; href: string; pro?: boolean };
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
      /* The first word is enough beside the others: "Billing and upgrades". */
      ...PRO_SETS.map(({ id, label }) => ({ label: label.split(" and ")[0], href: `/screens/${id}`, pro: true })),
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
  return (
    <section
      aria-label="The library"
      className={cn(
        "member:px-5 member:pt-8 member:pb-24 sm:member:px-10 sm:member:pt-12 lg:member:px-14",
        "visitor:mx-3 visitor:overflow-hidden visitor:rounded-[24px] visitor:border visitor:border-line visitor:bg-surface visitor:px-5 visitor:pt-5 visitor:pb-7 sm:visitor:mx-8 sm:visitor:px-8 lg:visitor:mx-12",
        className,
      )}
    >
      <h1 className="sr-only visitor:hidden">The library</h1>
      <div className="relative flex items-center justify-center gap-4 member:hidden">
        <PlainMark className="absolute left-0 max-sm:hidden" />
        <LibrarySearch />
      </div>
      <nav aria-label="The library" className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 lg:grid-cols-5 visitor:mt-9 visitor:gap-y-8">
        {COLUMNS.map(({ title, href, pro, names }, n) => (
          <div key={title} className={cn("min-w-0", n === 4 && "max-lg:hidden", n === 3 && "sm:max-lg:hidden")}>
            <h2 className="flex items-center gap-2 text-[13.5px] text-ink-2">
              <Link href={href} className="rounded-sm transition-colors hover:text-ink focus-ring">
                {title}
              </Link>
              {pro && <ProBadge />}
            </h2>
            <ul role="list" className="mt-3 grid gap-1">
              {names.slice(0, NAMES).map((name) => (
                <li key={name.href} className="flex min-w-0 items-center gap-2">
                  <Link href={name.href} className="truncate rounded-sm text-[clamp(17px,1.5vw,20px)] leading-[1.4] font-medium tracking-[-0.02em] transition-colors hover:text-ink-2 focus-ring visitor:text-[clamp(16px,1.5vw,19px)] visitor:leading-[1.35]">
                    {name.label}
                  </Link>
                  {name.pro && <ProBadge small />}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="mt-14 visitor:mt-10 sm:member:mt-16">
        <LibraryGrid first={latestCards(library()).slice(0, FIRST)} />
      </div>
    </section>
  );
}
