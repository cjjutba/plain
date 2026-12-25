import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "map", as: "body", d: "M5.7 2.6c.4-.2.8-.2 1.2 0l2.4 1.15c.35.15.7.15 1.05 0l1.7-.75c1.2-.5 2.2.1 2.2 1.4v5.35c0 .85-.4 1.45-1.15 1.8l-2.35 1.1c-.5.25-1 .25-1.5 0l-2.45-1.2c-.35-.2-.7-.2-1.05 0l-1.75.8c-1.2.5-2.25-.1-2.25-1.4V5.5c0-.85.4-1.45 1.15-1.8Z" },
  { part: "folds", as: "line", d: "M6.1 2.9v8.2", cut: true },
  { part: "folds", as: "line", d: "M9.9 4.2v8.2", cut: true, stone: true },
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
