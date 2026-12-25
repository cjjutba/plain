import { List, type DocSection } from "@/components/docs/page";
import { TokenList, TokenRow } from "@/components/docs/tokens";
import { SHADOWS } from "@/lib/design-tokens";

function Samples() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 p-7 sm:grid-cols-4">
      {SHADOWS.map((sh) => (
        <div key={sh.cls} className="grid justify-items-center gap-3">
          <div aria-hidden className={`size-16 rounded-xl border border-line bg-surface ${sh.cls}`} />
          <p className="font-mono text-[12px] text-ink-2">{sh.cls}</p>
        </div>
      ))}
    </div>
  );
}

export const SHADOW_SECTIONS: DocSection[] = [
  {
    id: "shadows",
    title: "Four shadows",
    body: (
      <>
        <p>The top row is light mode and the bottom row is dark, whatever this site is set to.</p>
        <div className="overflow-hidden rounded-xl border border-line">
          <div className="light bg-canvas text-ink">
            <Samples />
          </div>
          <div className="dark border-t border-line bg-canvas text-ink">
            <Samples />
          </div>
        </div>
        <TokenList>
          {SHADOWS.map((sh) => (
            <TokenRow
              key={sh.cls}
              preview={<span className={`size-5 rounded-md border border-line bg-surface ${sh.cls}`} />}
              previewClassName="bg-canvas"
              name={sh.name}
              token={sh.cls}
              note={sh.use}
              value={sh.dark === "nothing" ? "nothing in dark" : "deeper in dark"}
            />
          ))}
        </TokenList>
      </>
    ),
  },
  {
    id: "depth",
    title: "How depth works",
    body: (
      <List
        items={[
          "A border does most of the work. Every raised surface has a 1px line, and the shadow only softens it.",
          "The larger the shadow, the shorter the thing stays on screen. A card rests, a menu comes and goes.",
          <>
            In dark mode a shadow on black cannot be seen, so three of the four draw nothing. Depth comes from the surface being
            a lighter grey than the page.
          </>,
          "In light mode shadows are black at 4 to 12 percent. No coloured shadows and no glow.",
        ]}
      />
    ),
  },
];
