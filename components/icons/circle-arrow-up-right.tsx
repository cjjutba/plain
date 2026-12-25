import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M5.75 10.25l4.25-4.25M6.75 5.5h2.85c.6 0 .9.3.9.9v2.85", cut: true, stone: true },
]

/* It takes off. */
const motion: IconMotion = {
  ring: settle(0.3),
  mark: nudge(0.8, -0.8),
}

function CircleArrowUpRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleArrowUpRightIcon }
