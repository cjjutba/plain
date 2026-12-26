import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rotor", as: "line", d: "M4 1.75h10", joined: true, stone: true },
  { part: "mast", as: "line", d: "M9 2v2.25" },
  { part: "tail", as: "line", d: "M4.75 7.25H1.5M1.5 5.5V8.5" },
  { part: "body", as: "body", d: "M4.75 6.25c0-1.35.65-2 2-2h2.5c3.2 0 5.25 1.9 5.25 4.4 0 1.7-1 2.6-2.75 2.6h-3.5c-2.35 0-3.5-1.4-3.5-3.5Z", low: true, joined: true },
  { part: "window", as: "line", d: "M9.75 4.5V8h4.5", cut: true, joined: true },
  { part: "skids", as: "line", d: "M7.5 11.5v2.75M11.5 11.5v2.75M5.5 14.25h8" },
]

/* The rotor spins and it lifts. */
const motion: IconMotion = {
  rotor: stretch(0.4, "9px 1.75px"),
  mast: nudge(0, -0.6),
  tail: nudge(0, -0.6),
  body: nudge(0, -0.6),
  window: nudge(0, -0.6),
  skids: nudge(0, -0.6),
}

function HelicopterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HelicopterIcon }
