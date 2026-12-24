import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { findScreen } from "@/lib/screens";

import { LiveFrame } from "./live-frame";

/** A free screen, running and still, with a link under it. */
export function Shot({
  name,
  href = `/screens/${name}`,
  title,
  text,
  className,
  width = 1280,
  height = 800,
}: {
  name: string;
  href?: string;
  title?: string;
  text?: string;
  className?: string;
  width?: number;
  height?: number;
}) {
  const screen = findScreen(name);
  if (!screen) return null;
  return (
    <div className={`group relative min-w-0 ${className ?? ""}`}>
      <LiveFrame still src={`/view/${name}${screen.mode ? `?mode=${screen.mode}` : ""}`} title={`${screen.title} preview`} width={width} height={height} className="rounded-card border border-line transition-colors group-hover:border-ink-3" />
      <Link href={href} className="mt-3 flex items-center gap-1.5 text-[14.5px] font-medium outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline">
        {title ?? screen.title}
        <ArrowUpRightIcon className="size-3.5 text-ink-3 transition-colors group-hover:text-ink" />
      </Link>
      {text && <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{text}</p>}
    </div>
  );
}
