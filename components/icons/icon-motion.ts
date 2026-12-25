import type { IconMove } from "@/components/icons/icon"

/*
 * The moves every Plain icon is animated with. Each one starts and ends at
 * rest, has some weight, and answers plain data, so an icon can be a server
 * component. Lengths are in units of the 16 grid. An origin is a point on it.
 */

/* Quick start, soft landing. The same curve as --motion-out. */
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)"
/* Slow start, for a wind up or a fall. */
const EASE_IN = "cubic-bezier(0.5, 0, 0.9, 0.5)"
/* Slow at both ends, for a swing or a full turn. The same curve as --motion-in-out. */
const EASE_IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)"
/* Up in the air and down again, slowest at the top, the way weight pulls on it. */
const RISE = "cubic-bezier(0.33, 1, 0.68, 1)"
const FALL = "cubic-bezier(0.32, 0, 0.67, 0)"
/* Soft at both ends with no rush between them, for a small part that floats. */
const FLOAT = "cubic-bezier(0.37, 0, 0.63, 1)"
/* A spring. It passes its mark by a sixth, comes back and settles. */
const SPRING =
  "linear(0, 0.049, 0.172, 0.337, 0.517, 0.691, 0.844, 0.969, 1.061, 1.122, 1.154, 1.163, 1.154, 1.134, 1.107, 1.077, 1.049, 1.024, 1.004, 0.989, 0.98, 0.975, 0.973, 0.975, 0.978, 0.983, 0.988, 0.992, 0.996, 0.999, 1.002, 1.003, 1)"

type Timing = Pick<IconMove, "delay" | "duration">

const CENTRE = "8px 8px"

/* Out to one pose and home on the spring. */
const there = (rest: string, pose: string, at: number, move: IconMove): IconMove => ({
  frames: [
    { transform: rest, easing: EASE_OUT },
    { transform: pose, offset: at, easing: SPRING },
    { transform: rest },
  ],
  ...move,
})

/* Through a list of angles, slow at each end. */
const rock = (angles: number[], offsets: number[], move: IconMove): IconMove => ({
  frames: [
    { transform: "rotate(0deg)" },
    ...angles.map((angle, i) => ({ transform: `rotate(${angle}deg)`, offset: offsets[i] })),
    { transform: "rotate(0deg)" },
  ],
  ...move,
})

/** A line is wiped away and drawn again. */
const draw = (timing?: Timing): IconMove => ({ draw: true, duration: 560, ...timing })

/** It draws back, darts to a point and springs home. */
const nudge = (x: number, y: number, timing?: Timing): IconMove => ({
  frames: [
    { transform: "translate(0px, 0px)", easing: EASE_OUT },
    { transform: `translate(${-0.35 * x}px, ${-0.35 * y}px)`, offset: 0.22, easing: EASE_IN_OUT },
    { transform: `translate(${x}px, ${y}px)`, offset: 0.5, easing: SPRING },
    { transform: "translate(0px, 0px)" },
  ],
  duration: 640,
  ...timing,
})

/** It slides to a point and springs home. */
const shift = (x: number, y: number, timing?: Timing): IconMove =>
  there("translate(0px, 0px)", `translate(${x}px, ${y}px)`, 0.34, { duration: 620, ...timing })

/** It sinks under a knock and comes back up. For what another part lands on. */
const settle = (y: number, timing?: Timing): IconMove => shift(0, y, { duration: 460, ...timing })

/** It shrinks or grows and springs back to size. */
const pop = (scale: number, origin = CENTRE, timing?: Timing): IconMove =>
  there("scale(1)", `scale(${scale})`, 0.32, { origin, duration: 600, ...timing })

/** The same, from side to side only. */
const stretch = (scale: number, origin = CENTRE, timing?: Timing): IconMove =>
  there("scaleX(1)", `scaleX(${scale})`, 0.34, { origin, duration: 600, ...timing })

/** The same, up and down only. */
const stretchY = (scale: number, origin = CENTRE, timing?: Timing): IconMove =>
  there("scaleY(1)", `scaleY(${scale})`, 0.34, { origin, duration: 600, ...timing })

/** It leans over from its foot and springs upright. */
const lean = (angle: number, origin = CENTRE, timing?: Timing): IconMove =>
  there("skewX(0deg)", `skewX(${angle}deg)`, 0.36, { origin, duration: 640, ...timing })

