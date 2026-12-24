import Link from "next/link";

import { MARK } from "@/lib/mark";
import { cn } from "@/lib/utils";

/** The mark alone, in the colours of the page. `className` sets its size. Over 24 pixels, turn `small` off. */
export function PlainMark({ small = true, className }: { small?: boolean; className?: string }) {
  const { body, stone } = small ? MARK.small : MARK;
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-[22px] shrink-0", className)}>
      <path d={body} className="fill-ink" />
      <path d={stone} className="fill-brand" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex w-fit shrink-0 items-center gap-2 rounded-md text-[16px] font-semibold tracking-[-0.015em] focus-ring">
      <PlainMark />
      Plain
    </Link>
  );
}
