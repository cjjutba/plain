import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mast", as: "line", d: "M8 1v2" },
  { part: "cabin", as: "body", d: "M3.28 3.85C3.11 3.32 3.34 3 3.9 3L12.1 3C12.66 3 12.89 3.32 12.72 3.85L11.75 6.74C11.6 7.21 11.2 7.5 10.7 7.5L5.3 7.5C4.8 7.5 4.4 7.21 4.25 6.74Z", stone: true },
  { part: "glass", as: "line", d: "M6.6 3.25l.4 4M9.4 3.25l-.4 4", cut: true },
  { part: "tower", as: "body", d: "M6 7.5h4l.75 7h-5.5Z", low: true },
]

/* It keeps a lookout. */
const motion: IconMotion = {
  mast: settle(-0.4),
  cabin: stretch(0.94),
  glass: stretch(0.94),
  tower: settle(0.1),
}

function AirportIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AirportIcon }
