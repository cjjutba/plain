import { playDots } from "./dot-canvas";
import { ease, rings, type Dot } from "./dot-rings";

/*
 * The Plain mark in the footer, made of the same dots as the water behind the headline of the
 * home page. Its stone is the blue accent, and slow rings run out from it in its own shape.
 * footer-art.tsx loads this when someone comes near.
 */

/** The size of the mark, how far its top is from the bottom, and the way from one dot to the next. In pixels. */
const WIDE = { size: 330, top: 410, gap: 18, row: 11.5, low: 150 };
/** A phone has its dots closer together, or the small mark would lose its shape. */
const PHONE = { size: 210, top: 300, gap: 12, row: 7.7, low: 120 };
/** The mark is drawn on a grid of this size. */
const GRID = 32;

/** How far a place is from the edge of a shape, on the grid of the mark. Below 0 is inside. */
function edgeOf(d: string) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  const long = path.getTotalLength();
  const line = Array.from({ length: 160 }, (_, i) => path.getPointAtLength((long * i) / 160)).map(({ x, y }) => ({ x, y }));
  const middle = { x: line.reduce((sum, p) => sum + p.x, 0) / line.length, y: line.reduce((sum, p) => sum + p.y, 0) / line.length };
  const area = new Path2D(d);
  const pen = document.createElement("canvas").getContext("2d");
  const away = (x: number, y: number) => {
    let near = Infinity;
    for (const p of line) near = Math.min(near, (p.x - x) ** 2 + (p.y - y) ** 2);
    return Math.sqrt(near) * (pen?.isPointInPath(area, x, y) ? -1 : 1);
  };
  return { away, middle, reach: Math.abs(away(middle.x, middle.y)) };
}

/** Plays it on a canvas, for the mouse in `area`. `mark` has the paths of the logo. */
export function playMark(element: HTMLCanvasElement, area: HTMLElement, mark: { body: string; stone: string }) {
  const body = edgeOf(mark.body);
  const stone = edgeOf(mark.stone);

  const place = (width: number, height: number) => {
    const { size, top, gap, row, low } = width < 640 ? PHONE : WIDE;
    const unit = size / GRID;
    const dots: Dot[] = [];
    /* From the middle, so both sides end the same way. */
    const half = Math.ceil(width / 2 / gap);
    for (let line = 0; line * row < height; line++) {
      const y = (line + 0.5) * row;
      /* Nothing under the last row, which has the copyright and the legal links. */
      const ground = ease(30, low, height - y);
      if (ground <= 0.02) continue;
      for (let column = -half; column <= half; column++) {
        const fromMiddle = (column + (line % 2) / 2) * gap;
        const x = width / 2 + fromMiddle;
        const at = { x: fromMiddle / unit + GRID / 2, y: (y - height + top) / unit };
        const toStone = stone.away(at.x, at.y);
        const toBody = body.away(at.x, at.y);
        const dot = { x, y, drawn: 0 };
        if (toStone < 0) {
          /* Lit from the top left. */
          const lit = 0.5 + ((stone.middle.x - at.x) * 0.32 + (stone.middle.y - at.y) * 0.42) / stone.reach;
          dots.push({ ...dot, stone: true, away: -toStone * unit, base: 0.35 + 0.6 * Math.max(0, Math.min(1, lit)), wave: 0.12, open: ground });
        } else if (toBody < 0) {
          dots.push({ ...dot, away: toStone * unit, base: 0.62, wave: 0.1, open: ground });
        } else {
          const away = Math.min(toBody, toStone) * unit;
          const open = ground * ease(16, 60, away) * ease(0, 90, y);
          if (open > 0.02) dots.push({ ...dot, away, base: 0.05, wave: 0.72 * Math.exp(-away / 900), open });
        }
      }
    }
    return dots;
  };

  return playDots(element, area, rings(place, 0.8));
}
