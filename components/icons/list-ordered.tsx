import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M1.75 3L3 2.25V6.5", stone: true },
  { part: "one", as: "line", d: "M7 4.5h7.5" },
  { part: "two", as: "line", d: "M1.5 10.4c.2-.75.75-1.15 1.5-1.15.85 0 1.4.5 1.4 1.2 0 1.05-1.9 1.75-2.9 3.05h3", stone: true },
  { part: "two", as: "line", d: "M7 11.5h7.5" },
]

/* The rows slide along and spring back, one after the other. */
const motion: IconMotion = {
  one: nudge(1.2, 0),
  two: nudge(1.2, 0, { delay: 70 }),
}

function ListOrderedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListOrderedIcon }
