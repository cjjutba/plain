import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "line", d: "M3 4.75V4c0-1 .5-1.5 1.5-1.5h7c1 0 1.5.5 1.5 1.5v.75", joined: true },
  { part: "stem", as: "line", d: "M8 2.5v11M6.25 13.5h3.5", stone: true },
]

/* The bar is pressed down on the stem and springs up. */
const motion: IconMotion = {
  bar: nudge(0, 1.54),
  stem: stretchY(0.86, "8px 13.5px"),
}

function TypeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TypeIcon }
