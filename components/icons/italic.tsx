import { Icon, lean, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bars", as: "line", d: "M7 2.5h5.5M3.5 13.5H9", joined: true },
  { part: "stem", as: "line", d: "M9.75 2.5l-3.5 11", stone: true },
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
