/*
 * The picture a shared link shows, drawn with next/og in Plain's two colours.
 * The opengraph-image.tsx files under app/ call it, one per kind of page.
 */
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

export function ogImage({ kind, title, text, foot }: { kind: string; title: string; text: string; foot: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#000", color: "#fff", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 32 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", marginRight: 18 }}>
              <div style={{ width: 18, height: 18, borderRadius: 4, background: "#000" }} />
            </div>
            Plain
          </div>
          <div style={{ display: "flex", color: "#a3a3a3" }}>{kind}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: title.length > 24 ? 80 : 108, lineHeight: 1.04, letterSpacing: "-0.04em" }}>{title}</div>
          <div style={{ display: "flex", marginTop: 30, fontSize: 34, lineHeight: 1.4, color: "#a3a3a3", maxWidth: 980 }}>{short(text)}</div>
        </div>
        <div style={{ display: "flex", borderTop: "1px solid #333", paddingTop: 30, fontSize: 28, color: "#a3a3a3" }}>{foot}</div>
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
