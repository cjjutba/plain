import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M5 2h6c1.95 0 3.25 1.3 3.25 3.25v4.25c0 2.84-1.66 4.5-4.5 4.5h-3.5c-2.83 0-4.5-1.66-4.5-4.5v-4.25c0-1.95 1.3-3.25 3.25-3.25Z" },
  { part: "row", as: "line", d: "M2.1 6.4h11.8", cut: true },
  { part: "column", as: "line", d: "M6.4 6.8v6.9", cut: true, stone: true },
]

/* The column is dragged wider and springs back, then the row does the same. */
const motion: IconMotion = {
  column: shift(1.7, 0),
  row: shift(0, 1, { delay: 80 }),
}

function TableIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TableIcon }
