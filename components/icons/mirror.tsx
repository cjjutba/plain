import { Icon, nudge, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M13 6.5a5 5 0 1 1 -10 0a5 5 0 1 1 10 0Z", low: true, joined: true },
  { part: "shine", as: "line", d: "M5.75 7.25L8.5 4.5M8.25 8.5l1.75-1.75", cut: true, stone: true },
  { part: "stand", as: "line", d: "M8 11.75v2.5M5 14.5h6" },
]

/* It tilts and catches the light. */
const motion: IconMotion = {
  glass: stretch(0.85, "8px 6.5px"),
  shine: nudge(0.7, -0.7),
  stand: settle(0.2),
}

function MirrorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MirrorIcon }
