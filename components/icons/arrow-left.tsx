import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M13.5 8h-10.7" },
  { part: "head", as: "line", d: "M6.9 12.5C6.2 10.3 4.8 8.8 2.4 8C4.8 7.2 6.2 5.7 6.9 3.5", stone: true },
]

/* It draws back, darts the way it points and springs home. */
const motion: IconMotion = {
  shaft: nudge(-1.6, 0),
  head: nudge(-2, 0),
}

function ArrowLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowLeftIcon }
