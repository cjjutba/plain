import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tray", as: "line", d: "M1.5 10.5v.75c0 2.1 1.15 3.25 3.25 3.25h6.5c2.1 0 3.25-1.15 3.25-3.25v-.75" },
  { part: "arrow", as: "line", d: "M8 10.5V1.75", stone: true },
  { part: "arrow", as: "line", d: "M4.75 4.75L7.55 1.95Q8 1.34 8.45 1.95L11.25 4.75", stone: true },
]

/* The arrow and the tray dip together, then the arrow lifts off and both spring back. */
const motion: IconMotion = {
  arrow: nudge(0, -1.5),
  tray: settle(0.5),
}

function UploadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UploadIcon }
