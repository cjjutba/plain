import { Icon, draw, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M8.5 4.4h5.6M8.5 11.6h5.6" },
  { part: "one", as: "line", d: "M1.9 4.6c.65.3 1.1.75 1.4 1.4.5-1.4 1.35-2.5 2.6-3.35", stone: true },
  { part: "two", as: "line", d: "M1.9 11.8c.65.3 1.1.75 1.4 1.4.5-1.4 1.35-2.5 2.6-3.35", stone: true },
]

/* The ticks are drawn again, top to bottom. */
const motion: IconMotion = {
  one: draw(7),
  two: draw(7, { delay: 110 }),
  rows: shift(0.6, 0),
}

function ListChecksIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListChecksIcon }
