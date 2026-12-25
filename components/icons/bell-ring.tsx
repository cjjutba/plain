import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bell", as: "body", d: "M8 2.8c-2.16 0-3.52 1.52-3.6 3.6c-.04 1.2-.4 1.92-.88 2.64c-.64 .96-.16 1.76 .96 1.76l7.04 0c1.12 0 1.6-.8 .96-1.76c-.48-.72-.84-1.44-.88-2.64c-.08-2.08-1.44-3.6-3.6-3.6Z" },
  { part: "clapper", as: "line", d: "M6.75 13.6c.8.5 1.7.5 2.5 0" },
  { part: "left", as: "line", d: "M1.4 6.4c.1-1.9.8-3.4 2.1-4.5", stone: true },
  { part: "right", as: "line", d: "M14.6 6.4c-.1-1.9-.8-3.4-2.1-4.5", stone: true },
]

/* The bell swings and the sound pulses out with each stroke. */
const motion: IconMotion = {
  bell: swing(13, "8px 3px"),
  clapper: swing(20, "8px 3px", { delay: 60 }),
  left: nudge(-0.8, -0.5),
  right: nudge(0.8, -0.5, { delay: 90 }),
}

function BellRingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BellRingIcon }
