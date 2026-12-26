import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "log", as: "body", d: "M4.25 4h8c1.4 0 2.25 1.6 2.25 4s-.85 4-2.25 4h-8Z", low: true, joined: true },
  { part: "bark", as: "line", d: "M9 6.5h2M8.75 9.5h2.5", cut: true },
  { part: "end", as: "body", d: "M4.25 4C5.65 4 6.75 5.7 6.75 8s-1.1 4-2.5 4-2.75-1.7-2.75-4S2.85 4 4.25 4Z", over: true, stone: true },
  { part: "rings", as: "line", d: "M4.1 7.25v1.5", cut: true },
]

/* It rolls. */
const motion: IconMotion = {
  log: jiggle(4),
  bark: nudge(0, 0.7),
  end: jiggle(4),
  rings: jiggle(4),
}

function LogIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LogIcon }
