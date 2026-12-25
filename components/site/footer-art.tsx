"use client";

import { useEffect, useRef } from "react";

import { MARK } from "@/lib/mark";
import { cn } from "@/lib/utils";

/*
 * The mark, drawn with characters behind the links at the bottom of every page. The two
 * shapes of lib/mark.ts are rounded and lit from one side, and each character is as dense
 * as the light on it. Around it are rings as wide as the page, and all of it fades out
 * under the last row. The light comes up once when the drawing scrolls into view, then
 * follows the mouse. In between nothing runs. For less motion it is a still picture.
 */

/** From dark to light. */
const RAMP = "..·:-=+*#%@";
/** The part of the mark's 32 grid that shows. The rest of the body is under the last row, where all fades. */
const VIEW = { width: 33, height: 24, middle: 16, top: 2.4 };
/** How much of the drawing is above the mark, behind the links. Only rings are there. */
const LEAD = 0.26;
/** Where it starts to fade and where nothing is left, in pixels from the bottom. */
const FADE = { from: 190, to: 34 };
/** Where the light rests, and where it starts. */
const REST = { x: -0.45, y: -0.7 };
const START = { x: -1.6, y: 1.1 };
const RISE = 2200;
/** How far the rings around the mark reach, on the same grid. */
const REACH = 44;

type Light = { x: number; y: number };
type Point = [x: number, y: number];
/** One character: its place, the way its surface faces, or how strong its ring is. */
type Cell = { x: number; y: number; stone: boolean; ring: number; nx: number; ny: number; nz: number; fade: number };

/** The corners of a path made of one M and only C curves, as the mark's are. */
function outline(path: string) {
  const n = path.match(/-?\d*\.?\d+/g)!.map(Number);
  const points: Point[] = [];
  let [x, y] = n;
  for (let i = 2; i + 5 < n.length; i += 6) {
    const [ax, ay, bx, by, ex, ey] = n.slice(i, i + 6);
    for (let step = 1; step <= 6; step++) {
      const t = step / 6;
      const u = 1 - t;
      const at = (from: number, a: number, b: number, to: number) => u * u * u * from + 3 * u * u * t * a + 3 * u * t * t * b + t * t * t * to;
      points.push([at(x, ax, bx, ex), at(y, ay, by, ey)]);
    }
    [x, y] = [ex, ey];
  }
  return points;
}

/** How far a place is from the edge. More than 0 is inside. */
function depth(points: Point[], x: number, y: number) {
  let near = Infinity;
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, ay] = points[j];
    const [bx, by] = points[i];
    const dx = bx - ax;
    const dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    near = Math.min(near, Math.hypot(x - ax - dx * t, y - ay - dy * t));
    if (ay > y !== by > y && x < (dx * (y - ay)) / dy + ax) inside = !inside;
  }
  return inside ? near : -near;
}

/** The height of a shape with round sides, `round` wide. */
function height(distance: number, round: number) {
  const flat = 1 - Math.max(0, Math.min(1, distance / round));
  return round * Math.sqrt(1 - flat * flat);
}

/** Everything about the drawing but the light, so moving the light is cheap. */
function layOut(width: number, tall: number, cellWidth: number, cellHeight: number) {
  const scale = Math.min(width / VIEW.width, (tall * (1 - LEAD)) / VIEW.height);
  const shapes = [
    { points: outline(MARK.stone), round: 5.6, stone: true },
    { points: outline(MARK.body), round: 6, stone: false },
  ];
  const cells: Cell[] = [];
  const side = 0.25;
  /* From the middle, so both sides end the same way. */
  const half = Math.ceil(width / 2 / cellWidth);
  for (let row = 0; row * cellHeight < tall; row++) {
    for (let column = -half; column <= half; column++) {
      const x = (column * cellWidth) / scale + VIEW.middle;
      const y = (row * cellHeight - tall * LEAD) / scale + VIEW.top;
      const cell = { x: width / 2 + column * cellWidth, y: row * cellHeight, stone: false, ring: 0, nx: 0, ny: 0, nz: 0, fade: Math.min(1, (tall - row * cellHeight - FADE.to) / (FADE.from - FADE.to)) };
      if (cell.fade <= 0) continue;
      const away = shapes.map(({ points }) => depth(points, x, y));
      const on = away.findIndex((distance) => distance > 0);
      if (on < 0) {
        const distance = Math.min(-away[0], -away[1]);
        const crest = (Math.cos(distance * 1.7 - 2.6) - 0.35) / 0.65;
        /* They fade out to the sides and to the top, so the drawing has no edge there. */
        cell.ring = Math.max(0, crest) * Math.max(0, 1 - distance / REACH) * Math.min(1, cell.y / (tall * 0.45));
        if (cell.ring > 0.04) cells.push(cell);
        continue;
      }
      const { points, round, stone } = shapes[on];
      const at = (px: number, py: number) => height(depth(points, px, py), round);
      const nx = at(x - side, y) - at(x + side, y);
      const ny = at(x, y - side) - at(x, y + side);
      const length = Math.hypot(nx, ny, 2 * side);
      cells.push({ ...cell, stone, nx: nx / length, ny: ny / length, nz: (2 * side) / length });
    }
  }
  return cells;
}

