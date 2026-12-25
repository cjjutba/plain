import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M5.5 2.5h5c1.86 0 3 1.14 3 3v5c0 1.86-1.14 3-3 3h-5c-1.86 0-3-1.14-3-3v-5c0-1.86 1.14-3 3-3Z", low: true },
  { part: "mark", as: "line", d: "M5.25 8.25l2 2L11 6", cut: true, stone: true },
]

/* The tick is drawn as the box gives. */
const motion: IconMotion = {
  box: pop(0.93),
  mark: draw({ delay: 60 }),
}

function SquareCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquareCheckIcon }
