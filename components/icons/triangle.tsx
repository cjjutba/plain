import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shape", as: "body", d: "M7.05 3.05C7.64 2.03 8.36 2.03 8.95 3.05L14.05 11.93C14.7 13.06 14.3 13.75 13 13.75L3 13.75C1.7 13.75 1.3 13.06 1.95 11.93Z", stone: true },
]

/* It hops. */
const motion: IconMotion = {
  shape: hop(1, "8px 14px"),
}

function TriangleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TriangleIcon }
