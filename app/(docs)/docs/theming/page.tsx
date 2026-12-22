import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List, Table } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { TokenPlayground } from "@/components/site/tokens-live";

export const metadata: Metadata = docMeta("/docs/theming");

const UTILITIES: [string, string][] = [
  ["bg-page, bg-surface, bg-fill, bg-canvas, bg-field, bg-hover", "Surfaces"],
  ["text-ink, text-ink-2, text-ink-2", "Text"],
  ["border-line, border-line-soft, border-line-strong", "Lines"],
  ["text-brand, bg-brand, ring-brand", "The accent"],
  ["text-ok-ink, text-warn-ink, text-danger-ink", "State"],
  ["rounded-lg, rounded-card, rounded-composer, rounded-pill", "Shape"],
  ["h-control, h-row, h-nav", "Sizes that follow the density"],
  ["shadow-card, shadow-float, shadow-pop, shadow-nav", "Depth"],
  ["text-[length:var(--fs-ui)]", "Interface text size"],
];

export default function Page() {
  return (
    <DocPage
      href="/docs/theming"
      top={<TokenPlayground compact />}
      sections={[
        {
          id: "file",
          title: "The token file",
          body: (
            <>
              <p>
                The CLI writes <Code>styles/plain.css</Code> the first time you add a component. Every colour, size and radius in Plain is a CSS
                variable in that file, and components read nothing else. Change a value there and every component follows.
              </p>
              <Snippet
                name="styles/plain.css"
                lang="css"
                code={`:root {
  --radius: 6px;        /* inputs, menus and nav items, 10px by default */
  --ink: #111827;       /* text and the main button */
}

.dark {
  --surface: #17171a;   /* cards, menus and dialogs */
}`}
              />
              <p>
                The file ends with a block that maps Plain tokens onto the variable names shadcn uses, so shadcn components you already have pick up
                the same look.
              </p>
            </>
          ),
        },
        {
          id: "switches",
          title: "Two switches",
          body: (
            <>
              <p>
                A class and an attribute change the look without touching the file. Put them on html to cover the whole app, menus and dialogs
                included.
              </p>
              <Snippet name="app/layout.tsx" code={`<html lang="en" className="dark" data-density="compact">`} />
              <p>
                <A href="/docs/dark-mode">Dark mode</A> has a page, and so do <A href="/design-system/spacing">spacing and density</A>.
              </p>
            </>
          ),
        },
        {
          id: "accent",
          title: "Your accent",
          body: (
            <>
              <p>
                Plain ships black and white. One token, <Code>--brand</Code>, is left for a colour of your own. It is ink until you give it a
                value, so the kit works without one.
              </p>
              <Snippet
                name="styles/plain.css"
                lang="css"
                code={`:root {
  --brand: #2563eb;      /* light mode */
  --brand-ink: #ffffff;  /* text that sits on the accent */
}

.dark {
  --brand: #5b8cff;      /* a brighter value keeps its weight on black */
}`}
              />
              <List
                items={[
                  "It shows on focus rings, links, switches, checkboxes, radios, sliders, progress and the selected row.",
                  "It never fills a button. The main action is always ink.",
                  "The light value is used for link text, so check it against white. It needs a contrast of at least 4.5 to 1.",
                ]}
              />
            </>
          ),
        },
        {
          id: "utilities",
          title: "Token utilities",
          body: (
            <>
              <p>Build your own screens with the same tokens through Tailwind, and never write a raw hex value.</p>
              <Table head={["Classes", "Used for"]} cols={["64%", "36%"]}>
                {UTILITIES.map(([classes, use]) => (
                  <tr key={use}>
                    <td className="font-mono text-[12.5px] leading-relaxed text-ink">{classes}</td>
                    <td>{use}</td>
                  </tr>
                ))}
              </Table>
              <p>
                Write the interface size as <Code>text-[length:var(--fs-ui)]</Code>. A named size like <Code>text-ui</Code> looks like a colour to{" "}
                <Code>cn()</Code>, which then drops your text colour.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
