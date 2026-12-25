import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "line", d: "M11.75 3.5L8.45 6.8Q8 7.41 7.55 6.8L4.25 3.5" },
  { part: "front", as: "line", d: "M11.75 8.5L8.45 11.8Q8 12.41 7.55 11.8L4.25 8.5", stone: true },
]

/* Both chevrons drop, one behind the other. */
const motion: IconMotion = {
  back: nudge(0, 1.3, { delay: 60 }),
  front: nudge(0, 1.3),
}

function ChevronsDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronsDownIcon }
