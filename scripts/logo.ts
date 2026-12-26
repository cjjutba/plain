/*
 * Draws the icon of the browser tab and of a phone from the mark in components/blocks/plain-mark.tsx.
 * Run it after a change to the mark: pnpm logo
 */
import { writeFileSync } from "node:fs";

import sharp from "sharp";

import { tabIcon, tile } from "@/lib/tab-icon";

const png = (svg: string, size: number) => sharp(Buffer.from(svg), { density: 72 * (size / 32) }).resize(size, size).png().toBuffer();

/** An .ico is a list of sizes and then the pictures. */
function ico(pictures: { size: number; data: Buffer }[]) {
  const head = Buffer.alloc(6 + 16 * pictures.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pictures.length, 4);
  let at = head.length;
  pictures.forEach(({ size, data }, n) => {
    const line = 6 + 16 * n;
    head.writeUInt8(size, line);
    head.writeUInt8(size, line + 1);
    head.writeUInt16LE(1, line + 4);
    head.writeUInt16LE(32, line + 6);
    head.writeUInt32LE(data.length, line + 8);
    head.writeUInt32LE(at, line + 12);
    at += data.length;
  });
  return Buffer.concat([head, ...pictures.map(({ data }) => data)]);
}

async function run() {
  writeFileSync("app/icon.svg", tabIcon());
  writeFileSync("app/favicon.ico", ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tabIcon(), size) })))));
  /* A phone cuts its own corners, so this one is a full square. */
  writeFileSync("app/apple-icon.png", await sharp(await png(tile({ corner: 0, scale: 0.66 }), 180)).flatten().png().toBuffer());
  console.log("Drew app/icon.svg, app/favicon.ico and app/apple-icon.png");
}

void run();
