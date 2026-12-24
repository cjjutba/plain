/*
 * The picture a shared link shows, drawn with next/og in the dark tokens.
 * next/og cannot read CSS variables, so the values come from the token list.
 * The opengraph-image.tsx files under app/ call it, one per kind of page.
 */
import { ImageResponse } from "next/og";

import { COLOUR_GROUPS } from "./design-tokens";

export const OG_SIZE = { width: 1200, height: 630 };

function dark(token: string) {
  const found = COLOUR_GROUPS.flatMap((group) => group.tokens).find((colour) => colour.token === token);
  if (!found) throw new Error(`lib/design-tokens.ts has no ${token}`);
  return found.dark;
}

const PAGE = dark("--page");
const INK = dark("--ink");
const BRAND = dark("--brand");
const INK_2 = dark("--ink-2");
const LINE = dark("--line-strong");

/** `drawings` are svg files in currentColor, shown above the title. */
export function ogImage({ kind, title, text, foot, drawings = [] }: { kind: string; title: string; text: string; foot: string; drawings?: string[] }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: PAGE, color: INK, padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 32 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: BRAND, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 18 }}>
              <div style={{ width: 18, height: 18, borderRadius: 4, background: PAGE }} />
            </div>
            Plain
          </div>
          <div style={{ display: "flex", color: INK_2 }}>{kind}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {drawings.length > 0 && (
            <div style={{ display: "flex", marginBottom: 26 }}>
              {drawings.map((svg) => (
                // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
                <img key={svg} width={104} height={104} style={{ marginRight: 32 }} src={`data:image/svg+xml,${encodeURIComponent(svg.replaceAll("currentColor", INK))}`} />
              ))}
            </div>
          )}
          <div style={{ display: "flex", fontSize: title.length > 24 ? 80 : 108, lineHeight: 1.04, letterSpacing: "-0.04em" }}>{title}</div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 34, lineHeight: 1.4, color: INK_2, maxWidth: 980 }}>{short(text)}</div>
        </div>
        <div style={{ display: "flex", borderTop: `1px solid ${LINE}`, paddingTop: 30, fontSize: 28, color: INK_2 }}>{foot}</div>
      </div>
    ),
    OG_SIZE,
  );
}

/* Two or three lines. A longer description ends at a word. The built-in font has no ⌘, and a missing sign would be fetched while building. */
function short(description: string) {
  const text = description.replaceAll("⌘", "Cmd ");
  return text.length <= 150 ? text : `${text.slice(0, 147).replace(/[\s,.]+\S*$/, "")}...`;
}
