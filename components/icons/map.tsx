import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "map", as: "body", d: "M1.5 5.2C1.5 4.33 1.98 3.58 2.77 3.22L5.22 2.11C5.5 1.98 5.84 1.98 6.13 2.11L9.87 3.79C10.16 3.92 10.5 3.92 10.78 3.79L13.23 2.68C14.02 2.32 14.5 2.63 14.5 3.5L14.5 10.8C14.5 11.67 14.02 12.42 13.23 12.78L10.78 13.89C10.5 14.02 10.16 14.02 9.87 13.89L6.13 12.21C5.84 12.08 5.5 12.08 5.22 12.21L2.77 13.32C1.98 13.68 1.5 13.37 1.5 12.5Z", low: true, joined: true },
  { part: "folds", as: "line", d: "M5.67 2.15v9.85", lined: true },
  { part: "folds", as: "line", d: "M10.33 4v9.85", lined: true, stone: true },
  { part: "folds", as: "body", d: "M5.67 1.95l4.66 2.05v10l-4.66-2.05Z", over: true, filled: true },
]

/* It folds in a little and springs flat. */
const motion: IconMotion = {
  map: stretch(0.8),
  folds: stretch(0.65),
}

function MapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MapIcon }
