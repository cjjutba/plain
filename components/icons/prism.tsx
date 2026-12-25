import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M7.19 3.55C7.69 2.59 8.31 2.59 8.81 3.55L12.79 11.2C13.29 12.16 12.93 12.75 11.85 12.75L4.15 12.75C3.07 12.75 2.71 12.16 3.21 11.2Z", low: true },
  { part: "ray", as: "line", d: "M.75 9.5L5.6 7.9" },
  { part: "light", as: "line", d: "M10.7 7.1l4.3-.6M11.4 8.9l3.8.9", stone: true },
]

/* The light splits. */
const motion: IconMotion = {
  glass: settle(0.1),
  ray: nudge(0.7, -0.2),
  light: nudge(0.8, 0, { delay: 90 }),
}

function PrismIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PrismIcon }
