import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "first", as: "line", d: "M1.5 8.7c1.15.6 1.95 1.6 2.4 3 .95-2.8 2.55-5.1 4.9-6.9" },
  { part: "second", as: "line", d: "M8.1 10.4c.4.4.7.9.9 1.5.95-2.95 2.7-5.3 5.5-7.4", stone: true },
]

/* Both ticks are drawn again, the second a beat after the first. */
const motion: IconMotion = {
  first: draw(12),
  second: draw(12, { delay: 90 }),
}

function CheckCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CheckCheckIcon }
