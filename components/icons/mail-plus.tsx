import { Icon, settle, stretchY, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "envelope", as: "body", d: "M4.25 3h7.5c1.71 0 2.75 1.05 2.75 2.75v4.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-4.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, lined: true },
  { part: "envelope", as: "body", d: "M4.25 3h7.5c1.85 0 2.75.9 2.75 2.75V8H12c-2.4 0-4 1.6-4 4v1H4.25C2.4 13 1.5 12.1 1.5 10.25v-4.5C1.5 3.9 2.4 3 4.25 3Z", low: true, filled: true },
  { part: "flap", as: "line", d: "M2.35 4.6l4.3 3.1c.85.6 1.85.6 2.7 0l4.3-3.1", lined: true },
  { part: "flap", as: "body", d: "M4 3h8c1.15 0 1.6 1 .75 1.7L9.5 7.4c-.95.75-2.05.75-3 0L3.25 4.7C2.4 4 2.85 3 4 3Z", over: true, filled: true },
  { part: "mark", as: "line", d: "M12.25 10v4M10.25 12h4", over: true, stone: true },
]

/* The plus turns beside the envelope. */
const motion: IconMotion = {
  envelope: settle(0.4, { delay: 120 }),
  flap: stretchY(0.6, "8px 4px"),
  mark: turn(180, "12.25px 12px"),
}

function MailPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MailPlusIcon }
