import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "unit", as: "body", d: "M3.75 2h8.5c1.4 0 2.25 .86 2.25 2.25v2.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-2.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "vent", as: "line", d: "M4.5 6.5h7", cut: true },
  { part: "air", as: "line", d: "M4.75 11.25c0 1.25-.6 2-1.75 2.5M8 11.25v3M11.25 11.25c0 1.25.6 2 1.75 2.5", stone: true },
]

/* The cold air blows out. */
const motion: IconMotion = {
  unit: settle(0.3),
  vent: settle(0.3),
  air: nudge(0, 0.9),
}

function AirConditionerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AirConditionerIcon }
