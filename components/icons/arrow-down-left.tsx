import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M12 4l-7.6 7.6" },
  { part: "head", as: "line", d: "M4 5.5V11c0 .65.35 1 1 1h5.5", joined: true, stone: true },
]

/* It darts down to the left and springs home. */
const darting = nudge(-1.3, 1.3)
const motion: IconMotion = {
  shaft: [darting, pop(0.92, "4px 12px")],
  head: darting,
}

function ArrowDownLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowDownLeftIcon }
