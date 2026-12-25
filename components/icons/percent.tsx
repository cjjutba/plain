import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "line", d: "M12 4l-8 8", low: true },
  { part: "one", as: "body", d: "M6.25 4.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
  { part: "two", as: "body", d: "M13.75 11.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
]

/* The two rings chase each other once round the bar. */
const motion: IconMotion = {
  bar: turn(360, "8px 8px", { duration: 850 }),
  one: turn(360, "8px 8px", { duration: 850 }),
  two: turn(360, "8px 8px", { duration: 850 }),
}

function PercentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PercentIcon }
