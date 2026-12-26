import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "panel", as: "line", d: "M10 2.75v10.5", cut: true, stone: true },
]

/* The panel slides out. */
const motion: IconMotion = {
  frame: settle(0.2),
  panel: nudge(-1, 0),
}

function PanelRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PanelRightIcon }
