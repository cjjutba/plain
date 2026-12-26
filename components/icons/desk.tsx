import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "drawers", as: "body", d: "M8 4h5.5v8.5c0 .62-.38 1-1 1h-3.5c-.62 0-1-.38-1-1v-8.5Z", low: true, joined: true },
  { part: "top", as: "line", d: "M1.5 4h13M2.5 4.25V13.5" },
  { part: "line", as: "line", d: "M8.25 8.5h5", cut: true },
  { part: "handles", as: "line", d: "M10.4 6.25h.7M10.4 11h.7", cut: true, stone: true },
]

/* The drawer slides out. */
const motion: IconMotion = {
  top: settle(0.3),
  drawers: settle(0.3),
  line: settle(0.3),
  handles: nudge(0, 0.6),
}

function DeskIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DeskIcon }
