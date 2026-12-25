import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrows", as: "line", d: "M1.5 8A6.5 6.5 0 0 1 13.4 4.4M14 1.75v2.5c0 .5-.25.75-.75.75h-2.5" },
  { part: "arrows", as: "line", d: "M14.5 8A6.5 6.5 0 0 1 2.6 11.6M2 14.25v-2.5c0-.5.25-.75.75-.75h2.5", stone: true },
]

/* Both arrows chase each other once round. */
const motion: IconMotion = {
  arrows: turn(360, "8px 8px", { duration: 850 }),
}

function RefreshCwIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RefreshCwIcon }
