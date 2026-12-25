import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M13.9 12.9c-.3-4.2-2.5-6.4-6.6-6.4H3" },
  { part: "head", as: "line", d: "M6 10.4C5.39 8.49 4.18 7.19 2.1 6.5C4.18 5.81 5.39 4.51 6 2.6", stone: true },
]

/* It draws back, darts towards the sender and springs home. */
const motion: IconMotion = {
  line: nudge(-1.2, 0),
  head: nudge(-1.6, 0),
}

function ReplyIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ReplyIcon }
