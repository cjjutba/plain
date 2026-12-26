import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "line", d: "M5.25 10.5v2.25c0 1.15.6 1.75 1.75 1.75h2c1.15 0 1.75-.6 1.75-1.75V10.5", stone: true },
  { part: "case", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "dial", as: "line", d: "M10.5 6a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0ZM8 4.75V6l.9.6", cut: true },
]

/* The card goes in. */
const motion: IconMotion = {
  card: nudge(0, -1),
  case: settle(0.2),
  dial: settle(0.2),
}

function PunchClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PunchClockIcon }
