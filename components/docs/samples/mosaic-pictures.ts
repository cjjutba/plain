/*
 * The pictures of the mosaic onboarding demo. All of them are drawn here in
 * code and handed over as image addresses, the way an app would pass its own
 * photos. Nothing is random at run time: every scatter starts from a number.
 */

type Colours = Record<string, string>;

/** Numbers from 0 to 1 that are the same on the server and in the browser. */
function numbers(start: number) {
  let a = start * 7919 + 1;
  return (from = 0, to = 1) => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return from + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (to - from);
  };
}

const n = (value: number) => Math.round(value * 10) / 10;
const times = (count: number, draw: (i: number) => string) => Array.from({ length: count }, (_, i) => draw(i)).join("");
const rect = (x: number, y: number, w: number, h: number, fill: string, more = "") => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${more}/>`;
const dot = (x: number, y: number, r: number, fill: string, more = "") => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${more}/>`;
const oval = (x: number, y: number, rx: number, ry: number, fill: string, more = "") => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" ${more}/>`;
const shape = (d: string, fill: string, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d: string, stroke: string, width: number, more = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${n(width)}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const group = (body: string, more: string) => `<g ${more}>${body}</g>`;
const at = (x: number, y: number, turn = 0, size = 1) => `transform="translate(${n(x)} ${n(y)}) rotate(${n(turn)}) scale(${size})"`;
/** A gradient. `down` runs from the top, `side` from the start, `round` from the middle. */
const fade = (id: string, way: "down" | "side" | "slant" | "round", ...stops: string[]) => {
  const list = stops.map((stop, i) => {
    const [colour, where, seen] = stop.split(" ");
    return `<stop offset="${where ?? i / (stops.length - 1)}" stop-color="${colour}"${seen ? ` stop-opacity="${seen}"` : ""}/>`;
  });
  if (way === "round") return `<radialGradient id="${id}">${list.join("")}</radialGradient>`;
  return `<linearGradient id="${id}" x1="0" y1="0" x2="${way === "down" ? 0 : 1}" y2="${way === "side" ? 0 : 1}">${list.join("")}</linearGradient>`;
};

const FILTERS =
  [2, 5, 12, 28].map((blur) => `<filter id="b${blur}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${blur}"/></filter>`).join("") +
  '<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 1.6 0 0 0 -.55"/></filter>' +
  '<filter id="rough"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="5"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter>' +
  '<filter id="edge"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="2" seed="8"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>';

/** One picture of 400 by 600, with light from one corner and a little grain, as an address. */
function picture(defs: string, body: string, light = 0.22) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="800" height="1200"><defs>${FILTERS}${defs}` +
    `<radialGradient id="light" cx=".2" cy=".1" r="1.15"><stop offset="0" stop-color="#fff" stop-opacity="${light}"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${light}"/></radialGradient></defs>` +
    `${body}${rect(0, 0, 400, 600, "url(#light)")}${rect(0, 0, 400, 600, "#000", 'filter="url(#grain)" opacity=".16" style="mix-blend-mode:overlay"')}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/** The top of a hill, as points that wander around `y`. */
function ridge(y: number, high: number, start: number, steps = 26) {
  const next = numbers(start);
  let up = 0;
  let d = `M-10 ${n(y)}`;
  for (let i = 0; i <= steps; i++) {
    up = up * 0.72 + next(-high, high);
    d += `L${n((i * 420) / steps - 10)} ${n(y - Math.abs(up) + next(-high, high) * 0.12)}`;
  }
  return `${d}L420 620L-10 620Z`;
}

const pine = (x: number, y: number, tall: number, fill: string) =>
  shape(`M${x} ${n(y - tall)}` + times(5, (i) => `L${n(x + tall * (0.07 + i * 0.045))} ${n(y - tall + (tall * (i + 1)) / 5.4)}L${n(x + tall * (0.03 + i * 0.03))} ${n(y - tall + (tall * (i + 0.94)) / 5.4)}`) + `L${x + 2} ${y}L${x - 2} ${y}` + times(5, (i) => `L${n(x - tall * (0.15 - i * 0.03))} ${n(y - tall + (tall * (4.94 - i)) / 5.4)}L${n(x - tall * (0.25 - i * 0.045))} ${n(y - tall + (tall * (5 - i)) / 5.4)}`) + "Z", fill);

/** A flower seen from the front. */
const flower = (x: number, y: number, r: number, petals: number, fill: string, heart: string, turn = 0) =>
  group(times(petals, (i) => oval(0, -r * 0.62, r * 0.28, r * 0.44, fill, `transform="rotate(${n((i * 360) / petals)})"`)) + dot(0, 0, r * 0.28, heart) + dot(-r * 0.07, -r * 0.07, r * 0.12, "#fff", 'opacity=".35"'), at(x, y, turn));

/** A blurred light far behind. */
const glow = (x: number, y: number, r: number, fill: string, seen = 0.5) => dot(x, y, r, fill, `opacity="${n(seen * 10) / 10}" filter="url(#b5)"`);

/* A leaf with cuts, drawn as one outline that dips where a cut is. */
function monstera(x: number, y: number, size: number, turn: number, dark: string, pale: string) {
  let d = "";
  for (let i = 0; i < 180; i++) {
    const t = (i / 180) * Math.PI * 2;
    const side = Math.abs(t - Math.PI);
    const cut = [0.75, 1.2, 1.65, 2.1].some((c) => Math.abs(side - c) < 0.06) ? 0.5 : 1;
    const r = (0.62 + 0.38 * Math.sin(side / 2) - 0.34 * Math.max(0, side - 2.7) * 1.8) * cut * (1 - 0.18 * Math.cos(2 * t));
    d += `${i ? "L" : "M"}${n(Math.sin(t) * r * 100 * 0.92)} ${n(Math.cos(t) * r * 118)}`;
  }
  const veins = [0.75, 1.2, 1.65, 2.1].map((c) => c + 0.22);
  return group(
    shape(`${d}Z`, dark) +
      line("M0 -70Q6 20 0 104", pale, 3) +
      veins.map((v) => line(`M0 ${n(-Math.cos(v) * 40 + 8)}Q${n(Math.sin(v) * 45)} ${n(-Math.cos(v) * 74)} ${n(Math.sin(v) * 78)} ${n(-Math.cos(v) * 92)}M0 ${n(-Math.cos(v) * 40 + 8)}Q${n(-Math.sin(v) * 45)} ${n(-Math.cos(v) * 74)} ${n(-Math.sin(v) * 78)} ${n(-Math.cos(v) * 92)}`, pale, 1.4)).join(""),
    at(x, y, turn, size)
  );
}

const pottery = (c: Colours, start: number) => {
  const next = numbers(start);
  const pot = (d: string, id: string, x: number) => oval(x + 50, 486, 86, 9, "#000", 'opacity=".32" filter="url(#b5)"') + shape(d, `url(#${id})`) + times(7, () => line(`M${n(x - 50 + next(0, 30))} ${n(next(330, 460))}q${n(next(24, 50))} 3 ${n(next(60, 90))} 0`, "#fff", 0.8, 'opacity=".14"'));
  return picture(
    fade("wall", "slant", c.wall, c.shade) + fade("a", "side", c.a, c.aa) + fade("b", "side", c.b, c.bb) + fade("d", "side", c.d, c.dd) + fade("table", "down", c.table, c.under),
    rect(0, 0, 400, 600, "url(#wall)") +
      shape("M150 0L420 0L420 330L250 470L60 470Z", "#fff", 'opacity=".2" filter="url(#b5)"') +
      times(3, (i) => line(`M${170 + i * 80} 0L${40 + i * 90} 470`, c.shade, 9, 'opacity=".4" filter="url(#b2)"')) +
      rect(0, 470, 400, 130, "url(#table)") +
      times(9, (i) => line(`M0 ${486 + i * 13}q110 ${n(next(-6, 6))} 200 0t200 0`, c.under, 1, 'opacity=".5"')) +
      line("M246 260C240 190 262 140 236 80M246 240C262 190 300 170 306 128M244 210C220 180 196 170 188 132", c.twig, 3) +
      times(26, (i) => oval(i % 3 === 0 ? next(222, 262) : i % 3 === 1 ? next(270, 318) : next(176, 212), next(72, 190), 7, 12, i % 2 ? c.leaf : c.bud, `transform="rotate(${n(next(-60, 60))} 240 130)"`)) +
      pot("M226 250Q230 262 224 278C190 308 178 352 188 408Q196 470 214 484L280 484Q300 470 308 408C316 352 304 308 270 278Q264 262 268 250Z", "a", 250) +
      oval(247, 250, 21, 6, c.aa) +
      pot("M62 342C40 372 44 440 74 484L154 484C184 440 188 372 166 342Q114 326 62 342Z", "b", 114) +
      oval(114, 342, 50, 10, c.bb) +
      pot("M296 420L304 484Q306 490 316 490L366 490Q376 490 378 484L386 420Z", "d", 341) +
      oval(341, 420, 45, 8, c.dd),
    0.26
  );
};

const pie = (c: Colours, start: number) => {
  const next = numbers(start);
  const strip = (i: number, down: boolean) => {
    const p = 116 + i * 42;
    const d = down ? `M${p - 6} 150C${p - 14} 240 ${p + 8} 360 ${p - 4} 450` : `M56 ${p + 100}C140 ${p + 90} 260 ${p + 112} 344 ${p + 100}`;
    return line(d, "#6b2a14", 28, 'opacity=".45" filter="url(#b2)"') + line(d, c.crust, 25) + line(d, c.pale, 15, 'opacity=".75"') + line(d, "#fff3d6", 3, `opacity=".5" stroke-dasharray="${n(next(18, 40))} 14"`);
  };
  return picture(
    `<clipPath id="in"><circle cx="200" cy="300" r="138"/></clipPath>` + fade("dish", "round", c.dish, `${c.dish} .86`, `${c.edge} 1`) + fade("fill", "round", c.berry, c.deep),
    rect(0, 0, 400, 600, c.cloth) +
      times(60, (i) => line(`M0 ${i * 10}L400 ${n(i * 10 + next(-3, 3))}`, "#fff", 1.2, `opacity="${n(next(0.1, 0.5) * 10) / 10}"`)) +
      times(40, (i) => line(`M${i * 10} 0L${n(i * 10 + next(-3, 3))} 600`, c.thread, 1.2, 'opacity=".3"')) +
      shape("M-10 470C80 440 150 520 260 490S400 520 420 500L420 620L-10 620Z", c.fold, 'opacity=".55" filter="url(#b12)"') +
      dot(212, 322, 176, "#2a1408", 'opacity=".4" filter="url(#b12)"') +
      dot(200, 300, 172, "url(#dish)") +
      dot(200, 300, 158, c.crust) +
      times(40, (i) => dot(200 + Math.cos((i / 40) * 6.283) * 152, 300 + Math.sin((i / 40) * 6.283) * 152, 13, i % 2 ? c.crust : c.pale, 'filter="url(#edge)"')) +
      dot(200, 300, 138, "url(#fill)") +
      group(
        times(70, () => { const x = next(70, 330); const y = next(170, 430); return dot(x, y, next(9, 15), next() > 0.5 ? c.berry : c.deep) + dot(x - 3, y - 4, 3, "#fff", 'opacity=".6"'); }) + times(5, (i) => strip(i, true)) + times(5, (i) => strip(i, false)),
        'clip-path="url(#in)"'
      ) +
      times(50, () => dot(next(40, 360), next(150, 460), next(0.6, 2.2), "#fff", 'opacity=".8"')) +
      group(times(3, (i) => line(`M${i * 26} 0q${10 - i * 8} -34 ${30 - i * 14} -62`, "#5d7a35", 2.5) + dot(i * 26, 8, 16, c.berry) + dot(i * 26 - 5, 2, 4, "#fff", 'opacity=".7"')), at(38, 92)) +
      group(line("M0 0L0 -120", "#dfe3e6", 6) + times(4, (i) => line(`M${-9 + i * 6} -168L${-9 + i * 6} -138Q0 -120 0 -112`, "#dfe3e6", 3)), at(368, 566, 16))
  );
};

const leaves = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("wall", "slant", c.wall, c.shade),
    rect(0, 0, 400, 600, "url(#wall)") +
      group(monstera(250, 180, 1.7, 30, c.cast, c.cast) + monstera(90, 420, 1.5, -40, c.cast, c.cast), 'opacity=".5" filter="url(#b12)"') +
      times(5, (i) => line(`M${200 + i * 6} 620Q${n(next(120, 280))} ${n(next(420, 520))} ${[90, 290, 180, 330, 40][i]} ${[210, 150, 330, 370, 400][i]}`, c.stem, 5)) +
      monstera(36, 430, 1.15, 70, c.deep, c.vein) +
      monstera(340, 390, 1.25, -46, c.deep, c.vein) +
      monstera(92, 190, 1.35, 28, c.leaf, c.vein) +
      monstera(296, 146, 1.2, -24, c.fresh, c.vein) +
      monstera(190, 330, 1.45, 4, c.leaf, c.vein) +
      shape("M112 520L288 520L268 620L132 620Z", c.pot) +
      shape("M104 500L296 500L292 530L108 530Z", c.rim) +
      times(16, () => dot(next(120, 280), next(536, 598), next(1, 2.4), c.rim, 'opacity=".6"')),
    0.3
  );
};

const mountains = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("sky", "down", c.high, c.sky, c.low) + fade("lake", "down", c.low, c.water) + fade("sun", "round", "#fff", `${c.sun} .3`, `${c.sun} 1 0`),
    rect(0, 0, 400, 600, "url(#sky)") +
      dot(270, 190, 110, "url(#sun)", 'opacity=".9"') +
      times(7, () => oval(next(0, 400), next(50, 180), next(50, 120), next(4, 12), "#fff", 'opacity=".35" filter="url(#b5)"')) +
      shape(ridge(270, 62, start + 1), c.far) +
      shape(ridge(270, 62, start + 1).replace(/L420 620L-10 620Z/, "L420 270L-10 270Z"), "#fff", 'opacity=".28" transform="translate(5 9)"') +
      shape(ridge(318, 50, start + 2), c.mid) +
      rect(0, 290, 400, 60, c.low, 'opacity=".35" filter="url(#b12)"') +
      shape(ridge(368, 40, start + 3), c.near) +
      rect(0, 392, 400, 210, "url(#lake)") +
      times(46, () => { const y = next(396, 560); return line(`M${n(next(-20, 380))} ${n(y)}h${n(next(14, 90))}`, next() > 0.45 ? "#fff" : c.near, next(0.8, 2.4), `opacity="${n(next(1, 5)) / 10}"`); }) +
      oval(268, 440, 32, 60, c.sun, 'opacity=".5" filter="url(#b12)"') +
      times(17, (i) => pine(n(i * 26 - 8), 404, n(next(26, 58)), c.near)) +
      shape("M-10 560Q120 520 240 566T420 548L420 620L-10 620Z", c.front) +
      times(9, (i) => pine(i < 5 ? i * 24 - 6 : 280 + (i - 5) * 34, 606, n(next(110, 230)), c.front)),
    0.2
  );
};

const moonrise = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("sky", "down", c.night, `${c.sky} .5`, `${c.low} .78`) + fade("moon", "round", "#fff", `${c.moon} .6`, `${c.shade} 1`) + fade("halo", "round", `${c.moon} .3 .55`, `${c.moon} 1 0`) + '<clipPath id="disc"><circle cx="176" cy="250" r="88"/></clipPath>',
    rect(0, 0, 400, 600, "url(#sky)") +
      times(170, () => dot(next(0, 400), next(0, 420), next(0.5, 1.9), "#fff", `opacity="${n(next(2, 10)) / 10}"`)) +
      line("M262 128L306 152L344 122L372 176M306 152L318 214", "#fff", 1.2, 'opacity=".45"') +
      [[262, 128], [306, 152], [344, 122], [372, 176], [318, 214]].map(([x, y]) => glow(x, y, 7, "#fff", 0.6) + dot(x, y, 3.2, "#fff")).join("") +
      dot(176, 250, 190, "url(#halo)") +
      dot(176, 250, 88, "url(#moon)") +
      group([[140, 214, 22], [204, 196, 13], [212, 262, 27], [150, 286, 16], [180, 236, 8], [122, 258, 9], [186, 318, 12]].map(([x, y, r]) => dot(x, y, r, c.shade, 'opacity=".55"') + dot(x + 2, y + 2, r * 0.8, c.moon, 'opacity=".6"')).join(""), 'clip-path="url(#disc)"') +
      shape("M-10 424Q80 372 190 408T420 384L420 620L-10 620Z", c.far) +
      shape("M-10 470Q120 404 250 452T420 440L420 620L-10 620Z", c.mid) +
      line("M-10 470Q120 404 250 452", c.edge, 3, 'opacity=".7"') +
      shape("M-10 540Q160 470 420 512L420 620L-10 620Z", c.near) +
      line("M306 486L286 540M306 486L306 544M306 486L328 538", c.dark, 6) +
      group(rect(-46, -11, 78, 22, c.dark, 'rx="4"') + rect(-60, -15, 18, 30, c.dark, 'rx="4"') + rect(32, -7, 16, 14, c.dark, 'rx="3"') + rect(-22, -11, 7, 22, c.edge), at(306, 476, 32)),
    0.12
  );
};

const knit = (c: Colours, start: number) => {
  const next = numbers(start);
  const colours = [c.a, c.a, c.b, c.a, c.d, c.d, c.a, c.b];
  return picture(
    fade("ball", "round", c.pale, `${c.ball} .5`, `${c.dark} 1`),
    rect(0, 0, 400, 600, c.dark) +
      times(17, (row) => times(17, (i) => group(oval(-6.6, 0, 6.4, 15, colours[row % 8], 'transform="rotate(-24)"') + oval(6.6, 0, 6.4, 15, colours[row % 8], 'transform="rotate(24)"') + line("M-9 -8q3 7 6 13M9 -8q-3 7 -6 13", "#fff", 1.4, 'opacity=".32"'), at(i * 25, row * 21 + Math.sin(i / 2.4) * 5)))) +
      rect(0, 330, 400, 280, c.table) +
      rect(0, 318, 400, 24, "#000", 'opacity=".3" filter="url(#b5)"') +
      times(12, (i) => line(`M0 ${352 + i * 22}q120 ${n(next(-9, 9))} 400 ${n(next(-4, 4))}`, c.grain, 1.4, 'opacity=".5"')) +
      line("M60 604L330 300M352 604L150 312", c.needle, 8) +
      dot(330, 300, 9, c.b) +
      dot(150, 312, 9, c.b) +
      [[128, 470, 92], [286, 446, 78], [250, 560, 60]].map(([x, y, r], k) =>
        oval(x + 12, y + r * 0.86, r * 0.95, r * 0.24, "#000", 'opacity=".42" filter="url(#b5)"') +
        dot(x, y, r, k === 1 ? c.b : "url(#ball)") +
        `<clipPath id="k${k}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>` +
        group(times(34, (i) => line(i % 2 ? `M${x - r} ${n(y - r + i * (r / 15))}Q${x} ${n(y - r * 1.5 + i * (r / 13))} ${x + r} ${n(y - r + i * (r / 15))}` : `M${n(x - r + i * (r / 15))} ${y - r}Q${n(x + r * 0.4 + i * 1.5)} ${y} ${n(x - r * 0.8 + i * (r / 15))} ${y + r}`, i % 4 ? "#fff" : "#000", 1.7, `opacity="${i % 4 ? 0.26 : 0.17}"`)), `clip-path="url(#k${k})"`)
      ).join("") +
      line("M206 500C260 540 200 590 330 588S390 540 404 560", c.ball, 4)
  );
};

const desk = (c: Colours, start: number) => {
  const next = numbers(start);
  const books = (x: number, y: number, count: number) => { let left = x; return times(count, (i) => { const w = next(8, 17); const h = next(38, 62); const it = rect(left, y - h, w, h, [c.a, c.b, c.d, "#f3ead9", c.e][i % 5], 'rx="1"') + rect(left + 2, y - h + 8, w - 4, 3, "#fff", 'opacity=".5"'); left += w + 1; return it; }); };
  return picture(
    fade("wall", "slant", c.wall, c.shade) + fade("screen", "slant", c.a, c.b, c.d) + fade("wood", "down", c.wood, c.dark) + fade("lamp", "round", "#fff4c9 0 .9", "#ffdf90 .4 .45", "#ffdf90 1 0"),
    rect(0, 0, 400, 600, "url(#wall)") +
      [[36, 60, 96, 120], [146, 40, 74, 92], [146, 144, 74, 54]].map(([x, y, w, h], i) => rect(x + 4, y + 6, w, h, "#000", 'opacity=".25" filter="url(#b5)"') + rect(x, y, w, h, "#fdfaf4") + rect(x + 8, y + 8, w - 16, h - 16, [c.b, c.e, c.d][i]) + (i === 0 ? dot(x + 48, y + 52, 24, c.a) + shape(`M${x + 8} ${y + 112}l28 -34l20 18l32 -40l0 56Z`, c.e) : i === 1 ? flower(x + 37, y + 46, 26, 8, "#fff", c.a) : line(`M${x + 14} ${y + 30}q12 -16 23 0t23 0`, "#fff", 4))).join("") +
      rect(246, 136, 140, 9, c.wood) +
      books(252, 136, 6) +
      rect(246, 226, 140, 9, c.wood) +
      books(296, 226, 5) +
      group(times(9, (i) => line(`M0 0q${n(next(-30, 30))} ${n(next(14, 30))} ${n(next(-34, 34))} ${n(next(40, 90))}`, i % 2 ? c.leaf : "#5f8f57", 4)) + shape("M-16 -22L16 -22L12 4L-12 4Z", "#f6efe4"), at(270, 226)) +
      dot(74, 330, 150, "url(#lamp)") +
      rect(108, 262, 206, 130, "#23232a", 'rx="7"') +
      rect(115, 269, 192, 112, "url(#screen)", 'rx="3"') +
      dot(240, 312, 22, "#fff", 'opacity=".75"') +
      shape("M115 381L115 350Q170 322 214 350T307 340L307 381Z", c.dark, 'opacity=".7"') +
      shape("M196 392L226 392L232 430L190 430Z", "#3a3a42") +
      rect(0, 430, 400, 180, "url(#wood)") +
      times(10, (i) => line(`M0 ${444 + i * 16}q180 ${n(next(-8, 8))} 400 0`, c.dark, 1.3, 'opacity=".35"')) +
      line("M60 432L60 356L92 300", "#3b3b40", 5) +
      shape("M70 316L98 276L132 312Z", c.a) +
      oval(60, 434, 28, 6, "#3b3b40") +
      rect(128, 456, 164, 40, "#f5f2ec", 'rx="6"') +
      times(3, (r) => times(12, (i) => rect(135 + i * 12.7, 461 + r * 11, 10.5, 8.5, r === 1 && i === 4 ? c.a : "#dcd6cb", 'rx="2"'))) +
      oval(326, 482, 15, 22, "#f5f2ec") +
      shape("M42 462L88 462L84 512Q82 518 74 518L56 518Q48 518 46 512Z", c.b) +
      line("M88 472q20 2 14 20q-4 10 -17 8", c.b, 6) +
      oval(65, 462, 23, 6, "#4a2a1a") +
      group(rect(0, 0, 96, 64, "#fffdf7", 'rx="2"') + times(5, (i) => line(`M10 ${14 + i * 9}h${n(next(40, 74))}`, c.dark, 1.5, 'opacity=".4"')), at(238, 526, -8)),
    0.28
  );
};

const cat = (c: Colours, start: number) => {
  const next = numbers(start);
  const fur = (count: number, cx: number, cy: number, from: number, to: number, long: number, wide = 1) =>
    times(count, () => { const t = next(0, 6.283); const r = next(from, to); const x = cx + Math.cos(t) * r * wide; const y = cy + Math.sin(t) * r; return line(`M${n(x)} ${n(y)}q${n(Math.cos(t) * long * 0.5 + next(-3, 3))} ${n(Math.sin(t) * long * 0.4)} ${n(Math.cos(t) * long)} ${n(Math.sin(t) * long + 4)}`, [c.fur, c.pale, c.dark, c.light][Math.floor(next(0, 4))], next(1, 2.4), `opacity="${n(next(4, 9)) / 10}"`); });
  const eye = (x: number) => oval(x, 292, 33, 29, "#2a1a14") + oval(x, 292, 29, 25, "url(#eye)") + oval(x, 292, 9, 23, "#120c0a") + dot(x - 9, 281, 7, "#fff", 'opacity=".95"') + dot(x + 10, 303, 3, "#fff", 'opacity=".6"');
  return picture(
    fade("back", "slant", c.back, c.shade) + fade("head", "round", c.pale, `${c.fur} .6`, `${c.dark} 1`) + fade("eye", "round", c.eye, `${c.ring} 1`),
    rect(0, 0, 400, 600, "url(#back)") +
      times(12, () => glow(next(0, 400), next(0, 300), next(18, 46), "#fff", next(0.1, 0.35))) +
      oval(200, 600, 190, 170, c.fur) +
      fur(260, 200, 560, 40, 170, 24, 1.1) +
      [-1, 1].map((s) => shape(`M${200 + s * 52} 196Q${200 + s * 110} 110 ${200 + s * 142} 92Q${200 + s * 166} 170 ${200 + s * 150} 262Z`, c.fur) + shape(`M${200 + s * 84} 190Q${200 + s * 118} 136 ${200 + s * 136} 124Q${200 + s * 148} 176 ${200 + s * 138} 232Z`, c.pink) + times(9, (i) => line(`M${200 + s * (92 + i * 5)} 226q${s * 9} -34 ${s * 26} -62`, c.light, 1.6, 'opacity=".7"'))).join("") +
      oval(200, 312, 152, 138, "url(#head)") +
      fur(560, 200, 312, 20, 140, 17, 1.08) +
      [0, 1, 2].map((i) => line(`M${174 + i * 26} ${186 - (i % 2) * 6}q${(i - 1) * 4} 30 ${(1 - i) * 5} 56`, c.dark, 10, 'opacity=".75" filter="url(#edge)"')).join("") +
      [-1, 1].map((s) => [0, 1, 2].map((i) => line(`M${200 + s * 150} ${288 + i * 30}q${-s * 30} ${-6 + i * 5} ${-s * 52} ${4 + i * 3}`, c.dark, 9, 'opacity=".65" filter="url(#edge)"')).join("")).join("") +
      eye(136) +
      eye(264) +
      oval(172, 376, 42, 34, c.light) +
      oval(228, 376, 42, 34, c.light) +
      fur(120, 200, 380, 10, 52, 12, 1.2).replaceAll(c.dark, c.light) +
      shape("M182 338Q200 330 218 338Q214 356 200 362Q186 356 182 338Z", "#d9766f") +
      line("M200 362L200 378Q188 396 170 388M200 378Q212 396 230 388", "#5a352a", 3) +
      [-1, 1].map((s) => [0, 1, 2, 3].map((i) => line(`M${200 + s * 44} ${366 + i * 9}Q${200 + s * 120} ${336 + i * 20} ${200 + s * 196} ${340 + i * 26}`, "#fff", 1.5, 'opacity=".9"')).join("")).join(""),
    0.24
  );
};

