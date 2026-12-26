import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cab", as: "line", d: "M4 7V2.5h3.25L9 9" },
  { part: "body", as: "body", d: "M3.5 7h2.75l1.25 2h1.75v3.5H1.5V9c0-1.35.65-2 2-2Z", low: true, joined: true },
  { part: "mast", as: "line", d: "M11 2v11h3.5" },
  { part: "load", as: "body", d: "M12.15 8.25h2.2c.25 0 .4 .15 .4 .4v2.2c0 .25-.15 .4-.4 .4h-2.2c-.25 0-.4-.15-.4-.4v-2.2c0-.25 .15-.4 .4-.4Z", joined: true, stone: true },
  { part: "wheels", as: "body", d: "M5.2 12.75a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", over: true },
  { part: "wheels", as: "body", d: "M9.6 12.75a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", over: true },
]

/* The fork lifts its load. */
const motion: IconMotion = {
  cab: settle(0.2),
  body: settle(0.2),
  mast: settle(0.2),
  load: nudge(0, -1.4),
  wheels: settle(0.1),
}

function ForkliftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ForkliftIcon }
