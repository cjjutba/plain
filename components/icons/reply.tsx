import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M14.5 13.5v-1c0-3.6-2.2-6-5.75-6H2" },
  { part: "head", as: "line", d: "M5.75 10.5L2.2 6.95Q1.59 6.5 2.2 6.05L5.75 2.5", joined: true, stone: true },
]

/* It draws back, darts towards the sender and springs home. */
const darting = nudge(-1.4, 0)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretchY(0.9, "2px 6.5px", { delay: 50 })],
}

function ReplyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ReplyIcon }
