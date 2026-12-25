import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "square", as: "body", d: "M5.5 2.25h5c1.95 0 3.25 1.3 3.25 3.25v3.75c0 2.84-1.66 4.5-4.5 4.5h-2.5c-2.83 0-4.5-1.66-4.5-4.5v-3.75c0-1.95 1.3-3.25 3.25-3.25Z" },
  { part: "glint", as: "line", d: "M5.2 7.1c.05-1.2.7-1.85 1.9-1.9", cut: true, stone: true },
]

/* It presses in and springs back out. */
const motion: IconMotion = {
  square: pop(0.82),
  glint: pop(0.75),
}

function SquareIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquareIcon }
