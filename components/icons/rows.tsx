import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M5 2h6c1.95 0 3.25 1.3 3.25 3.25v4.25c0 2.84-1.66 4.5-4.5 4.5h-3.5c-2.83 0-4.5-1.66-4.5-4.5v-4.25c0-1.95 1.3-3.25 3.25-3.25Z" },
  { part: "top", as: "line", d: "M2.1 6h11.8", cut: true },
  { part: "bottom", as: "line", d: "M2.1 10h11.8", cut: true, stone: true },
]

/* The dividers squeeze together and spring apart. */
const motion: IconMotion = {
  top: shift(0, 0.9),
  bottom: shift(0, -0.9),
}

function RowsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RowsIcon }
