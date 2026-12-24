import Link from "next/link";

import { Button } from "@/components/ui/button";

import { Command, RegistryFirst } from "./copy";
import { Section } from "./section";

export function Cta() {
  return (
    <Section className="text-center">
      <h2 className="mx-auto max-w-[16ch] text-[clamp(30px,4.4vw,52px)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance">
        Start with the login.
      </h2>
      <p className="mx-auto mt-4 max-w-[46ch] text-[16.5px] text-ink-2">It is the first page people see. One command adds all of its steps.</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Command value="npx shadcn@latest add @plain/pill-auth-screen" />
        <Button asChild size="lg" variant="outline">
          <Link href="/screens">Browse all screens</Link>
        </Button>
      </div>
      <RegistryFirst className="mt-4" />
    </Section>
  );
}
