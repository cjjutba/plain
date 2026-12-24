import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List } from "@/components/docs/page";
import { Hex, TokenList, TokenRow } from "@/components/docs/tokens";
import { Code } from "@/components/site/frame";
import { COLOUR_GROUPS } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/design-system/colour");

export default function Page() {
  return (
    <DocPage
      href="/design-system/colour"
      top={
        <p className="text-[14px] leading-relaxed text-ink-2">
          Each square shows the token in the mode this site is in now. The light and dark values are on the right.
        </p>
      }
      sections={[
        ...COLOUR_GROUPS.map((g) => ({
          id: g.id,
          title: g.title,
          body: (
            <>
              <p>{g.text}</p>
              <TokenList>
                {g.tokens.map((t) => (
                  <TokenRow
                    key={t.token}
                    preview={t.text ? <span className="text-[15px] font-semibold">Aa</span> : null}
                    previewClassName={t.text ? undefined : "border-line-strong"}
                    name={t.name}
                    token={`bg-${t.token.slice(2)}`.replace(/^bg-(ink|ok|warn|danger)/, "text-$1")}
                    note={t.use}
                    value={
                      <span className="flex flex-wrap gap-x-3 gap-y-1 sm:justify-end">
                        <Hex value={t.light} label="Light" />
                        <Hex value={t.dark} label="Dark" />
                      </span>
                    }
                    previewStyle={t.text ? { color: `var(${t.token})` } : { background: `var(${t.token})` }}
                  />
                ))}
              </TokenList>
            </>
          ),
        })),
        {
          id: "rules",
          title: "How colour is used",
          body: (
            <List
              items={[
                "The interface is white and black. Colour means state, or the one accent.",
                <>
                  A state has one value for marks and one for words. Write <Code>bg-ok</Code> for a dot and <Code>text-ok-ink</Code> for text. The{" "}
                  <A href="/docs/accessibility#contrast">contrast</A> of each is listed under Accessibility.
                </>,
                "Label dots on badges are the only decorative colour.",
                <>
                  The accent marks what is selected, linked or in progress. It is blue until you set your own, as{" "}
                  <A href="/docs/theming#accent">Theming</A> shows.
                </>,
                <>
                  Light values are on <Code>:root</Code> and dark values on <Code>.dark</Code>, so the switch is one class.
                </>,
                <>
                  Use the Tailwind name, such as <Code>bg-surface</Code> or <Code>text-ink-2</Code>. The name is the token without the two dashes.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}
