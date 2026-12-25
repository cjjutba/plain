import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M13.5 4.5h-11" },
  { part: "left", as: "line", d: "M5 7.25L2.7 4.95Q2.09 4.5 2.7 4.05L5 1.75" },
  { part: "right", as: "line", d: "M2.5 11.5h11", stone: true },
  { part: "right", as: "line", d: "M11 8.75L13.3 11.05Q13.91 11.5 13.3 11.95L11 14.25", stone: true },
]

/* The two arrows pass each other. */
const motion: IconMotion = {
  left: nudge(-1.4, 0),
  right: nudge(1.4, 0, { delay: 50 }),
}

function ArrowLeftRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowLeftRightIcon }
