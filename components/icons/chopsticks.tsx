import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M2 12.5L12.25 1.75" },
  { part: "two", as: "line", d: "M4 14L14.5 4.25", stone: true },
]

/* They pinch. */
const motion: IconMotion = {
  one: swing(5, "12px 2px"),
  two: swing(-5, "14px 4px"),
}

function ChopsticksIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChopsticksIcon }
