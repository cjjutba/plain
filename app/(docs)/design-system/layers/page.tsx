import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { List } from "@/components/docs/page";
import { Hex, TokenList, TokenRow } from "@/components/docs/tokens";
import { Code } from "@/components/site/frame";
import { SURFACES, Z_LAYERS } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/design-system/layers");

export default function Page() {
  return (
    <DocPage
      href="/design-system/layers"
      sections={[
        {
          id: "surfaces",
          title: "Surfaces",
          body: (
            <>
              <p>
                Three surfaces stack to make a screen. In light mode the page and a card are both white, and the border tells them apart. In
                dark mode each step up is a lighter grey.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {(["light", "dark"] as const).map((mode) => (
                  <div key={mode} className={`${mode} rounded-xl border border-line bg-canvas p-4 text-ink`}>
                    <p className="font-mono text-[12px] text-ink-2">canvas</p>
                    <div className="mt-3 rounded-lg border border-line bg-page p-4">
                      <p className="font-mono text-[12px] text-ink-2">page</p>
                      <div className="mt-3 rounded-lg border border-line bg-surface p-4 shadow-card">
                        <p className="font-mono text-[12px] text-ink-2">surface</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <TokenList>
                {SURFACES.map((t) => (
                  <TokenRow
                    key={t.cls}
                    preview={null}
                    previewClassName={`${t.cls} border-line-strong`}
                    name={t.name}
                    token={t.cls}
                    note={t.use}
                    value={
                      <span className="flex flex-wrap gap-x-3 gap-y-1 sm:justify-end">
                        <Hex value={t.light} label="Light" />
                        <Hex value={t.dark} label="Dark" />
                      </span>
                    }
                  />
                ))}
              </TokenList>
            </>
          ),
        },
        {
          id: "order",
          title: "What sits above what",
          body: (
            <>
              <p>The kit uses two z-index values, 10 and 50, and leaves the rest of the scale to your app. The middle row is where your own sticky parts go.</p>
              <TokenList>
                {Z_LAYERS.map((z, n) => (
                  <TokenRow
                    key={z.value}
                    preview={
                      <span className="relative block size-6">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className={`absolute size-3.5 rounded-[4px] border ${i === n ? "border-ink bg-ink" : "border-ink-3 bg-surface"}`}
                            style={{ left: i * 5, top: i * 5, zIndex: i }}
                          />
                        ))}
                      </span>
                    }
                    name={z.name}
                    token={z.value}
                    note={z.use}
                  />
                ))}
              </TokenList>
              <p>Toasts sit above all of them. Sonner keeps them on top, so a toast is never hidden by a dialog.</p>
            </>
          ),
        },
        {
          id: "portals",
          title: "Why overlays share one value",
          body: (
            <>
              <p>
                Every overlay renders in a portal at the end of <Code>body</Code>, outside the part of the page that opened it. That is why a
                menu is never cut off by a card with hidden overflow.
              </p>
              <List
                items={[
                  <>
                    They all use <Code>z-50</Code>, so the one that opened last is on top. A select inside a dialog opens above the dialog with
                    no extra work.
                  </>,
                  <>
                    If something of yours must sit above an overlay, render it in a portal too. Raising the number starts a race you will not
                    win.
                  </>,
                ]}
              />
            </>
          ),
        },
      ]}
    />
  );
}
