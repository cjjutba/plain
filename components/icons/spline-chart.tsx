import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M1.5 1.5v9.75c0 2.1 1.15 3.25 3.25 3.25h9.75" },
  { part: "mark", as: "line", d: "M4.5 9.75c1.6 0 1.8-5.25 3.75-5.25s1.85 4 3.5 4C13.1 8.5 13.5 6 14.25 3.5", stone: true },
]

/* The line is drawn. */
const motion: IconMotion = {
  axis: settle(0.25, { delay: 200 }),
  mark: draw(),
}

function SplineChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SplineChartIcon }
