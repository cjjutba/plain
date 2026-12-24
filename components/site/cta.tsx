import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Button } from "@/components/ui/button";

import { Section } from "./section";

export function Cta() {
  return (
    <Section className="pb-24 text-center sm:pb-32">
      <h2 className="mx-auto max-w-[16ch] text-[min(9.2vw,68px)] leading-[1.02] font-semibold tracking-[-0.05em] text-balance">Build your product, not its screens.</h2>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <Button asChild size="lg">
          <Link href="/screens">
            Browse screens
            <ArrowRightIcon />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/pro">See Pro</Link>
        </Button>
      </div>
      <p className="mt-6 text-[14px] text-ink-2">
        <Link href="/docs/installation" className="rounded-sm whitespace-nowrap text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-ring">
          How to install
        </Link>
      </p>
    </Section>
  );
}
