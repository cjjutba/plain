import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M13.75 5.5h-8a4 4 0 0 0 0 8H9.5" },
  { part: "head", as: "line", d: "M10.5 2L13.55 5.05Q14.16 5.5 13.55 5.95L10.5 9", stone: true },
]

/* It winds back and takes a step on round the bend. */
const motion: IconMotion = {
  line: nudge(1.1, 0),
  head: nudge(1.5, 0),
}

function RedoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RedoIcon }
