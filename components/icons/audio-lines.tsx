import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M2 7v2M14 7v2" },
  { part: "two", as: "line", d: "M5 4.75v6.5", stone: true },
  { part: "three", as: "line", d: "M8 2v12" },
  { part: "two", as: "line", d: "M11 5.75v4.5", stone: true },
]

/* The bars move with the sound. */
const motion: IconMotion = {
  one: stretchY(1.8),
  two: stretchY(0.55, "8px 8px", { delay: 40 }),
  three: stretchY(0.6, "8px 8px", { delay: 80 }),
}

function AudioLinesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AudioLinesIcon }
