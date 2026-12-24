import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { findScreen } from "@/lib/screens";
import { cardShots } from "@/lib/shots";

import { ProPicture } from "./pro-picture";

/** A picture of a free screen, with a link under it. */
export function Shot({
  name,
  href = `/screens/${name}`,
  title,
  text,
  className,
}: {
  name: string;
  href?: string;
  title?: string;
  text?: string;
  className?: string;
}) {
  const screen = findScreen(name);
  if (!screen) return null;
  return (
    <div className={`group relative min-w-0 ${className ?? ""}`}>
      <div className="overflow-hidden rounded-card border border-line transition-colors group-hover:border-ink-3">
        <ProPicture pictures={cardShots(name, screen)} mode={screen.mode} sizes="(min-width: 768px) 352px, calc(100vw - 40px)" alt="" />
      </div>
      <Link href={href} className="mt-3 flex items-center gap-1.5 text-[14.5px] font-medium outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
        {title ?? screen.title}
        <ArrowUpRightIcon className="size-3.5 text-ink-3 transition-colors group-hover:text-ink" />
      </Link>
      {text && <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{text}</p>}
    </div>
  );
}
