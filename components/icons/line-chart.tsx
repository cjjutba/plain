import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M2 2.25v6.6c0 3.3 1.75 5.05 5.05 5.05H14" },
  { part: "line", as: "line", d: "M5.4 9.5c.4-1.9 1.05-2.8 1.95-2.8 1.35 0 1.25 1.9 2.35 1.9.9 0 1.55-1.1 2.3-3.6" },
  { part: "tip", as: "dot", d: "M11 3.5a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z", stone: true },
]

/* The line is drawn again from left to right and the tip pops. */
const motion: IconMotion = {
  line: draw(12),
  tip: pop(0.2, "12.7px 3.6px", { delay: 180 }),
}

function LineChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LineChartIcon }
