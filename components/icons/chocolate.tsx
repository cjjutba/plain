import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "body", d: "M4.75 1.5h6.5c1.35 0 2 .65 2 2V8h-10.5V3.5c0-1.35.65-2 2-2Z", low: true, joined: true },
  { part: "pieces", as: "line", d: "M8 1.75V7.75M3 4.75h10", cut: true },
  { part: "wrapper", as: "body", d: "M2.75 8h10.5v4.5c0 1.35-.65 2-2 2h-6.5c-1.35 0-2-.65-2-2Z", joined: true, stone: true },
]

/* The wrapper is pulled down. */
const motion: IconMotion = {
  bar: stretchY(1.09, "8px 8px"),
  pieces: stretchY(1.09, "8px 8px"),
  wrapper: stretchY(0.94, "8px 8px"),
}

function ChocolateIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChocolateIcon }
