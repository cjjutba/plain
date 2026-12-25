import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "grip", as: "line", d: "M4.4 11.15v1.2c0 1.1.65 1.8 1.65 1.8.95 0 1.55-.6 1.65-1.6" },
  { part: "horn", as: "body", d: "M3 5.25l7.1-2.95c.95-.4 1.7.1 1.7 1.1v9c0 1-.75 1.5-1.7 1.1L3 10.55c-.95-.4-1.5-1.1-1.5-2.1v-1.1c0-1 .55-1.7 1.5-2.1Z" },
  { part: "sound", as: "line", d: "M14.35 6c.45 1.25.45 2.55 0 3.8", stone: true },
]

/* The horn draws back and kicks up as the sound flies off. */
const motion: IconMotion = {
  horn: swing(-7, "4px 9px"),
  grip: swing(-7, "4px 9px"),
  sound: nudge(0.9, 0, { delay: 70 }),
}

function MegaphoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MegaphoneIcon }
