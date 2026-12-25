import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "train", as: "body", d: "M8 1.5c3.35 0 5 1.2 5 3.6v4.15C13 11.1 12.1 12 10.25 12h-4.5C3.9 12 3 11.1 3 9.25V5.1C3 2.7 4.65 1.5 8 1.5Z", low: true },
  { part: "window", as: "line", d: "M3.25 7.25h9.5M8 4v3", cut: true },
  { part: "lights", as: "line", d: "M5.5 9.6h.1M10.4 9.6h.1", cut: true },
  { part: "rails", as: "line", d: "M5.25 12.25l-1.5 2.25M10.75 12.25l1.5 2.25M5 14.25h6", stone: true },
]

/* It rattles over the rails. */
const motion: IconMotion = {
  train: jiggle(3, "8px 12px"),
  window: jiggle(3, "8px 12px"),
  lights: jiggle(3, "8px 12px"),
  rails: settle(0.3),
}

function TrainIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TrainIcon }
