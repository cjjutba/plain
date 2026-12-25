import { Icon, draw, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M1.5 1.5v9.75c0 2.1 1.15 3.25 3.25 3.25h9.75" },
  { part: "line", as: "line", d: "M4.75 11l2.3-2.6c.4-.45.9-.45 1.3-.05l.65.6c.4.4.9.35 1.3-.1L13 5.75" },
  { part: "mark", as: "body", d: "M8 1.25C8.38 2.89 8.71 3.22 10.35 3.6C8.71 3.98 8.38 4.31 8 5.95C7.62 4.31 7.29 3.98 5.65 3.6C7.29 3.22 7.62 2.89 8 1.25Z", stone: true },
]

/* It finds a pattern. */
const motion: IconMotion = {
  axis: settle(0.25, { delay: 200 }),
  line: draw(),
  mark: turn(90, "8px 3.6px"),
}

function ChartSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChartSparkleIcon }
