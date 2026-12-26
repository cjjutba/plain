import { Icon, nudge, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M8 2v11.75" },
  { part: "head", as: "line", d: "M12 10L8.45 13.55Q8 14.16 7.55 13.55L4 10", joined: true, stone: true },
]

/* It draws back, darts the way it points and springs home. */
const darting = nudge(0, 1.6)
const motion: IconMotion = {
  shaft: [darting, stretchY(0.88, "8px 13.8px")],
  head: [darting, stretch(0.92, "8px 13.8px", { delay: 50 })],
}

function ArrowDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowDownIcon }
