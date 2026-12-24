import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { Button } from "@/components/ui/button";

import { Section } from "./section";

export function Cta() {
  return (
    <Section className="text-center">
      <h2 className="mx-auto max-w-[16ch] text-[clamp(32px,4.4vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">Build your product, not its screens.</h2>
      <p className="mx-auto mt-4 max-w-[46ch] text-[16.5px] leading-relaxed text-balance text-ink-2">Sign-in, onboarding, dashboards, billing and more, ready to install.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <Button asChild size="lg">
          <Link href="/screens">
            Browse all screens
            <ArrowRightIcon />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/pro">See Pro</Link>
        </Button>
      </div>
      <p className="mt-6 text-[14px] text-ink-2">
        The kit is free. Billing screens are part of Pro.{" "}
        <Link href="/docs/installation" className="rounded-sm whitespace-nowrap text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-ring">
          How to install
        </Link>
      </p>
    </Section>
  );
}
