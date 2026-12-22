import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { List } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { TokenList, TokenRow } from "@/components/docs/tokens";
import { Code } from "@/components/site/frame";
import { RADII } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/design-system/radius");

export default function Page() {
  return (
    <DocPage
      href="/design-system/radius"
      sections={[
        {
          id: "scale",
          title: "The scale",
          body: (
            <>
              <TokenList>
                {RADII.map((r) => (
                  <TokenRow
                    key={r.cls}
                    preview={<span className={`size-6 translate-x-1.5 translate-y-1.5 border-t-2 border-l-2 border-ink ${r.cls}`} />}
                    name={r.name}
                    token={r.cls}
                    note={r.use}
                    value={r.value}
                  />
                ))}
              </TokenList>
              <p>Radii are the same in both densities and both modes.</p>
            </>
          ),
        },
        {
          id: "rules",
          title: "Which one to use",
          body: (
            <List
              items={[
                "If you press it and it is one line tall, it is a pill: buttons, tabs, chips, badges.",
                "If you type in it, it has the small radius. A field is a box, not a pill.",
                "If it holds other things, it has the card radius.",
                "A shape inside another has a smaller radius than its parent. A menu item is 10px inside a 14px menu.",
              ]}
            />
          ),
        },
        {
          id: "change",
          title: "Change it",
          body: (
            <>
              <p>
                <Code>--radius</Code> sets the small radius, and Tailwind derives <Code>rounded-xl</Code> from it. The card, composer and pill
                radii are fixed values in the <Code>@theme</Code> block at the bottom of the token file.
              </p>
              <Snippet
                name="styles/plain.css"
                lang="css"
                code={`:root {
  --radius: 6px;        /* inputs, menu items */
}

@theme inline {
  --radius-card: 12px;  /* cards, dialogs */
}`}
              />
            </>
          ),
        },
      ]}
    />
  );
}
