import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "whiskers", as: "line", d: "M5 1.5v2.5M5 10v2M11.5 4v2.5M11.5 12v2.5M3.75 1.5h2.5M3.75 12h2.5M10.25 4h2.5M10.25 14.5h2.5" },
  { part: "one", as: "body", d: "M3.85 4h2.3c.68 0 1.1 .42 1.1 1.1v3.8c0 .68-.42 1.1-1.1 1.1h-2.3c-.68 0-1.1-.42-1.1-1.1v-3.8c0-.68 .42-1.1 1.1-1.1Z", low: true, joined: true },
  { part: "two", as: "body", d: "M10.35 6.5h2.3c.68 0 1.1 .42 1.1 1.1v3.3c0 .68-.42 1.1-1.1 1.1h-2.3c-.68 0-1.1-.42-1.1-1.1v-3.3c0-.68 .42-1.1 1.1-1.1Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M3 7.25h4M9.5 9h4", cut: true, stone: true },
]

/* The boxes find their range. */
const moving = settle(0.4)
const motion: IconMotion = {
  whiskers: moving,
  one: moving,
  two: moving,
  mark: nudge(0, -0.9),
}

function BoxPlotIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BoxPlotIcon }
