import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "line", d: "M8 11v1.25M5.25 14.5L8 12.25l2.75 2.25", low: true },
  { part: "board", as: "body", d: "M2.5 2h11v6.75c0 1.5-.75 2.25-2.25 2.25h-6.5c-1.5 0-2.25-.75-2.25-2.25Z", low: true, joined: true },
  { part: "rail", as: "line", d: "M1.5 2h13" },
  { part: "trend", as: "line", d: "M5.25 8l1.9-2 1.6 1.35L11 5", cut: true, stone: true },
]

/* The chart is drawn on the board. */
const motion: IconMotion = {
  legs: settle(0.3, { delay: 260 }),
  rail: settle(0.3, { delay: 210 }),
  board: settle(0.3, { delay: 210 }),
  trend: draw(),
}

function PresentationIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PresentationIcon }
