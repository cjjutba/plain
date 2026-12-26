import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "strap", as: "line", d: "M1.5 6.5v3M14.5 6.5v3" },
  { part: "mask", as: "body", d: "M5 4h6c1.85 0 2.75.95 2.75 2.6v1.65c0 2.2-1.05 3.25-2.75 3.25-1.35 0-1.7-1.25-3-1.25S6.35 11.5 5 11.5c-1.7 0-2.75-1.05-2.75-3.25V6.6C2.25 4.95 3.15 4 5 4Z", low: true, joined: true },
  { part: "shine", as: "line", d: "M4.75 7.75l1.5-1.5", cut: true, stone: true },
]

/* The goggles sit tight. */
const motion: IconMotion = {
  strap: settle(0.1),
  mask: settle(0.6),
  shine: nudge(1, 0),
}

function GogglesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GogglesIcon }
