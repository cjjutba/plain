import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M8 1.5A6.5 6.5 0 1 1 1.5 8" },
  { part: "middle", as: "line", d: "M8 4A4 4 0 1 1 4.55 10.05", stone: true },
  { part: "core", as: "line", d: "M8 6.5A1.5 1.5 0 1 1 6.5 8" },
]

/* The rings run round, one after another. */
const motion: IconMotion = {
  outer: turn(360, "8px 8px", { duration: 900 }),
  middle: turn(360, "8px 8px", { delay: 50, duration: 900 }),
  core: turn(360, "8px 8px", { delay: 100, duration: 900 }),
}

function RadialChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RadialChartIcon }
