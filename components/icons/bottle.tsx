import { Icon, swing, wave, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cap", as: "body", d: "M6.45 1.25h3.1c.43 0 .7 .27 .7 .7v.85c0 .43-.27 .7-.7 .7h-3.1c-.43 0-.7-.27-.7-.7v-.85c0-.43 .27-.7 .7-.7Z" },
  { part: "bottle", as: "body", d: "M6 3.5h4c0 1.35 2.25 1.75 2.25 3.9V12c0 1.65-.85 2.5-2.5 2.5h-3.5c-1.65 0-2.5-.85-2.5-2.5V7.4C3.75 5.25 6 4.85 6 3.5Z", low: true, joined: true },
  { part: "water", as: "line", d: "M4 9.25c.95-.75 1.75-.75 2.65 0s1.8.75 2.7 0 1.75-.75 2.65 0", cut: true, stone: true },
]

/* The water sloshes from side to side. */
const sloshing = swing(6, "8px 14px")
const motion: IconMotion = {
  cap: sloshing,
  bottle: sloshing,
  water: [sloshing, wave(0.6)],
}

function BottleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BottleIcon }
