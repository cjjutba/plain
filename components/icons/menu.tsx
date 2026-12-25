import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M2.5 5.1h11" },
  { part: "bottom", as: "line", d: "M2.5 10.9h6.75", stone: true },
]

/* The lines come together and spring apart. */
const motion: IconMotion = {
  top: shift(0, 1.4),
  bottom: shift(0, -1.4),
}

function MenuIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MenuIcon }
