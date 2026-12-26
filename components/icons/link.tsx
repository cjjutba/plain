import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4.44 6.69l-1.12 1.12a3.45 3.45 0 0 0 4.87 4.87l1.12-1.12" },
  { part: "right", as: "line", d: "M6.69 4.44l1.12-1.12a3.45 3.45 0 0 1 4.87 4.87l-1.12 1.12" },
  { part: "bar", as: "line", d: "M6.13 9.87l3.75-3.75", stone: true },
]

/* The two halves pull apart, the bar between them stretches, and they snap together. */
const motion: IconMotion = {
  left: nudge(-0.9, 0.9),
  right: nudge(0.9, -0.9),
  bar: pop(1.35),
}

function LinkIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LinkIcon }
