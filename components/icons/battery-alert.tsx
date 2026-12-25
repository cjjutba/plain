import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cell", as: "body", d: "M3.75 4.5h7c1.4 0 2.25 .86 2.25 2.25v2.5c0 1.4-.85 2.25-2.25 2.25h-7c-1.39 0-2.25-.85-2.25-2.25v-2.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "tip", as: "line", d: "M15 7v2" },
  { part: "mark", as: "line", d: "M7.25 6.4v1.7M7.25 9.75v.05", cut: true, stone: true },
]

/* Something is wrong with it. */
const motion: IconMotion = {
  cell: settle(0.3),
  tip: settle(0.3),
  mark: hop(0.7, "7.25px 9.8px"),
}

function BatteryAlertIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatteryAlertIcon }
