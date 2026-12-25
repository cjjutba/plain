import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M6.5 5.25l2.3 2.3c.35 .35 .35 .55 0 .9l-2.3 2.3", cut: true, stone: true },
]

/* The chevron moves to the right. */
const motion: IconMotion = {
  ring: settle(0.3),
  mark: nudge(0.8800000000000001, 0),
}

function CircleChevronRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleChevronRightIcon }
