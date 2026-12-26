import Link from "next/link";

import { PlainMark } from "@/components/blocks/plain-mark";

export function Logo() {
  return (
    <Link href="/" className="flex w-fit shrink-0 items-center gap-2 rounded-md text-[16px] font-semibold tracking-[-0.015em] focus-ring">
      <PlainMark className="size-[22px]" />
      Plain
    </Link>
  );
}
