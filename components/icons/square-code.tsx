import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4.75 1.5h6.5c2.02 0 3.25 1.24 3.25 3.25v6.5c0 2.02-1.24 3.25-3.25 3.25h-6.5c-2.01 0-3.25-1.24-3.25-3.25v-6.5c0-2.01 1.24-3.25 3.25-3.25Z", low: true },
  { part: "code", as: "line", d: "M6.25 10.25L4.45 8.45Q3.84 8 4.45 7.55L6.25 5.75M9.75 5.75L11.55 7.55Q12.16 8 11.55 8.45L9.75 10.25", cut: true, stone: true },
]

/* The brackets step apart. */
const motion: IconMotion = {
  box: pop(0.95),
  code: stretch(1.12),
}

function SquareCodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquareCodeIcon }
