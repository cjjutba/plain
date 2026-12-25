import { Icon, stretch, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "brackets", as: "line", d: "M4 2.5C2.35 4 1.5 5.75 1.5 8S2.35 12 4 13.5M12 2.5c1.65 1.5 2.5 3.25 2.5 5.5s-.85 4-2.5 5.5" },
  { part: "x", as: "line", d: "M5.75 5.75l4.5 4.5M10.25 5.75l-4.5 4.5", stone: true },
]

/* The value changes between the brackets. */
const motion: IconMotion = {
  brackets: stretch(1.08),
  x: turn(180),
}

function VariableIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VariableIcon }
