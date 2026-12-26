import { Icon, nudge, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bulb", as: "body", d: "M8 .85l0 0c1.24 0 2 .76 2 2l0 1.25c0 .31-.19 .5-.5 .5l-3 0c-.31 0-.5-.19-.5-.5l0-1.25c0-1.24 .76-2 2-2Z", low: true },
  { part: "collar", as: "body", d: "M5.85 4.6l4.3 0c.37 0 .6 .23 .6 .6l0 .55c0 .37-.23 .6-.6 .6l-4.3 0c-.37 0-.6-.23-.6-.6l0-.55c0-.37 .23-.6 .6-.6Z", joined: true, stone: true },
  { part: "glass", as: "body", d: "M6.5 6.35l3 0l0 2.9L8 11.35L6.5 9.25Z", low: true },
  { part: "drop", as: "body", d: "M8 12.1C8.8 12.95 9.2 13.45 9.2 14C9.2 14.7 8.7 15.1 8 15.1C7.3 15.1 6.8 14.7 6.8 14C6.8 13.45 7.2 12.95 8 12.1Z", joined: true },
]

/* A drop falls. */
const motion: IconMotion = {
  bulb: stretch(0.82, "8px 3px"),
  collar: settle(0.2),
  glass: settle(0.2),
  drop: nudge(0, 0.9),
}

function EyeDropsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EyeDropsIcon }
