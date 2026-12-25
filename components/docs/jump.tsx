import Link from "next/link";

import { ProBadge } from "@/components/site/pro-badge";

/** The chips at the top of a long page that go to its parts. */
export function Jump({ items }: { items: { href: string; label: string; count: number; pro?: boolean }[] }) {
  return (
    <nav aria-label="Categories" className="mt-8 flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="inline-flex h-8 items-center gap-2 rounded-pill bg-fill px-3.5 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring">
          {item.label}
          <span className="font-mono text-[11.5px] text-ink-2 tabular-nums">{item.count}</span>
          {item.pro && <ProBadge small className="-mr-1.5 h-[18px] px-1.5 text-[11px]" />}
        </Link>
      ))}
    </nav>
  );
}
