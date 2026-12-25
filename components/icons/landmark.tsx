import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "roof", as: "body", d: "M8 1.5C8.35 1.5 8.7 1.6 9 1.75L13.9 4.4C14.3 4.6 14.5 4.95 14.5 5.4C14.5 6.1 14.1 6.5 13.4 6.5L8 6.5L2.6 6.5C1.9 6.5 1.5 6.1 1.5 5.4C1.5 4.95 1.7 4.6 2.1 4.4L7 1.75C7.3 1.6 7.65 1.5 8 1.5Z" },
  { part: "columns", as: "line", d: "M3.5 6.5V12M6.5 6.5V12M9.5 6.5V12M12.5 6.5V12", low: true },
  { part: "step", as: "line", d: "M1.5 14.5h13", stone: true },
]

/* The roof is lifted off its columns and drops back, and the columns give a little. */
const motion: IconMotion = {
  roof: hop(1.2, "8px 6.75px"),
  columns: settle(0.35, { delay: 260 }),
  step: settle(0.25, { delay: 300 }),
}

function LandmarkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LandmarkIcon }
