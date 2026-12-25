import { playDots, type Frame } from "./dot-canvas";

/*
 * Water made of dots, behind the headline of the home page. Slow rings run out from the
 * words, like the ones around the mark in the footer, and a soft light wanders over them,
 * so they are never all there at once. The mouse lifts the dots around it and leaves small
 * rings as it moves, and so does a tap. The dots keep clear of every word and button.
 * hero-dots.tsx loads this once the page is there.
 */

type Dot = { x: number; y: number; /** From the middle of the words. */ away: number; /** 0 on a word or at the edge, 1 in the open. */ open: number; /** How it is on the canvas now: its shade, below 0 in blue. */ drawn: number };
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

const ease = (from: number, to: number, value: number) => {
  const t = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** Plays it on a canvas in `area`, around the lines and links in `words`. `stopped` says if the button stopped the rings. */
export function playWater(element: HTMLCanvasElement, area: HTMLElement, words: HTMLElement, stopped: () => boolean) {
  let dots: Dot[] = [];
  let drops: Drop[] = [];
  /* Its own clock, so the button stops the water and not the rings of the mouse. */
  let clock = START;
  let mouse = { x: 0, y: 0, on: 0, aim: 0, toX: 0, toY: 0 };
  let left = { x: 0, y: 0 };

  const layOut = (width: number, height: number) => {
    const small = width < 640;
    const [gap, row] = small ? [14, 9] : [18, 11.5];
    const box = element.getBoundingClientRect();
    /* The lines of the text, not their boxes, which are as wide as the page. */
    const range = document.createRange();
    const lines = [...words.querySelectorAll("a")].map((link) => link.getBoundingClientRect());
    /* Only the letters. What turns over between them in the headline is never far from one. */
    const letters = document.createTreeWalker(words, NodeFilter.SHOW_TEXT);
    while (letters.nextNode()) {
      range.selectNodeContents(letters.currentNode);
      lines.push(...range.getClientRects());
    }
    const rects = lines.map((line) => ({ left: line.left - box.left, right: line.right - box.left, top: line.top - box.top, bottom: line.bottom - box.top }));
    const middle = { x: width / 2, y: (Math.min(...rects.map((r) => r.top)) + Math.max(...rects.map((r) => r.bottom))) / 2 };
    const [near, far] = small ? [10, 70] : [28, 210];
    dots = [];
    /* From the middle, so both sides end the same way. */
    const half = Math.ceil(width / 2 / gap);
    for (let line = 0; line * row < height; line++) {
      const y = (line + 0.5) * row;
      const edge = ease(0, small ? 50 : 110, y) * ease(0, small ? 30 : 70, height - y);
      for (let column = -half; column <= half; column++) {
        /* Every second row is half a step to the side, like in the footer. */
        const x = width / 2 + (column + (line % 2) / 2) * gap;
        const clear = Math.min(...rects.map((r) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom))));
        const open = edge * ease(near, far, clear);
        if (open > 0.02) dots.push({ x, y, open, drawn: 0, away: Math.hypot(x - middle.x, (y - middle.y) * 1.2) });
      }
    }
  };

  const draw = ({ pen, step, fresh, ink, brand }: Frame) => {
    if (!stopped()) clock += step;
    const follow = 1 - Math.exp(-step * 9);
    mouse.x += (mouse.toX - mouse.x) * follow;
    mouse.y += (mouse.toY - mouse.y) * follow;
    mouse.on += (mouse.aim - mouse.on) * (1 - Math.exp(-step * 5));
    if (Math.abs(mouse.aim - mouse.on) < 0.01) mouse.on = mouse.aim;
    drops = drops.filter((drop) => (drop.age += step) < DROP.life);

    const changed = new Map<number, Dot[]>();
    for (const dot of dots) {
      const { x, y, away, open } = dot;
      const crest = 0.5 + 0.5 * Math.cos(away * 0.036 - clock * 0.75);
      const light = 0.62 + 0.38 * Math.sin(x * 0.0042 - clock * 0.19 + 1.1 * Math.sin(y * 0.006 + clock * 0.13));
      let value = 0.06 + 0.72 * crest ** 3 * light;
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
      const shade = Math.round(value * SHADES) * (touched > 0.34 ? -1 : 1);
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
      pen.globalAlpha = 0.07 + 0.6 * value;
      pen.beginPath();
      for (const { x, y } of same) {
        pen.moveTo(x + size, y);
        pen.arc(x, y, size, 0, Math.PI * 2);
      }
      pen.fill();
    }
    /* A mouse that rests costs no more than none. */
    if (drops.length || Math.hypot(mouse.toX - mouse.x, mouse.toY - mouse.y) > 0.5 || mouse.on !== mouse.aim) return "fast";
    return stopped() ? "still" : "slow";
  };

  const playing = playDots(element, area, {
    layOut,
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
    leave() {
      mouse.aim = 0;
    },
  });
  if (!playing) return;
  /* The words change size with the font and the window. */
  const moved = new ResizeObserver(playing.measure);
  moved.observe(words);
  return {
    wake: playing.wake,
    stop() {
      moved.disconnect();
      playing.stop();
    },
  };
}
