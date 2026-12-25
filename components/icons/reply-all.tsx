import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M14.4 12.6c-.25-3.95-2.1-6.1-5.4-6.1H6.4" },
  { part: "near", as: "line", d: "M9.3 10.2C8.53 8.62 7.44 7.39 5.9 6.5C7.44 5.61 8.53 4.38 9.3 2.8" },
  { part: "far", as: "line", d: "M5 10.2C4.23 8.62 3.14 7.39 1.6 6.5C3.14 5.61 4.23 4.38 5 2.8", stone: true },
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
