import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "body", d: "M4.5 3h7c2 0 3 1 3 3v.9L9.4 5.6c-1.5-.4-2.6.7-2.2 2.2L8 11H4.5c-2 0-3-1-3-3V6c0-2 1-3 3-3Z", low: true },
  { part: "mark", as: "body", d: "M9.6 7.6l4.3 1.3c.6.2.6.9.05 1.15l-1.6.75-.75 1.6c-.25.55-.95.55-1.15-.05L9.15 8.05c-.1-.3.15-.55.45-.45Z", stone: true },
]

/* It is pressed. */
const motion: IconMotion = {
  button: settle(0.6),
  mark: nudge(-0.7, -0.7),
}

function ButtonClickIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ButtonClickIcon }
