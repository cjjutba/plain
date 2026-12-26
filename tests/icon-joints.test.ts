// @vitest-environment node
import { expect, test } from "vitest";

import { drawingOf } from "@/components/docs/icon-outlines";
import type { IconMove } from "@/components/icons/icon";
import { valueAt } from "@/components/icons/icon-motion";
import { ICONS } from "@/lib/icons";

type Point = [number, number];
/** a, b, c, d, e and f, as in the matrix of a transform. */
type Matrix = [number, number, number, number, number, number];

/** How many points a curve is cut into. */
const STEPS = 12;

/** The points along each line of a path. */
function lines(d: string): Point[][] {
  const all: Point[][] = [];
  let [x, y, startX, startY, lastX, lastY] = [0, 0, 0, 0, 0, 0];
  let before = "";
  const to = (px: number, py: number) => {
    all.at(-1)!.push([px, py]);
    [x, y] = [px, py];
  };
  const curve = (a: Point, b: Point, c: Point, end: Point) => {
    for (let step = 1; step <= STEPS; step++) {
      const t = step / STEPS;
      const u = 1 - t;
      const mix = (at: 0 | 1) => u ** 3 * a[at] + 3 * u * u * t * b[at] + 3 * u * t * t * c[at] + t ** 3 * end[at];
      all.at(-1)!.push([mix(0), mix(1)]);
    }
    [x, y] = end;
    [lastX, lastY] = c;
  };
  const straight = (px: number, py: number) => {
    const [fromX, fromY] = [x, y];
    const count = Math.max(1, Math.ceil(Math.hypot(px - x, py - y) / 0.25));
    for (let step = 1; step <= count; step++) to(fromX + ((px - fromX) * step) / count, fromY + ((py - fromY) * step) / count);
  };
  const arc = (rx: number, large: boolean, sweep: boolean, px: number, py: number) => {
    /* Every arc of an icon is part of a circle. */
    const [dx, dy] = [px - x, py - y];
    const length = Math.hypot(dx, dy);
    if (!length) return;
    const radius = Math.max(rx, length / 2);
    const off = Math.sqrt(Math.max(0, radius ** 2 - (length / 2) ** 2)) * (large === sweep ? -1 : 1);
    const [cx, cy] = [(x + px) / 2 - (off * dy) / length, (y + py) / 2 + (off * dx) / length];
    const from = Math.atan2(y - cy, x - cx);
    let by = Math.atan2(py - cy, px - cx) - from;
    if (sweep && by < 0) by += 2 * Math.PI;
    if (!sweep && by > 0) by -= 2 * Math.PI;
    for (let step = 1; step <= 2 * STEPS; step++) to(cx + radius * Math.cos(from + (by * step) / (2 * STEPS)), cy + radius * Math.sin(from + (by * step) / (2 * STEPS)));
  };
  const SIZE: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 };
  for (const [, letter, rest] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const kind = letter.toUpperCase();
    /* The two flags of an arc may stand without a space, as in "0 011.5 2". */
    const text = kind === "A" ? rest.replace(/((?:[\d.]+[\s,]+){3})([01])[\s,]*([01])/g, "$1$2 $3 ") : rest;
    const numbers = (text.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
    for (let at = 0; at === 0 || at < numbers.length; at += SIZE[kind]) {
      const n = numbers.slice(at, at + SIZE[kind]);
      const [ox, oy] = letter === kind ? [0, 0] : [x, y];
      if (kind === "M" && at === 0) {
        [x, y] = [n[0] + ox, n[1] + oy];
        [startX, startY] = [x, y];
        all.push([[x, y]]);
      } else if (kind === "M" || kind === "L") straight(n[0] + ox, n[1] + oy);
      else if (kind === "H") straight(n[0] + ox, y);
      else if (kind === "V") straight(x, n[0] + oy);
      else if (kind === "C") curve([x, y], [n[0] + ox, n[1] + oy], [n[2] + ox, n[3] + oy], [n[4] + ox, n[5] + oy]);
      else if (kind === "S") curve([x, y], "CS".includes(before) ? [2 * x - lastX, 2 * y - lastY] : [x, y], [n[0] + ox, n[1] + oy], [n[2] + ox, n[3] + oy]);
      else if (kind === "Q") {
        const [cx, cy, ex, ey] = [n[0] + ox, n[1] + oy, n[2] + ox, n[3] + oy];
        curve([x, y], [x + (2 / 3) * (cx - x), y + (2 / 3) * (cy - y)], [ex + (2 / 3) * (cx - ex), ey + (2 / 3) * (cy - ey)], [ex, ey]);
      } else if (kind === "A") arc(n[0], n[3] === 1, n[4] === 1, n[5] + ox, n[6] + oy);
      else straight(startX, startY);
      before = kind;
      if (!SIZE[kind]) break;
    }
  }
  return all;
}

const times = ([a, b, c, d, e, f]: Matrix, [g, h, i, j, k, l]: Matrix): Matrix => [a * g + c * h, b * g + d * h, a * i + c * j, b * i + d * j, a * k + c * l + e, b * k + d * l + f];
const place = ([a, b, c, d, e, f]: Matrix, [x, y]: Point): Point => [a * x + c * y + e, b * x + d * y + f];

/** Where a part is, some milliseconds after its icon began to move. */
function poseAt(moves: IconMove[], time: number): Matrix {
  return moves.reduce<Matrix>((whole, { to = {}, origin = "8px 8px", curve = "act", duration = 500, delay = 0, lag = 0 }) => {
    const at = Math.max(0, time - delay);
    const own = valueAt(curve, at / duration);
    const value = lag ? valueAt(curve, (at - lag) / duration) - own : own;
    const by = (amount = 0) => amount * value;
    const [x, y] = origin.split(" ").map(Number.parseFloat);
    const angle = (by(to.rotate) * Math.PI) / 180;
    const turned: Matrix = [Math.cos(angle), Math.sin(angle), -Math.sin(angle), Math.cos(angle), x + by(to.x), y + by(to.y)];
    const leaned: Matrix = [1, 0, Math.tan((by(to.skew) * Math.PI) / 180), 1, 0, 0];
    const sized: Matrix = [1 + by(to.scaleX), 0, 0, 1 + by(to.scaleY), 0, 0];
    return [turned, leaned, sized, [1, 0, 0, 1, -x, -y] as Matrix].reduce(times, whole);
  }, [1, 0, 0, 1, 0, 0]);
}

/** The shortest way between two groups of points. */
function between(one: Point[], two: Point[]) {
  let least = Infinity;
  for (const [x, y] of one) for (const [u, v] of two) least = Math.min(least, (x - u) ** 2 + (y - v) ** 2);
  return Math.sqrt(least);
}

/* What is meant to open or to part, and an eye that shuts over its pupil. */
const MEANT = new Set(["cheers", "clapperboard", "cloche", "eye", "ferris-wheel", "pill-bottle", "treasure-chest", "trash", "trash-can", "vaccine"]);
/* What is pushed into something. */
const PUSHED = new Set(["punch-clock", "sewing-machine", "timer", "trumpet"]);
/* What lies on a body or passes in front of it on purpose: a score line and the sails of a mill. */
const PASSES = new Set(["ferris-wheel", "pills", "sewing-machine", "wind-turbine", "windmill"]);

/* Every 80 milliseconds of a motion, which is past every pose a move holds. */
const MOMENTS = Array.from({ length: 16 }, (_, step) => step * 80);

test("lines that are joined stay joined while an icon moves, and the others keep clear", () => {
  const broken: string[] = [];
  for (const { name } of ICONS) {
    if (MEANT.has(name)) continue;
    const { drawing, motion } = drawingOf(name);
    const drawn = drawing.filter((shape) => !shape.filled && !shape.over && shape.as !== "dot" && shape.part);
    const pieces = drawn.flatMap((shape) => lines(shape.d).map((points) => ({ part: shape.part!, points })));
    const poses = new Map(
      [...new Set(pieces.map(({ part }) => part))].map((part) => {
        const moves = [motion[part] ?? []].flat() as IconMove[];
        return [part, { key: JSON.stringify(moves), draws: moves.some((move) => move.draw), at: MOMENTS.map((time) => poseAt(moves.filter((move) => move.to), time)) }];
      }),
    );
    pieces.forEach((one, index) => {
      for (const two of pieces.slice(index + 1)) {
        const [a, b] = [poses.get(one.part)!, poses.get(two.part)!];
        if (a.key === b.key || a.draws || b.draws) continue;
        const rest = between(one.points, two.points);
        const joined = rest < 0.16;
        /* The end of a line that stands on something stays on it. */
        for (const [line, on, own, other] of [[one, two, a, b], [two, one, b, a]] as const) {
          const [start, end] = [line.points[0], line.points.at(-1)!];
          if (PUSHED.has(name) || between([start], [end]) < 0.2) continue;
          for (const point of [start, end]) {
            if (between([point], on.points) > 0.3) continue;
            const off = Math.max(...MOMENTS.map((_, moment) => between([place(own.at[moment], point)], on.points.map((spot) => place(other.at[moment], spot)))));
            if (off > 0.55) broken.push(`${name}: ${line.part} slides off ${on.part} (${off.toFixed(2)})`);
          }
        }
        /* Between the two they touch from the side, which is looked at by eye. */
        if (!joined && (rest <= 1 || rest > 4)) continue;
        for (let moment = 1; moment < MOMENTS.length; moment++) {
          const now = between(one.points.map((point) => place(a.at[moment], point)), two.points.map((point) => place(b.at[moment], point)));
          if (joined ? now > 0.5 : now < 0.7 && !PASSES.has(name)) {
            broken.push(`${name}: ${one.part} and ${two.part} ${joined ? "come apart" : "bump into each other"} after ${MOMENTS[moment]} ms (${rest.toFixed(2)} to ${now.toFixed(2)})`);
            break;
          }
        }
      }
    });
  }
  expect(broken).toEqual([]);
}, 60_000);

/* A line that is a drawing by itself may be drawn again: a tick, a wave, an arrow. What it touches would be left hanging. */
test("a line that holds two things together is never wiped away", () => {
  const wiped: string[] = [];
  for (const { name } of ICONS) {
    const { drawing, motion } = drawingOf(name);
    const shapes = drawing.filter((shape) => !shape.filled && shape.part && shape.as !== "dot");
    for (const shape of shapes) {
      if (![motion[shape.part!] ?? []].flat().some((move) => (move as IconMove).draw) || shape.over || shape.cut) continue;
      const others = shapes.filter((other) => other.part !== shape.part).map((other) => lines(other.d).flat());
      for (const line of lines(shape.d)) {
        const held = others.filter((other) => between([line[0]], other) < 0.3 || between([line.at(-1)!], other) < 0.3);
        if (held.length > 1) wiped.push(`${name}: ${shape.part}`);
      }
    }
  }
  expect(wiped).toEqual([]);
});
