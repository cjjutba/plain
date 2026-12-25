"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/*
 * A wide plain behind the links at the bottom of every page: two hills and, in the valley
 * between them, a round stone, the same two shapes the Plain mark is made of. It is a still
 * picture of dots, and the size of a dot is the light on it. Near the mouse the dots turn into
 * characters, and behind it they settle back into dots. Only the places that change are drawn
 * again, and nothing runs once all of them have settled. For less motion it stays still.
 */

/** From cool to hot. */
const RAMP = ":-=+*#%@";
/** How far from the mouse the dots turn, in pixels. */
const REACH = 84;
/** How long a character takes to become a dot again, in milliseconds. */
const COOL = 1500;
/** Where it starts to fade and where nothing is left, in pixels from the bottom. */
const FADE = { from: 150, to: 40 };

type Point = { x: number; y: number };
/** One dot: its place, how large it is from 0 to 1, how strong its ink is, and a number of its own that keeps edges uneven. */
type Dot = Point & { light: number; ink: number; stone: boolean; grain: number };

const bump = (x: number, middle: number, width: number) => Math.exp(-(((x - middle) / width) ** 2));
const between = (value: number) => Math.max(0, Math.min(1, value));

/** The hills from far to near. Each is how high the ground is, in pixels, at a distance from the middle of the page. */
const HILLS = [
  { dim: 0.55, at: (x: number) => 128 + 40 * bump(x, -470, 130) + 62 * bump(x, 590, 190) + 78 * bump(x, -930, 210) + 24 * Math.sin(x / 150 + 0.4) },
  { dim: 1, at: (x: number) => 64 + 218 * bump(x, -205, 158) + 134 * bump(x, 250, 150) + 64 * bump(x, -700, 200) + 70 * bump(x, 660, 170) + 92 * bump(x, 1010, 220) + 12 * Math.sin(x / 120 + 1.2) },
];
const STONE = { x: 38, y: 226, size: 66 };

/** Every dot of the picture. `size` makes the scene smaller on a phone. */
function layOut(width: number, tall: number, step: Point, size: number) {
  const dots: Dot[] = [];
  const half = Math.ceil(width / 2 / step.x) + 1;
  for (let row = 0; (row + 0.5) * step.y < tall; row++) {
    for (let column = -half; column <= half; column++) {
      /* Every other row moves over by half a step, so the dots lie closer together. */
      const x = (column + (row % 2) / 2) * step.x;
      const y = (row + 0.5) * step.y;
      const [sx, sy] = [x / size, (tall - y) / size];
      const grain = Math.abs(Math.sin(column * 127.1 + row * 311.7) * 43758.5453) % 1;
      const ink = between((tall - y - FADE.to) / (FADE.from - FADE.to));
      if (ink <= 0) continue;
      const put = (light: number, stone: boolean, dim = 1) => dots.push({ x: width / 2 + x, y, light: between(light), ink: ink * dim, stone, grain });

      const [dx, dy] = [(sx - STONE.x) / STONE.size, (sy - STONE.y) / STONE.size];
      const away = Math.hypot(dx, dy);
      const near = [...HILLS].reverse().find((hill) => hill.at(sx) > sy);
      if (near !== HILLS[1] && away < 1 && Math.abs(dy) < 0.94) {
        put(0.3 + 0.75 * Math.max(0, (dx * -0.45 + dy * 0.6 + Math.sqrt(1 - away * away) * 0.66)), true);
        continue;
      }
      if (!near) continue;
      /* The ground is lit where it faces the stone, and most close to it. The top of a hill starts with small dots. */
      const slope = (near.at(sx + 6) - near.at(sx - 6)) / 12;
      const faces = between(0.45 + slope * Math.sign(STONE.x - sx) * -0.5);
      const close = Math.exp(-Math.abs(sx - STONE.x) / 420);
      const deep = between((near.at(sx) - sy) / 60);
      put(0.16 + deep * (0.2 + 0.85 * faces * close), false, near.dim);
    }
  }
  return dots;
}

/** How far a place is from the line the mouse just drew, so a quick move leaves no gaps. */
function distance({ x, y }: Point, from: Point, to: Point) {
  const [dx, dy] = [to.x - from.x, to.y - from.y];
  const t = between(((x - from.x) * dx + (y - from.y) * dy) / (dx * dx + dy * dy || 1));
  return Math.hypot(x - from.x - dx * t, y - from.y - dy * t);
}

