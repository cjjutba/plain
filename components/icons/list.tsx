import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "dot", d: "M1.8 3.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", stone: true },
  { part: "one", as: "line", d: "M6.75 3.6h7.1" },
  { part: "two", as: "dot", d: "M1.8 8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", stone: true },
  { part: "two", as: "line", d: "M6.75 8h7.1" },
  { part: "three", as: "dot", d: "M1.8 12.4a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", stone: true },
  { part: "three", as: "line", d: "M6.75 12.4h4.5" },
]

/* The rows slide along and spring back, one after the other. */
const motion: IconMotion = {
  one: shift(1.3, 0),
  two: shift(1.3, 0, { delay: 60 }),
  three: shift(1.3, 0, { delay: 120 }),
}

function ListIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListIcon }
