import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "chevron", as: "line", d: "M3.75 9.75C5.36 8.7 6.78 7.47 8 6C9.22 7.47 10.64 8.7 12.25 9.75", stone: true },
]

/* A nudge the way it points, and a spring back. */
const motion: IconMotion = {
  chevron: nudge(0, -1.5),
}

function ChevronUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronUpIcon }
