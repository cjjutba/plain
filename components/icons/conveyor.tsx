import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "parcel", as: "body", d: "M5.85 2h4.3c.68 0 1.1 .42 1.1 1.1v3.8c0 .68-.42 1.1-1.1 1.1h-4.3c-.68 0-1.1-.42-1.1-1.1v-3.8c0-.68 .42-1.1 1.1-1.1Z", joined: true, stone: true },
  { part: "tape", as: "line", d: "M8 2.25V4.5", cut: true },
  { part: "belt", as: "body", d: "M3.5 9.25h9c1.4 0 2.25 .86 2.25 2.25v0c0 1.4-.85 2.25-2.25 2.25h-9c-1.39 0-2.25-.85-2.25-2.25v0c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "rollers", as: "line", d: "M4 11.5h.1M8 11.5h.1M11.9 11.5h.1", cut: true },
]

/* The parcel moves along. */
const motion: IconMotion = {
  parcel: nudge(1.3, 0),
  tape: nudge(1.3, 0),
  belt: settle(0.1),
  rollers: nudge(0.7, 0),
}

function ConveyorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ConveyorIcon }
