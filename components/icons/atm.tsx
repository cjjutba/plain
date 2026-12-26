import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "machine", as: "body", d: "M3.25 2.5h9.5c1.09 0 1.75 .67 1.75 1.75v2.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-2.5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "slot", as: "line", d: "M4 6h8", cut: true },
  { part: "note", as: "body", d: "M4.75 6h6.5v6.25c0 .85-.4 1.25-1.25 1.25H6c-.85 0-1.25-.4-1.25-1.25Z", over: true, stone: true },
  { part: "mark", as: "line", d: "M8 9v2", cut: true },
]

/* Notes come out of the slot. */
const motion: IconMotion = {
  machine: settle(0.2),
  slot: settle(0.2),
  note: nudge(0, 1),
  mark: nudge(0, 1),
}

function AtmIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AtmIcon }
