import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shape", as: "body", d: "M9.24 2.17l4.6 4.6c.77 .77 .76 1.71 0 2.47l-4.6 4.6c-.77 .77-1.7 .77-2.47 0l-4.6-4.6c-.76-.76-.77-1.7 0-2.47l4.6-4.6c.76-.76 1.71-.76 2.47 0Z", stone: true },
]

/* It turns on its point. */
const motion: IconMotion = {
  shape: turn(90),
}

function DiamondIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DiamondIcon }
