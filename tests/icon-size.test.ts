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
    /* The soft shadow under glass falls outside the icon, as it should. The other blurs stay inside its edge, and take longer to draw than the rest together. */
    .replace(/(<g mask="url\(#[^"]*-around\)")/, '$1 opacity="0"')
    .replace(/ filter="[^"]*"/g, "");
  const pixels = await sharp(Buffer.from(large)).ensureAlpha().raw().toBuffer();
  let left = SIZE;
  let top = SIZE;
  let right = 0;
  let bottom = 0;
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++)
      if (pixels[(y * SIZE + x) * 4 + 3] > 14) {
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x + 1);
        bottom = Math.max(bottom, y + 1);
      }
  return [left, top, right, bottom].map((pixel) => pixel / SCALE - ROOM);
}

/* Sharp draws on several cores, so a few icons go at a time. */
const AT_ONCE = 8;

test("an icon has the same width, height and place in every style", async () => {
  const moved: string[] = [];
  for (let at = 0; at < ICONS.length; at += AT_ONCE)
    await Promise.all(
      ICONS.slice(at, at + AT_ONCE).map(async ({ name }) => {
        const [outline, ...others] = await Promise.all(ICON_STYLES.map(({ id }) => edges(iconSvg(name, id))));
        others.forEach((style, index) => {
          if (style.some((edge, side) => Math.abs(edge - outline[side]) > 0.15)) moved.push(`${name} ${ICON_STYLES[index + 1].id}: ${style} and not ${outline}`);
        });
      }),
    );
  expect(moved).toEqual([]);
}, 60_000);
