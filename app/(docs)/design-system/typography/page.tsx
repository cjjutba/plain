import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { Snippet } from "@/components/docs/snippet";
import { TokenList, TokenRow } from "@/components/docs/tokens";
import { Code } from "@/components/site/frame";
import { FONTS, WEIGHTS } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/design-system/typography");

export default function Page() {
  return (
    <DocPage
      href="/design-system/typography"
      sections={[
        {
          id: "fonts",
          title: "Two fonts",
          body: (
            <>
              <TokenList>
                {FONTS.map((f) => (
                  <TokenRow
                    key={f.name}
                    preview={<span className={f.mono ? "font-mono text-[14px]" : "text-[17px] font-semibold tracking-[-0.02em]"}>{f.sample}</span>}
                    name={<span className={f.mono ? "font-mono text-[13.5px]" : undefined}>{f.name}</span>}
                    token={f.token}
                    note={f.use}
                  />
                ))}
              </TokenList>
              <p>
                Large numbers, such as a price or a total, stay in Instrument Sans with <Code>tabular-nums</Code>. Mono is for values people copy
                or compare character by character.
              </p>
            </>
          ),
        },
        {
          id: "size",
          title: "Size",
          body: (
            <>
              <p>
                Interface text is <Code>--fs-ui</Code>: 14px, or 13px in compact density. Labels, inputs, menus and rows use it, so switching density
                resizes text and controls together. Hints, counts and other small text keep a fixed size.
              </p>
              <TokenList>
                <TokenRow
                  preview={<span className="text-[length:var(--fs-ui)] font-medium">Aa</span>}
                  name="Interface text"
                  token="--fs-ui"
                  note="Labels, buttons, menus, fields and table cells"
                  value="14px, compact 13px"
                />
              </TokenList>
              <Snippet name="tailwind" lang="html" code={`<p class="text-[length:var(--fs-ui)] text-ink-2">Updated today</p>`} />
              <p>
                Write it in that long form. A named size like <Code>text-ui</Code> looks like a colour to <Code>cn()</Code>, which then drops your
                text colour.
              </p>
            </>
          ),
        },
        {
          id: "weight",
          title: "Weight",
          body: (
            <TokenList>
              {WEIGHTS.map((w) => (
                <TokenRow
                  key={w.weight}
                  preview={
                    <span className="text-[16px]" style={{ fontWeight: Number(w.weight) }}>
                      Aa
                    </span>
                  }
                  name={w.name}
                  token={w.token}
                  note={w.use}
                  value={w.weight}
                />
              ))}
            </TokenList>
          ),
        },
        {
          id: "setup",
          title: "Set the fonts",
          body: (
            <>
              <p>
                The registry doesn&apos;t install fonts, so components use whatever <Code>font-sans</Code> and <Code>font-mono</Code> are in your
                project. To match this site in Next.js, load both fonts and point Tailwind at them.
              </p>
              <Snippet
                name="app/layout.tsx"
                code={`import { Geist_Mono, Instrument_Sans } from "next/font/google"

const sans = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] })
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

// <html className={\`\${sans.variable} \${mono.variable}\`}>`}
              />
              <Snippet
                name="app/globals.css"
                lang="css"
                code={`@theme inline {
  --font-sans: var(--font-instrument), system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;
}`}
              />
            </>
          ),
        },
      ]}
    />
  );
}
