import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M2.4 3.4l11.2 9.2M13.6 3.4L2.4 12.6", stone: true },
]

/* The plan is drawn. */
const motion: IconMotion = {
  frame: settle(0.2),
  mark: draw(),
}

function WireframeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WireframeIcon }
