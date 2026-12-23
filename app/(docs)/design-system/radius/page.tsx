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
                <Code>--radius</Code> sets the small radius, and <Code>rounded-xl</Code> follows it at 1.4 times. Cards and the composer have a
                variable of their own. The pill is always round. Put your values in your own CSS, below the import of <Code>plain.css</Code>.
              </p>
              <Snippet
                name="app/globals.css"
                lang="css"
                code={`:root:root {
  --radius: 6px;           /* inputs, menu items */
  --card-radius: 12px;     /* cards, dialogs */
  --composer-radius: 18px; /* the chat composer */
}`}
              />
              <p>
                Write <Code>:root:root</Code>, twice. <Code>shadcn init</Code> puts a <Code>--radius</Code> of its own in your CSS, so Plain sets its
                value with the doubled selector to win over that one, and yours has to match it.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
