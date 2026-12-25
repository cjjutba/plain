import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M12 4l-7.6 7.6" },
  { part: "head", as: "line", d: "M4 5.5V11c0 .65.35 1 1 1h5.5", stone: true },
]

/* It darts down to the left and springs home. */
const motion: IconMotion = {
  shaft: nudge(-1.5, 1.5),
  head: nudge(-1.5, 1.5, { delay: 40 }),
}

function ArrowDownLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowDownLeftIcon }
