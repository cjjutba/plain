import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M5 2.5h6c1.55 0 2.5 .95 2.5 2.5v7c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-7c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M5.75 11.5l.4-1.75 3.35-3.35 1.35 1.35-3.35 3.35Z", cut: true, stone: true },
  { part: "clip", as: "body", d: "M6.25 1.25h3.5c.62 0 1 .38 1 1v.75c0 .62-.38 1-1 1h-3.5c-.62 0-1-.38-1-1v-.75c0-.62 .38-1 1-1Z", over: true },
]

/* It is filled in. */
const motion: IconMotion = {
  board: settle(0.4),
  clip: settle(0.2),
  mark: nudge(0.6, -0.6),
}

function ClipboardPenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ClipboardPenIcon }
