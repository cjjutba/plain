import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.25 3.5h4c1.4 0 2.1.6 2.4 1.9l.35 1.35", stone: true },
  { part: "iron", as: "body", d: "M7.5 6.75h4.6c.6 0 .95.25 1.15.8l1.15 3.3c.3.9-.1 1.4-1 1.4H2.5c-.75 0-1.1-.4-1-1.1.4-2.7 2.7-4.4 6-4.4Z", low: true, joined: true },
  { part: "line", as: "line", d: "M5.5 9.75h5.25", cut: true },
  { part: "cloth", as: "line", d: "M1.5 14.5h13" },
]

/* It glides over the cloth. */
const motion: IconMotion = {
  handle: nudge(-1.1, 0),
  iron: nudge(-1.1, 0),
  line: nudge(-1.1, 0),
  cloth: settle(0.1),
}

function IronIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IronIcon }
