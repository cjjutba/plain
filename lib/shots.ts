import { existsSync } from "node:fs";
import { join } from "node:path";

import type { Mode } from "@/lib/look";
import { SCALE, SMALL, type Picture, type Pictures } from "@/lib/pro";
import { findScreen } from "@/lib/screens";

/** How large a screen is when its picture is taken (scripts/screen-pictures.ts). */
export const SHOT_SIZES = { wide: { width: 1440, height: 900 }, phone: { width: 390, height: 780 } };

/** The modes a screen has pictures in: its own, or both when it has the look of the kit. */
export const shotModes = (mode?: Mode): Mode[] => (mode ? [mode] : ["light", "dark"]);

export const shotFile = (name: string, mode: Mode, size: keyof typeof SHOT_SIZES) => `/shots/${name}-${mode}${size === "phone" ? "-phone" : ""}.avif`;

/** The flow the home page shows every step of. Each step has a picture at phone size, in the flow's own mode. */
export const WALK = "sky-auth-screen";
export const stepFile = (step: string) => `/shots/${WALK}--${step}.avif`;

/** How large a block is on its card, and when its picture is taken: as wide as lib/blocks.ts says, in the shape of the card. */
export const blockSize = (thumb: number) => ({ width: thumb, height: Math.round(thumb * 0.62) });

/** A wide picture of a screen, with its small copy. */
const wideShot = (name: string, mode: Mode): Picture => {
  const src = shotFile(name, mode, "wide");
  return { src, ...SHOT_SIZES.wide, srcSet: `${smallFile(src)} ${SMALL}w, ${src} ${Math.round(SHOT_SIZES.wide.width * SCALE)}w` };
};
export const smallFile = (src: string) => src.replace(/\.avif$/, "-small.avif");

/** The wide pictures of a free screen or a block for a card, by mode. tests/shots.test.ts checks that they are there. */
export function cardShots(name: string, { mode, size }: { mode?: Mode; /** For a block, which has no small copy. */ size?: { width: number; height: number } } = {}): Pictures {
  return Object.fromEntries(shotModes(mode).map((look) => [look, size ? { src: shotFile(name, look, "wide"), ...size } : wideShot(name, look)]));
}

/** The pictures of a free screen in one mode, its own unless you say. Read on the server, so a missing one stops the build. */
export function shotOf(name: string, mode?: Mode) {
  const own = mode ?? findScreen(name)?.mode ?? "light";
  const picture = (size: keyof typeof SHOT_SIZES) => {
    const src = shotFile(name, own, size);
    if (!existsSync(join(/*turbopackIgnore: true*/ process.cwd(), "public", src))) throw new Error(`public${src} is missing. Run pnpm screen:pictures.`);
    return { src, ...SHOT_SIZES[size] };
  };
  return { wide: { ...picture("wide"), ...wideShot(name, own) }, phone: picture("phone") };
}
