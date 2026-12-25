import { Icon, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pie", as: "body", d: "M6.6 3.1c-3.1.35-4.85 2.4-4.85 5.55 0 3.6 2 5.6 5.6 5.6 3.15 0 5.2-1.75 5.55-4.85H8.6c-1.35 0-2-.65-2-2Z" },
  { part: "slice", as: "body", d: "M9.4 2.6c0-.65.35-.95 1-.85 2.25.4 3.5 1.65 3.85 3.85.1.65-.2 1-.85 1h-2.6c-.95 0-1.4-.45-1.4-1.4Z", stone: true },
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
