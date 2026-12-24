import Link from "next/link";

import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

import { FRAME } from "./frame";
import { Logo } from "./logo";
import { ModKey } from "./mod-key";

const COLUMNS = [
  {
    title: "Library",
    links: [
      ["/products", "Products"],
      ["/screens", "Screens"],
      ["/blocks", "Blocks"],
      ["/components", "Components"],
      ["/icons", "Icons"],
    ],
  },
  {
    title: "Docs",
    links: [
      ["/docs", "Introduction"],
      ["/docs/installation", "Installation"],
      ["/design-system", "Design system"],
      ["/docs/mcp", "MCP server"],
    ],
  },
  {
    title: "Plain",
    links: [
      ["/pro", "Pro"],
      ["/pricing", "Pricing"],
      ["/showcase", "Showcase"],
      ["/docs/changelog", "Changelog"],
      ["/docs/faq", "FAQ"],
    ],
  },
];

export function Footer({ wide = false }: { wide?: boolean }) {
  return (
    <footer className={cn(wide && "border-t border-line")}>
      <div className={wide ? "px-5 sm:px-8 xl:px-12" : cn(FRAME, "px-5 sm:px-10 lg:px-14")}>
        <div className="grid gap-10 py-14 sm:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-3 max-w-[30ch] text-[13.5px] leading-relaxed text-ink-2">Whole products, screens and parts for React, as code you own.</p>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <p className="text-[13px] font-medium">{c.title}</p>
              <ul className="mt-3 grid gap-2">
                {c.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-[13.5px] text-ink-2 transition-colors hover:text-ink">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={cn("flex flex-wrap items-center justify-between gap-3 py-6 text-[12.5px] text-ink-2", wide && "border-t border-line")}>
          <span>© 2026 Plain</span>
          <span className="flex items-center gap-1.5">
            Press <Kbd>D</Kbd> to switch light and dark, <Kbd>
              <ModKey />
            </Kbd>{" "}
            <Kbd>K</Kbd> to search
          </span>
        </div>
      </div>
    </footer>
  );
}
