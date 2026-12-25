import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "grip", as: "body", d: "M4 10.25l.65 3.05c.15.75.6 1.2 1.3 1.2h.1c.8 0 1.25-.6 1.1-1.4l-.55-2.6Z" },
  { part: "horn", as: "body", d: "M3.25 5.5h2.2c.55 0 1-.1 1.45-.4l4.2-2.6c.7-.45 1.4 0 1.4.8v9.4c0 .8-.7 1.25-1.4.8L6.9 10.9c-.45-.3-.9-.4-1.45-.4h-2.2C2.2 10.5 1.5 9.8 1.5 8.75v-1.5C1.5 6.2 2.2 5.5 3.25 5.5Z", over: true },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
]

/* It goes quiet. */
const motion: IconMotion = {
  grip: settle(0.3),
  horn: settle(0.3),
  slash: draw(),
}

function MegaphoneOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MegaphoneOffIcon }
