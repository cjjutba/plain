import Link from "next/link";

import { PlayIcon } from "@/components/icons/play";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Opens a free screen or block, live, in the whole window. It goes over a picture of it, above
 * the link that covers the card, so the box around the picture needs `relative`.
 */
export function TryLink({ name, title, className }: { name: string; /** What it opens, for a screen reader. */ title: string; className?: string }) {
  return (
    <Button asChild size="sm" variant="secondary" className={cn("absolute right-3 bottom-3 z-1 border border-line bg-raised text-ink shadow-float", className)}>
      {/* The page is only a bar and a frame, so there is nothing worth fetching ahead for every card. */}
      <Link href={`/try/${name}`} prefetch={false} aria-label={`Try ${title}`}>
        <PlayIcon />
        Try it
      </Link>
    </Button>
  );
}
