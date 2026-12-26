import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "dot", d: "M3.4 3.5a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", stone: true },
  { part: "one", as: "line", d: "M6 3.5h8.5" },
  { part: "two", as: "dot", d: "M3.4 8a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", stone: true },
  { part: "two", as: "line", d: "M6 8h8.5" },
  { part: "three", as: "dot", d: "M3.4 12.5a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0Z", stone: true },
  { part: "three", as: "line", d: "M6 12.5h5.5" },
]

/* The rows slide along and spring back, one after the other. */
const motion: IconMotion = {
  one: nudge(1.3, 0),
  two: nudge(1.3, 0, { delay: 60 }),
  three: nudge(1.3, 0, { delay: 120 }),
}

function ListIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListIcon }
