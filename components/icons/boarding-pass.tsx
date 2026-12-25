import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pass", as: "body", d: "M3.5 3.25h9c1.24 0 2 .76 2 2v5.5c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v-5.5c0-1.24 .76-2 2-2Z", low: true },
  { part: "tear", as: "line", d: "M10.5 5v1M10.5 7.5v1M10.5 10v1", cut: true },
  { part: "plane", as: "line", d: "M4 8h4M6.25 5.75L8 8l-1.75 2.25", cut: true, stone: true },
]

/* The stub is torn off. */
const motion: IconMotion = {
  pass: settle(0.3),
  tear: settle(0.3),
  plane: nudge(0.9, 0),
}

function BoardingPassIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BoardingPassIcon }
