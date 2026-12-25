import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "chevron", as: "line", d: "M12.25 6.25C10.64 7.3 9.22 8.53 8 10C6.78 8.53 5.36 7.3 3.75 6.25", stone: true },
]

/* A nudge the way it points, and a spring back. */
const motion: IconMotion = {
  chevron: nudge(0, 1.5),
}

function ChevronDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronDownIcon }
