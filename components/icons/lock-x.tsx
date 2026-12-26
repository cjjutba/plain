import { Icon, jiggle, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M4.75 6.5V4.75a3.25 3.25 0 0 1 6.5 0V6.5" },
  { part: "body", as: "body", d: "M5 6.5h6c1.55 0 2.5 .95 2.5 2.5v3c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-3c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M6.6 9.1l2.8 2.8M9.4 9.1l-2.8 2.8", cut: true, stone: true },
]

/* It will not open. */
const closing = settle(0.4)
const motion: IconMotion = {
  shackle: [closing, stretchY(0.85, "8px 6.5px")],
  body: closing,
  mark: jiggle(10, "8px 10.5px"),
}

function LockXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LockXIcon }