/** It is wound up by an angle and springs back. */
const twist = (angle: number, origin = CENTRE, timing?: Timing): IconMove =>
  there("rotate(0deg)", `rotate(${angle}deg)`, 0.4, { origin, duration: 700, ...timing })

/** It ducks, jumps, lands a little flat and springs back into shape. The origin is what it stands on. */
const hop = (height: number, origin = CENTRE, timing?: Timing): IconMove => ({
  frames: [
    { transform: "translateY(0px) scale(1, 1)", easing: FLOAT },
    { transform: "translateY(0px) scale(1.05, 0.9)", offset: 0.18, easing: RISE },
    { transform: `translateY(${-height}px) scale(0.98, 1.04)`, offset: 0.46, easing: FALL },
    { transform: "translateY(0px) scale(1.05, 0.92)", offset: 0.68, easing: SPRING },
    { transform: "translateY(0px) scale(1, 1)" },
  ],
  origin,
  duration: 700,
  ...timing,
})

/** It floats up and sinks back, with no knock. For small dots that go one after another. */
const wave = (height: number, timing?: Timing): IconMove => ({
  frames: [
    { transform: "translateY(0px)", easing: FLOAT },
    { transform: `translateY(${-height}px)`, offset: 0.45, easing: FLOAT },
    { transform: "translateY(0px)" },
  ],
  duration: 560,
  ...timing,
})

/** It swings from a point and dies down. */
const swing = (angle: number, origin = CENTRE, timing?: Timing): IconMove =>
  rock([angle, -0.72 * angle, 0.44 * angle, -0.2 * angle], [0.16, 0.4, 0.64, 0.84], { origin, duration: 850, ...timing })

/** It shakes fast, less each time. */
const jiggle = (angle: number, origin = CENTRE, timing?: Timing): IconMove =>
  rock([angle, -0.85 * angle, 0.6 * angle, -0.35 * angle, 0.15 * angle], [0.13, 0.32, 0.51, 0.7, 0.87], { origin, duration: 620, ...timing })

/** It winds back, turns, runs a little past and rocks into place. Use an angle that leaves the part looking the same. */
const turn = (angle: number, origin = CENTRE, timing?: Timing): IconMove => {
  const past = Math.sign(angle) * Math.min(12, Math.abs(angle) / 9)
  /* A whole round is a long way, so it keeps an even pace. */
  const round = Math.abs(angle) >= 360 ? FLOAT : EASE_IN_OUT
  return {
    frames: [
      { transform: "rotate(0deg)", easing: EASE_OUT },
      { transform: `rotate(${-past}deg)`, offset: 0.16, easing: round },
      { transform: `rotate(${angle + past}deg)`, offset: 0.74, easing: EASE_IN_OUT },
      { transform: `rotate(${angle}deg)` },
    ],
    origin,
    duration: 640,
    ...timing,
  }
}

/** A lid tips open on its corner, hangs, drops shut and bounces once. */
const tip = (angle: number, origin = CENTRE, timing?: Timing): IconMove => ({
  frames: [
    { transform: "translateY(0px) rotate(0deg)", easing: EASE_OUT },
    { transform: `translateY(-0.9px) rotate(${angle}deg)`, offset: 0.3 },
    { transform: `translateY(-0.9px) rotate(${angle}deg)`, offset: 0.42, easing: EASE_IN },
    { transform: "translateY(0px) rotate(0deg)", offset: 0.66, easing: EASE_OUT },
    { transform: `translateY(-0.15px) rotate(${0.25 * angle}deg)`, offset: 0.82, easing: EASE_IN },
    { transform: "translateY(0px) rotate(0deg)" },
  ],
  origin,
  duration: 720,
  ...timing,
})

/** Two beats, the second one softer. */
const beat = (origin = CENTRE, timing?: Timing): IconMove => ({
  frames: [
    { transform: "scale(1)" },
    { transform: "scale(0.88)", offset: 0.16 },
    { transform: "scale(1.1)", offset: 0.36 },
    { transform: "scale(0.95)", offset: 0.56 },
    { transform: "scale(1.05)", offset: 0.76 },
    { transform: "scale(1)" },
  ],
  origin,
  duration: 800,
  ...timing,
})

