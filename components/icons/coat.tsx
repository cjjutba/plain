import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coat", as: "body", d: "M5.25 1.5h5.5l2.2 1.4c.5.3.75.7.8 1.3l.75 7.05c0 .5-.25.75-.75.75h-1.5v1.5c0 .65-.35 1-1 1h-6.5c-.65 0-1-.35-1-1V12h-1.5c-.5 0-.75-.25-.75-.75l.75-7.05c.05-.6.3-1 .8-1.3Z", low: true, joined: true },
  { part: "arms", as: "line", d: "M3.75 12V7M12.25 12V7", cut: true },
  { part: "front", as: "line", d: "M5.5 1.75L8 5.5l2.5-3.75M8 5.5v8.75", cut: true },
  { part: "buttons", as: "line", d: "M10 8.25h.1M10 10.75h.1", cut: true, stone: true },
]

/* It is buttoned up. */
const motion: IconMotion = {
  coat: settle(0.4),
  arms: settle(0.4),
  front: settle(0.4),
  buttons: hop(0.7, "10px 9.5px"),
}

function CoatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CoatIcon }
