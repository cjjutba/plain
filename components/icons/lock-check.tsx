import { Icon, draw, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M4.75 6.5V4.75a3.25 3.25 0 0 1 6.5 0V6.5" },
  { part: "body", as: "body", d: "M5 6.5h6c1.55 0 2.5 .95 2.5 2.5v3c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-3c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M5.9 10.91l1.42 1.42 2.78 -3.15", cut: true, stone: true },
]

/* It is locked for sure. */
const closing = settle(0.4)
const motion: IconMotion = {
  shackle: [closing, stretchY(0.85, "8px 6.5px")],
  body: closing,
  mark: draw({ delay: 80 }),
}

function LockCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LockCheckIcon }
