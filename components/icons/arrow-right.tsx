import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M2.5 8h10.7" },
  { part: "head", as: "line", d: "M9.1 3.5C9.8 5.7 11.2 7.2 13.6 8C11.2 8.8 9.8 10.3 9.1 12.5", stone: true },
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
