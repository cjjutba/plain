import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shape", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", stone: true },
]

/* It swells and settles. */
const motion: IconMotion = {
  shape: pop(0.88),
}

function CircleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleIcon }
