import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "grip", as: "line", d: "M5.15 11.24l.8 1.82c.43 .95 1.11 1.37 2.11 1.17" },
  { part: "horn", as: "body", d: "M7.97 2.34c.84-1 1.93-.72 2.18 .56l1.61 8.28c.25 1.29-.66 1.96-1.81 1.34L8.4 11.7c-.72-.4-1.43-.51-2.24-.35l-1.05 .2c-1.67 .32-2.78-.6-3.2-2.74s.28-3.41 1.94-3.74l1.05-.2c.81-.16 1.43-.52 1.95-1.17Z" },
  { part: "sound", as: "line", d: "M13.05 4.57c.93 1.2 1.18 2.54 .78 4", stone: true },
]

/* The horn draws back and kicks up as the sound flies off. */
const motion: IconMotion = {
  horn: swing(-7, "4px 9px"),
  grip: swing(-7, "4px 9px"),
  sound: nudge(1.1, 0, { delay: 70 }),
}

function MegaphoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MegaphoneIcon }
