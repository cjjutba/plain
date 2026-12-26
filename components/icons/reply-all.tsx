import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M14.5 13.5v-1c0-3.6-1.9-6-5-6H6.25" },
  { part: "near", as: "line", d: "M9.75 10.25L6.45 6.95Q5.84 6.5 6.45 6.05L9.75 2.75", joined: true },
  { part: "far", as: "line", d: "M5.5 10.25L2.2 6.95Q1.59 6.5 2.2 6.05L5.5 2.75", stone: true },
]

/* Both arrows dart back towards the senders, the second a beat behind the first. */
const motion: IconMotion = {
  far: nudge(-1.3, 0),
  near: nudge(-1.1, 0, { delay: 60 }),
  line: nudge(-0.9, 0, { delay: 60 }),
}

function ReplyAllIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ReplyAllIcon }
