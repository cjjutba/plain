import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "corners", as: "line", d: "M2.5 5.5V5c0-1.65.85-2.5 2.5-2.5h.5M10.5 2.5h.5c1.65 0 2.5.85 2.5 2.5v.5M13.5 10.5v.5c0 1.65-.85 2.5-2.5 2.5h-.5M5.5 13.5H5c-1.65 0-2.5-.85-2.5-2.5v-.5" },
  { part: "beam", as: "line", d: "M4.5 8h7", stone: true },
]

/* The line sweeps down and back between the corners. */
const motion: IconMotion = {
  corners: pop(1.05),
  beam: nudge(0, 2.4),
}

function ScanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScanIcon }
