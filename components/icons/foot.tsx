import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "foot", as: "body", d: "M8 5.75c2.35 0 3.75 1.25 3.6 3.25-.1 1.15-.75 1.75-.75 2.85 0 1.6-.8 2.65-2.4 2.65-1.7 0-2.35-1.2-2.55-2.9-.15-1.35-1.25-2-1.25-3.35C4.65 6.75 5.9 5.75 8 5.75Z", low: true },
  { part: "toes", as: "dot", d: "M5.4 3.7a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", stone: true },
  { part: "toes", as: "dot", d: "M7.85 2.4a.85 .85 0 1 1 -1.7 0a.85 .85 0 1 1 1.7 0Z", stone: true },
  { part: "toes", as: "dot", d: "M10.05 2.6a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", stone: true },
  { part: "toes", as: "dot", d: "M11.95 3.6a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", stone: true },
  { part: "toes", as: "dot", d: "M13.4 5.1a.65 .65 0 1 1 -1.3 0a.65 .65 0 1 1 1.3 0Z", stone: true },
]

/* The toes wiggle. */
const motion: IconMotion = {
  foot: settle(0.3),
  toes: nudge(0, -0.6),
}

function FootIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FootIcon }
