/*
 * The picture a shared link shows, drawn with next/og in the dark tokens.
 * next/og cannot read CSS variables, so the values come from the token list.
 * The opengraph-image.tsx files under app/ call it, one per kind of page.
 */
import { ImageResponse } from "next/og";

import { colourOf } from "./design-tokens";
import { MARK } from "./mark";

export const OG_SIZE = { width: 1200, height: 630 };

const dark = (token: string) => colourOf(token, "dark");

const PAGE = dark("--page");
const INK = dark("--ink");
const BRAND = dark("--brand");
const INK_2 = dark("--ink-2");
const LINE = dark("--line-strong");

/** `drawings` are svg files in currentColor, shown above the title. */
export async function ogImage({ kind, title, text, foot, drawings = [] }: { kind: string; title: string; text: string; foot: string; drawings?: string[] }) {
  const icons = drawings.length > 0 && (await row(drawings));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: PAGE, color: INK, padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 32 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <svg width={52} height={52} viewBox="0 0 32 32" style={{ marginRight: 16 }}>
              <path d={MARK.body} fill={INK} />
              <path d={MARK.stone} fill={BRAND} />
            </svg>
            Plain
          </div>
          <div style={{ display: "flex", color: INK_2 }}>{kind}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {icons && (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img width={icons.width} height={icons.height} style={{ marginBottom: 26 }} src={icons.src} />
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

/*
 * The drawings side by side, painted as a small picture first. A mask or a blur
 * in a drawing takes a layer as large as the picture it is in, so painting each
 * drawing straight into the large one made the pictures of the icons the slowest
 * part of the build.
 */
async function row(drawings: string[]) {
  const [size, step] = [96, 128];
  const width = drawings.length * step - (step - size);
  const shapes = drawings.map((svg, at) => svg.replace(/ width="\d+" height="\d+"/, ` x="${at * step}" width="${size}" height="${size}"`).replaceAll("currentColor", INK)).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${size}">${shapes}</svg>`;
  const picture = new ImageResponse(
    (
      <div style={{ display: "flex" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img width={width} height={size} src={`data:image/svg+xml,${encodeURIComponent(svg)}`} />
      </div>
    ),
    { width, height: size },
  );
  return { width, height: size, src: `data:image/png;base64,${Buffer.from(await picture.arrayBuffer()).toString("base64")}` };
}

/* Two or three lines. A longer description ends at a word. The built-in font has no ⌘, and a missing sign would be fetched while building. */
function short(description: string) {
  const text = description.replaceAll("⌘", "Cmd ");
  return text.length <= 150 ? text : `${text.slice(0, 147).replace(/[\s,.]+\S*$/, "")}...`;
}
