import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "first", as: "line", d: "M1.5 8.75l3 3 5.5-7" },
  { part: "second", as: "line", d: "M8 11.25l.5.5 6-7.25", stone: true },
]

/* Both ticks are drawn again, the second a beat after the first. */
const motion: IconMotion = {
  first: draw(),
  second: draw({ delay: 90 }),
}

function CheckCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CheckCheckIcon }
