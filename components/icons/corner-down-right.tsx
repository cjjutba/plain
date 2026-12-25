import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2.5 2.5v4c0 2 1 3 3 3h8.25" },
  { part: "head", as: "line", d: "M10.5 6L13.55 9.05Q14.16 9.5 13.55 9.95L10.5 13", stone: true },
]

/* The arrow turns the corner. */
const motion: IconMotion = {
  line: shift(0.8, 0),
  head: nudge(1.3, 0, { delay: 50 }),
}

function CornerDownRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornerDownRightIcon }
