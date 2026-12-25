import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cell", as: "body", d: "M3.75 4.5h7c1.4 0 2.25 .86 2.25 2.25v2.5c0 1.4-.85 2.25-2.25 2.25h-7c-1.39 0-2.25-.85-2.25-2.25v-2.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "tip", as: "line", d: "M15 7v2" },
  { part: "bolt", as: "line", d: "M7.75 6.25L6.35 8h1.8L6.75 9.75", cut: true, stone: true },
]

/* The bolt strikes and the battery jumps. */
const motion: IconMotion = {
  cell: settle(0.4, { delay: 120 }),
  tip: settle(0.4, { delay: 120 }),
  bolt: nudge(0, 1),
}

function BatteryChargingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatteryChargingIcon }
