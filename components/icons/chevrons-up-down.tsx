import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "up", as: "line", d: "M4.75 5.75L7.55 2.95Q8 2.34 8.45 2.95L11.25 5.75", stone: true },
  { part: "down", as: "line", d: "M11.25 10.25L8.45 13.05Q8 13.66 7.55 13.05L4.75 10.25" },
]

/* The two arrows squeeze together and spring apart, the way a list opens from the middle. */
const motion: IconMotion = {
  up: nudge(0, -1),
  down: nudge(0, 1),
}

function ChevronsUpDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronsUpDownIcon }
