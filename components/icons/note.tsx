import { Icon, pop, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "note", as: "body", d: "M4.75 2.5h6.5c1.5 0 2.25.75 2.25 2.25V9L9 13.5H4.75c-1.5 0-2.25-.75-2.25-2.25v-6.5c0-1.5.75-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "line", as: "line", d: "M5.5 6h5", cut: true },
  { part: "curl", as: "line", d: "M9 13.5V11c0-1.35.65-2 2-2h2.5", lined: true, stone: true },
  { part: "curl", as: "body", d: "M9 13.4V11c0-1.35.65-2 2-2h2.4c-.05.35-.2.65-.5.95L9.95 12.9c-.3.3-.6.45-.95.5Z", over: true, filled: true, stone: true },
]

/* The corner of the note curls up. */
const motion: IconMotion = {
  note: settle(0.4),
  line: stretch(0.6, "5.5px 6px", { delay: 60 }),
  curl: [settle(0.4), pop(1.16, "13.5px 13.5px")],
}

function NoteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NoteIcon }
