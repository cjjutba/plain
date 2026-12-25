import Link from "next/link";

import { cn } from "@/lib/utils";

import { ProBadge } from "./pro-badge";

/** One kind of thing in the library: its name, and something of it under the name. */
export function HomeKind({ title, href, pro, className, children }: { title: string; href: string; pro?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <li className={cn("relative flex min-w-0 flex-col overflow-hidden rounded-card bg-fill", className)}>
      <h3 className="flex items-center justify-center gap-2 pt-6 text-[17px] font-medium tracking-[-0.015em]">
        <Link href={href} className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-card focus-visible:after:focus-outline-inset">
          {title}
        </Link>
        {pro && <ProBadge />}
      </h3>
      {/* A picture of the kind. The link covers it, so nothing in it can be pressed or reached. */}
      <div aria-hidden inert className="relative min-h-0 flex-1">
        {children}
      </div>
    </li>
  );
}
