import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M3.75 4h6c1.4 0 2.25 .86 2.25 2.25v6c0 1.4-.85 2.25-2.25 2.25h-6c-1.39 0-2.25-.85-2.25-2.25v-6c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "line", as: "line", d: "M1.75 7.5h10", cut: true },
  { part: "back", as: "line", d: "M4.5 1.5H11c2.35 0 3.5 1.15 3.5 3.5v6", stone: true },
  { part: "days", as: "line", d: "M4.5 10.75h.1M6.75 10.75h.1M9 10.75h.1", cut: true },
]

/* The pages line up. */
const motion: IconMotion = {
  page: nudge(-0.5, 0.5),
  line: nudge(-0.5, 0.5),
  back: nudge(0.6, -0.6),
  days: nudge(-0.5, 0.5),
}

function CalendarStackIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CalendarStackIcon }
