import { Icon, pop, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M7 4.4l.7-.75c2-2 4.1-2.1 5.6-.65s1.35 3.6-.65 5.65l-.75.7" },
  { part: "right", as: "line", d: "M9 11.6l-.7.75c-2 2-4.1 2.1-5.6.65s-1.35-3.6.65-5.65l.75-.7" },
  { part: "bar", as: "line", d: "M6.3 9.7l3.4-3.4", stone: true },
]

/* The two halves pull apart, the bar between them stretches, and they snap together. */
const motion: IconMotion = {
  left: shift(0.9, -0.9),
  right: shift(-0.9, 0.9),
  bar: pop(1.35),
}

function LinkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LinkIcon }
