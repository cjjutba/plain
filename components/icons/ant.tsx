import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "line", d: "M6.6 6.5L3.5 5M 9.4  6.5L 12.5  5M6.4 7.5L2.75 8M 9.6  7.5L 13.25  8M6.7 8.4L3.5 11.5M 9.3  8.4L 12.5  11.5M7.3 2.2L6 .9M 8.7  2.2L 10  .9" },
  { part: "tail", as: "body", d: "M8 9C9.7 9 10.6 10.1 10.6 11.6C10.6 13.4 9.5 14.75 8 14.75C6.5 14.75 5.4 13.4 5.4 11.6C5.4 10.1 6.3 9 8 9Z", low: true },
  { part: "middle", as: "body", d: "M9.4 7.25a1.4 1.4 0 1 1 -2.8 0a1.4 1.4 0 1 1 2.8 0Z" },
  { part: "head", as: "body", d: "M9.75 3.6a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", stone: true },
]

/* It marches on. */
const motion: IconMotion = {
  legs: stretch(0.92),
  tail: nudge(0, -0.4),
  middle: nudge(0, -0.4),
  head: nudge(0, -0.6),
}

function AntIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AntIcon }
