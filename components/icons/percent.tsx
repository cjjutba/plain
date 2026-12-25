import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bar", as: "line", d: "M12.1 3.9l-8.2 8.2" },
  { part: "one", as: "body", d: "M4.6 2.7c-1.11 0-1.9 .79-1.9 1.9s.79 1.9 1.9 1.9 1.9-.79 1.9-1.9-.79-1.9-1.9-1.9Z", stone: true },
  { part: "two", as: "body", d: "M11.4 9.5c-1.11 0-1.9 .79-1.9 1.9s.79 1.9 1.9 1.9 1.9-.79 1.9-1.9-.79-1.9-1.9-1.9Z" },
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
