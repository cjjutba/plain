import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M3.25 1.5h5c1.09 0 1.75 .67 1.75 1.75v5c0 1.09-.66 1.75-1.75 1.75h-5c-1.08 0-1.75-.66-1.75-1.75v-5c0-1.08 .67-1.75 1.75-1.75Z", low: true },
  { part: "front", as: "body", d: "M7.75 6h5c1.09 0 1.75 .67 1.75 1.75v5c0 1.09-.66 1.75-1.75 1.75h-5c-1.08 0-1.75-.66-1.75-1.75v-5c0-1.08 .67-1.75 1.75-1.75Z", over: true, stone: true },
]

/* It comes to the front. */
const motion: IconMotion = {
  back: settle(0.2),
  front: nudge(-0.8, -0.8),
}

function BringForwardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BringForwardIcon }