const patchwork = (c: Colours, start: number) => {
  const next = numbers(start);
  const cherry = (x: number, y: number) => line(`M${x - 12} ${y + 12}Q${x - 4} ${y - 14} ${x + 8} ${y - 24}Q${x + 12} ${y - 6} ${x + 12} ${y + 14}`, "#3f6b34", 3) + dot(x - 14, y + 18, 13, c.red) + dot(x + 13, y + 20, 13, c.red) + dot(x - 18, y + 13, 3.5, "#fff", 'opacity=".8"') + dot(x + 9, y + 15, 3.5, "#fff", 'opacity=".8"') + oval(x + 18, y - 24, 12, 5, "#5d9148", `transform="rotate(20 ${x + 18} ${y - 24})"`);
  return picture(
    "",
    rect(0, 0, 400, 600, c.cream) +
      times(10, (r) => times(10, (i) => ((r + i) % 2 ? rect(i * 20, r * 20, 20, 20, c.pink) : ""))) +
      rect(200, 0, 200, 200, c.lilac) +
      [[244, 46], [340, 40], [292, 104], [236, 160], [348, 158]].map(([x, y], i) => flower(x, y, 32, 9, "#fff", c.yellow, i * 13)).join("") +
      rect(0, 200, 200, 200, c.yellow) +
      times(9, (i) => line(`M-10 ${212 + i * 24}q27 -20 54 0t54 0t54 0t54 0`, i % 2 ? c.orange : "#fff", 8)) +
      rect(200, 200, 200, 200, "#fff") +
      times(11, (i) => rect(200 + i * 20, 200, 10, 200, c.mint, 'opacity=".55"') + rect(200, 200 + i * 20, 200, 10, c.mint, 'opacity=".55"')) +
      [[250, 256], [346, 246], [298, 330], [230, 366], [366, 352]].map(([x, y]) => cherry(x, y)).join("") +
      rect(0, 400, 200, 200, c.pink) +
      `<clipPath id="patch"><rect y="400" width="200" height="200"/></clipPath>` +
      group(times(6, (r) => times(6, (i) => { const x = i * 40 + (r % 2 ? 20 : 0); const y = 400 + r * 34; return dot(x, y, 21, c.blue) + dot(x, y, 14, c.cream) + dot(x, y, 7, c.red); })), 'clip-path="url(#patch)"') +
      rect(200, 400, 200, 200, c.deep) +
      times(34, () => { const x = next(210, 390); const y = next(410, 590); const r = next(3, 11); return shape(`M${n(x)} ${n(y - r)}Q${n(x)} ${n(y)} ${n(x + r)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y + r)}Q${n(x)} ${n(y)} ${n(x - r)} ${n(y)}Q${n(x)} ${n(y)} ${n(x)} ${n(y - r)}Z`, next() > 0.4 ? c.yellow : "#fff"); }) +
      line("M200 0L200 600M0 200L400 200M0 400L400 400", "#fff", 3, 'stroke-dasharray="7 8"'),
    0.14
  );
};

/* Capital letters as strokes on a grid of 10 by 14. */
const LETTERS: Record<string, string> = {
  A: "M0 14L5 0L10 14M2 9L8 9", E: "M9 0L1 0L1 14L9 14M1 7L7 7", G: "M9 3Q7 0 4 0Q0 1 0 7Q0 14 5 14Q10 14 10 8L6 8", K: "M1 0L1 14M9 0L1 8M4 6L9 14", L: "M1 0L1 14L9 14",
  M: "M0 14L1 0L5 9L9 0L10 14", O: "M5 0Q0 0 0 7Q0 14 5 14Q10 14 10 7Q10 0 5 0", S: "M9 2Q7 0 4 0Q0 1 1 4Q2 6 5 7Q10 8 9 11Q8 14 4 14Q1 14 0 12", T: "M0 0L10 0M5 0L5 14", W: "M0 0L2 14L5 5L8 14L10 0",
};
/** Two short words over a cup, all of it in the middle, where a square crop of the picture is. */
const lettering = (words: string[], c: Colours, start: number) => {
  const next = numbers(start);
  const size = 5.6;
  const wide = 70;
  return picture(
    "",
    rect(0, 0, 400, 600, c.paper) +
      times(26, (i) => shape(`M200 410L${n(200 + Math.cos(i * 0.2417) * 620)} ${n(410 + Math.sin(i * 0.2417) * 620)}L${n(200 + Math.cos(i * 0.2417 + 0.12) * 620)} ${n(410 + Math.sin(i * 0.2417 + 0.12) * 620)}Z`, c.ray)) +
      words.map((word, row) => Array.from(word).map((letter, i) => line(LETTERS[letter], c.ink, 2.9, at(200 - (word.length * wide - 14) / 2 + i * wide + next(-2, 2), 122 + row * 104 + next(-4, 4), next(-5, 5), size))).join("")).join("") +
      times(3, (i) => line(`M${164 + i * 34} 368q-12 -12 0 -22t0 -22`, c.ink, 5)) +
      oval(200, 482, 118, 13, c.cup, `stroke="${c.ink}" stroke-width="5"`) +
      line("M262 404q42 -6 36 24q-6 26 -48 24", c.ink, 17) +
      line("M262 404q42 -6 36 24q-6 26 -48 24", c.cup, 7) +
      shape("M130 386L270 386Q270 474 224 480L176 480Q130 474 130 386Z", c.cup, `stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"`) +
      line("M136 420q16 14 32 0t32 0t32 0t32 0", c.heart, 7),
    0.08
  );
};

const bicycle = (c: Colours, start: number) => {
  const next = numbers(start);
  const wheel = (x: number) => dot(x, 446, 76, "none", 'stroke="#26221f" stroke-width="8"') + dot(x, 446, 69, "none", 'stroke="#cfc8bd" stroke-width="3"') + times(18, (i) => line(`M${x} 446L${n(x + Math.cos((i / 18) * 6.283) * 68)} ${n(446 + Math.sin((i / 18) * 6.283) * 68)}`, "#dcd6cc", 1)) + dot(x, 446, 7, "#3a3531");
  return picture(
    fade("wall", "slant", c.wall, c.shade) + fade("ground", "down", c.ground, c.under),
    rect(0, 0, 400, 600, "url(#wall)") +
      times(16, () => shape(`M${n(next(-20, 380))} ${n(next(0, 470))}q30 -18 60 -4q34 16 8 30q-40 18 -66 2q-18 -14 -2 -28Z`, next() > 0.5 ? "#fff" : c.shade, 'opacity=".16" filter="url(#rough)"')) +
      rect(214, 30, 150, 224, c.frame) +
      [0, 1].map((s) => rect(222 + s * 70, 38, 64, 208, c.shutter) + times(15, (i) => rect(228 + s * 70, 46 + i * 13, 52, 7, "#000", 'opacity=".2"'))).join("") +
      rect(204, 252, 170, 14, c.frame) +
      times(24, () => flower(next(210, 370), next(232, 262), next(9, 15), 6, next() > 0.5 ? c.bloom : "#fff", "#f3b43f")) +
      rect(0, 506, 400, 100, "url(#ground)") +
      times(40, () => oval(next(0, 400), next(516, 600), next(10, 26), next(3, 7), next() > 0.5 ? "#fff" : "#000", 'opacity=".09"')) +
      oval(205, 526, 190, 10, "#000", 'opacity=".38" filter="url(#b5)"') +
      wheel(104) +
      wheel(300) +
      line("M104 446L158 332L262 332L196 446L158 332M196 446L104 446M262 332L300 446M262 332L250 296L232 288M158 332L150 308", c.bike, 8) +
      line("M104 446L158 332L262 332L196 446", "#fff", 2, 'opacity=".5" transform="translate(-2 -2)"') +
      line("M128 304L172 304", "#4a2c1c", 13) +
      line("M250 296q-6 -20 18 -22", "#cfc8bd", 6) +
      dot(196, 446, 15, "none", 'stroke="#8b8379" stroke-width="5"') +
      line("M196 446L214 470M206 472L224 468", "#3a3531", 6) +
      shape("M258 312L330 312L320 366L268 366Z", c.basket) +
      times(7, (i) => line(`M${262 + i * 10} 314L${268 + i * 8} 364`, "#7c5429", 2)) +
      times(4, (i) => line(`M${260 + i * 2} ${324 + i * 11}h${66 - i * 4}`, "#7c5429", 2)) +
      times(22, () => (next() > 0.35 ? flower(next(256, 334), next(272, 314), next(10, 17), 7, next() > 0.5 ? c.bloom : "#fff6e4", "#f0a92e") : oval(next(250, 340), next(276, 314), 13, 6, "#55803f", `transform="rotate(${n(next(-50, 50))} 295 296)"`))),
    0.24
  );
};

const sneaker = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("back", "slant", c.back, c.shade) + fade("body", "down", "#fff", c.body),
    rect(0, 0, 400, 600, "url(#back)") +
      shape("M0 430L400 340L400 620L0 620Z", c.floor) +
      dot(300, 150, 90, c.sun) +
      shape("M60 436L356 420L420 560L170 610Z", "#000", 'opacity=".28" filter="url(#b12)"') +
      group(
        shape("M-150 40C-158 0 -152 -66 -140 -92Q-126 -112 -100 -98Q-72 -84 -52 -104C-30 -126 -6 -120 6 -100C30 -52 76 -26 126 -18C158 -12 168 12 164 40Z", "url(#body)") +
          shape("M-150 40C-156 4 -152 -46 -146 -70Q-110 -40 -104 40Z", c.a) +
          shape("M66 -30C100 -18 130 -20 146 -10C162 0 168 16 164 40L92 40Q96 -4 66 -30Z", c.b) +
          line("M-96 26C-60 -10 -10 22 54 -22", c.a, 15) +
          line("M-140 -92Q-126 -112 -100 -98Q-72 -84 -52 -104C-30 -126 -6 -120 6 -100", c.b, 11) +
          times(6, (i) => line(`M${-34 + i * 16} ${n(-100 + i * 14)}l${26} -10`, "#fff", 6) + line(`M${-34 + i * 16} ${n(-100 + i * 14)}l${26} -10`, c.lace, 1.6)) +
          times(16, (i) => dot(98 + (i % 6) * 9, -8 + Math.floor(i / 6) * 10, 1.7, "#fff", 'opacity=".8"')) +
          shape("M-158 36L172 36Q180 60 160 72Q0 82 -146 72Q-164 62 -158 36Z", "#fffaf0") +
          line("M-156 54Q0 64 172 54", c.a, 4) +
          times(22, (i) => line(`M${-144 + i * 14} 66l5 6`, c.lace, 2, 'opacity=".5"')) +
          line("M-146 -70Q-152 -20 -150 30M66 -30Q96 -4 92 34", c.lace, 1.4, 'stroke-dasharray="4 4" opacity=".7"'),
        at(196, 352, -13, 1.04)
      ) +
      times(26, () => dot(next(0, 400), next(470, 600), next(1, 3), "#fff", 'opacity=".5"')),
    0.2
  );
};

const room = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("wall", "slant", c.wall, c.shade) + fade("sofa", "down", c.sofa, c.seat) + fade("bulb", "round", "#fffdf0", "#ffeec0") + fade("sun", "down", "#fff 0 .55", "#fff 1 .1"),
    rect(0, 0, 400, 600, "url(#wall)") +
      shape("M40 470L40 220A84 84 0 0 1 208 220L208 470Z", c.arch) +
      [0, 1, 2].map((i) => { let left = 56; return rect(48, 262 + i * 66, 152, 6, c.wood) + times(9, (k) => { const w = next(8, 18); const h = next(28, 50); const it = left > 176 ? "" : k === 5 ? oval(left + 11, 262 + i * 66 - 13, 11, 13, c.pot) : rect(left, 262 + i * 66 - h, w, h, [c.a, "#fbf3e3", c.b, c.d, c.sofa][(k + i) % 5], 'rx="1"'); left += (k === 5 ? 22 : w) + 1.5; return it; }); }).join("") +
      shape("M230 110L400 60L400 380L260 400Z", "url(#sun)", 'filter="url(#b5)"') +
      [[252, 190, 60, 78], [324, 170, 54, 62], [324, 242, 54, 44]].map(([x, y, w, h], i) => rect(x + 3, y + 5, w, h, "#000", 'opacity=".25" filter="url(#b2)"') + rect(x, y, w, h, "#fffdf6") + rect(x + 6, y + 6, w - 12, h - 12, [c.b, c.a, c.d][i]) + (i === 0 ? dot(x + 30, y + 30, 13, c.a) + shape(`M${x + 6} ${y + 72}q24 -34 48 0Z`, c.d) : line(`M${x + 14} ${y + h - 14}q12 -20 ${w - 28} -${h - 32}`, "#fff", 4))).join("") +
      line("M150 0L150 66", "#5d5148", 2) +
      dot(150, 118, 88, "#fff3cf", 'opacity=".45" filter="url(#b12)"') +
      oval(150, 114, 66, 50, "url(#bulb)") +
      times(7, (i) => line(`M${150 - 64 + Math.abs(i - 3) * 3} ${n(84 + i * 10)}q${64 - Math.abs(i - 3) * 3} 12 ${128 - Math.abs(i - 3) * 6} 0`, "#d9c598", 1.2, 'opacity=".8"')) +
      rect(0, 470, 400, 140, c.floor) +
      times(9, (i) => line(`M${i * 60 - 60} 610L${i * 44 + 10} 470`, c.wood, 1.5, 'opacity=".5"')) +
      oval(210, 560, 230, 54, c.rug) +
      times(26, (i) => line(`M${i * 17 - 10} 548l9 9l9 -9`, i % 3 ? "#fff" : c.a, 3, 'opacity=".75"')) +
      rect(116, 376, 300, 82, "url(#sofa)", 'rx="26"') +
      rect(96, 414, 330, 92, c.seat, 'rx="22"') +
      times(3, (i) => rect(128 + i * 94, 420, 88, 46, c.sofa, 'rx="13"')) +
      rect(94, 404, 42, 100, c.sofa, 'rx="19"') +
      group(rect(-34, -34, 68, 68, c.a, 'rx="13"') + times(4, (i) => line(`M-26 ${-20 + i * 13}h52`, "#fff", 4, 'opacity=".7"')), at(186, 404, -12)) +
      group(rect(-30, -30, 60, 60, c.b, 'rx="12"') + dot(0, 0, 13, c.d), at(250, 408, 14)) +
      rect(122, 504, 9, 28, c.wood) +
      rect(380, 504, 9, 28, c.wood) +
      group(times(9, (i) => line(`M0 0Q${-46 + i * 11} ${n(-60 - next(0, 50))} ${-74 + i * 18} ${n(-70 - next(0, 60))}`, i % 2 ? "#4f7a4a" : "#6d9a5c", 8)) + shape("M-27 -4L27 -4L20 52L-20 52Z", c.pot), at(54, 498)),
    0.24
  );
};

const noodles = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("bowl", "round", `${c.inner} .7`, `${c.bowl} .82`, `${c.rim} 1`) + fade("broth", "round", c.broth, c.deep) + `<clipPath id="in"><circle cx="196" cy="306" r="134"/></clipPath>`,
    rect(0, 0, 400, 600, c.table) +
      times(6, (i) => rect(i * 70 - 8, 0, 68, 600, i % 2 ? "#000" : "#fff", 'opacity=".07"') + line(`M${i * 70 - 8} 0L${i * 70 - 8} 600`, "#000", 2, 'opacity=".3"') + times(4, () => line(`M${n(i * 70 + next(4, 50))} 0q${n(next(-12, 12))} 300 0 600`, "#000", 1, 'opacity=".16"'))) +
      dot(212, 334, 176, "#000", 'opacity=".45" filter="url(#b12)"') +
      dot(196, 306, 170, "url(#bowl)") +
      times(22, (i) => line(`M${n(196 + Math.cos(i / 3.5) * 145)} ${n(306 + Math.sin(i / 3.5) * 145)}L${n(196 + Math.cos(i / 3.5 + 0.1) * 162)} ${n(306 + Math.sin(i / 3.5 + 0.1) * 162)}`, c.mark, 4)) +
      dot(196, 306, 136, "url(#broth)") +
      group(
        times(46, () => { const x = next(80, 300); const y = next(250, 420); return line(`M${n(x)} ${n(y)}c${n(next(-60, 60))} ${n(next(-50, 20))} ${n(next(-10, 90))} ${n(next(-50, 50))} ${n(next(20, 110))} ${n(next(-30, 40))}`, next() > 0.4 ? "#f6dc93" : "#e3b95f", 5); }) +
          times(22, () => dot(next(80, 310), next(190, 420), next(3, 9), "#ffcf6a", 'opacity=".5"')) +
          group(times(4, (i) => rect(-24 + i * 9, -56 + i * 5, 44, 84, i % 2 ? "#16241c" : "#22372a", 'rx="2"')), at(104, 224, -22)) +
          [[262, 262, 18], [214, 226, -30]].map(([x, y, turn]) => group(oval(0, 0, 34, 27, "#fff8ec") + oval(3, 1, 17, 16, "#f49a1f") + oval(-1, -3, 7, 5, "#ffd27d"), at(x, y, turn))).join("") +
          [[128, 356], [168, 384]].map(([x, y]) => oval(x, y, 40, 29, "#c98a62") + oval(x, y, 33, 22, "#e9bb93") + line(`M${x - 24} ${y}q18 -14 48 2`, "#b46d47", 4)).join("") +
          times(44, () => { const x = next(210, 316); const y = next(312, 398); return dot(x, y, next(4, 7), "none", `stroke="${next() > 0.5 ? "#7fb04a" : "#b8d98a"}" stroke-width="3"`); }) +
          times(16, () => line(`M${n(next(150, 250))} ${n(next(270, 330))}q9 -12 19 -3`, "#c8391f", 3)),
        'clip-path="url(#in)"'
      ) +
      line("M150 602L386 96M176 606L400 130", "#000", 9, 'opacity=".25" filter="url(#b5)"') +
      line("M142 596L372 84M166 600L392 108", c.stick, 9) +
      line("M340 156L372 84M360 180L392 108", "#c23a2b", 9) +
      group(dot(0, 0, 40, c.bowl) + dot(0, 0, 30, "#2a120b") + dot(-8, -9, 9, "#fff", 'opacity=".25"'), at(50, 72)),
    0.24
  );
};

const coast = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("sky", "down", c.high, `${c.low} .62`) + fade("sea", "down", c.far, c.near) + fade("tower", "side", "#fff", `${c.white} .45`, `${c.shade} 1`) + fade("beam", "side", `${c.beam} 0 .75`, `${c.beam} 1 0`),
    rect(0, 0, 400, 600, "url(#sky)") +
      times(3, (i) => oval(70 + i * 120, 90 + (i % 2) * 40, 84, 13, "#fff", 'opacity=".4" filter="url(#b5)"')) +
      rect(0, 360, 400, 240, "url(#sea)") +
      times(46, () => { const y = next(368, 520); return line(`M${n(next(0, 400))} ${n(y)}h${n(next(10, 20) + (y - 360) / 5)}`, "#fff", 1.8, `opacity="${n(next(2, 6)) / 10}"`); }) +
      shape("M150 172L400 96L400 226L150 186Z", "url(#beam)") +
      group(shape("M-34 0L36 0Q28 20 14 20L-18 20Q-30 18 -34 0Z", c.red) + shape("M-2 -6L-2 -78Q34 -46 38 -6Z", "#fff") + shape("M-8 -6L-8 -64Q-30 -34 -32 -6Z", c.beam) + line("M-5 0L-5 -82", c.dark, 3), at(306, 372)) +
      line("M264 398q40 6 86 0", "#fff", 3, 'opacity=".7"') +
      shape("M-10 392Q30 366 94 372Q176 366 200 404Q232 424 214 462Q246 500 226 540Q250 580 238 620L-10 620Z", c.rock) +
      shape("M-10 392Q30 366 94 372Q176 366 200 404Q150 414 96 404Q40 402 -10 428Z", c.grass) +
      times(10, (i) => line(`M${n(next(0, 190))} ${n(440 + i * 16)}q${n(next(10, 22))} 12 ${n(next(24, 46))} 4`, c.dark, 3, 'opacity=".22"')) +
      times(4, (i) => line(`M${222 + (i % 2) * 12} ${470 + i * 34}q22 -10 44 2`, "#fff", 5, 'opacity=".75"')) +
      shape("M76 384L92 206L148 206L164 384Z", "url(#tower)") +
      shape("M80.5 334L85 284L155 284L159.5 334ZM89 240L92 206L148 206L151 240Z", c.red) +
      rect(82, 196, 76, 11, c.dark, 'rx="3"') +
      rect(96, 156, 48, 40, c.beam) +
      line("M96 156L96 196M112 156L112 196M128 156L128 196M144 156L144 196", c.dark, 4) +
      shape("M86 158Q120 112 154 158Z", c.red) +
      dot(120, 130, 6, c.dark) +
      shape("M108 384L108 358Q120 342 132 358L132 384Z", c.dark) +
      dot(120, 262, 8, c.dark),
    0.18
  );
};

const record = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("top", "slant", c.top, c.side) + fade("label", "slant", c.label, c.pale),
    rect(0, 0, 400, 600, c.back) +
      times(8, (i) => shape(`M-20 ${i * 80}Q100 ${i * 80 - 50} 210 ${i * 80}T440 ${i * 80}L440 ${i * 80 + 36}Q320 ${i * 80 - 14} 210 ${i * 80 + 36}T-20 ${i * 80 + 36}Z`, c.wave, 'opacity=".6"')) +
      rect(30, 116, 368, 404, "#000", 'rx="22" opacity=".4" filter="url(#b12)"') +
      rect(18, 100, 368, 404, "url(#top)", 'rx="22"') +
      dot(176, 296, 146, "#d9d4cb") +
      dot(176, 296, 140, "#141316") +
      times(24, (i) => dot(176, 296, 52 + i * 3.6, "none", `stroke="${i % 3 ? "#2b2a30" : "#3d3b43"}" stroke-width="${n(next(0.6, 1.6))}"`)) +
      group(shape("M176 296L60 190A158 158 0 0 1 116 150ZM176 296L292 402A158 158 0 0 1 236 442Z", "#fff", 'opacity=".4"'), 'filter="url(#b5)"') +
      dot(176, 296, 48, "url(#label)") +
      dot(176, 296, 36, "none", `stroke="${c.side}" stroke-width="2"`) +
      shape("M152 286L200 286L200 294L152 294ZM160 304L192 304L192 308L160 308Z", "#fff", 'opacity=".85"') +
      dot(176, 296, 5, "#f2eee6") +
      dot(346, 152, 27, "#2c2a2e") +
      dot(346, 152, 17, "#cfcac0") +
      line("M346 152L340 330L286 394", "#000", 8, 'opacity=".3" filter="url(#b2)" transform="translate(6 8)"') +
      line("M346 152L340 330L286 394", "#e9e5dc", 8) +
      group(rect(-11, -4, 22, 36, "#2c2a2e", 'rx="4"'), at(290, 388, 42)) +
      [0, 1].map((i) => dot(310 + i * 46, 466, 15, "#2c2a2e") + line(`M${310 + i * 46} 466l${i ? 8 : -6} -10`, "#fff", 3)).join("") +
      rect(38, 458, 58, 16, "#2c2a2e", 'rx="8"') +
      dot(48, 466, 5, c.label),
    0.24
  );
};

