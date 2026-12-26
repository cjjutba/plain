import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M9.25 6l1.75 2-1.75 2", cut: true, stone: true },
  { part: "panel", as: "line", d: "M6 2.5v11", lined: true },
  { part: "panel", as: "body", d: "M4.25 2.5H6v11H4.25c-1.85 0-2.75-.9-2.75-2.75v-5.5C1.5 3.4 2.4 2.5 4.25 2.5Z", over: true, filled: true },
]

/* The panel opens. */
const motion: IconMotion = {
  frame: settle(0.2),
  panel: nudge(0.8, 0),
  mark: nudge(0.8, 0),
}

function PanelLeftOpenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PanelLeftOpenIcon }
