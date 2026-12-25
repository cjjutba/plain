import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "chevron", as: "line", d: "M6.25 4.25L9.55 7.55Q10.16 8 9.55 8.45L6.25 11.75", stone: true },
]

/* A nudge the way it points, and a spring back. */
const motion: IconMotion = {
  chevron: nudge(1.5, 0),
}

function ChevronRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronRightIcon }
