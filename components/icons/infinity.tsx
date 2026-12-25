import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "loop", as: "line", d: "M8 8c1.5-2.1 2.65-3.25 4-3.25a3.25 3.25 0 0 1 0 6.5c-1.35 0-2.5-1.15-4-3.25S5.35 4.75 4 4.75a3.25 3.25 0 0 0 0 6.5c1.35 0 2.5-1.15 4-3.25Z", stone: true },
]

/* The line runs round for ever. */
const motion: IconMotion = {
  loop: draw(),
}

function InfinityIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { InfinityIcon }
