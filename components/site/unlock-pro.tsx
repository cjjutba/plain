import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** The way to the prices. Someone who has Pro already doesn't see it. */
export function UnlockPro({ className, variant }: { className?: string; variant?: "secondary" }) {
  return (
    <Button asChild size="lg" variant={variant} className={cn("px-5 [html[data-member=pro]_&]:hidden", className)}>
      <Link href="/pricing">Unlock Pro</Link>
    </Button>
  );
}
