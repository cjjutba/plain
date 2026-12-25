// @vitest-environment node
import sharp from "sharp";
import { expect, test } from "vitest";

import { drawingOf } from "@/components/docs/icon-outlines";
import type { IconDrawing } from "@/components/icons/icon";
import { ICONS } from "@/lib/icons";

/* Drawn at 8 pixels a unit, with room around the grid. */
const SIZE = 160;

/** The shapes in their two colours, turned by an angle. */
const paint = (shapes: IconDrawing, turn: string) =>
  sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="-2 -2 20 20" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="-2" y="-2" width="20" height="20" fill="#fff"/><g transform="${turn}">${shapes
        .map((shape) => `<path d="${shape.d}" ${shape.as === "dot" ? "fill" : "stroke"}="${shape.stone ? "#00f" : "#000"}"/>`)
        .join("")}</g></svg>`,
    ),
  )
    .removeAlpha()
    .raw()
    .toBuffer();

test("a part that turns ends where it looks the same as at the start", async () => {
  const jumps: string[] = [];
  for (const { name } of ICONS) {
    const { drawing, motion } = drawingOf(name);
    /* Parts that turn together, such as the segments of a ball, are looked at together. */
    const turns = new Map<string, Set<string>>();
    for (const [part, move] of Object.entries(motion)) {
      const last = move?.frames?.at(-1)?.transform;
      if (!last || last === move.frames![0].transform) continue;
      const [x, y] = (move.origin ?? "8px 8px").split(" ").map(Number.parseFloat);
      const turn = `rotate(${Number.parseFloat(/^rotate\((.*)deg\)$/.exec(String(last))![1])} ${x} ${y})`;
      turns.set(turn, (turns.get(turn) ?? new Set()).add(part));
    }
    for (const [turn, parts] of turns) {
      const shapes = drawing.filter((shape) => shape.part && parts.has(shape.part) && !shape.filled);
      const [before, after] = await Promise.all([paint(shapes, ""), paint(shapes, turn)]);
      let changed = 0;
      before.forEach((value, at) => (changed += Math.abs(value - after[at])));
      /* In units of the grid, squared. The edges of a line are never quite the same twice. */
      const area = changed / 255 / 3 / 64;
      if (area > 0.7) jumps.push(`${name}: ${turn} changes ${area.toFixed(2)}`);
    }
  }
  expect(jumps).toEqual([]);
}, 60_000);
