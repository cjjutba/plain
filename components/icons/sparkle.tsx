import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "star", as: "body", d: "M8 1.5C9.17 5.78 10.22 6.83 14.5 8C10.22 9.17 9.17 10.22 8 14.5C6.83 10.22 5.78 9.17 1.5 8C5.78 6.83 6.83 5.78 8 1.5Z", stone: true },
]

/* It twinkles. */
const motion: IconMotion = {
  star: turn(90),
}

function SparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SparkleIcon }