/** Goes in the element whose mouse the light follows. */
export function FooterArt({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const pen = element?.getContext("2d");
    const area = element?.parentElement;
    if (!element || !area || !pen) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cells: Cell[] = [];
    let light: Light = { ...REST };
    let aim: Light = { ...REST };
    let frame = 0;
    let started = 0;
    let risen = false;

    const draw = () => {
      const style = getComputedStyle(element);
      const ink = style.getPropertyValue("--ink");
      const brand = style.getPropertyValue("--brand");
      const strength = Math.hypot(light.x, light.y, 0.55);
      pen.clearRect(0, 0, element.width, element.height);
      for (const cell of cells) {
        const lit = cell.ring ? 0 : Math.max(0, (cell.nx * light.x + cell.ny * light.y + cell.nz * 0.55) / strength);
        const value = cell.ring ? cell.ring * 0.42 : 0.1 + 0.89 * lit;
        pen.fillStyle = cell.stone ? brand : ink;
        pen.globalAlpha = (0.16 + 0.7 * value) * cell.fade;
        pen.fillText(RAMP[Math.floor(value * RAMP.length)], cell.x, cell.y);
      }
    };

    const tick = (now: number) => {
      frame = 0;
      if (started) {
        const t = Math.min(1, (now - started) / RISE);
        const eased = 1 - (1 - t) ** 3;
        light = { x: START.x + (REST.x - START.x) * eased, y: START.y + (REST.y - START.y) * eased };
        if (t === 1) started = 0;
      } else {
        light = { x: light.x + (aim.x - light.x) * 0.1, y: light.y + (aim.y - light.y) * 0.1 };
      }
      draw();
      if (started || Math.hypot(aim.x - light.x, aim.y - light.y) > 0.01) frame = requestAnimationFrame(tick);
    };
    const run = () => {
      frame ||= requestAnimationFrame(tick);
    };

    const measure = () => {
      const { clientWidth: width, clientHeight: tall } = element;
      if (!width) return;
      const sharp = Math.min(2, window.devicePixelRatio || 1);
      const [cellWidth, cellHeight, size] = width < 640 ? [5.2, 8, 8.5] : [6.8, 10.5, 11];
      element.width = Math.round(width * sharp);
      element.height = Math.round(tall * sharp);
      pen.scale(sharp, sharp);
      pen.textAlign = "center";
      pen.textBaseline = "top";
      /* The font the computer has, so the drawing never waits for one. */
      pen.font = `500 ${size}px ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace`;
      cells = layOut(width, tall, cellWidth, cellHeight);
      draw();
    };

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !risen || still.matches) return;
      const box = element.getBoundingClientRect();
      aim = {
        x: Math.max(-1.4, Math.min(1.4, (event.clientX - box.left - box.width / 2) / (box.height * 0.7))),
        y: Math.max(-1.2, Math.min(0.9, (event.clientY - box.top - box.height * 0.6) / (box.height * 0.5))),
      };
      run();
    };
    const leave = () => {
      if (!risen || still.matches) return;
      aim = { ...REST };
      run();
    };

    const resized = new ResizeObserver(measure);
    /* Laid out just before it is reached, and lit when a part of it shows. */
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        if (!still.matches) light = { ...START };
        /* It measures as soon as it starts to look. */
        resized.observe(element);
      },
      { rootMargin: "300px" },
    );
    const shown = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        shown.disconnect();
        risen = true;
        if (still.matches) return;
        started = performance.now();
        run();
      },
      { threshold: 0.35 },
    );
    near.observe(element);
    shown.observe(element);
    /* The colours are the page's, so it is drawn again when the mode changes. */
    const mode = new MutationObserver(draw);
    mode.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    area.addEventListener("pointermove", follow);
    area.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      near.disconnect();
      shown.disconnect();
      resized.disconnect();
      mode.disconnect();
      area.removeEventListener("pointermove", follow);
      area.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden data-footer-art className={cn("block w-full select-none", className)} />;
}