/** Goes in the element whose mouse it follows. */
export function FooterArt({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const pen = element?.getContext("2d");
    const area = element?.parentElement;
    if (!element || !area || !pen) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dots: Dot[] = [];
    let step: Point = { x: 9, y: 11.7 };
    let sharp = 1;
    let ink = "";
    let brand = "";
    /* How hot each dot is, how hot it wants to be, and what is drawn there now. */
    let heat = new Float32Array();
    let aim = new Float32Array();
    let drawn = new Int8Array();
    let mouse: Point | null = null;
    let frame = 0;
    let last = 0;

    /** What a dot looks like at its heat: 0 is the dot, 1 to 3 the dot shrinking, and from 4 on a character. */
    const look = (i: number) => {
      const hot = heat[i];
      if (hot < 0.02) return 0;
      if (hot < 0.14) return 1 + Math.floor((hot - 0.02) / 0.04);
      const level = hot * (0.38 + 0.62 * dots[i].light) + (dots[i].grain - 0.5) * 0.14;
      return 4 + Math.min(RAMP.length - 1, Math.floor(between(level) * RAMP.length));
    };
    /** The place of a dot, on whole pixels of the screen, so no edge of an old character stays behind. */
    const cell = ({ x, y }: Point): [number, number, number, number] => {
      const [left, top, right, bottom] = [x - step.x / 2, y - step.y / 2, x + step.x / 2, y + step.y / 2].map((side) => Math.round(side * sharp) / sharp);
      return [left, top, right - left, bottom - top];
    };
    const paint = (i: number) => {
      const { x, y, light, ink: strength, stone } = dots[i];
      const state = (drawn[i] = look(i));
      pen.fillStyle = stone ? brand : ink;
      if (state < 4) {
        pen.globalAlpha = (0.2 + 0.42 * light) * strength;
        pen.beginPath();
        pen.arc(x, y, step.x * (0.09 + 0.37 * light) * (1 - state * 0.18), 0, 7);
        pen.fill();
      } else {
        pen.globalAlpha = (0.34 + 0.5 * heat[i]) * strength;
        /* Some fonts draw a little past the place, where nothing would wipe it. */
        pen.save();
        pen.beginPath();
        pen.rect(...cell(dots[i]));
        pen.clip();
        pen.fillText(RAMP[state - 4], x, y);
        pen.restore();
      }
    };
    const draw = () => {
      const style = getComputedStyle(element);
      ink = style.getPropertyValue("--ink");
      brand = style.getPropertyValue("--brand");
      pen.clearRect(0, 0, element.width, element.height);
      dots.forEach((_, i) => paint(i));
    };

    /** Heats what lies near the line from one place to another. */
    const warm = (from: Point, to: Point) => {
      dots.forEach((dot, i) => {
        const far = distance(dot, from, to) / (REACH * (0.8 + 0.4 * dot.grain));
        if (far < 1) aim[i] = Math.max(aim[i], Math.min(1, 1.35 * (1 - far * far)));
      });
    };
    const tick = (now: number) => {
      const passed = Math.max(0, Math.min(50, now - last));
      last = now;
      let busy = false;
      if (mouse) warm(mouse, mouse);
      for (let i = 0; i < dots.length; i++) {
        if (!aim[i] && !heat[i]) continue;
        const was = heat[i];
        heat[i] += (aim[i] - was) * (1 - Math.exp(-passed / 70));
        if (!aim[i] && heat[i] < 0.02) heat[i] = 0;
        aim[i] = Math.max(0, aim[i] - passed / COOL);
        /* Under a mouse at rest it stops too, once nothing changes. */
        if (!mouse || !passed || Math.abs(heat[i] - was) > 0.0005) busy = true;
        if (look(i) === drawn[i]) continue;
        pen.clearRect(...cell(dots[i]));
        paint(i);
      }
      frame = busy ? requestAnimationFrame(tick) : 0;
    };
    const run = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const measure = () => {
      const { clientWidth: width, clientHeight: tall } = element;
      if (!width) return;
      const small = width < 640;
      sharp = Math.min(3, window.devicePixelRatio || 1);
      step = small ? { x: 7.5, y: 9.75 } : { x: 9, y: 11.7 };
      element.width = Math.round(width * sharp);
      element.height = Math.round(tall * sharp);
      pen.scale(sharp, sharp);
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      /* The font the computer has, so the drawing never waits for one. */
      pen.font = `500 ${small ? 9.5 : 11.5}px ui-monospace, Menlo, Consolas, "DejaVu Sans Mono", monospace`;
      dots = layOut(width, tall, step, small ? 0.62 : 1);
      heat = new Float32Array(dots.length);
      aim = new Float32Array(dots.length);
      drawn = new Int8Array(dots.length);
      draw();
    };

    const follow = (event: PointerEvent) => {
      if (still.matches || !dots.length) return;
      const box = element.getBoundingClientRect();
      const now = { x: event.clientX - box.left, y: event.clientY - box.top };
      warm(mouse ?? now, now);
      mouse = now;
      run();
    };
    const leave = () => {
      mouse = null;
      if (dots.length) run();
    };

    const resized = new ResizeObserver(measure);
    /* Laid out just before it is reached. It measures as soon as it starts to look. */
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        resized.observe(element);
      },
      { rootMargin: "300px" },
    );
    near.observe(element);
    /* The colours are the page's, so it is drawn again when the mode changes. */
    const mode = new MutationObserver(draw);
    mode.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    /* A finger warms the place it taps, and leaves when it lifts or scrolls. */
    area.addEventListener("pointerdown", follow);
    area.addEventListener("pointermove", follow);
    area.addEventListener("pointerleave", leave);
    area.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(frame);
      near.disconnect();
      resized.disconnect();
      mode.disconnect();
      area.removeEventListener("pointerdown", follow);
      area.removeEventListener("pointermove", follow);
      area.removeEventListener("pointerleave", leave);
      area.removeEventListener("pointercancel", leave);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden data-footer-art className={cn("block w-full select-none", className)} />;
}
