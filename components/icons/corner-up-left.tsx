import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M13.5 13.5v-4c0-2-1-3-3-3H2.25" },
  { part: "head", as: "line", d: "M5.5 10L2.45 6.95Q1.84 6.5 2.45 6.05L5.5 3", joined: true, stone: true },
]

/* The arrow turns the corner. */
const darting = nudge(-1, 0)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretch(0.92, "1.84px 8px", { delay: 50 })],
}

function CornerUpLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornerUpLeftIcon }
