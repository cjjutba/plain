import Link from "next/link";

import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

import { FooterArt } from "./footer-art";
import { FRAME } from "./frame";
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
      ["/docs/changelog", "Changelog"],
      ["/docs/faq", "FAQ"],
    ],
  },
];

export function Footer({ wide = false }: { wide?: boolean }) {
  return (
    <footer className={cn(wide && "border-t border-line")}>
      <div className={wide ? "px-5 sm:px-8 xl:px-12" : cn(FRAME, "px-5 sm:px-10 lg:px-14")}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 sm:grid-cols-[1.6fr_repeat(3,1fr)] sm:pt-20">
          <p className="max-w-[14ch] text-[22px] leading-[1.2] font-medium tracking-[-0.025em] max-sm:col-span-2 sm:text-[24px]">React screens and parts you own.</p>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <p className="text-[13.5px] text-ink-2">{c.title}</p>
              <ul className="mt-3.5 grid gap-2.5">
                {c.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="rounded-md text-[14.5px] transition-colors hover:text-ink-2 focus-ring">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-14 pb-10 text-[13px] text-ink-2 sm:pt-20 sm:pb-14">
          <span>© 2026 Plain</span>
          <span className="flex items-center gap-1.5 max-sm:hidden pointer-coarse:hidden">
            Press <Kbd>D</Kbd> to switch light and dark, <Kbd>
              <ModKey />
            </Kbd>{" "}
            <Kbd>K</Kbd> to search
          </span>
        </div>
      </div>
      <FooterArt className={wide ? "h-[230px] sm:h-[300px]" : "h-[230px] sm:h-[400px]"} />
    </footer>
  );
}
