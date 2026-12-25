import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cell", as: "body", d: "M3.75 4.5h7c1.4 0 2.25 .86 2.25 2.25v2.5c0 1.4-.85 2.25-2.25 2.25h-7c-1.39 0-2.25-.85-2.25-2.25v-2.5c0-1.39 .86-2.25 2.25-2.25Z" },
  { part: "tip", as: "line", d: "M15 7v2", stone: true },
]

/* The battery is shaken, and stays empty. */
const motion: IconMotion = {
  cell: jiggle(6),
  tip: jiggle(6),
}

function BatteryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatteryIcon }
