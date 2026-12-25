import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M5.25 2.75h5.5c1.71 0 2.75 1.05 2.75 2.75v6.25c0 1.71-1.04 2.75-2.75 2.75h-5.5c-1.7 0-2.75-1.04-2.75-2.75v-6.25c0-1.7 1.05-2.75 2.75-2.75Z", low: true },
  { part: "clip", as: "body", d: "M6.25 1.25h3.5c.62 0 1 .38 1 1v1c0 .62-.38 1-1 1h-3.5c-.62 0-1-.38-1-1v-1c0-.62 .38-1 1-1Z", over: true },
  { part: "pulse", as: "line", d: "M4.75 9.5H6l1.1-2.25 1.75 4.25 1.1-2h1.3", cut: true, stone: true },
]

/* The pulse is drawn on the page. */
const motion: IconMotion = {
  board: settle(0.4),
  clip: settle(0.6),
  pulse: draw(),
}

function ClipboardPulseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClipboardPulseIcon }
