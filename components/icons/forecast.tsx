import { Icon, nudge, pop, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "past", as: "line", d: "M1.5 13.5l2.2-3.1c.4-.5.95-.5 1.4-.1l1.5 1.3" },
  { part: "one", as: "line", d: "M8 9.9l1-1.4", stone: true },
  { part: "two", as: "line", d: "M10.4 6.6l1-1.4", stone: true },
  { part: "head", as: "line", d: "M9.75 2.25h3.4c.4 0 .6.2.6.6v3.4", stone: true },
]

/* It looks ahead. */
const motion: IconMotion = {
  past: stretchY(0.9, "1.5px 13.5px"),
  one: pop(0.4, "8.5px 9.2px", { delay: 60 }),
  two: pop(0.4, "10.9px 5.9px", { delay: 140 }),
  head: nudge(0.8, -0.8, { delay: 200 }),
}

function ForecastIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ForecastIcon }