/** Two quick blinks. */
const blink = (origin = CENTRE, timing?: Timing): IconMove => ({
  frames: [
    { transform: "scaleY(1)" },
    { transform: "scaleY(0.1)", offset: 0.16 },
    { transform: "scaleY(1)", offset: 0.36 },
    { transform: "scaleY(1)", offset: 0.5 },
    { transform: "scaleY(0.1)", offset: 0.66 },
    { transform: "scaleY(1)" },
  ],
  origin,
  duration: 680,
  ...timing,
})

/** It floats to one side, then to the other, and comes to rest. */
const drift = (x: number, timing?: Timing): IconMove => ({
  frames: [
    { transform: "translateX(0px)" },
    { transform: `translateX(${x}px)`, offset: 0.32 },
    { transform: `translateX(${-0.6 * x}px)`, offset: 0.7 },
    { transform: "translateX(0px)" },
  ],
  duration: 900,
  ...timing,
})

/** It goes round in a small loop, like something that looks for something. */
const look = (radius: number, timing?: Timing): IconMove => ({
  frames: [
    { transform: "translate(0px, 0px)", easing: "ease-in" },
    ...[1, 2, 3, 4, 5, 6, 7].map((step) => {
      const angle = (step / 8) * 2 * Math.PI
      const x = Math.round(-radius * Math.sin(angle) * 100) / 100
      const y = Math.round(-radius * (1 - Math.cos(angle)) * 100) / 100
      return { transform: `translate(${x}px, ${y}px)`, easing: step === 7 ? "ease-out" : "linear" }
    }),
    { transform: "translate(0px, 0px)" },
  ],
  duration: 780,
  ...timing,
})

/** Quick strokes back and forth, the way a pen fills in a line. */
const scribble = (timing?: Timing): IconMove => ({
  frames: [
    { transform: "translate(0px, 0px)" },
    { transform: "translate(-0.9px, 0.9px)", offset: 0.2 },
    { transform: "translate(0.8px, -0.2px)", offset: 0.4 },
    { transform: "translate(-0.5px, 0.7px)", offset: 0.6 },
    { transform: "translate(0.5px, -0.1px)", offset: 0.8 },
    { transform: "translate(0px, 0px)" },
  ],
  duration: 720,
  ...timing,
})

/** It draws back, leaves the icon and comes in again from behind. */
const fly = (x: number, y: number, timing?: Timing): IconMove => ({
  frames: [
    { transform: "translate(0px, 0px)", opacity: 1, easing: EASE_OUT },
    { transform: `translate(${-0.12 * x}px, ${-0.12 * y}px)`, opacity: 1, offset: 0.22, easing: EASE_IN },
    { transform: `translate(${x}px, ${y}px)`, opacity: 0, offset: 0.48, easing: "step-end" },
    { transform: `translate(${-0.8 * x}px, ${-0.8 * y}px)`, opacity: 0, offset: 0.49, easing: EASE_OUT },
    { transform: "translate(0px, 0px)", opacity: 1 },
  ],
  duration: 800,
  ...timing,
})

/** Tossed like a coin: it turns over in the air and bounces as it lands. A sign on it is never seen back to front. */
const flip = (timing?: Timing): IconMove => ({
  frames: [
    { transform: "translateY(0px) scaleX(1)", easing: "ease-in" },
    { transform: "translateY(-1.2px) scaleX(0.06)", offset: 0.2, easing: "ease-out" },
    { transform: "translateY(-1.6px) scaleX(1)", offset: 0.38, easing: "ease-in" },
    { transform: "translateY(-1px) scaleX(0.06)", offset: 0.56, easing: "ease-out" },
    { transform: "translateY(0px) scaleX(1)", offset: 0.72, easing: EASE_OUT },
    { transform: "translateY(-0.4px) scaleX(1)", offset: 0.86, easing: EASE_IN },
    { transform: "translateY(0px) scaleX(1)" },
  ],
  duration: 760,
  ...timing,
})

export { EASE_IN, EASE_IN_OUT, EASE_OUT, SPRING }
export { beat, blink, draw, drift, flip, fly, hop, jiggle, lean, look, nudge, pop, scribble, settle, shift, stretch, stretchY, swing, tip, turn, twist, wave }
