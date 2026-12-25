import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M2 2.25v6.6c0 3.3 1.75 5.05 5.05 5.05H14" },
  { part: "line", as: "line", d: "M5.4 9.6c.4-1.9 1.05-2.8 1.95-2.8 1.35 0 1.25 1.9 2.35 1.9 1.25 0 2.1-1.8 3.4-5.6", stone: true },
]

/* The line is drawn again from left to right. */
const motion: IconMotion = {
  line: draw(),
}

function LineChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LineChartIcon }
