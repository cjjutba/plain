import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "field", as: "body", d: "M3.5 4h9c1.24 0 2 .76 2 2v4c0 1.24-.76 2-2 2h-9c-1.24 0-2-.76-2-2v-4c0-1.24 .76-2 2-2Z", low: true },
  { part: "text", as: "line", d: "M4 6.75l1-.7v3.9", cut: true },
  { part: "mark", as: "line", d: "M9.9 7L11.1 5.9 12.3 7M9.9 9l1.2 1.1L12.3 9", cut: true, stone: true },
]

/* The number goes up. */
const motion: IconMotion = {
  field: settle(0.2),
  text: nudge(0, -0.6),
  mark: stretchY(1.2, "11.1px 8px"),
}

function NumberFieldIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NumberFieldIcon }
