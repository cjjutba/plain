import { Icon, draw, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M8.5 4.5h6M8.5 11.5h6" },
  { part: "one", as: "line", d: "M1.5 4.75L2.75 6 5.5 3", stone: true },
  { part: "two", as: "line", d: "M1.5 11.75L2.75 13l2.75-3", stone: true },
]

/* The ticks are drawn again, top to bottom. */
const motion: IconMotion = {
  one: draw(),
  two: draw({ delay: 110 }),
  rows: shift(0.6, 0),
}

function ListChecksIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListChecksIcon }
