import { Icon, nudge, stretch, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mat", as: "body", d: "M3.75 5h8c1.85 0 2.75.9 2.75 2.75v2.75c0 1.65-.85 2.5-2.5 2.5H3.75Z", low: true, joined: true },
  { part: "roll", as: "body", d: "M8 9a3.25 3.25 0 1 1 -6.5 0a3.25 3.25 0 1 1 6.5 0Z", over: true, low: true },
  { part: "swirl", as: "line", d: "M4.9 9.4c-.8.1-1.1-1.1-.1-1.35 1.05-.25 1.75.75 1.4 1.65", cut: true, stone: true },
  { part: "strap", as: "line", d: "M11 5.25v7.5", cut: true },
]

/* It unrolls. */
const motion: IconMotion = {
  mat: stretch(1.05, "1.5px 9px"),
  roll: turn(360, "4.75px 9px", { duration: 900 }),
  swirl: turn(360, "4.75px 9px", { duration: 900 }),
  strap: nudge(0.5, 0),
}

function YogaMatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { YogaMatIcon }
