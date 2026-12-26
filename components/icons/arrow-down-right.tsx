import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M4 4l7.6 7.6" },
  { part: "head", as: "line", d: "M12 5.5V11c0 .65-.35 1-1 1H5.5", joined: true, stone: true },
]

/* It draws back, darts the way it points and springs home. */
const darting = nudge(1.3, 1.3)
const motion: IconMotion = {
  shaft: [darting, pop(0.92, "12px 12px")],
  head: darting,
}

function ArrowDownRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowDownRightIcon }
