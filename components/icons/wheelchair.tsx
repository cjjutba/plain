import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M7.5 2.75a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z" },
  { part: "body", as: "line", d: "M6.25 6v4h3.9c.4 0 .65.15.85.5l1.6 3 1.4-.6M6.5 7.75h3" },
  { part: "wheel", as: "line", d: "M4 8.6a3.6 3.6 0 1 0 5.05 4.65", stone: true },
]

/* It rolls forward. */
const motion: IconMotion = {
  head: nudge(1.2, 0, { delay: 30 }),
  body: nudge(1.2, 0),
  wheel: nudge(1.2, 0),
}

function WheelchairIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WheelchairIcon }
