import Link from "next/link";

import { cn } from "@/lib/utils";

import { FRAME } from "./frame";
import { Logo } from "./nav";

const COLUMNS = [
  {
    title: "Kit",
    links: [
      ["/components", "Components"],
      ["/tokens", "Tokens"],
      ["/gallery", "Gallery"],
    ],
  },
  {
    title: "Guides",
    links: [
      ["/docs#install", "Installation"],
      ["/docs#theming", "Theming"],
      ["/docs#faq", "FAQ"],
    ],
  },
  {
    title: "Plain",
    links: [
      ["/pricing", "Pricing"],
      ["/pricing#roadmap", "What's next"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={cn(FRAME, "px-5 sm:px-10 lg:px-14")}>
        <div className="grid gap-10 py-14 sm:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-3 max-w-[30ch] text-[13.5px] leading-relaxed text-ink-3">Black and white UI for web apps. Built on Radix, installed with the shadcn CLI.</p>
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
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line py-6 text-[12.5px] text-ink-3">
          <span>© 2026 Plain</span>
          <span>
            Press <kbd className="rounded-md bg-fill px-1.5 py-0.5 font-mono text-[11px] text-ink-2">D</kbd> to switch light and dark
          </span>
        </div>
      </div>
    </footer>
  );
}
