import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "axis", as: "line", d: "M1.5 1.5v9.75c0 2.1 1.15 3.25 3.25 3.25h9.75" },
  { part: "mark", as: "line", d: "M4.5 11h2.4c.4 0 .6-.2.6-.6V8.1c0-.4.2-.6.6-.6h2.3c.4 0 .6-.2.6-.6V4.6c0-.4.2-.6.6-.6h2.4", stone: true },
]

/* It goes up a step. */
const motion: IconMotion = {
  axis: settle(0.25, { delay: 200 }),
  mark: draw(),
}

function StepChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StepChartIcon }
