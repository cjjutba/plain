/*
 * The picture a shared link shows, drawn with next/og in the dark tokens.
 * next/og cannot read CSS variables, so the values come from the token list.
 * The opengraph-image.tsx files under app/ call it, one per kind of page.
 */
import { ImageResponse } from "next/og";

import { colourOf } from "./design-tokens";
import { MARK } from "@/components/blocks/plain-mark";
import { kept } from "./og-kept";

export const OG_SIZE = { width: 1200, height: 630 };

const dark = (token: string) => colourOf(token, "dark");

const PAGE = dark("--page");
const INK = dark("--ink");
const BRAND = dark("--brand");
const INK_2 = dark("--ink-2");
const LINE = dark("--line-strong");

const DRAWING = 96;
const ROW = DRAWING + 32;

/* Side by side in one svg, so there is one picture in the picture and not six. */
const row = (drawings: string[]) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ROW * drawings.length} ${DRAWING}">${drawings.map((svg, at) => svg.replace(/ width="24" height="24"/, ` x="${ROW * at}" width="${DRAWING}" height="${DRAWING}"`)).join("")}</svg>`.replaceAll("currentColor", INK);

/*
 * That svg, painted at its own size first. A mask or a blur takes a layer as large
 * as the picture it is painted in, and this one is a tenth of the whole.
 */
async function painted(drawings: string[]) {
  const [width, height] = [ROW * drawings.length, DRAWING];
  const picture = new ImageResponse(
    (
      <div style={{ display: "flex" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img width={width} height={height} src={`data:image/svg+xml,${encodeURIComponent(row(drawings))}`} />
      </div>
    ),
    { width, height },
  );
  return { width, height, src: `data:image/png;base64,${Buffer.from(await picture.arrayBuffer()).toString("base64")}` };
}

/* `drawings` are svg files in currentColor, shown above the title. */
type Picture = { kind: string; title: string; text: string; foot: string; drawings?: string[] };

/** The picture as an answer. A build paints it once and the next builds take it from there. */
export function ogImage(picture: Picture) {
  return kept(picture, () => paint(picture));
}

async function paint({ kind, title, text, foot, drawings = [] }: Picture) {
  const icons = drawings.length > 0 && (await painted(drawings));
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

/* Two or three lines. A longer description ends at a word. The built-in font has no ⌘, and a missing sign would be fetched while building. */
function short(description: string) {
  const text = description.replaceAll("⌘", "Cmd ");
  return text.length <= 150 ? text : `${text.slice(0, 147).replace(/[\s,.]+\S*$/, "")}...`;
}
