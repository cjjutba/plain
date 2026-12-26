import { Icon, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M3.25 12.75l9.5-9.5" },
  { part: "heads", as: "line", d: "M9 2.75h3.25c.65 0 1 .35 1 1V7M7 13.25H3.75c-.65 0-1-.35-1-1V9", joined: true, stone: true },
]

/* It pulls both ways. */
const motion: IconMotion = {
  line: pop(1.08),
  heads: pop(1.1),
}

function MoveDiagonalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoveDiagonalIcon }
