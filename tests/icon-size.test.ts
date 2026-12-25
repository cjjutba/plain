// @vitest-environment node
import sharp from "sharp";
import { expect, test } from "vitest";

import { iconSvg } from "@/lib/icon-svg";
import { ICON_STYLES, ICONS } from "@/lib/icons";

/* Drawn at 10 pixels a unit, with room around the grid. */
const SCALE = 10;
const ROOM = 2;
const SIZE = (16 + 2 * ROOM) * SCALE;

/** The outer edges of what is painted: left, top, right and bottom, in units of the grid. */
async function edges(svg: string) {
  const large = svg
    .replace('width="24" height="24" viewBox="0 0 16 16"', `width="${SIZE}" height="${SIZE}" viewBox="${-ROOM} ${-ROOM} ${16 + 2 * ROOM} ${16 + 2 * ROOM}"`)
    /* The soft shadow under glass falls outside the icon, as it should. */
    .replace(/(<g mask="url\(#[^"]*-around\)")/, '$1 opacity="0"');
  const pixels = await sharp(Buffer.from(large)).ensureAlpha().raw().toBuffer();
  const xs: number[] = [];
  const ys: number[] = [];
  for (let at = 0; at < SIZE * SIZE; at++)
    if (pixels[at * 4 + 3] > 14) {
      xs.push(at % SIZE);
      ys.push(Math.floor(at / SIZE));
    }
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs) + 1, Math.max(...ys) + 1].map((pixel) => pixel / SCALE - ROOM);
}

test("an icon has the same width, height and place in every style", async () => {
  const moved: string[] = [];
  for (const { name } of ICONS) {
    const [outline, ...others] = await Promise.all(ICON_STYLES.map(({ id }) => edges(iconSvg(name, id))));
    others.forEach((style, at) => {
      if (style.some((edge, side) => Math.abs(edge - outline[side]) > 0.15)) moved.push(`${name} ${ICON_STYLES[at + 1].id}: ${style} and not ${outline}`);
    });
  }
  expect(moved).toEqual([]);
}, 60_000);
