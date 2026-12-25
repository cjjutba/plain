import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "chevron", as: "line", d: "M9.75 12.25C8.7 10.64 7.47 9.22 6 8C7.47 6.78 8.7 5.36 9.75 3.75", stone: true },
]

/* A nudge the way it points, and a spring back. */
const motion: IconMotion = {
  chevron: nudge(-1.5, 0),
}

function ChevronLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronLeftIcon }
