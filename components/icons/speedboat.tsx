import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "line", d: "M5.75 8l1.9-3.75h3.1", stone: true },
  { part: "hull", as: "body", d: "M2.5 8h11.25c.6 0 .9.4.7.95-.6 1.9-2 2.8-4.2 2.8H4.5c-1.75 0-2.75-.95-3-2.75-.05-.65.3-1 1-1Z", low: true, joined: true },
  { part: "water", as: "line", d: "M1.5 14.25h3.25M7.25 14.25h7.25" },
]

/* It skips over the water. */
const motion: IconMotion = {
  glass: swing(-5, "3px 11px"),
  hull: swing(-5, "3px 11px"),
  water: nudge(-1, 0),
}

function SpeedboatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpeedboatIcon }
