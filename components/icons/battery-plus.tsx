import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cell", as: "body", d: "M3.75 4.5h7c1.4 0 2.25 .86 2.25 2.25v2.5c0 1.4-.85 2.25-2.25 2.25h-7c-1.39 0-2.25-.85-2.25-2.25v-2.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "tip", as: "line", d: "M15 7v2" },
  { part: "mark", as: "line", d: "M7.25 6.25v3.5M5.5 8h3.5", cut: true, stone: true },
]

/* It lasts longer. */
const motion: IconMotion = {
  cell: settle(0.3),
  tip: settle(0.3),
  mark: turn(90, "7.25px 8px"),
}

function BatteryPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatteryPlusIcon }
