import Link from "next/link";

import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

import { FooterArt } from "./footer-art";
import { GUTTER } from "./frame";
import { ModKey } from "./mod-key";

const LINK = "rounded-md text-[14.5px] text-ink-2 transition-colors hover:text-ink focus-ring";

const COLUMNS = [
  {
    title: "Library",
    links: [
      ["/products", "Products"],
      ["/screens", "Screens"],
      ["/blocks", "Blocks"],
      ["/components", "Components"],
      ["/icons", "Icons"],
      ["/skills", "Skills"],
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

const LEGAL = [
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/refunds", "Refunds"],
  ["https://github.com/cjjutba/plain/blob/main/LICENSE", "License"],
];

export function Footer({ wide = false }: { wide?: boolean }) {
  const inside = wide ? "px-5 sm:px-8 xl:px-12" : GUTTER;
  return (
    /* A list above it can grow while it is in the window. Then it moves down, and the browser doesn't hold it in place. */
    <footer className={cn("relative isolate overflow-hidden [overflow-anchor:none]", wide && "border-t border-line")}>
      {/* On the smallest phones the last row takes two lines, so it starts above both. */}
      <FooterArt className="absolute inset-x-0 bottom-0 -z-10 h-[400px] max-[359px]:bottom-8 sm:h-[500px]" />
      <div className={cn(inside, "grid grid-cols-2 gap-x-6 gap-y-10 pt-14 sm:grid-cols-[1.6fr_repeat(3,1fr)] sm:pt-20 xl:grid-cols-[1fr_repeat(3,220px)]")}>
        <div className="max-sm:col-span-2">
          <p className="max-w-[14ch] text-[22px] leading-[1.2] font-medium tracking-[-0.025em] sm:text-[24px]">React screens and parts you own.</p>
          <p className="mt-5 grid justify-items-start gap-2 text-[13px] text-ink-2 max-sm:hidden pointer-coarse:hidden">
            <span className="flex items-center gap-1.5">
              <Kbd>D</Kbd> Light or dark
            </span>
            <span className="flex items-center gap-1.5">
              <Kbd>
                <ModKey />
              </Kbd>
              <Kbd>K</Kbd> Search
            </span>
          </p>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <p className="text-[14.5px]">{c.title}</p>
            <ul className="mt-3.5 grid gap-2.5">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={LINK}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={cn(inside, "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-[270px] pb-7 text-[14.5px] text-ink-2 sm:pt-[350px]")}>
        <span>© 2026 Plain</span>
        <ul className="flex gap-3.5 sm:gap-7">
          {LEGAL.map(([href, label]) => (
            <li key={href}>
              <Link href={href} className={LINK}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
