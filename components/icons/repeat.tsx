import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M2.5 7.5V7c0-2.1 1.15-3.25 3.25-3.25H13.5" },
  { part: "top", as: "line", d: "M11.65 1.5L13.45 3.3Q14.06 3.75 13.45 4.2L11.65 6" },
  { part: "bottom", as: "line", d: "M13.5 8.5V9c0 2.1-1.15 3.25-3.25 3.25H2.5", stone: true },
  { part: "bottom", as: "line", d: "M4.35 14.5L2.55 12.7Q1.94 12.25 2.55 11.8L4.35 10", stone: true },
]

/* The arrows run once round the loop. */
const motion: IconMotion = {
  top: nudge(1.3, 0),
  bottom: nudge(-1.3, 0, { delay: 60 }),
}

function RepeatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RepeatIcon }
