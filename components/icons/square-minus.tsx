import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M5.5 2.5h5c1.86 0 3 1.14 3 3v5c0 1.86-1.14 3-3 3h-5c-1.86 0-3-1.14-3-3v-5c0-1.86 1.14-3 3-3Z", low: true },
  { part: "mark", as: "line", d: "M5.5 8h5", cut: true, stone: true },
]

/* The minus draws in and springs back. */
const motion: IconMotion = {
  box: pop(0.94),
  mark: stretch(0.4),
}

function SquareMinusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquareMinusIcon }
