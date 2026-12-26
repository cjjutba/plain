import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "van", as: "body", d: "M3.25 3.5h6.5c.85 0 1.4.3 1.85 1l1.55 2.5 .65.3c.5.25.7.65.7 1.2v2.75c0 .65-.35 1-1 1H2.5c-.65 0-1-.35-1-1v-6c0-1.15.6-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "window", as: "line", d: "M9 3.75V7.25h4", cut: true },
  { part: "line", as: "line", d: "M4 6.75h2", cut: true, stone: true },
  { part: "wheels", as: "body", d: "M6.1 12.25a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M13.1 12.25a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", over: true, low: true },
]

/* It pulls off. */
const motion: IconMotion = {
  van: nudge(1, 0),
  window: nudge(1, 0),
  line: nudge(1, 0),
  wheels: nudge(1, 0),
}

function VanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VanIcon }
