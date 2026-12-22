import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { Snippet } from "@/components/docs/snippet";
import { TokenList, TokenRow } from "@/components/docs/tokens";
import { Code } from "@/components/site/frame";
import { DensitySeg } from "@/components/site/look";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DENSITY, SPACING } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/design-system/spacing");

/* A small drawing of each density token. */
const DENSITY_PREVIEW: Record<string, React.ReactNode> = {
  "--control": <span className="h-3.5 w-5 rounded-pill border border-ink-3" />,
  "--row": (
    <span className="grid w-5 gap-1">
      <span className="h-px bg-ink-3" />
      <span className="h-px bg-ink-3" />
      <span className="h-px bg-ink-3" />
    </span>
  ),
  "--nav": <span className="h-2.5 w-5 rounded-[3px] bg-ink-3" />,
  "--fs-ui": <span className="text-[length:var(--fs-ui)] font-medium">Aa</span>,
};

export default function Page() {
  return (
    <DocPage
      href="/design-system/spacing"
      sections={[
        {
          id: "grid",
          title: "A 4px grid",
          body: (
            <>
              <p>
                Spacing uses the Tailwind scale, where one step is 4px. The kit keeps to a few steps, so the same gap means the same thing on
                every screen.
              </p>
              <TokenList>
                {SPACING.map((step) => (
                  <TokenRow
                    key={step.token}
                    preview={<span className="h-4 rounded-[2px] bg-ink-3" style={{ width: step.px }} />}
                    name={<span className="font-mono text-[13px]">{step.token}</span>}
                    note={step.use}
                    value={`${step.px}px`}
                  />
                ))}
              </TokenList>
              <p>Space between things that belong together is small. Space between groups is at least twice that.</p>
            </>
          ),
        },
        {
          id: "density",
          title: "Density",
          body: (
            <>
              <p>
                Controls come in two sizes. Comfortable is the default and suits chat, start pages and settings. Compact suits long lists and
                tables. Try it on this page.
              </p>
              <DensitySeg />
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface p-5 shadow-card">
                <Input placeholder="Search" aria-label="Example input" className="w-44" />
                <Button variant="secondary">Filter</Button>
                <Button>New issue</Button>
              </div>
              <TokenList>
                {DENSITY.map((d) => (
                  <TokenRow
                    key={d.token}
                    preview={DENSITY_PREVIEW[d.token]}
                    name={d.name}
                    token={d.cls}
                    note={d.use}
                    value={`${d.comfortable}, compact ${d.compact}`}
                  />
                ))}
              </TokenList>
            </>
          ),
        },
        {
          id: "set",
          title: "Set the density",
          body: (
            <>
              <p>
                Put <Code>data-density=&quot;compact&quot;</Code> on html for the whole app, or on one container. Text and controls resize
                together, because both read the same tokens.
              </p>
              <Snippet name="app/invoices/page.tsx" code={`<div data-density="compact">\n  <InvoiceTable />\n</div>`} />
              <p>Gaps and padding stay the same in both. Only the height of controls and rows, and the text size, change.</p>
            </>
          ),
        },
      ]}
    />
  );
}
