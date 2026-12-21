import Link from "next/link";

import { Button } from "@/components/ui/button";

import { Command } from "./copy";
import { Section } from "./frame";

export function Cta() {
  return (
    <Section className="isolate text-center">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10 [--grid-mask:radial-gradient(ellipse_60%_80%_at_50%_100%,#000_20%,transparent_70%)]" />
      <h2 className="mx-auto max-w-[16ch] text-[clamp(30px,4.4vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
        Start with one button.
      </h2>
      <p className="mx-auto mt-4 max-w-[46ch] text-[16.5px] text-ink-2">It brings the tokens with it. Add the rest when a screen needs them.</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Command value="npx shadcn@latest add @plain/button" />
        <Button asChild size="lg" variant="outline">
          <Link href="/docs">Read the docs</Link>
        </Button>
      </div>
    </Section>
  );
}
