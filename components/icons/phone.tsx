import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M4.75 2.6c.95-.35 1.8 0 2.2.9l.6 1.35c.3.7.15 1.35-.4 1.9-.5.45-.55.95-.2 1.5.55.85 1.2 1.5 2.05 2.05.55.35 1.05.3 1.5-.2.55-.55 1.2-.7 1.9-.4l1.35.6c.9.4 1.25 1.25.9 2.2-.5 1.35-1.7 1.9-3.3 1.6C6.6 13.2 3.05 9.65 2.15 4.9c0-1.1 1.25-1.8 2.6-2.3Z" },
  { part: "ring", as: "line", d: "M10 2c2.25.3 3.7 1.75 4 4", stone: true },
]

/* It jumps as it rings and shakes, less each time. */
const motion: IconMotion = {
  phone: jiggle(9),
  ring: nudge(0.7, -0.7),
}

function PhoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PhoneIcon }
