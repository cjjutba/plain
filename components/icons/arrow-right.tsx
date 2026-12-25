import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M2 8h11.75" },
  { part: "head", as: "line", d: "M10 4L13.55 7.55Q14.16 8 13.55 8.45L10 12", stone: true },
]

/* It draws back, darts the way it points and springs home. */
const motion: IconMotion = {
  shaft: nudge(1.6, 0),
  head: nudge(2, 0),
}

function ArrowRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowRightIcon }
