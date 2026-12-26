import { Icon, settle, stretchY, wave, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M4.75 6.5V4.75a3.25 3.25 0 0 1 6.5 0V6.5" },
  { part: "body", as: "body", d: "M5 6.5h6c1.55 0 2.5 .95 2.5 2.5v3c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-3c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M5.25 10.5h.1M7.95 10.5h.1M10.65 10.5h.1", cut: true, stone: true },
]

/* The code is typed. */
const closing = settle(0.4)
const motion: IconMotion = {
  shackle: [closing, stretchY(0.85, "8px 6.5px")],
  body: closing,
  mark: wave(0.7),
}

function LockPasswordIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LockPasswordIcon }
