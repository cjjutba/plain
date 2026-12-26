import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sun", as: "body", d: "M13.75 4.5a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", stone: true },
  { part: "back", as: "body", d: "M1.5 10.5C3.5 8.4 5 7.4 6.4 7.4c2.35 0 3.6 3.35 8.1 3.35v2c0 1.15-.6 1.75-1.75 1.75H3.25c-1.15 0-1.75-.6-1.75-1.75Z", low: true, joined: true },
  { part: "ripple", as: "line", d: "M6.4 7.6c.6 1.6.1 2.6-.9 3.4s-.9 1.75 0 2.5", cut: true },
]

/* The sun climbs over the dunes. */
const motion: IconMotion = {
  sun: nudge(0, -0.8),
  back: settle(0.2),
  ripple: nudge(0.6, 0),
}

function DesertIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DesertIcon }
