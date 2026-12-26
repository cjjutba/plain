import { playDots } from "./dot-canvas";
import { ease, rings, type Dot } from "./dot-rings";

/*
 * Water made of dots, behind the headline of the home page. Slow rings run out from the
 * words, like the ones around the mark in the footer, and the dots keep clear of every word
 * and button. dot-rings.ts draws them, and hero-dots.tsx loads this once the page is there.
 */

/** Plays it on a canvas in `area`, around the lines and links in `words`. */
export function playWater(element: HTMLCanvasElement, area: HTMLElement, words: HTMLElement) {
  const place = (width: number, height: number) => {
    const [gap, row] = [18, 11.5];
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
    const [near, far] = [28, 210];
    const dots: Dot[] = [];
    /* From the middle, so both sides end the same way. */
    const half = Math.ceil(width / 2 / gap);
    for (let line = 0; line * row < height; line++) {
      const y = (line + 0.5) * row;
      const edge = ease(0, 110, y) * ease(0, 70, height - y);
      for (let column = -half; column <= half; column++) {
        /* Every second row is half a step to the side, like in the footer. */
        const x = width / 2 + (column + (line % 2) / 2) * gap;
        const clear = Math.min(...rects.map((r) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom))));
        const open = edge * ease(near, far, clear);
        if (open > 0.02) dots.push({ x, y, open, base: 0.06, wave: 0.72, drawn: 0, away: Math.hypot(x - middle.x, (y - middle.y) * 1.2) });
      }
    }
    return dots;
  };

  const playing = playDots(element, area, rings(place));
  if (!playing) return;
  /* The words change size with the font and the window. */
  const moved = new ResizeObserver(playing.measure);
  moved.observe(words);
  return {
    stop() {
      moved.disconnect();
      playing.stop();
    },
  };
}
