import { Icon, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "line", d: "M8 3.6V1.75", joined: true },
  { part: "leaf", as: "line", d: "M8 3c.7-1.3 1.8-1.75 3.25-1.5", stone: true },
  { part: "grapes", as: "body", d: "M5.1 5.5a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", low: true },
  { part: "grapes", as: "body", d: "M9.6 5.5a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", low: true, joined: true },
  { part: "grapes", as: "body", d: "M14.1 5.5a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", low: true },
  { part: "grapes", as: "body", d: "M7.35 9.35a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", low: true },
  { part: "grapes", as: "body", d: "M11.85 9.35a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", low: true },
  { part: "grapes", as: "body", d: "M9.6 13.1a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", low: true },
]

/* The bunch swings from its stem. */
const swinging = swing(6, "8px 1.75px")
const motion: IconMotion = {
  stem: swinging,
  grapes: swinging,
  leaf: [swinging, trail(swinging, 16, "8px 3px")],
}

function GrapeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GrapeIcon }
