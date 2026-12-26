import { Icon, nudge, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M14 8h-11.75" },
  { part: "head", as: "line", d: "M6 12L2.45 8.45Q1.84 8 2.45 7.55L6 4", joined: true, stone: true },
]

/* It draws back, darts the way it points and springs home. */
const darting = nudge(-1.6, 0)
const motion: IconMotion = {
  shaft: [darting, stretch(0.88, "2.2px 8px")],
  head: [darting, stretchY(0.92, "2.2px 8px", { delay: 50 })],
}

function ArrowLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowLeftIcon }
