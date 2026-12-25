import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "steps", as: "body", d: "M14.5 13.5C14.5 14.12 14.12 14.5 13.5 14.5L2.3 14.5C1.8 14.5 1.5 14.2 1.5 13.7L1.5 12.2C1.5 11.77 1.77 11.5 2.2 11.5L4.6 11.5C4.85 11.5 5 11.35 5 11.1L5 9.2C5 8.77 5.27 8.5 5.7 8.5L8.1 8.5C8.35 8.5 8.5 8.35 8.5 8.1L8.5 6.2C8.5 5.77 8.77 5.5 9.2 5.5L11.6 5.5C11.85 5.5 12 5.35 12 5.1L12 3.2C12 2.77 12.27 2.5 12.7 2.5L13.7 2.5C14.2 2.5 14.5 2.8 14.5 3.3Z", low: true },
  { part: "arrow", as: "line", d: "M2.25 7L6.4 2.85", stone: true },
  { part: "arrow", as: "line", d: "M3.25 2.25H6c.65 0 1 .35 1 1V6", stone: true },
]

/* The arrow climbs. */
const motion: IconMotion = {
  steps: settle(0.3),
  arrow: nudge(1, -1),
}

function StairsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StairsIcon }
