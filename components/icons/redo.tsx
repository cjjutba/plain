import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M9.9 13.6H6.4c-2.9 0-4.5-1.6-4.5-4.3S3.5 5 6.4 5h6.7" },
  { part: "head", as: "line", d: "M10.3 1.5C10.86 3.21 11.98 4.38 13.9 5C11.98 5.62 10.86 6.79 10.3 8.5", stone: true },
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
