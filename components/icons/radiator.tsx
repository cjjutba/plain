import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "heat", as: "line", d: "M5 1.25c-.6.75.6 1.25 0 2M8 1.25c-.6.75.6 1.25 0 2M11 1.25c-.6.75.6 1.25 0 2", stone: true },
  { part: "radiator", as: "body", d: "M3.25 5.25h9.5c1.09 0 1.75 .67 1.75 1.75v4c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-4c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "ribs", as: "line", d: "M4.75 7.5v3M8 7.5v3M11.25 7.5v3", cut: true },
  { part: "feet", as: "line", d: "M4 12.75v1.5M12 12.75v1.5" },
]

/* Warmth rises from it. */
const motion: IconMotion = {
  heat: nudge(0, -0.7),
  radiator: settle(0.2),
  ribs: settle(0.2),
  feet: settle(0.1),
}

function RadiatorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RadiatorIcon }
