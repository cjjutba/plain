import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M1.5 12.5V11a6.5 6.5 0 0 1 13 0v1.5" },
  { part: "middle", as: "line", d: "M4 12.5V11a4 4 0 0 1 8 0v1.5", stone: true },
  { part: "inner", as: "line", d: "M6.5 12.5V11a1.5 1.5 0 0 1 3 0v1.5" },
]

/* The bands are drawn one after the other. */
const motion: IconMotion = {
  outer: draw(),
  middle: draw({ delay: 90 }),
  inner: draw({ delay: 180 }),
}

function RainbowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RainbowIcon }
