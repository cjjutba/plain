import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M5.5 2.5H4c-.65 0-1 .35-1 1v9c0 .65.35 1 1 1h1.5", stone: true },
  { part: "right", as: "line", d: "M10.5 2.5H12c.65 0 1 .35 1 1v9c0 .65-.35 1-1 1h-1.5" },
]

/* They open and close. */
const motion: IconMotion = {
  left: shift(-1, 0),
  right: shift(1, 0),
}

function BracketsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BracketsIcon }
