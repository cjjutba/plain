import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cell", as: "body", d: "M3.75 4.5h7c1.4 0 2.25 .86 2.25 2.25v2.5c0 1.4-.85 2.25-2.25 2.25h-7c-1.39 0-2.25-.85-2.25-2.25v-2.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "tip", as: "line", d: "M15 7v2" },
  { part: "one", as: "line", d: "M4.25 7v2", cut: true },
  { part: "two", as: "line", d: "M7.25 7v2", cut: true },
  { part: "three", as: "line", d: "M10.25 7v2", cut: true, stone: true },
]

/* The bars rise one after the other. */
const motion: IconMotion = {
  cell: settle(0.3),
  tip: settle(0.3),
  one: stretchY(0.2, "4.25px 9px"),
  two: stretchY(0.2, "7.25px 9px", { delay: 80 }),
  three: stretchY(0.2, "10.25px 9px", { delay: 160 }),
}

function BatteryFullIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BatteryFullIcon }