const citrus = (c: Colours, start: number) => {
  const next = numbers(start);
  const kinds = [["#f28a1c", "#ffc766", "#fff1d0"], ["#e2604a", "#f79a82", "#ffe6dc"], ["#7fae34", "#cfe27a", "#f6fbdc"], ["#efbf1e", "#ffe773", "#fffbe0"]];
  const spots = [[92, 96, 74], [282, 74, 62], [352, 216, 70], [196, 232, 82], [44, 262, 58], [100, 392, 76], [278, 392, 80], [382, 372, 46], [196, 536, 70], [48, 540, 56], [348, 534, 66]];
  return picture(
    "",
    rect(0, 0, 400, 600, c.back) +
      spots.map(([x, y, r], i) => {
        const [peel, flesh, pith] = kinds[(i + start) % 4];
        const whole = i % 5 === 3;
        return shape(`M${x - r * 0.7} ${y - r * 0.7}L${x + r * 0.9} ${y + r * 1.5}L${x + r * 1.7} ${y + r * 0.7}L${x + r * 0.7} ${y - r * 0.7}Z`, "#000", 'opacity=".17"') + dot(x + r * 0.55, y + r * 0.55, r, "#000", 'opacity=".17"') + dot(x, y, r, peel) +
          (whole
            ? times(40, () => { const t = next(0, 6.283); const q = next(0, 0.9) * r; return dot(x + Math.cos(t) * q, y + Math.sin(t) * q, 1.5, "#000", 'opacity=".12"'); }) + oval(x - r * 0.35, y - r * 0.4, r * 0.3, r * 0.2, "#fff", 'opacity=".5" filter="url(#b5)"') + dot(x + r * 0.2, y - r * 0.2, 5, "#5d7d2c")
            : dot(x, y, r * 0.9, pith) + times(10, (k) => { const a = (k / 10) * 6.283 + i; const b = a + 0.55; const q = r * 0.82; return shape(`M${n(x + Math.cos(a + 0.27) * r * 0.1)} ${n(y + Math.sin(a + 0.27) * r * 0.1)}L${n(x + Math.cos(a + 0.03) * q)} ${n(y + Math.sin(a + 0.03) * q)}A${n(q)} ${n(q)} 0 0 1 ${n(x + Math.cos(b) * q)} ${n(y + Math.sin(b) * q)}Z`, k % 2 ? flesh : peel, `stroke="${flesh}" stroke-width="2" stroke-linejoin="round"`) + times(4, () => { const t = next(a + 0.1, b - 0.1); const f = next(0.35, 0.72) * r; return line(`M${n(x + Math.cos(t) * f)} ${n(y + Math.sin(t) * f)}l${n(Math.cos(t) * 7)} ${n(Math.sin(t) * 7)}`, "#fff", 1.8, 'opacity=".55"'); }); }));
      }).join("") +
      [[186, 134, 30], [330, 304, 110], [178, 432, -50]].map(([x, y, turn]) => group(shape("M0 0Q30 -30 74 0Q30 30 0 0Z", "#000", 'opacity=".17" transform="translate(12 12)"') + shape("M0 0Q30 -30 74 0Q30 30 0 0Z", "#3f7a3a") + line("M4 0L66 0", "#9cc578", 1.6), at(x, y, turn))).join(""),
    0.1
  );
};

const meadow = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("sky", "down", c.high, c.low) + fade("grass", "down", c.grass, c.deep) + fade("sun", "round", "#fffbe8", `${c.sun} .35 .8`, `${c.sun} 1 0`),
    rect(0, 0, 400, 600, "url(#sky)") +
      dot(120, 170, 150, "url(#sun)") +
      shape(ridge(236, 22, start + 1), c.hill, 'filter="url(#b2)"') +
      shape("M-10 262Q140 232 420 270L420 620L-10 620Z", "url(#grass)") +
      times(110, () => glow(next(0, 400), next(262, 400), next(3, 9), [c.a, c.b, c.d, "#fff"][Math.floor(next(0, 4))], next(0.5, 1))) +
      times(140, () => { const x = next(-10, 410); const y = next(400, 620); return line(`M${n(x)} ${n(y + 60)}q${n(next(-10, 10))} -50 ${n(next(-24, 24))} ${n(-next(60, 130))}`, next() > 0.5 ? c.blade : c.deep, next(1.5, 3.4), 'opacity=".75"'); }) +
      times(30, (i) => { const y = 330 + i * 8.6; const x = next(0, 400); const r = 9 + i * 0.95; const fill = [c.a, "#fff", c.b, c.d][Math.floor(next(0, 4))]; return line(`M${n(x)} ${n(y)}q${n(next(-14, 14))} 80 ${n(next(-20, 20))} 200`, c.blade, 2.4) + flower(x, y, r, 5 + Math.floor(next(0, 6)), fill, fill === "#fff" ? "#f2b632" : "#3b2230", next(0, 80)); }) +
      times(24, () => glow(next(0, 400), next(80, 560), next(6, 16), "#fff7cf", next(0.15, 0.45))),
    0.22
  );
};

const camera = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("back", "down", c.back, c.shade) + fade("metal", "down", "#f7f5f0", "#a7a39b") + fade("lens", "round", "#3a4a80", "#12131c .55", "#4b4550 .8", "#0a0a0e 1"),
    rect(0, 0, 400, 600, "url(#back)") +
      shape("M-10 424Q200 402 420 424L420 620L-10 620Z", c.floor) +
      dot(60, 130, 80, c.disc, 'opacity=".8"') +
      line("M48 300C-10 380 20 520 130 540S330 580 420 520", c.strap, 17) +
      line("M48 300C-10 380 20 520 130 540S330 580 420 520", "#fff", 1.6, 'opacity=".5" stroke-dasharray="6 6"') +
      oval(206, 446, 184, 22, "#000", 'opacity=".45" filter="url(#b12)"') +
      rect(98, 178, 206, 50, "url(#metal)", 'rx="10"') +
      shape("M150 180L168 138L236 138L254 180Z", "url(#metal)") +
      rect(178, 146, 48, 24, "#20242e", 'rx="4"') +
      dot(94, 200, 21, "url(#metal)") +
      times(12, (i) => line(`M${80 + i * 2.6} 184l0 8`, "#77736b", 1)) +
      rect(286, 168, 40, 20, "url(#metal)", 'rx="5"') +
      rect(40, 214, 324, 212, c.body, 'rx="22"') +
      times(200, () => dot(next(50, 356), next(238, 406), 1.5, next() > 0.5 ? "#fff" : "#000", 'opacity=".13"')) +
      rect(40, 210, 324, 24, "url(#metal)", 'rx="9"') +
      rect(40, 404, 324, 22, "url(#metal)", 'rx="9"') +
      dot(202, 324, 100, "#000", 'opacity=".45" filter="url(#b5)"') +
      dot(202, 318, 95, "url(#metal)") +
      dot(202, 318, 84, "#1b1b1f") +
      times(52, (i) => line(`M${n(202 + Math.cos(i / 8.27) * 76)} ${n(318 + Math.sin(i / 8.27) * 76)}L${n(202 + Math.cos(i / 8.27) * 84)} ${n(318 + Math.sin(i / 8.27) * 84)}`, "#5a5960", 2)) +
      dot(202, 318, 60, "#2f2e34") +
      dot(202, 318, 50, "url(#lens)") +
      oval(184, 298, 19, 13, "#fff", 'opacity=".5" transform="rotate(-35 184 298)"') +
      dot(222, 338, 8, "#9fb6ff", 'opacity=".55"') +
      dot(328, 258, 12, c.disc) +
      rect(300, 470, 50, 70, c.disc, 'rx="7"') +
      rect(306, 462, 38, 10, "#2b2b30", 'rx="3"') +
      rect(300, 494, 50, 18, "#fff", 'opacity=".85"') +
      group(rect(-26, -18, 52, 36, "#33343a", 'rx="4"') + times(5, (i) => rect(-22 + i * 10, -14, 6, 5, "#fff") + rect(-22 + i * 10, 9, 6, 5, "#fff")), at(238, 526, -14)),
    0.26
  );
};

const steps = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("sky", "down", c.sky, c.haze) + fade("side", "slant", "#ffffff", c.shade),
    rect(0, 0, 400, 600, "url(#sky)") +
      rect(0, 90, 170, 520, "url(#side)") +
      shape("M230 0L400 0L400 620L230 620Z", "url(#side)") +
      shape("M54 330L54 214A42 42 0 0 1 138 214L138 330Z", c.door) +
      line("M96 330L96 174", "#fff", 2.4, 'opacity=".5"') +
      shape("M262 178L262 92A34 34 0 0 1 330 92L330 178Z", c.deep) +
      line("M296 58L296 178M262 118L330 118", "#fff", 3) +
      shape("M400 0L400 560L330 360L330 0Z", c.shade, 'opacity=".55"') +
      times(11, (i) => shape(`M${150 - i * 14} ${330 + i * 25}L${238 + i * 15} ${330 + i * 25}L${238 + i * 15} ${342 + i * 25}L${150 - i * 14} ${342 + i * 25}Z`, "#fffdf8") + shape(`M${150 - i * 14} ${342 + i * 25}L${238 + i * 15} ${342 + i * 25}L${238 + i * 15} ${356 + i * 25}L${150 - i * 14} ${356 + i * 25}Z`, c.shade)) +
      shape("M150 330L240 330L120 610L10 610Z", c.deep, 'opacity=".2"') +
      times(80, () => { const x = next(150, 400); const y = next(-10, 130) + (x - 270) * (x - 270) / 620; return dot(x, y, next(5, 12), [c.bloom, c.pale, "#4f7d3e"][Math.floor(next(0, 3))], 'opacity=".95"'); }) +
      times(3, (i) => shape(`M${330 + i * 6} ${430 + i * 64}l42 0l-6 38l-30 0Z`, c.pot) + times(12, () => oval(next(324, 388) + i * 5, next(396, 430) + i * 64, 6, 12, next() > 0.35 ? "#5d8a47" : c.bloom, `transform="rotate(${n(next(-40, 40))} ${350 + i * 6} ${430 + i * 64})"`))) +
      times(14, () => dot(next(20, 260), next(420, 600), next(2, 4), c.bloom)),
    0.16
  );
};

const pool = (c: Colours, start: number) => {
  const next = numbers(start);
  const ring = (x: number, y: number, r: number, a: string, b: string) =>
    dot(x + 16, y + 26, r * 0.72, "none", `stroke="${c.deep}" stroke-width="${n(r * 0.52)}" opacity=".5" filter="url(#b5)"`) + times(8, (i) => { const t = (i / 8) * 6.283; const u = t + 0.7854; const q = r * 0.72; return `<path d="M${n(x + Math.cos(t) * q)} ${n(y + Math.sin(t) * q)}A${n(q)} ${n(q)} 0 0 1 ${n(x + Math.cos(u) * q)} ${n(y + Math.sin(u) * q)}" fill="none" stroke="${i % 2 ? a : b}" stroke-width="${n(r * 0.52)}"/>`; }) + `<path d="M${n(x - r * 0.62)} ${n(y - r * 0.5)}A${n(r * 0.8)} ${n(r * 0.8)} 0 0 1 ${n(x + r * 0.1)} ${n(y - r * 0.8)}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`;
  return picture(
    fade("water", "slant", c.pale, c.water, c.deep) + '<filter id="net" x="0" y="0" width="100%" height="100%"><feTurbulence type="turbulence" baseFrequency=".013 .02" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 -9 0 0 0 1.15"/></filter>',
    rect(0, 0, 400, 600, "url(#water)") +
      times(10, (i) => line(`M${i * 44} 0q${n(next(-14, 14))} 150 0 300t0 300M0 ${i * 64}q100 ${n(next(-12, 12))} 200 0t200 0`, "#fff", 1.6, 'opacity=".28"')) +
      rect(0, 0, 400, 600, "#fff", 'filter="url(#net)" opacity=".75"') +
      ring(184, 300, 108, c.a, "#fffaf0") +
      ring(352, 118, 62, c.b, "#fff") +
      shape("M0 510L400 452L400 620L0 620Z", c.edge) +
      times(9, (i) => line(`M${i * 52 - 20} 620L${i * 48 + 6} ${n(510 - (i * 48 + 6) * 0.145)}`, c.shade, 2)) +
      line("M0 510L400 452M0 562L400 512", c.shade, 3) +
      group(rect(0, 0, 86, 130, c.a, 'rx="3"') + times(6, (i) => rect(i * 15 + 2, 0, 7, 130, "#fff")), at(52, 520, -9)) +
      group(line("M0 0q28 -14 56 0", "#2b2320", 4) + oval(0, 6, 19, 15, "#2b2320") + oval(54, 6, 19, 15, "#2b2320") + oval(-5, 1, 6, 4, "#fff", 'opacity=".5"'), at(256, 538, -8)),
    0.14
  );
};

const coffee = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("top", "slant", c.top, c.shade) + fade("milk", "round", "#f6dfbd", "#b9763f .75", "#8a4b22 1"),
    rect(0, 0, 400, 600, "url(#top)") +
      times(9, () => line(`M${n(next(-40, 300))} ${n(next(0, 600))}q${n(next(40, 120))} ${n(next(-60, 60))} ${n(next(160, 300))} ${n(next(-90, 90))}`, c.vein, next(1, 5), 'opacity=".3" filter="url(#rough)"')) +
      shape("M170 0L420 0L420 220Z", "#fff", 'opacity=".35" filter="url(#b12)"') +
      dot(180, 352, 146, "#000", 'opacity=".33" filter="url(#b12)" transform="translate(16 22)"') +
      dot(180, 352, 142, c.plate) +
      dot(180, 352, 104, "none", `stroke="${c.shade}" stroke-width="3" opacity=".6"`) +
      line("M262 288Q318 236 300 214", c.cup, 23) +
      line("M264 286Q306 246 296 226", c.shade, 5, 'opacity=".6"') +
      dot(180, 340, 98, c.cup) +
      dot(180, 340, 86, "url(#milk)") +
      times(5, (i) => shape(`M180 ${404 - i * 21}C${n(110 + i * 9)} ${366 - i * 20} ${n(120 + i * 10)} ${318 - i * 17} 180 ${352 - i * 21}C${n(240 - i * 10)} ${318 - i * 17} ${n(250 - i * 9)} ${366 - i * 20} 180 ${404 - i * 21}Z`, i % 2 ? "#c68a52" : "#fff3df")) +
      oval(140, 292, 26, 9, "#fff", 'opacity=".35" transform="rotate(-34 140 292)"') +
      group(line("M0 0L0 104", "#c9c4ba", 6) + oval(0, -14, 13, 21, "#d8d3c9"), at(296, 392, 24)) +
      group(
        oval(12, 24, 106, 36, "#000", 'opacity=".28" filter="url(#b5)"') + times(7, (i) => { const x = -78 + i * 26; const y = Math.abs(i - 3) * 9 - 16; return oval(x, y, 21 + (3 - Math.abs(i - 3)) * 4, 27 + (3 - Math.abs(i - 3)) * 6, i % 2 ? "#d18a3c" : "#e2a354", `transform="rotate(${(i - 3) * 13} ${x} ${y})" stroke="#9a5a20" stroke-width="2"`) + line(`M${x - 6} ${y - 18}q-6 18 0 36`, "#fbd58f", 3.4, 'opacity=".8"'); }),
        at(262, 112, 12)
      ) +
      times(26, () => dot(next(160, 370), next(144, 196), next(1, 3), "#b9762f")) +
      group(times(5, (i) => line(`M0 0q${-22 + i * 11} -34 ${-34 + i * 17} -70`, "#6d8a58", 2.6)) + times(24, () => dot(next(-42, 42), next(-100, -48), next(4, 8), next() > 0.4 ? c.bloom : "#fff")), at(62, 182, -26)) +
      group(rect(0, 0, 150, 110, "#fffdf6") + times(8, (i) => line(`M12 ${16 + i * 11}h${n(next(60, 126))}`, "#6b6660", 1.6, 'opacity=".45"')), at(226, 520, -12)),
    0.24
  );
};

const quilt = (c: Colours, start: number) => {
  const next = numbers(start);
  const inks = [c.a, c.b, c.d, c.e, c.f];
  return picture(
    "",
    rect(0, 0, 400, 600, c.cream) +
      times(6, (row) => times(4, (i) => { const x = i * 100; const y = row * 100; const one = inks[(row + i * 2) % 5]; const two = inks[(row * 2 + i + 1) % 5]; const kind = (row * 3 + i * 5 + start) % 4; return kind === 0 ? shape(`M${x} ${y}h50v50ZM${x + 100} ${y}v50h-50ZM${x + 100} ${y + 100}h-50v-50ZM${x} ${y + 100}v-50h50Z`, one) + rect(x + 34, y + 34, 32, 32, two, `transform="rotate(45 ${x + 50} ${y + 50})"`) : kind === 1 ? times(4, (k) => rect(x + k * 12.5, y + k * 12.5, 100 - k * 25, 100 - k * 25, k % 2 ? c.cream : k ? two : one)) : kind === 2 ? shape(`M${x} ${y}L${x + 100} ${y}L${x} ${y + 100}Z`, one) + shape(`M${x + 50} ${y + 50}h50v50Z`, two) : rect(x, y, 100, 100, one) + flower(x + 50, y + 50, 42, 8, c.cream, two); })) +
      times(6, (row) => times(4, (i) => rect(i * 100 + 6, row * 100 + 6, 88, 88, "none", 'stroke="#fff" stroke-width="1.6" stroke-dasharray="6 5" opacity=".75"'))) +
      times(7, (i) => line(`M0 ${i * 100}q50 ${n(next(-7, 7))} 100 0t100 0t100 0t100 0`, "#000", 6, 'opacity=".18" filter="url(#b2)"')) +
      times(5, (i) => line(`M${i * 100} 0q${n(next(-7, 7))} 50 0 100t0 100t0 100t0 100t0 100t0 100`, "#000", 6, 'opacity=".18" filter="url(#b2)"')) +
      shape("M-10 330Q120 250 210 330T420 300L420 380Q300 330 200 400T-10 410Z", "#000", 'opacity=".22" filter="url(#b12)"') +
      shape("M-10 300Q120 220 210 300T420 270L420 300Q300 270 200 330T-10 340Z", "#fff", 'opacity=".22" filter="url(#b12)"'),
    0.22
  );
};

const city = (c: Colours, start: number) => {
  const next = numbers(start);
  const lights = [c.a, c.b, c.d, "#ffe0a0"];
  return picture(
    fade("sky", "down", c.high, c.low) + fade("street", "down", c.street, c.dark),
    rect(0, 0, 400, 600, "url(#sky)") +
      [[-10, 90, 90], [70, 190, 64], [128, 40, 74], [256, 130, 70], [318, 20, 100]].map(([x, y, w], i) => rect(x, y, w, 400 - y, i % 2 ? c.wall : c.dark) + times(70, () => (next() > 0.52 ? rect(x + 8 + Math.floor(next(0, (w - 14) / 12)) * 12, y + 12 + Math.floor(next(0, (380 - y) / 17)) * 17, 6, 9, next() > 0.3 ? "#ffd98c" : c.a, `opacity="${n(next(4, 10)) / 10}"`) : ""))).join("") +
      [[84, 246, 24, 80, c.a], [140, 210, 20, 94, c.b], [296, 230, 24, 86, c.d]].map(([x, y, w, h, ink]) => rect(+x - 6, +y - 6, +w + 12, +h + 12, `${ink}`, 'opacity=".6" filter="url(#b12)"') + rect(+x, +y, +w, +h, `${ink}`, 'rx="4"') + times(4, (i) => line(`M${+x + 6} ${+y + 14 + i * 18}h${+w - 12}m-6 -5v11`, "#fff", 2.6))).join("") +
      rect(0, 392, 400, 214, "url(#street)") +
      times(120, () => { const x = next(0, 400); return line(`M${n(x)} ${n(next(396, 560))}v${n(next(14, 60))}`, lights[Math.floor(next(0, 4))], next(1.5, 6), `opacity="${n(next(1, 5)) / 10}" filter="url(#b2)"`); }) +
      times(34, () => dot(next(0, 400), next(300, 420), next(6, 20), lights[Math.floor(next(0, 4))], `opacity="${n(next(2, 6)) / 10}" filter="url(#b2)"`)) +
      group(oval(0, 128, 40, 6, "#000", 'opacity=".6" filter="url(#b2)"') + shape("M-20 20Q0 2 20 20L25 92L-25 92Z", c.coat) + line("M-9 92L-11 126M9 92L12 126", "#15121b", 9) + dot(0, 6, 12, "#2c1c1a") + shape("M-76 -8Q-66 -66 0 -72Q66 -66 76 -8Q56 -22 38 -8Q19 -22 0 -8Q-19 -22 -38 -8Q-56 -22 -76 -8Z", c.b) + line("M0 -72Q-34 -50 -38 -8M0 -72Q34 -50 38 -8M0 -72L0 30", "#000", 1.6, 'opacity=".45"'), at(214, 372)) +
      times(60, () => { const x = next(0, 400); const y = next(0, 560); return line(`M${n(x)} ${n(y)}l-3 ${n(next(14, 30))}`, "#fff", 1, 'opacity=".3"'); }),
    0.14
  );
};

const forest = (c: Colours, start: number) => {
  const next = numbers(start);
  const trunk = (x: number, w: number, fill: string, more = "") => shape(`M${n(x)} -10L${n(x + w)} -10L${n(x + w * 1.25)} 560L${n(x - w * 0.25)} 560Z`, fill, more);
  const cap = (x: number, y: number, size: number) => group(oval(4, 58, 32, 7, "#000", 'opacity=".45" filter="url(#b5)"') + shape("M-11 0Q-15 34 -18 56Q0 64 18 56Q15 34 11 0Z", "#f7ecd6") + shape("M-52 6Q-44 -48 0 -50Q44 -48 52 6Q0 24 -52 6Z", c.cap) + times(9, (i) => oval(-36 + i * 9, -6 - Math.sin((i / 8) * 3.14) * 24 + (i % 2) * 14, 5.5, 4, "#fff6e6")) + line("M-36 -18Q-20 -40 6 -42", "#fff", 4, 'opacity=".4"'), at(x, y, 0, size));
  return picture(
    fade("air", "down", c.high, c.low),
    rect(0, 0, 400, 600, "url(#air)") +
      times(9, (i) => trunk(i * 48 + next(-10, 14), next(10, 18), c.far, 'opacity=".55" filter="url(#b2)"')) +
      group(times(5, (i) => shape(`M${250 + i * 34} -20L${280 + i * 34} -20L${60 + i * 70} 520L${-10 + i * 62} 520Z`, "#fffbe0", 'opacity=".3"')), 'filter="url(#b12)"') +
      times(6, (i) => trunk(i * 78 + next(-16, 16), next(20, 32), c.mid, 'opacity=".9"')) +
      times(80, () => oval(next(-10, 410), next(-20, 130), next(14, 36), next(8, 20), next() > 0.5 ? c.leaf : c.mid, `opacity="${n(next(3, 9)) / 10}" filter="url(#b2)"`)) +
      trunk(18, 46, c.near) +
      trunk(326, 54, c.near) +
      times(40, () => line(`M${n(next() > 0.5 ? next(14, 66) : next(322, 388))} ${n(next(0, 480))}v${n(next(18, 60))}`, "#000", 2, 'opacity=".3"')) +
      shape("M-10 470Q90 430 200 468T420 448L420 620L-10 620Z", c.moss) +
      times(150, () => { const x = next(-6, 406); const y = next(462, 600); return line(`M${n(x)} ${n(y)}q${n(next(-8, 8))} -14 ${n(next(-14, 14))} ${n(-next(16, 34))}`, next() > 0.5 ? c.leaf : c.near, next(1.4, 3), 'opacity=".85"'); }) +
      cap(200, 424, 1.6) +
      cap(116, 508, 0.95) +
      cap(292, 520, 1.1) +
      times(18, () => glow(next(60, 360), next(120, 460), next(2, 6), "#fffbd0", 0.7)),
    0.2
  );
};

const straw = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("sky", "down", c.sky, c.haze) + fade("sea", "down", c.sea, c.deep) + fade("hat", "round", c.pale, `${c.hat} .75`, `${c.rim} 1`),
    rect(0, 0, 400, 600, "url(#sky)") +
      times(8, () => oval(next(0, 400), next(40, 150), next(30, 80), next(6, 16), "#fff", 'opacity=".6" filter="url(#b5)"')) +
      rect(0, 208, 400, 200, "url(#sea)") +
      times(56, () => line(`M${n(next(-20, 390))} ${n(next(214, 390))}h${n(next(8, 60))}`, "#fff", next(0.8, 2.2), `opacity="${n(next(2, 7)) / 10}"`)) +
      shape("M-10 380Q180 350 420 392L420 620L-10 620Z", c.sand) +
      times(60, () => dot(next(0, 400), next(392, 600), next(0.8, 2), c.rim, 'opacity=".4"')) +
      shape("M66 620C62 500 96 430 160 412L244 412C308 430 340 500 336 620Z", "#fffdf8") +
      `<clipPath id="shirt"><path d="M66 620C62 500 96 430 160 412L244 412C308 430 340 500 336 620Z"/></clipPath>` +
      group(times(9, (i) => line(`M40 ${430 + i * 23}Q200 ${444 + i * 23} 360 ${430 + i * 23}`, c.stripe, 8)), 'clip-path="url(#shirt)"') +
      shape("M170 380L234 380L240 424Q202 440 164 424Z", c.skin) +
      shape("M132 268C112 380 128 450 152 500C172 470 190 520 206 498C222 524 240 470 254 496C284 440 294 370 272 268Z", c.hair) +
      times(44, () => { const x = next(136, 268); return line(`M${n(x)} 280Q${n(x + next(-16, 16))} 380 ${n(x + next(-14, 14))} ${n(next(430, 492))}`, next() > 0.5 ? c.shine : "#000", next(1, 2.6), 'opacity=".32"'); }) +
      oval(204, 292, 170, 54, "#000", 'opacity=".28" filter="url(#b5)"') +
      oval(202, 274, 172, 54, "url(#hat)") +
      times(9, (i) => oval(202, 274, 172 - i * 11, 54 - i * 3.6, "none", `stroke="${c.rim}" stroke-width="1.5" opacity=".7"`)) +
      shape("M116 262C116 168 150 134 202 134S288 168 288 262Q202 292 116 262Z", c.hat) +
      times(11, (i) => line(`M${n(118 + Math.max(0, 4 - i) * 7)} ${254 - i * 11}Q202 ${280 - i * 12} ${n(286 - Math.max(0, 4 - i) * 7)} ${254 - i * 11}`, c.rim, 1.5, `opacity="${i > 8 ? 0 : 0.65}"`)) +
      shape("M115 236Q202 268 289 236L288 262Q202 292 116 262Z", c.band) +
      shape("M250 262Q290 290 280 352L262 330L246 350Q256 306 238 268Z", c.band),
    0.2
  );
};

const balloons = (c: Colours, start: number) => {
  const next = numbers(start);
  const one = (x: number, y: number, size: number, inks: string[]) => {
    const half = "M0 -100C-66 -100 -96 -50 -84 0C-74 42 -30 62 -18 88L18 88C30 62 74 42 84 0C96 -50 66 -100 0 -100Z";
    return group(
      shape(half, inks[0]) + [-52, -18, 18, 52].map((to, i) => shape(`M0 -100C${n(to * 1.4)} -96 ${n(to * 1.72)} -40 ${n(to * 1.5)} 4C${n(to * 1.3)} 44 ${n(to * 0.6)} 62 ${n(to * 0.3)} 88L${n((to + 30) * 0.24)} 88C${n((to + 30) * 0.6)} 60 ${n((to + 34) * 1.2)} 40 ${n((to + 34) * 1.05)} 4C${n((to + 34) * 1.2)} -44 ${n((to + 34) * 0.8)} -96 0 -100Z`, inks[(i % 2) + 1], 'opacity=".95"')).join("") +
        shape("M-85 -20Q0 6 85 -20L84 2Q0 28 -84 2Z", inks[3] ?? "#fff") + shape(half, "url(#round)") + line("M-16 88L-11 116M16 88L11 116", "#5b4536", 2) + rect(-14, 114, 28, 20, "#8a5a32", 'rx="4"') + rect(-14, 114, 28, 5, "#c4935c", 'rx="2"'),
      at(x, y, 0, size)
    );
  };
  return picture(
    fade("sky", "down", c.high, c.mid, c.low) + fade("round", "side", "#fff 0 .38", "#fff .35 0", "#000 1 .34"),
    rect(0, 0, 400, 600, "url(#sky)") +
      times(18, () => oval(next(-20, 420), next(60, 470), next(40, 120), next(6, 16), "#fff", 'opacity=".32" filter="url(#b5)"')) +
      one(336, 90, 0.36, [c.b, c.d, "#fff", c.a]) +
      one(64, 124, 0.5, [c.d, "#fff", c.b, c.a]) +
      one(212, 288, 1.32, [c.a, "#fff6e2", c.b, c.d]) +
      one(352, 392, 0.52, [c.a, c.d, "#fff", c.b]) +
      shape(ridge(520, 34, start + 1), c.hill) +
      rect(0, 486, 400, 50, c.low, 'opacity=".5" filter="url(#b12)"') +
      shape(ridge(562, 26, start + 2), c.near) +
      times(24, () => oval(next(0, 400), next(566, 600), next(8, 20), next(6, 12), c.near)) +
      one(62, 448, 0.28, [c.b, "#fff", c.a, c.d]),
    0.14
  );
};

const books = (c: Colours, start: number) => {
  const next = numbers(start);
  const stack = [[34, c.a, 262], [42, c.b, 236], [30, c.d, 270], [46, c.e, 226], [36, c.a, 250], [34, c.f, 214]] as const;
  let y = 480;
  return picture(
    fade("back", "slant", c.back, c.shade) + fade("fire", "round", "#fffbe6 0 1", "#ffcf6b .3 .55", "#ffb04a 1 0"),
    rect(0, 0, 400, 600, "url(#back)") +
      times(20, () => glow(next(0, 400), next(0, 260), next(12, 30), c.light, next(0.2, 0.6))) +
      rect(0, 480, 400, 130, c.table) +
      times(8, (i) => line(`M0 ${496 + i * 15}q200 ${n(next(-8, 8))} 400 0`, "#000", 1.4, 'opacity=".2"')) +
      oval(180, 484, 170, 15, "#000", 'opacity=".5" filter="url(#b5)"') +
      stack.map(([h, ink, w], i) => { y -= h; const x = 178 - w / 2 + next(-13, 13); return rect(x, y, w, h, ink, 'rx="4"') + rect(x + w - 20, y + 5, 24, h - 10, "#f8efdc") + times(4, (k) => line(`M${n(x + w - 18)} ${n(y + 9 + k * ((h - 16) / 4))}h20`, "#c7b791", 1)) + rect(x + 22, y, 5, h, "#fff", 'opacity=".45"') + rect(x + 34, y + h / 2 - 3, n(next(70, 120)), 6, "#fff", 'opacity=".72" rx="2"') + rect(x, y, w, 4, "#fff", 'opacity=".2"') + (i % 2 ? rect(x + w - 44, y, 5, h, "#fff", 'opacity=".45"') : ""); }).join("") +
      dot(150, 170, 128, "url(#fire)") +
      rect(112, 196, 78, 62, "#fdf6ea", 'rx="7"') +
      rect(112, 214, 78, 26, c.b) +
      line("M151 196L151 182", "#3b2a20", 3) +
      shape("M151 150Q168 172 151 188Q134 172 151 150Z", "#ffb53d") +
      shape("M151 164Q159 176 151 186Q143 176 151 164Z", "#fff6cf") +
      group(dot(-28, 0, 24, "#fff", 'fill-opacity=".25" stroke="#3a2a22" stroke-width="5"') + dot(32, 0, 24, "#fff", 'fill-opacity=".25" stroke="#3a2a22" stroke-width="5"') + line("M-4 -3q6 -7 12 0M56 -6L92 -22", "#3a2a22", 5), at(270, 530, -6)) +
      group(times(7, (i) => oval(0, -48, 10, 26, i % 2 ? "#5f8055" : "#86a573", `transform="rotate(${-66 + i * 22})"`)) + shape("M-32 -10L32 -10L25 70L-25 70Z", c.f) + line("M-29 12L29 12", "#fff", 5, 'opacity=".6"'), at(352, 412)),
    0.28
  );
};

const sketch = (c: Colours, start: number) => {
  const next = numbers(start);
  const hatch = (x: number, y: number, w: number, h: number, turn: number) => group(times(Math.round(w / 5), (i) => line(`M${i * 5} ${n(next(-3, 3))}L${n(i * 5 + next(-2, 2))} ${n(h + next(-6, 6))}`, c.ink, 1.1, 'opacity=".5"')), at(x, y, turn));
  return picture(
    fade("table", "slant", c.table, c.shade),
    rect(0, 0, 400, 600, "url(#table)") +
      rect(56, 76, 300, 452, "#000", 'opacity=".35" filter="url(#b12)" transform="rotate(-4 200 300)"') +
      group(
        rect(-152, -230, 304, 460, "#fbf7ee", 'rx="3"') + times(18, (i) => dot(-134 + i * 16, -218, 4, c.shade) + line(`M${-134 + i * 16} -234v14`, "#9d988e", 2.6)) +
          group(
            line("M-60 170Q-74 130 -66 92L66 92Q74 130 60 170ZM-72 92Q0 78 72 92Q0 106 -72 92Z", c.ink, 2.6) + line("M0 90Q-6 0 -4 -60M-2 40Q-50 10 -76 -30M-2 20Q46 -6 70 -56M-4 -20Q-36 -60 -40 -100M-4 -50Q24 -90 22 -130", c.ink, 2.2) +
              [[-86, -44, -50], [78, -72, 40], [-44, -122, -18], [24, -152, 10], [-4, -84, -6], [50, 0, 62], [-52, 28, -76]].map(([x, y, turn]) => group(line("M0 26Q-24 2 0 -32Q24 2 0 26ZM0 26L0 -24M0 12L-9 2M0 12L9 2M0 0L-8 -9M0 0L8 -9", c.ink, 2) + shape("M0 26Q-24 2 0 -32Z", c.wash, 'opacity=".55"'), at(x, y, turn, 1.25))).join("") +
              hatch(14, 104, 50, 60, 6) + hatch(-60, 178, 130, 14, -2),
            'filter="url(#edge)"'
          ) +
          line("M-128 196q20 -14 34 0t30 -4", c.ink, 2),
        at(200, 300, -4)
      ) +
      [[c.a, 330, 470, 38], [c.b, 366, 440, 26], [c.d, 70, 566, 82]].map(([ink, x, y, turn]) => group(rect(-5, -84, 12, 150, "#000", 'opacity=".3" filter="url(#b2)" transform="translate(5 7)"') + rect(-7, -84, 14, 150, `${ink}`) + rect(-2, -84, 4, 150, "#fff", 'opacity=".35"') + shape("M-7 -84L0 -112L7 -84Z", "#efd2a4") + shape("M-2.4 -102L0 -112L2.4 -102Z", `${ink}`), at(+x, +y, +turn))).join("") +
      [c.a, c.b, c.d, c.wash].map((ink, i) => oval(42 + i * 34, 38 + (i % 2) * 14, 17, 13, ink, 'opacity=".9" filter="url(#edge)"')).join(""),
    0.22
  );
};

const abstract = (c: Colours, start: number) => {
  const next = numbers(start);
  return picture(
    fade("wall", "slant", c.wall, c.shade),
    rect(0, 0, 400, 600, "url(#wall)") +
      shape("M230 0L420 0L420 420L60 620L-10 620L-10 500Z", "#fff", 'opacity=".22" filter="url(#b12)"') +
      rect(66, 78, 284, 420, "#000", 'opacity=".35" filter="url(#b12)"') +
      rect(54, 62, 288, 424, c.wood) +
      rect(64, 72, 268, 404, "#fcf8ef") +
      `<clipPath id="art"><rect x="84" y="94" width="228" height="360"/></clipPath>` +
      group(
        rect(84, 94, 228, 360, c.paper) + dot(240, 176, 58, c.a) + shape("M84 300Q130 210 190 262T312 246L312 454L84 454Z", c.b) + shape("M84 372Q150 306 214 356T312 334L312 454L84 454Z", c.d) + shape("M118 454L118 330A44 44 0 0 1 206 330L206 454Z", c.e) + shape("M136 454L136 334A26 26 0 0 1 188 334L188 454Z", c.paper) + line("M262 454Q256 380 280 310M264 400Q240 384 232 352M268 366Q292 356 300 328", c.ink, 4) + [[232, 348, -30], [280, 304, 14], [302, 324, 46]].map(([x, y, turn]) => group(oval(0, -14, 9, 19, c.ink), at(x, y, turn))).join("") + times(5, (i) => line(`M96 ${112 + i * 11}h${50 - i * 6}`, c.ink, 3)),
        'clip-path="url(#art)"'
      ) +
      rect(0, 540, 400, 70, c.shelf) +
      rect(0, 536, 400, 9, "#fff", 'opacity=".4"') +
      group(shape("M-28 0Q-46 -50 -14 -74L-14 -94L14 -94L14 -74Q46 -50 28 0Z", c.e) + times(9, (i) => line(`M0 -92q${-34 + i * 8} ${n(-next(40, 90))} ${-54 + i * 13} ${n(-next(70, 130))}`, "#8d7a55", 2.4) + oval(-54 + i * 13, -190 - (i % 3) * 14, 6, 13, "#d9bb83", `transform="rotate(${-40 + i * 10} ${-54 + i * 13} -190)"`)), at(352, 540, 0, 0.9)),
    0.24
  );
};

/** Two of each kind: the second one is for the wall, once somebody has picked that kind. */
const DRAWN = {
  pottery: [
    pottery({ wall: "#e9cdb4", shade: "#c99b7c", a: "#c96a44", aa: "#7d3520", b: "#f4e6d2", bb: "#b89a7c", d: "#7d8f74", dd: "#465343", table: "#9a6440", under: "#5f3820", twig: "#6b4a33", leaf: "#c6a15b", bud: "#e8cf9b" }, 3),
    pottery({ wall: "#b9cbd2", shade: "#7e98a5", a: "#2f5d7c", aa: "#16303f", b: "#f1efe8", bb: "#a9a89d", d: "#e0a03c", dd: "#94611a", table: "#e6dcc9", under: "#b9a98c", twig: "#4b4138", leaf: "#d7614b", bud: "#f3a88f" }, 9),
  ],
  baking: [
    pie({ cloth: "#cfc8bb", thread: "#8d8372", fold: "#7d7466", dish: "#5d7f95", edge: "#33505f", crust: "#c97f35", pale: "#eab767", berry: "#b32339", deep: "#5c0f22" }, 4),
    pie({ cloth: "#3b4148", thread: "#17191c", fold: "#101214", dish: "#ece5d8", edge: "#a89f8f", crust: "#d99a4a", pale: "#f6d18a", berry: "#40509b", deep: "#1b2154" }, 7),
  ],
  plants: [
    leaves({ wall: "#f0dfc4", shade: "#d3b286", cast: "#a37f4e", stem: "#4f6b35", leaf: "#2f6a45", deep: "#1c4531", fresh: "#5a9450", vein: "#a9cf8d", pot: "#c4633f", rim: "#dd8159" }, 2),
    leaves({ wall: "#f2b9a6", shade: "#d98b7a", cast: "#a9554b", stem: "#3d5b3b", leaf: "#24594d", deep: "#143a37", fresh: "#3f8a6b", vein: "#8fd0b0", pot: "#f7efe2", rim: "#ffffff" }, 6),
  ],
  mountains: [
    mountains({ high: "#4a5f9e", sky: "#e58d82", low: "#ffd3a1", sun: "#ffe2a8", far: "#9d7f9f", mid: "#6d5f8c", near: "#3b3e63", water: "#5f5a86", front: "#171c33" }, 3),
    mountains({ high: "#7fb4cf", sky: "#c9e2e6", low: "#f3f1e2", sun: "#fff7dc", far: "#93b3bd", mid: "#5f8f93", near: "#2f6460", water: "#3f8791", front: "#12322f" }, 12),
  ],
  skies: [
    moonrise({ night: "#141433", sky: "#3b3370", low: "#d98a72", moon: "#ffe9c4", shade: "#dcb48c", far: "#7d4f78", mid: "#4d3566", near: "#2a2148", edge: "#ffc48a", dark: "#140f26" }, 5),
    moonrise({ night: "#07202b", sky: "#12495a", low: "#e6c48f", moon: "#fff6df", shade: "#cfd3c2", far: "#3f7d80", mid: "#245a63", near: "#123a45", edge: "#f0d9a4", dark: "#061a21" }, 8),
  ],
  knitting: [
    knit({ a: "#eadfcd", b: "#c2574a", d: "#6f8a86", dark: "#a7937a", pale: "#f9f1e4", ball: "#dcc7a8", table: "#74503a", grain: "#4a3022", needle: "#e6c48d" }, 4),
    knit({ a: "#3d5a80", b: "#f2c14e", d: "#e8e4da", dark: "#22354e", pale: "#8fb0d6", ball: "#4c72a3", table: "#efe6d8", grain: "#cbbca2", needle: "#8d5a35" }, 6),
  ],
  desks: [
    desk({ wall: "#dfe5dc", shade: "#a9b8a8", a: "#e2703a", b: "#4a7c78", d: "#f0b94c", e: "#2f4a52", wood: "#c08a57", dark: "#6b4326", leaf: "#3f7a4b" }, 5),
    desk({ wall: "#3f3a58", shade: "#1f1b33", a: "#ff7fa3", b: "#7a6cf0", d: "#6fd6e8", e: "#28224a", wood: "#6b4a52", dark: "#33212c", leaf: "#4b9c7c" }, 9),
  ],
  cats: [
    cat({ back: "#d9c3ce", shade: "#8d6d80", fur: "#7d838d", pale: "#b6bcc5", dark: "#474c57", light: "#f3f4f6", pink: "#c99aa0", eye: "#ffd66b", ring: "#b5741c" }, 7),
    cat({ back: "#9fb3a5", shade: "#55695f", fur: "#dd8f45", pale: "#f5bd78", dark: "#a45420", light: "#fff0da", pink: "#e9a08e", eye: "#d8e07a", ring: "#5d7a32" }, 3),
  ],
  patterns: [
    patchwork({ cream: "#eef3e2", pink: "#9fc58c", lilac: "#f2a88f", yellow: "#f5e2a6", orange: "#4f8f86", mint: "#e8b45a", red: "#c8452f", blue: "#d8603f", deep: "#5c2f3c" }, 8),
    patchwork({ cream: "#fff6e6", pink: "#f7a6b9", lilac: "#b6a2e8", yellow: "#fbd35e", orange: "#f07f3c", mint: "#8fcfb1", red: "#d6283c", blue: "#4d80d8", deep: "#2d4a9e" }, 3),
  ],
  lettering: [
    lettering(["MAKE", "TEA"], { paper: "#1f6f5c", ray: "#2a8069", ink: "#fff3d6", cup: "#e8683f", heart: "#ffd36b" }, 4),
    lettering(["GO", "SLOW"], { paper: "#f3b63f", ray: "#f7c65f", ink: "#3a1c12", cup: "#fff6e4", heart: "#d8452f" }, 8),
  ],
  bikes: [
    bicycle({ wall: "#e6a35d", shade: "#c2703a", frame: "#f4e7d2", shutter: "#3f7d80", ground: "#a8998a", under: "#6f6257", bloom: "#e8566b", bike: "#1f5f63", basket: "#b98548" }, 4),
    bicycle({ wall: "#a9c3d4", shade: "#6f93aa", frame: "#ffffff", shutter: "#c9543f", ground: "#cbbfae", under: "#94867a", bloom: "#f4a9c0", bike: "#f2c84b", basket: "#8d5a35" }, 7),
  ],
  sneakers: [
    sneaker({ back: "#bfe0d2", shade: "#7fb8a6", floor: "#f7d9b0", sun: "#ffb48a", body: "#e6e3dc", a: "#f0563f", b: "#2f5fc4", lace: "#4a4560" }, 4),
    sneaker({ back: "#f4c4d3", shade: "#d98aa6", floor: "#fff0d8", sun: "#ffe08a", body: "#dfeaf0", a: "#1f8f7a", b: "#f2a72e", lace: "#3c3a52" }, 7),
  ],
  rooms: [
    room({ wall: "#f3e3d0", shade: "#dcb998", arch: "#7fa39a", wood: "#8a5a38", sofa: "#d9724f", seat: "#b4502f", a: "#e7a83e", b: "#3f6f78", d: "#d8856c", floor: "#b98a62", rug: "#f0e2cc", pot: "#f8f1e5" }, 4),
    room({ wall: "#cfdde4", shade: "#93aebc", arch: "#f0c8a8", wood: "#6b4a38", sofa: "#5b7f63", seat: "#3b5a45", a: "#e88a9a", b: "#f0c454", d: "#7f6bb0", floor: "#d8c4a8", rug: "#8d5f6e", pot: "#c76b45" }, 9),
  ],
  noodles: [
    noodles({ table: "#6d4a34", inner: "#f5ede0", bowl: "#2f5b73", rim: "#1b3a4c", mark: "#d9e7ea", broth: "#e39a4a", deep: "#a14f1d", stick: "#3b2018" }, 4),
    noodles({ table: "#c9d3cf", inner: "#fff", bowl: "#d6452f", rim: "#8f2417", mark: "#ffe2b8", broth: "#e9b95f", deep: "#b5752a", stick: "#8d5a35" }, 8),
  ],
  coast: [
    coast({ high: "#f29b7e", low: "#fbe0b4", far: "#4b8fa0", near: "#1f5a70", white: "#f3ead9", shade: "#b9a999", red: "#cf4a3a", beam: "#ffe6a0", rock: "#7a5a55", grass: "#7f9a58", dark: "#33262c" }, 2),
    coast({ high: "#26325e", low: "#8c86b8", far: "#3a4d80", near: "#182547", white: "#d8dcec", shade: "#8189ab", red: "#2f7f86", beam: "#ffd98a", rock: "#3a3d5c", grass: "#4a6a62", dark: "#14182c" }, 6),
  ],
  records: [
    record({ back: "#f3c94f", wave: "#ee9a3a", top: "#c98a56", side: "#8d5630", label: "#e2503a", pale: "#f7b13c" }, 3),
    record({ back: "#7fc4bd", wave: "#4f9f9c", top: "#f4efe6", side: "#cfc6b6", label: "#3c5bc9", pale: "#8fb4ff" }, 5),
  ],
  fruit: [citrus({ back: "#f6b7c1" }, 1), citrus({ back: "#8fc7d8" }, 2)],
  gardens: [
    meadow({ high: "#7fa9d8", low: "#ffe0bd", sun: "#ffe9b0", hill: "#7f9fae", grass: "#8fae57", deep: "#2f5a34", blade: "#6f9a45", a: "#e8413c", b: "#f4a6c4", d: "#8f7fe0" }, 4),
    meadow({ high: "#6a4f9a", low: "#ff9f8a", sun: "#ffd9a0", hill: "#7a5590", grass: "#5f7f55", deep: "#1f3a38", blade: "#4f7f4f", a: "#ffb83c", b: "#ff7f9a", d: "#c98fff" }, 9),
  ],
  cameras: [
    camera({ back: "#f0b93f", shade: "#d98f22", floor: "#e6a32f", disc: "#e5532f", strap: "#8d4a26", body: "#26262b" }, 4),
    camera({ back: "#9fb7a6", shade: "#6d8a7a", floor: "#c4d0bd", disc: "#f4d06f", strap: "#3a3c4a", body: "#7a3b2c" }, 7),
  ],
  steps: [
    steps({ sky: "#3f8fd6", haze: "#bfe2f3", shade: "#c5d3e6", door: "#2f6bc0", deep: "#2b4f94", bloom: "#e0458f", pale: "#f79ac4", pot: "#c4633f" }, 4),
    steps({ sky: "#f4a884", haze: "#ffe3c2", shade: "#eec3a8", door: "#2f7f76", deep: "#8a4a4a", bloom: "#f2b233", pale: "#ffdf8a", pot: "#5b7fa8" }, 7),
  ],
  pools: [
    pool({ pale: "#9fe9e4", water: "#3fc4d0", deep: "#1580a4", a: "#f4574a", b: "#ffc53d", edge: "#f3e6d3", shade: "#cdb898" }, 4),
    pool({ pale: "#a9d0ff", water: "#4f8fea", deep: "#2450a8", a: "#ff9fc0", b: "#8fe0a8", edge: "#f7f2ea", shade: "#d3cabb" }, 7),
  ],
  coffee: [
    coffee({ top: "#f2ede4", shade: "#c4b9a8", vein: "#8d8478", plate: "#fbf8f2", cup: "#5d7f78", bloom: "#e58aa0" }, 4),
    coffee({ top: "#7a4f36", shade: "#432818", vein: "#2b170d", plate: "#e9d9c0", cup: "#f7f3ec", bloom: "#f0c04a" }, 7),
  ],
  quilts: [
    quilt({ cream: "#fbf1de", a: "#c2412f", b: "#2f5f73", d: "#e9a53a", e: "#7f9a6d", f: "#e58a78" }, 2),
    quilt({ cream: "#f3efff", a: "#3f3d8f", b: "#e88fb4", d: "#6fb7c9", e: "#f3c94f", f: "#8f6fc4" }, 5),
  ],
  cities: [
    city({ high: "#1a1440", low: "#8a3f7a", wall: "#2a2050", dark: "#120e2a", street: "#3a2258", a: "#ff4f8b", b: "#37d6e8", d: "#ffb13d", coat: "#e9c35c" }, 4),
    city({ high: "#0f2a38", low: "#3f8f8a", wall: "#1a4450", dark: "#0a1c26", street: "#18454c", a: "#ffd23f", b: "#ff5f4a", d: "#6fffc4", coat: "#d8e6ea" }, 7),
  ],
  forests: [
    forest({ high: "#cfe0c4", low: "#8fb08d", far: "#93ac8f", mid: "#4f7060", near: "#1f3530", leaf: "#6f9a4f", moss: "#35543a", cap: "#d63f2c" }, 4),
    forest({ high: "#f7d9a8", low: "#d9944f", far: "#cf9a66", mid: "#8d5236", near: "#3f2018", leaf: "#d9792f", moss: "#6b3a22", cap: "#8f5fb0" }, 9),
  ],
  hats: [
    straw({ sky: "#8fc4e0", haze: "#eaf4f2", sea: "#3f9fb8", deep: "#2f7f9c", sand: "#f0d9b0", hat: "#e9c784", pale: "#f9e6b8", rim: "#b88a48", band: "#d8432f", skin: "#c98a63", hair: "#5a2f1c", shine: "#b5764a", stripe: "#3f63a8" }, 4),
    straw({ sky: "#f7b48a", haze: "#ffe8c8", sea: "#c9808f", deep: "#8f5f86", sand: "#e8b890", hat: "#f3e6cf", pale: "#fffaf0", rim: "#bfa680", band: "#2f4a86", skin: "#8d5a3f", hair: "#1c1416", shine: "#6b4a4f", stripe: "#d8705f" }, 7),
  ],
  balloons: [
    balloons({ high: "#6fb0dc", mid: "#b9dbe6", low: "#ffe2c0", a: "#e8483c", b: "#f4b43c", d: "#3f6fb8", hill: "#8f9fae", near: "#3f5a50" }, 4),
    balloons({ high: "#8f7fd0", mid: "#f0a8b8", low: "#ffe0a8", a: "#3f8f8a", b: "#ff9f6b", d: "#8f3f7a", hill: "#a8708f", near: "#4a2f55" }, 7),
  ],
  books: [
    books({ back: "#4a5a50", shade: "#232e29", light: "#ffd98c", table: "#8d5a35", a: "#c9553a", b: "#e3b04b", d: "#2f5f6b", e: "#efe3cf", f: "#7d9a78" }, 4),
    books({ back: "#e8d3dc", shade: "#b98fa3", light: "#ffffff", table: "#f3ead9", a: "#4a5fae", b: "#f2935c", d: "#7fb39a", e: "#5b3a5e", f: "#e5c24f" }, 7),
  ],
  drawing: [
    sketch({ table: "#7f9aa8", shade: "#4a6472", ink: "#33343a", wash: "#9fc4a0", a: "#e2583c", b: "#f0b93f", d: "#3f63b8" }, 4),
    sketch({ table: "#e9b9a0", shade: "#c4806a", ink: "#2b3a5c", wash: "#f0a8b0", a: "#2f7f76", b: "#7a5fc0", d: "#f0c04a" }, 7),
  ],
  prints: [
    abstract({ wall: "#ece2d2", shade: "#c8b498", wood: "#a8713f", paper: "#f7ead3", a: "#e5693c", b: "#7d9aa0", d: "#e0a83e", e: "#b5492f", ink: "#2f3f3a", shelf: "#b98a5c" }, 4),
    abstract({ wall: "#6f8a86", shade: "#445a58", wood: "#1f2526", paper: "#f3e9ea", a: "#f3c04a", b: "#e58fa3", d: "#5b5fa8", e: "#2f7f8a", ink: "#3a2545", shelf: "#e8dfd0" }, 7),
  ],
};

export type Kind = keyof typeof DRAWN;

/** One drawn picture as an image address. */
export const drawn = (kind: Kind, second = false) => DRAWN[kind][second ? 1 : 0];
