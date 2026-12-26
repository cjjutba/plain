import { Icon, settle, stretchY, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M3.75 6V4.5a2.75 2.75 0 0 1 5.5 0V6" },
  { part: "body", as: "line", d: "M5.75 13.5H4C2.35 13.5 1.5 12.65 1.5 11V8.5C1.5 6.85 2.35 6 4 6h5c.6 0 1.1.1 1.5.35", joined: true },
  { part: "clock", as: "body", d: "M14.5 11a3.5 3.5 0 1 1 -7 0a3.5 3.5 0 1 1 7 0Z", stone: true },
  { part: "hands", as: "line", d: "M11 9.25V11l1.25.75", cut: true },
]

/* It opens later. */
const closing = settle(0.3)
const motion: IconMotion = {
  shackle: [closing, stretchY(0.84, "6.5px 6px")],
  body: closing,
  clock: closing,
  hands: [closing, turn(360, "11px 11px")],
}

function LockClockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LockClockIcon }
