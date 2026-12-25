import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "line", d: "M4.25 12.5L7.55 9.2Q8 8.59 8.45 9.2L11.75 12.5" },
  { part: "front", as: "line", d: "M4.25 7.5L7.55 4.2Q8 3.59 8.45 4.2L11.75 7.5", stone: true },
]

/* Both chevrons rise, one behind the other. */
const motion: IconMotion = {
  back: nudge(0, -1.3, { delay: 60 }),
  front: nudge(0, -1.3),
}

function ChevronsUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronsUpIcon }
