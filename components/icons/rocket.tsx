import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rocket", as: "body", d: "M9.68 9.64L9.79 12.17C9.82 12.76 9.61 13.25 9.16 13.63L7.53 14.98C7.22 15.22 6.88 15.08 6.84 14.7L6.56 11.86L5.35 10.65L4.14 9.44L1.3 9.16C.92 9.12 .78 8.78 1.02 8.47L2.37 6.84C2.75 6.39 3.24 6.18 3.83 6.21L6.36 6.32Z", low: true },
  { part: "rocket", as: "body", d: "M12.7 3.3C13.04 5.52 12.28 7.53 10.62 9.19C9.44 10.37 8.09 11.24 6.56 11.86L5.35 10.65L4.14 9.44C4.76 7.91 5.63 6.56 6.81 5.38C8.47 3.72 10.48 2.96 12.7 3.3Z", over: true },
  { part: "window", as: "body", d: "M9.96 7.63a1.13 1.13 0 1 1 -1.59-1.59a1.13 1.13 0 1 1 1.59 1.59Z", cut: true, joined: true },
  { part: "flame", as: "line", d: "M3.86 12.14l-1.56 1.56", low: true, stone: true },
]

/* It crouches, lifts off with the flame flaring, and lands again. */
const motion: IconMotion = {
  rocket: nudge(1.6, -1.6),
  window: nudge(1.6, -1.6),
  flame: nudge(1.1, -1.1, { delay: 40 }),
}

function RocketIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RocketIcon }
