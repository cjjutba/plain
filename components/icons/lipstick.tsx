import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lips", as: "body", d: "M6 7.25V3.9c0-.5.2-.8.6-1.1l2-1.2c.75-.45 1.4-.1 1.4.7v4.95Z", stone: true },
  { part: "collar", as: "body", d: "M5.75 7.25h4.5c.31 0 .5 .19 .5 .5v1.25c0 .31-.19 .5-.5 .5h-4.5c-.31 0-.5-.19-.5-.5v-1.25c0-.31 .19-.5 .5-.5Z", low: true },
  { part: "case", as: "body", d: "M4.85 9.5h6.3c.37 0 .6 .23 .6 .6v2.9c0 .93-.57 1.5-1.5 1.5h-4.5c-.93 0-1.5-.57-1.5-1.5v-2.9c0-.37 .23-.6 .6-.6Z", low: true },
]

/* The lipstick turns up out of its case. */
const motion: IconMotion = {
  lips: nudge(0, -0.9),
  collar: settle(0.2),
  case: settle(0.3),
}

function LipstickIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LipstickIcon }
