import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "track", as: "body", d: "M5.25 4h5.5c2.48 0 4 1.52 4 4v0c0 2.48-1.52 4-4 4h-5.5c-2.48 0-4-1.52-4-4v0c0-2.48 1.52-4 4-4Z", low: true },
  { part: "knob", as: "body", d: "M7.25 8a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", cut: true, stone: true },
]

/* It is switched off. */
const motion: IconMotion = {
  track: settle(0.2),
  knob: nudge(1.5, 0),
}

function ToggleOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ToggleOffIcon }
