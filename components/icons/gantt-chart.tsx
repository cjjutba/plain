import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M1.5 1.5v9.75c0 2.1 1.15 3.25 3.25 3.25h9.75" },
  { part: "one", as: "line", d: "M5 4h4" },
  { part: "two", as: "line", d: "M7.25 7.25h4.5", stone: true },
  { part: "three", as: "line", d: "M10.5 10.5h3.5" },
]

/* The bars slide along the time line. */
const motion: IconMotion = {
  axis: settle(0.25, { delay: 200 }),
  one: nudge(1.2, 0),
  two: nudge(1.2, 0, { delay: 60 }),
  three: nudge(-1.2, 0, { delay: 120 }),
}

function GanttChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GanttChartIcon }
