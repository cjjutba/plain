import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cell", as: "body", d: "M3.75 4.5h7c1.4 0 2.25 .86 2.25 2.25v2.5c0 1.4-.85 2.25-2.25 2.25h-7c-1.39 0-2.25-.85-2.25-2.25v-2.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "tip", as: "line", d: "M15 7v2" },
  { part: "bars", as: "line", d: "M4.25 7v2", cut: true, stone: true },
]

/* The last bar blinks. */
const motion: IconMotion = {
  cell: settle(0.2),
  tip: settle(0.2),
  bars: stretchY(0.35, "4.25px 8px"),
}

function BatteryLowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatteryLowIcon }
