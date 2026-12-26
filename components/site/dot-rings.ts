import type { Drawing, Frame } from "./dot-canvas";

/*
 * Slow rings in a field of small dots: the water behind the headline of the home page
 * (hero-water.ts) and around the mark in the footer (footer-mark.ts). A soft light wanders
 * over them, so they are never all there at once. The mouse lifts the dots around it and
 * leaves small rings as it moves, and so does a tap. Each of the two says where its dots lie.
 */

export type Dot = {
  x: number;
  y: number;
  /** How far the rings have come when they are here, in pixels. */
  away: number;
  /** 0 on a word or at the edge, 1 in the open. */
  open: number;
  /** Its light between two rings, and how much a ring adds. */
  base: number;
  wave: number;
  /** Always in blue. */
  stone?: boolean;
  /** How it is on the canvas now: its shade, below 0 in blue. 0 to start with. */
  drawn: number;
};
type Drop = { x: number; y: number; age: number; force: number };

/** How long a ring lives, in seconds, how fast it grows and how wide it is, in pixels. */
const DROP = { life: 2.4, speed: 120, width: 34 };
/** How far the mouse goes before it leaves another ring. */
const EVERY = 150;
const REACH = 130;
/** Only a dot that gets another shade is drawn again, so slow water is little work. Nobody sees the steps between these. */
const SHADES = 18;
/** The place a dot is wiped from: more than the largest one, less than the way to the next. */
const WIPE = 3;
/** The moment that stands still for less motion, and where it starts. */
const START = 6;

/** From 0 to 1 while a value goes from one number to another, with soft ends. */
export const ease = (from: number, to: number, value: number) => {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** The drawing of the dots that `place` lays out, for playDots. `blue` is how strong the blue ones get. */
export function rings(place: (width: number, height: number) => Dot[], blue = 0.6): Drawing {
  let dots: Dot[] = [];
  let drops: Drop[] = [];
  let clock = START;
  let mouse = { x: 0, y: 0, on: 0, aim: 0, toX: 0, toY: 0 };
  let left = { x: 0, y: 0 };

  const draw = ({ pen, step, fresh, ink, brand }: Frame) => {
    clock += step;
    const follow = 1 - Math.exp(-step * 9);
    mouse.x += (mouse.toX - mouse.x) * follow;
    mouse.y += (mouse.toY - mouse.y) * follow;
    mouse.on += (mouse.aim - mouse.on) * (1 - Math.exp(-step * 5));
    if (Math.abs(mouse.aim - mouse.on) < 0.01) mouse.on = mouse.aim;
    drops = drops.filter((drop) => (drop.age += step) < DROP.life);

    const changed = new Map<number, Dot[]>();
    for (const dot of dots) {
      const { x, y, away, open, base, wave } = dot;
      const crest = 0.5 + 0.5 * Math.cos(away * 0.036 - clock * 0.75);
      const light = 0.62 + 0.38 * Math.sin(x * 0.0042 - clock * 0.19 + 1.1 * Math.sin(y * 0.006 + clock * 0.13));
      let value = base + wave * crest ** 3 * light;
      let touched = 0;
      if (mouse.on) {
        const near = Math.hypot(x - mouse.x, y - mouse.y) / REACH;
        if (near < 1) touched = (1 - near * near) ** 2 * mouse.on * 0.75;
      }
      for (const drop of drops) {
        const off = (Math.hypot(x - drop.x, y - drop.y) - drop.age * DROP.speed) / DROP.width;
        if (Math.abs(off) < 1) touched += (1 - off * off) ** 2 * drop.force * (1 - drop.age / DROP.life) ** 1.5;
      }
      value = Math.min(1, value + touched) * open;
      const shade = Math.round(value * SHADES) * (dot.stone || touched > 0.34 ? -1 : 1);
      if (!fresh && shade === dot.drawn) continue;
      if (!fresh && dot.drawn) pen.clearRect(x - WIPE, y - WIPE, 2 * WIPE, 2 * WIPE);
      dot.drawn = shade;
      if (!shade) continue;
      const same = changed.get(shade);
      if (same) same.push(dot);
      else changed.set(shade, [dot]);
    }
    for (const [shade, same] of changed) {
      const value = Math.abs(shade) / SHADES;
      const size = 0.55 + 1.05 * value;
      pen.fillStyle = shade < 0 ? brand : ink;
      pen.globalAlpha = 0.07 + (shade < 0 ? blue : 0.6) * value;
      pen.beginPath();
      for (const { x, y } of same) {
        pen.moveTo(x + size, y);
        pen.arc(x, y, size, 0, Math.PI * 2);
      }
      pen.fill();
    }
    /* A mouse that rests costs no more than none. */
    if (drops.length || Math.hypot(mouse.toX - mouse.x, mouse.toY - mouse.y) > 0.5 || mouse.on !== mouse.aim) return "fast";
    return "slow";
  };

  return {
    layOut(width, height) {
      dots = place(width, height);
    },
    draw,
    point(x, y, tap) {
      if (!mouse.aim && !tap) {
        if (mouse.on < 0.05) mouse = { ...mouse, x, y };
        left = { x, y };
      }
      if (!tap) mouse = { ...mouse, toX: x, toY: y, aim: 1 };
      if (tap || Math.hypot(x - left.x, y - left.y) > EVERY) {
        drops = [...drops.slice(-5), { x, y, age: 0, force: tap ? 0.9 : 0.5 }];
        left = { x, y };
      }
    },
    leave(now) {
      mouse.aim = 0;
      if (now) {
        mouse.on = 0;
        drops = [];
      }
    },
  };
}
