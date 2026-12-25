import { Icon, hop, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "line", d: "M3 4.75V4c0-1 .5-1.5 1.5-1.5h7c1 0 1.5.5 1.5 1.5v.75" },
  { part: "stem", as: "line", d: "M8 2.5v11M6.25 13.5h3.5", stone: true },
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
