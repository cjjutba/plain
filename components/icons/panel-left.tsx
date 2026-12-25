import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M5 2h6c1.95 0 3.25 1.3 3.25 3.25v4.25c0 2.84-1.66 4.5-4.5 4.5h-3.5c-2.83 0-4.5-1.66-4.5-4.5v-4.25c0-1.95 1.3-3.25 3.25-3.25Z" },
  { part: "panel", as: "line", d: "M6.25 2.4v11.2", cut: true, stone: true },
]

/* The panel slides shut and springs open. */
const motion: IconMotion = {
  panel: nudge(-1.7, 0),
}

function PanelLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PanelLeftIcon }
