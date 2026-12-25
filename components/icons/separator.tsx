import { Icon, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "text", as: "line", d: "M4 3h8M4 13h8" },
  { part: "mark", as: "line", d: "M1.5 8h13", stone: true },
]

/* The line is drawn. */
const motion: IconMotion = {
  text: stretchY(1.12),
  mark: stretch(0.4),
}

function SeparatorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SeparatorIcon }
