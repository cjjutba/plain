import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "line", d: "M2 5.25c.4-1.5 1.35-2.25 2.75-2.25H14", stone: true },
  { part: "legs", as: "line", d: "M5.75 3.25V9c0 2.1-.5 3.4-1.75 4.25M10.75 3.25v7.5c0 1.65.65 2.5 2 2.5.5 0 .85-.1 1.25-.35" },
]

/* The legs swing under the bar. */
const motion: IconMotion = {
  bar: settle(0.5),
  legs: swing(6, "8px 3px"),
}

function PiIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PiIcon }
