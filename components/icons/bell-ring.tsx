import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bell", as: "body", d: "M8 2.33c-2.32 0-3.78 1.63-3.87 3.87c-.04 1.29-.43 2.06-.95 2.84c-.69 1.03-.17 1.89 1.03 1.89l7.57 0c1.2 0 1.72-.86 1.03-1.89c-.52-.77-.9-1.55-.95-2.84c-.09-2.24-1.55-3.87-3.87-3.87Z" },
  { part: "clapper", as: "dot", d: "M7.35 13.5a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0Z" },
  { part: "left", as: "line", d: "M1.6 6.6c.1-1.9.9-3.5 2.3-4.6", stone: true },
  { part: "right", as: "line", d: "M14.4 6.6c-.1-1.9-.9-3.5-2.3-4.6", stone: true },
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
