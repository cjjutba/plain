import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hat", as: "line", d: "M5.25 3.25h5.5", stone: true },
  { part: "hat", as: "body", d: "M6.85 .75h2.3c.37 0 .6 .23 .6 .6v1.3c0 .37-.23 .6-.6 .6h-2.3c-.37 0-.6-.23-.6-.6v-1.3c0-.37 .23-.6 .6-.6Z", stone: true },
  { part: "body", as: "body", d: "M11.6 11a3.6 3.6 0 1 1 -7.2 0a3.6 3.6 0 1 1 7.2 0Z", low: true, joined: true },
  { part: "head", as: "body", d: "M10.35 5.5a2.35 2.35 0 1 1 -4.7 0a2.35 2.35 0 1 1 4.7 0Z", over: true, low: true },
  { part: "eyes", as: "line", d: "M7.1 5.25h.1M8.8 5.25h.1", cut: true },
  { part: "buttons", as: "line", d: "M8 10h.1M8 12.25h.1", cut: true },
  { part: "arms", as: "line", d: "M4.75 9.5L2 7.75M11.25 9.5L14 7.75" },
]

/* He tips his hat. */
const motion: IconMotion = {
  hat: nudge(0, -0.8),
  body: settle(0.3),
  head: settle(0.3),
  eyes: settle(0.3),
  buttons: settle(0.3),
  arms: nudge(0, -0.6),
}

function SnowmanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SnowmanIcon }
