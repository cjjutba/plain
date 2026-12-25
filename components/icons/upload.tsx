import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tray", as: "line", d: "M2 10.5c.2 2.4 1.65 3.65 4.2 3.65h3.6c2.55 0 4-1.25 4.2-3.65" },
  { part: "arrow", as: "line", d: "M8 10.5V2.15", stone: true },
  { part: "arrow", as: "line", d: "M4.4 5.3C6.16 4.77 7.36 3.71 8 1.9C8.64 3.71 9.84 4.77 11.6 5.3", stone: true },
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
