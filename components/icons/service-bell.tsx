import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "line", d: "M8 2.5V5M6.5 2.5h3", stone: true },
  { part: "dome", as: "body", d: "M8 5c3.5 0 5.75 2.2 6 5.6.05.6-.25.9-.85.9H2.85c-.6 0-.9-.3-.85-.9C2.25 7.2 4.5 5 8 5Z" },
  { part: "base", as: "line", d: "M1.5 13.75h13", low: true },
]

/* The button is pressed and springs up, and the dome gives. */
const motion: IconMotion = {
  button: nudge(0, 1.2),
  dome: stretchY(0.9, "8px 11.3px", { delay: 80 }),
  base: settle(0.2, { delay: 120 }),
}

function ServiceBellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ServiceBellIcon }
