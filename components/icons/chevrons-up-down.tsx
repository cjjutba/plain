import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "up", as: "line", d: "M4.1 5.9C5.58 4.98 6.88 3.9 8 2.6C9.12 3.9 10.42 4.98 11.9 5.9", stone: true },
  { part: "down", as: "line", d: "M11.9 10.1C10.42 11.02 9.12 12.1 8 13.4C6.88 12.1 5.58 11.02 4.1 10.1" },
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
