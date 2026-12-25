import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M2.2 3.1l1.35-.85V6.6", stone: true },
  { part: "one", as: "line", d: "M7.25 4.5h6.6" },
  { part: "two", as: "line", d: "M2 10.3c.3-.7.85-1.05 1.6-1.05.85 0 1.4.45 1.4 1.2 0 1.15-1.8 1.7-2.9 3.25H5", stone: true },
  { part: "two", as: "line", d: "M7.75 11.6h6.1" },
]

/* The rows slide along and spring back, one after the other. */
const motion: IconMotion = {
  one: shift(1.2, 0),
  two: shift(1.2, 0, { delay: 70 }),
}

function ListOrderedIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListOrderedIcon }
