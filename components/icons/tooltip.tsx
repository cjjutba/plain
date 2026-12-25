import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tip", as: "body", d: "M4 2h8c1.65 0 2.5.85 2.5 2.5v3c0 1.65-.85 2.5-2.5 2.5h-1.9l-1.25 1.6c-.5.6-1.2.6-1.7 0L5.9 10H4C2.35 10 1.5 9.15 1.5 7.5v-3C1.5 2.85 2.35 2 4 2Z", low: true },
  { part: "text", as: "line", d: "M4.75 6h6.5", cut: true, stone: true },
  { part: "target", as: "line", d: "M5.5 14.25h5" },
]

/* It pops up. */
const motion: IconMotion = {
  tip: nudge(0, -0.7),
  text: nudge(0, -0.7),
  target: settle(0.1),
}

function TooltipIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TooltipIcon }
