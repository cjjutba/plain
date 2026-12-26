import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "top", as: "line", d: "M1.5 6.15h13", lined: true },
  { part: "bottom", as: "line", d: "M1.5 9.85h13", lined: true, stone: true },
  { part: "middle", as: "body", d: "M1.5 6.15h13v3.7h-13Z", over: true, filled: true },
]

/* The dividers squeeze together and spring apart. */
const motion: IconMotion = {
  frame: settle(0.1),
  top: nudge(0, 0.7),
  bottom: nudge(0, -0.7),
  middle: stretchY(0.62),
}

function RowsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RowsIcon }
