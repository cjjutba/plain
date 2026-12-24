import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List, Table } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { TokenPlayground } from "@/components/site/tokens-live";

export const metadata: Metadata = docMeta("/docs/theming");

const UTILITIES: [string, string][] = [
  ["bg-page, bg-surface, bg-fill, bg-canvas, bg-field, bg-hover", "Surfaces"],
  ["text-ink, text-ink-2, text-ink-3", "Text"],
  ["border-line, border-line-soft, border-line-strong, border-line-field, border-edge", "Lines"],
  ["text-brand, bg-brand, text-brand-ink", "The accent"],
  ["text-ok-ink, text-warn-ink, text-danger-ink", "State, as words and icons"],
  ["bg-ok, bg-warn, bg-danger, border-danger", "State, as dots, tints and borders"],
  ["focus-ring, focus-ring-inset, focus-outline, focus-outline-inset", "The focus outline"],
  ["rounded-lg, rounded-(--card-radius), rounded-(--composer-radius), rounded-full", "Shape"],
  ["h-control, h-row, h-nav", "Sizes that follow the density"],
  ["shadow-card, shadow-float, shadow-pop, shadow-raised", "Depth"],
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
                The CLI writes <Code>styles/plain.css</Code> the first time you add a component. Every colour, radius and control size in Plain is a CSS
                variable in that file, with a light and a dark value where it needs one.
              </p>
              <p>
                Leave that file as it is. Every component depends on it, so each <Code>add</Code> brings the newest copy, and your edits would stand in the
                way of it. Set your values in your own stylesheet instead, below the imports.
              </p>
            </>
          ),
        },
        {
          id: "change",
          title: "Change a value",
          body: (
            <>
              <Snippet
                name="app/globals.css"
                lang="css"
                code={`@import "../styles/plain.css";

/* yours, below every import */
:root,
.light {
  --ink: #111827;       /* text and the main button */
}

.dark {
  --ink: #f9fafb;
  --surface: #17171a;   /* cards, menus and dialogs */
}

:root:root {
  --radius: 6px;        /* inputs, menu items and nav items, 10px by default */
}`}
              />
              <List
                items={[
                  "Your lines win because they come later. No !important and no edit to a component.",
                  <>
                    For the same reason a colour set only under <Code>:root</Code> holds in dark mode too. Give <Code>.dark</Code> a value of its own.
                  </>,
                  <>
                    <Code>--radius</Code> needs the doubled <Code>:root:root</Code>. <Code>shadcn init</Code> writes a radius in the same file, and Plain
                    uses the doubled selector to win over it.
                  </>,
                  <>
                    The names shadcn uses, such as <Code>--primary</Code> and <Code>--border</Code>, follow Plain&apos;s tokens, so shadcn components you
                    already have pick up the look. Change the Plain token, not those.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          id: "switches",
          title: "Two switches",
          body: (
            <>
              <p>
                A class and an attribute change the look without any CSS. Put them on html to cover the whole app, menus and dialogs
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
                Plain is white and black with one blue accent. It is a single token, <Code>--brand</Code>. Give it another value and every part
                that uses the accent follows. For no accent at all, set <Code>--brand</Code> to <Code>var(--ink)</Code> and{" "}
                <Code>--brand-ink</Code> to <Code>var(--page)</Code>, in both modes.
              </p>
              <Snippet
                name="app/globals.css"
                lang="css"
                code={`:root,
.light {
  --brand: #7a35e0;      /* light mode */
  --brand-ink: #ffffff;  /* text that sits on the accent */
}

.dark {
  --brand: #b18cff;      /* a brighter value keeps its weight on black */
  --brand-ink: #0a0a0a;
}`}
              />
              <List
                items={[
                  "It shows on the focus outline, links, switches, checkboxes, radios, sliders, progress, the selected row, the open tab and today in a calendar.",
                  "It never fills a button. The main action is always ink.",
                  "A screen with a look of its own, such as a login, keeps its colours. They are in the list at the top of its file.",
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
              <p>Build your own screens with the same tokens through Tailwind, and keep raw hex values out of them.</p>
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
              <p>
                For corners on a Plain component, use the four in the table. The short names <Code>rounded-card</Code>, <Code>rounded-composer</Code>{" "}
                and <Code>rounded-pill</Code> work on elements of your own, but <Code>cn()</Code> does not know them, so the component&apos;s corner can stay.
                To change every card at once, set <Code>--card-radius</Code>.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
