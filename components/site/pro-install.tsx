import Link from "next/link";

import { installOf } from "@/lib/accounts";
import { cn } from "@/lib/utils";

import { LINK } from "./account/box";
import { Command } from "./copy";

/**
 * What someone with Pro sees in the place of the prices: the command that installs these parts, and that
 * they have it. It is in every page and hidden from anyone else, and it opens nothing: the key does.
 */
export function ProInstall({ id, names, className }: { id?: string; /** What the shadcn CLI installs, one name or more. */ names: string[]; className?: string }) {
  return (
    <div id={id} className={cn("grid justify-items-start gap-2 not-pro:hidden *:min-w-0", className)}>
      <Command value={installOf(...names)} />
      <p className="text-[13px] text-ink-2">
        Included in your Pro.{" "}
        <Link href="/account#pro" className={LINK}>
          Your key
        </Link>
      </p>
    </div>
  );
}
