import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M8 2.5v10.7" },
  { part: "head", as: "line", d: "M12.5 9.1C10.3 9.8 8.8 11.2 8 13.6C7.2 11.2 5.7 9.8 3.5 9.1", stone: true },
]

/* It draws back, darts the way it points and springs home. */
const motion: IconMotion = {
  shaft: nudge(0, 1.6),
  head: nudge(0, 2),
}

function ArrowDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowDownIcon }
