import { Icon, draw, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M4 2.5h8c1.55 0 2.5 .95 2.5 2.5v6c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-6c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "text", as: "line", d: "M4.5 5.5h3", cut: true },
  { part: "line", as: "line", d: "M4.5 11l1.7-1.6c.35-.35.7-.35 1.05 0l.8.8c.35.35.7.35 1.05 0l2.4-2.4", cut: true },
  { part: "mark", as: "line", d: "M9.75 7.25h2v2", cut: true, stone: true },
]

/* The number goes up. */
const motion: IconMotion = {
  card: settle(0.2),
  text: settle(0.2),
  line: draw(),
  mark: nudge(0.7, -0.7),
}

function KpiCardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KpiCardIcon }
