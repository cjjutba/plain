import { Icon, nudge, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "left", as: "line", d: "M5.75 2.5v11", lined: true },
  { part: "right", as: "line", d: "M10.25 2.5v11", lined: true, stone: true },
  { part: "middle", as: "body", d: "M5.75 2.5h4.5v11h-4.5Z", over: true, filled: true },
]

/* The dividers squeeze together and spring apart. */
const motion: IconMotion = {
  frame: settle(0.1),
  left: nudge(0.9, 0),
  right: nudge(-0.9, 0),
  middle: stretch(0.6),
}

function ColumnsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ColumnsIcon }
