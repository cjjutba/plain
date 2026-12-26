import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sun", as: "line", d: "M8 1.25v1.25M4.75 2.4l.75.9M11.25 2.4l-.75.9", stone: true },
  { part: "panel", as: "body", d: "M3.28 5.95C3.48 5.36 3.98 5 4.6 5L11.4 5C12.02 5 12.52 5.36 12.72 5.95L14.25 10.46C14.47 11.1 14.18 11.5 13.5 11.5L2.5 11.5C1.82 11.5 1.53 11.1 1.75 10.46Z", low: true, joined: true },
  { part: "cells", as: "line", d: "M8 5.25v6M2.9 8.25h10.2", cut: true },
  { part: "foot", as: "line", d: "M8 11.5v3M5.5 14.5h5", joined: true },
]

/* The sun shines on it. */
const motion: IconMotion = {
  sun: nudge(0, 0.6),
  panel: settle(0.2),
  cells: settle(0.2),
  foot: settle(0.1),
}

function SolarPanelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SolarPanelIcon }
