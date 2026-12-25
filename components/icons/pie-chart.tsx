import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pie", as: "body", d: "M6.75 2.6A5.95 5.95 0 1 0 13.4 9.25H8.25c-1 0-1.5-.5-1.5-1.5Z", low: true },
  { part: "slice", as: "body", d: "M9.5 2.4c0-.6.4-.95 1-.8 1.95.5 3.4 1.95 3.9 3.9.15.6-.2 1-.8 1h-2.85c-.8 0-1.25-.45-1.25-1.25Z", stone: true },
]

/* The slice is pulled out and springs back. */
const motion: IconMotion = {
  slice: shift(0.9, -0.9),
  pie: shift(-0.4, 0.4),
}

function PieChartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PieChartIcon }
