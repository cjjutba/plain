import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

/** A page that isn't built yet: what it will hold, and where to go meanwhile. */
export function Soon({ label, title, text }: { label: string; title: string; text: string }) {
  return (
    <section className="grid flex-1 place-items-center px-5 py-16 text-center sm:px-10 sm:py-24">
      <div>
        <Badge dot="var(--warn)">In the works</Badge>
        <p className="mt-7 text-[13px] font-medium text-ink-2">{label}</p>
        <h1 className="mx-auto mt-3 max-w-[16ch] text-[clamp(34px,5vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance">{title}</h1>
        <p className="mx-auto mt-5 max-w-[48ch] text-[16.5px] leading-relaxed text-ink-2">{text}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/components">
              Browse components
              <ArrowRightIcon />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/pricing#roadmap">See what&apos;s next</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
