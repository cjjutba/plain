import { Icon, lean, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bars", as: "line", d: "M7.1 2.6h5M3.9 13.4h5" },
  { part: "stem", as: "line", d: "M9.75 2.6c-1.1 3.6-2.25 7.2-3.5 10.8", stone: true },
]

/* It stands up straight, leans too far and settles into its slant. */
const motion: IconMotion = {
  bars: lean(12, "8px 13.4px"),
  stem: lean(12, "8px 13.4px"),
}

function ItalicIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ItalicIcon }
