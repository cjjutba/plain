import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "roof", as: "body", d: "M6.7 2.15c.9-.5 1.7-.5 2.6 0l3.9 2.2c.65.35 1 .85 1 1.4 0 .65-.45 1-1.25 1h-9.9c-.8 0-1.25-.35-1.25-1 0-.55.35-1.05 1-1.4Z" },
  { part: "stone", as: "dot", d: "M6.97 4.55a1.03 1.03 0 1 0 2.07 0a1.03 1.03 0 1 0 -2.07 0Z", cut: true, stone: true },
  { part: "columns", as: "line", d: "M4.25 8.75v2.5M8 8.75v2.5M11.75 8.75v2.5" },
  { part: "step", as: "line", d: "M2.2 13.75c3.9.35 7.7.35 11.6 0" },
]

/* The roof is lifted off its columns and drops back, and the columns give a little. */
const motion: IconMotion = {
  roof: hop(1.2, "8px 6.75px"),
  stone: hop(1.2, "8px 6.75px"),
  columns: settle(0.35, { delay: 260 }),
}

function LandmarkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LandmarkIcon }
