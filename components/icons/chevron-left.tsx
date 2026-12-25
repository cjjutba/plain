import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "chevron", as: "line", d: "M9.75 11.75L6.45 8.45Q5.84 8 6.45 7.55L9.75 4.25", stone: true },
]

/* A nudge the way it points, and a spring back. */
const motion: IconMotion = {
  chevron: nudge(-1.5, 0),
}

function ChevronLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronLeftIcon }
