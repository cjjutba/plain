import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M10 8a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z", low: true },
  { part: "right", as: "body", d: "M14.5 8a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M8 4.4a4.25 4.25 0 0 1 0 7.2a4.25 4.25 0 0 1 0-7.2Z", over: true, stone: true },
]

/* The circles meet. */
const motion: IconMotion = {
  left: nudge(-0.8, 0),
  right: nudge(0.8, 0),
  mark: pop(0.85),
}

function VennDiagramIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VennDiagramIcon }
