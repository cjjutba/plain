import { Icon, hop, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "line", d: "M2.9 4.9V4.3c0-1 .6-1.6 1.6-1.6h7c1 0 1.6.6 1.6 1.6v.6" },
  { part: "stem", as: "line", d: "M8 2.9v10.4M6.2 13.4h3.6", stone: true },
]

/* The letter hops, and its bar bends as it lands. */
const motion: IconMotion = {
  bar: hop(1.3, "8px 13.4px"),
  stem: stretchY(0.85, "8px 13.4px"),
}

function TypeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TypeIcon }
