import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "body", d: "M12.77 2.17l1.06 1.06c.77 .77 .76 1.71 0 2.47l-1.94 1.94c-.77 .77-1.7 .77-2.47 0l-1.06-1.06c-.76-.76-.77-1.7 0-2.47l1.94-1.94c.76-.76 1.71-.76 2.47 0Z", joined: true, stone: true },
  { part: "blade", as: "body", d: "M7.65 5.88l2.47 2.47l-4.31 4.31c-.28 .28-.53 .39-.92 .35L1.99 12.45c-.49-.07-.57-.35-.25-.67Z", low: true },
]

/* It is tapped forward. */
const motion: IconMotion = {
  handle: nudge(-0.9, 0.9),
  blade: nudge(-0.9, 0.9),
}

function ChiselIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChiselIcon }
