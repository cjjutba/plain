import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "square", as: "body", d: "M5.5 2.5h5c1.86 0 3 1.14 3 3v5c0 1.86-1.14 3-3 3h-5c-1.86 0-3-1.14-3-3v-5c0-1.86 1.14-3 3-3Z", stone: true },
]

/* It presses in and springs back out. */
const motion: IconMotion = {
  square: pop(0.82),
}

function SquareIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquareIcon }
