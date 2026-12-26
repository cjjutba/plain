import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M13.5 2.5v4c0 2-1 3-3 3H2.25" },
  { part: "head", as: "line", d: "M5.5 13L2.45 9.95Q1.84 9.5 2.45 9.05L5.5 6", joined: true, stone: true },
]

/* The return key: it draws back, darts to the start of the line and springs home. */
const darting = nudge(-1, 0)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretch(0.92, "1.84px 8px", { delay: 50 })],
}

function CornerDownLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornerDownLeftIcon }
