import { Icon, nudge, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M5 6l1.75 2L5 10", cut: true, stone: true },
  { part: "panel", as: "line", d: "M10 2.5v11", lined: true },
  { part: "panel", as: "body", d: "M11.75 13.5l-1.75 0l0-11l1.75 0c1.85 0 2.75 .9 2.75 2.75l0 5.5C14.5 12.6 13.6 13.5 11.75 13.5Z", over: true, filled: true },
]

/* The panel closes. */
const motion: IconMotion = {
  frame: settle(0.1),
  panel: stretch(0.82, "14.5px 8px"),
  mark: nudge(0.8, 0),
}

function PanelRightCloseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PanelRightCloseIcon }
