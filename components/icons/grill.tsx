import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "heat", as: "line", d: "M5.5 1.5c-.75.85.75 1.5 0 2.5M10.5 1.5c-.75.85.75 1.5 0 2.5", stone: true },
  { part: "bowl", as: "body", d: "M1.75 6.25h12.5c0 3.25-2.3 5-6.25 5s-6.25-1.75-6.25-5Z", low: true, joined: true },
  { part: "vent", as: "line", d: "M6.25 8.75h3.5", cut: true },
  { part: "legs", as: "line", d: "M5.25 11.1L3.75 14.5M10.75 11.1l1.5 3.4" },
]

/* The heat rises. */
const motion: IconMotion = {
  heat: nudge(0, -0.8),
  bowl: settle(0.3),
  vent: settle(0.3),
  legs: settle(0.2),
}

function GrillIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GrillIcon }
